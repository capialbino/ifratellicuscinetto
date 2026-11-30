// Harness ottimizzato per latenza minima su Gemini API (single-shot, zero round-trip superflui, thinking disabilitato quando supportato)

const DEFAULT_FAST_MODELS = {
  lite: 'gemini-flash-lite-latest',
  flash: 'gemini-flash-latest',
};

const FALLBACK_MODELS = {
  lite: ['gemini-flash-lite-latest', 'gemini-2.5-flash-lite', 'gemini-flash-latest', 'gemini-2.5-flash'],
  flash: ['gemini-flash-latest', 'gemini-2.5-flash', 'gemini-flash-lite-latest', 'gemini-2.5-flash-lite'],
};

const RETRYABLE_STATUSES = new Set([429, 500, 502, 503, 504]);

const cachedResolved = { lite: null, flash: null };
const noThinkingBudgetModels = new Set();

const REQUEST_TIMEOUT_MS = 25000;
const THINKING_TIMEOUT_MS = 45000;

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function discoverModel(apiKey, tier) {
  const res = await fetch(
    'https://generativelanguage.googleapis.com/v1beta/models?pageSize=100',
    {
      headers: { 'x-goog-api-key': apiKey },
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
    }
  );
  if (!res.ok) {
    throw new Error(`Gemini ListModels ${res.status}`);
  }
  const data = await res.json();
  const candidates = (data.models || [])
    .filter(
      (m) =>
        Array.isArray(m.supportedGenerationMethods) &&
        m.supportedGenerationMethods.includes('generateContent') &&
        typeof m.name === 'string'
    )
    .map((m) => m.name.replace(/^models\//, ''))
    .filter(
      (id) =>
        id.startsWith('gemini-') &&
        !/(image|audio|tts|live|veo|embedding|aqa|vision|robotics|computer-use|omni)/i.test(id)
    );

  const picked =
    tier === 'lite'
      ? candidates.find((id) => id === 'gemini-flash-lite-latest') ||
        candidates.filter((id) => /flash-lite/i.test(id)).sort().at(-1) ||
        candidates.find((id) => id === 'gemini-flash-latest') ||
        candidates.filter((id) => /flash/i.test(id)).sort().at(-1)
      : candidates.find((id) => id === 'gemini-flash-latest') ||
        candidates.filter((id) => /flash/i.test(id) && !/lite/i.test(id)).sort().at(-1) ||
        candidates.filter((id) => /flash/i.test(id)).sort().at(-1);

  const finalModel = picked || candidates.sort().at(-1);
  if (!finalModel) {
    throw new Error('Nessun modello Gemini compatibile trovato.');
  }
  cachedResolved[tier] = finalModel;
  return finalModel;
}

async function callGenerateContent(apiKey, model, prompt, generationConfig, systemInstruction, timeoutMs) {
  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`;
  const body = {
    ...(systemInstruction
      ? { systemInstruction: { parts: [{ text: systemInstruction }] } }
      : {}),
    contents: [{ role: 'user', parts: [{ text: prompt }] }],
    generationConfig,
  };
  return fetch(endpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-goog-api-key': apiKey,
    },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(timeoutMs || REQUEST_TIMEOUT_MS),
  });
}

function parseJsonResponse(rawText, model) {
  const trimmed = String(rawText || '').trim();
  try {
    return JSON.parse(trimmed);
  } catch {
    // Rimuove eventuali code fence Markdown (```json ... ```)
    const stripped = trimmed
      .replace(/^```(?:json)?\s*\r?\n?/i, '')
      .replace(/\r?\n?```\s*$/i, '')
      .trim();
    try {
      return JSON.parse(stripped);
    } catch {
      const start = stripped.indexOf('{');
      const end = stripped.lastIndexOf('}');
      if (start !== -1 && end > start) {
        try {
          return JSON.parse(stripped.slice(start, end + 1));
        } catch {
          // fallthrough
        }
      }
      throw new Error(`Risposta JSON non valida da Gemini (${model}).`);
    }
  }
}

export async function generateFastJson({
  apiKey,
  envModel,
  tier = 'flash',
  prompt,
  systemInstruction,
  thinking = false,
  temperature = 0.2,
  maxOutputTokens,
  responseSchema,
  timeoutMs,
}) {
  const candidates = [];
  if (envModel) {
    candidates.push(String(envModel).replace(/^models\//, ''));
  } else {
    if (cachedResolved[tier]) candidates.push(cachedResolved[tier]);
    for (const m of FALLBACK_MODELS[tier] || [DEFAULT_FAST_MODELS[tier]]) {
      if (!candidates.includes(m)) candidates.push(m);
    }
  }

  const effectiveTimeoutMs = timeoutMs || (thinking ? THINKING_TIMEOUT_MS : REQUEST_TIMEOUT_MS);

  const buildConfig = (model, includeThinkingOff) => ({
    temperature,
    responseMimeType: 'application/json',
    ...(maxOutputTokens ? { maxOutputTokens } : {}),
    ...(responseSchema ? { responseSchema } : {}),
    ...(!thinking && includeThinkingOff && !noThinkingBudgetModels.has(model)
      ? { thinkingConfig: { thinkingBudget: 0 } }
      : {}),
  });

  let lastError = null;
  let triedDiscover = false;

  for (let idx = 0; idx < candidates.length; idx++) {
    const model = candidates[idx];
    if (idx > 0) {
      await sleep(1200);
    }

    let res;
    try {
      res = await callGenerateContent(
        apiKey,
        model,
        prompt,
        buildConfig(model, true),
        systemInstruction,
        effectiveTimeoutMs
      );
    } catch (err) {
      lastError = err;
      continue;
    }

    // Se questo modello restituisce 400 con thinkingConfig disabilitato (anche con messaggio generico INVALID_ARGUMENT),
    // memorizza e ritenta subito senza thinkingConfig
    if (!thinking && res.status === 400 && !noThinkingBudgetModels.has(model)) {
      const errBody = await res.text();
      if (/api key|permission|quota|billing/i.test(errBody)) {
        throw new Error(`Gemini API 400 (${model}): ${errBody.replace(/\s+/g, ' ').slice(0, 240)}`);
      }
      noThinkingBudgetModels.add(model);
      try {
        res = await callGenerateContent(
          apiKey,
          model,
          prompt,
          buildConfig(model, false),
          systemInstruction,
          effectiveTimeoutMs
        );
      } catch (err) {
        lastError = err;
        continue;
      }
    }

    if (res.ok) {
      const data = await res.json();
      const parts = data?.candidates?.[0]?.content?.parts || [];
      const textParts = parts
        .filter((p) => !p?.thought && typeof p?.text === 'string')
        .map((p) => p.text);
      const rawText = textParts.length > 0 ? textParts.join('') : parts[0]?.text;
      if (!rawText) {
        lastError = new Error(`Risposta vuota da Gemini (${model}).`);
        continue;
      }
      if (!envModel) {
        cachedResolved[tier] = model;
      }
      return { model, parsed: parseJsonResponse(rawText, model) };
    }

    const errBody = (await res.text()).replace(/\s+/g, ' ').slice(0, 240);
    lastError = new Error(`Gemini API ${res.status} (${model}): ${errBody}`);

    // Su 401/403 (API key invalida): esce subito
    if (res.status === 401 || res.status === 403) {
      throw lastError;
    }

    // Su 400/404/503/429 prova il modello successivo (e se serve scopre dinamicamente nuovi modelli)
    if (res.status === 400 || res.status === 404 || RETRYABLE_STATUSES.has(res.status)) {
      if (!envModel && !triedDiscover && idx === candidates.length - 1) {
        triedDiscover = true;
        try {
          const discovered = await discoverModel(apiKey, tier);
          if (discovered && !candidates.includes(discovered)) {
            candidates.push(discovered);
          }
        } catch {
          // Ignora errore ListModels e restituisce l'ultimo errore utile
        }
      }
      continue;
    }

    throw lastError;
  }

  throw lastError || new Error('Chiamata Gemini API fallita.');
}
