// Dedicated same-origin Web Worker for OpenCASCADE STEP tessellation.
// Isolates 'unsafe-eval' and 'wasm-unsafe-eval' strictly to this worker script's CSP,
// keeping /admin and all HTML pages free of 'unsafe-eval'.

let occtPromise = null;
let loadedJsUrl = null;

function validateOcctAssetUrl(rawUrl, expectedExt) {
  if (typeof rawUrl !== 'string' || !rawUrl) {
    throw new Error('URL asset OpenCASCADE mancante.');
  }
  const parsed = new URL(rawUrl, self.location.origin);
  if (parsed.origin !== self.location.origin) {
    throw new Error('URL asset OpenCASCADE non consentito (origine esterna).');
  }
  if (parsed.pathname.includes('..') || parsed.pathname.includes('\\')) {
    throw new Error('Percorso asset OpenCASCADE non valido.');
  }
  const re =
    expectedExt === 'js'
      ? /(?:^|\/)(?:_astro|node_modules\/occt-import-js\/dist)\/occt-import-js[a-zA-Z0-9._-]*\.js$/
      : /(?:^|\/)(?:_astro|node_modules\/occt-import-js\/dist)\/occt-import-js[a-zA-Z0-9._-]*\.wasm$/;
  if (!re.test(parsed.pathname)) {
    throw new Error(`Percorso asset OpenCASCADE .${expectedExt} non riconosciuto.`);
  }
  return parsed.href;
}

self.onmessage = async function (ev) {
  try {
    const jsUrl = validateOcctAssetUrl(ev.data?.jsUrl, 'js');
    const wasmUrl = validateOcctAssetUrl(ev.data?.wasmUrl, 'wasm');

    if (!occtPromise) {
      if (loadedJsUrl !== jsUrl) {
        importScripts(jsUrl);
        loadedJsUrl = jsUrl;
      }
      occtPromise = self.occtimportjs({
        locateFile: function () {
          return wasmUrl;
        },
      });
    }

    const occt = await occtPromise;
    const result = occt.ReadStepFile(new Uint8Array(ev.data.buffer), ev.data.params || null);
    self.postMessage({ ok: true, result });
  } catch (err) {
    self.postMessage({
      ok: false,
      error: String(err && err.message ? err.message : err),
    });
  }
};
