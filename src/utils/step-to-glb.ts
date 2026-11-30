import * as THREE from 'three';
import { GLTFExporter } from 'three/examples/jsm/exporters/GLTFExporter.js';
import occtJsUrl from 'occt-import-js/dist/occt-import-js.js?url';
import occtWasmUrl from 'occt-import-js/dist/occt-import-js.wasm?url';

export const MAX_STEP_INPUT_BYTES = 25 * 1024 * 1024;
export const MAX_GLB_OUTPUT_BYTES = 9.5 * 1024 * 1024;

export interface OcctBrepFace {
  first: number;
  last: number;
  color: [number, number, number] | null;
}

export interface OcctMeshData {
  name?: string;
  color?: [number, number, number];
  brep_faces?: OcctBrepFace[];
  attributes: {
    position: { array: number[] | Float32Array };
    normal?: { array: number[] | Float32Array };
  };
  index?: { array: number[] | Uint32Array | Uint16Array };
}

export interface OcctImportResult {
  success: boolean;
  meshes: OcctMeshData[];
}

export interface StepConversionResult {
  glbBuffer: ArrayBuffer;
  glbBase64: string;
  meshCount: number;
  triangleCount: number;
  byteLength: number;
  usedCoarseFallback: boolean;
}

/** Verifica rapidamente che il file inizi con header STEP ISO-10303-21. */
export function isValidStepHeader(bytes: Uint8Array): boolean {
  if (!bytes || bytes.byteLength < 16) return false;
  const sample = new TextDecoder('utf-8', { fatal: false })
    .decode(bytes.subarray(0, Math.min(bytes.byteLength, 512)))
    .replace(/^\uFEFF/, '')
    .trimStart();
  return /^ISO-10303-21\s*;/i.test(sample);
}

function makeStandardMaterial(rgb?: [number, number, number] | null): THREE.MeshStandardMaterial {
  const color =
    Array.isArray(rgb) && rgb.length >= 3
      ? new THREE.Color().setRGB(rgb[0], rgb[1], rgb[2], THREE.SRGBColorSpace)
      : new THREE.Color(0xb8bec8);
  return new THREE.MeshStandardMaterial({
    color,
    metalness: 0.35,
    roughness: 0.38,
    side: THREE.DoubleSide,
  });
}

function colorKey(rgb?: [number, number, number] | null): string {
  if (!Array.isArray(rgb) || rgb.length < 3) return 'default';
  return `${Math.round(rgb[0] * 255)},${Math.round(rgb[1] * 255)},${Math.round(rgb[2] * 255)}`;
}

/** Costruisce una scena Three.js a partire dall'output di occt-import-js. */
export function buildThreeGroupFromOcctResult(result: OcctImportResult): {
  group: THREE.Group;
  meshCount: number;
  triangleCount: number;
} {
  if (!result || !result.success || !Array.isArray(result.meshes) || result.meshes.length === 0) {
    throw new Error('Il file STEP non contiene geometrie 3D valide.');
  }

  const group = new THREE.Group();
  let meshCount = 0;
  let triangleCount = 0;

  for (const meshData of result.meshes) {
    const posArr = meshData?.attributes?.position?.array;
    if (!posArr || posArr.length < 9) continue;

    const geometry = new THREE.BufferGeometry();
    const positions = posArr instanceof Float32Array ? posArr : new Float32Array(posArr);
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

    const normArr = meshData.attributes.normal?.array;
    if (normArr && normArr.length === positions.length) {
      const normals = normArr instanceof Float32Array ? normArr : new Float32Array(normArr);
      geometry.setAttribute('normal', new THREE.BufferAttribute(normals, 3));
    }

    const idxArr = meshData.index?.array;
    let totalTris = 0;
    if (idxArr && idxArr.length >= 3) {
      const vertexCount = positions.length / 3;
      const typedIndex =
        vertexCount > 65535
          ? idxArr instanceof Uint32Array
            ? idxArr
            : new Uint32Array(idxArr)
          : idxArr instanceof Uint16Array
            ? idxArr
            : new Uint16Array(idxArr);
      geometry.setIndex(new THREE.BufferAttribute(typedIndex, 1));
      totalTris = Math.floor(typedIndex.length / 3);
    } else {
      totalTris = Math.floor(positions.length / 9);
    }

    if (!normArr || normArr.length !== positions.length) {
      geometry.computeVertexNormals();
    }

    const faces = Array.isArray(meshData.brep_faces) ? meshData.brep_faces : [];
    const hasPerFaceColor = faces.some((f) => Array.isArray(f?.color) && f.color.length >= 3);

    let material: THREE.Material | THREE.Material[];
    if (hasPerFaceColor && idxArr && idxArr.length >= 3) {
      const materials: THREE.MeshStandardMaterial[] = [];
      const matIndexByKey = new Map<string, number>();
      const getMatIdx = (rgb?: [number, number, number] | null) => {
        const key = colorKey(rgb);
        const existing = matIndexByKey.get(key);
        if (existing !== undefined) return existing;
        const idx = materials.length;
        materials.push(makeStandardMaterial(rgb));
        matIndexByKey.set(key, idx);
        return idx;
      };

      const defaultRgb = meshData.color || null;
      const defaultIdx = getMatIdx(defaultRgb);
      let cursor = 0;
      const sortedFaces = [...faces]
        .filter((f) => typeof f.first === 'number' && typeof f.last === 'number' && f.last >= f.first)
        .sort((a, b) => a.first - b.first);

      for (const face of sortedFaces) {
        if (face.first > cursor) {
          geometry.addGroup(cursor * 3, (face.first - cursor) * 3, defaultIdx);
        }
        const triCount = face.last - face.first + 1;
        const matIdx = getMatIdx(face.color || defaultRgb);
        geometry.addGroup(face.first * 3, triCount * 3, matIdx);
        cursor = Math.max(cursor, face.last + 1);
      }
      if (cursor < totalTris) {
        geometry.addGroup(cursor * 3, (totalTris - cursor) * 3, defaultIdx);
      }
      material = materials.length === 1 ? materials[0] : materials;
    } else {
      material = makeStandardMaterial(meshData.color || null);
    }

    const mesh = new THREE.Mesh(geometry, material);
    if (meshData.name) mesh.name = meshData.name;
    group.add(mesh);
    meshCount++;
    triangleCount += totalTris;
  }

  if (meshCount === 0) {
    throw new Error('Nessuna mesh 3D estratta dal file STEP.');
  }

  return { group, meshCount, triangleCount };
}

function disposeGroup(group: THREE.Group) {
  group.traverse((obj: any) => {
    if (obj.geometry) obj.geometry.dispose();
    if (obj.material) {
      const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
      for (const m of mats) {
        if (typeof m?.dispose === 'function') m.dispose();
      }
    }
  });
}

export function exportGroupToGlb(group: THREE.Group): Promise<ArrayBuffer> {
  return new Promise((resolve, reject) => {
    const exporter = new GLTFExporter();
    exporter.parse(
      group,
      (output) => {
        if (output instanceof ArrayBuffer) {
          resolve(output);
        } else {
          reject(new Error('Output GLB binario non valido.'));
        }
      },
      (err) => reject(err instanceof Error ? err : new Error(String(err))),
      { binary: true }
    );
  });
}

export function arrayBufferToBase64(buffer: ArrayBuffer): string {
  const bytes = new Uint8Array(buffer);
  let binary = '';
  const chunkSize = 0x8000;
  for (let i = 0; i < bytes.length; i += chunkSize) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunkSize));
  }
  return btoa(binary);
}

let cachedWorker: Worker | null = null;
let cachedWorkerUrl: string | null = null;

function getOcctWorker(): Worker {
  if (cachedWorker) return cachedWorker;

  const absJsUrl = new URL(occtJsUrl, window.location.href).href;
  const absWasmUrl = new URL(occtWasmUrl, window.location.href).href;

  const workerSource = `
    importScripts(${JSON.stringify(absJsUrl)});
    let occtPromise = null;
    self.onmessage = async function (ev) {
      try {
        if (!occtPromise) {
          occtPromise = occtimportjs({
            locateFile: function () { return ${JSON.stringify(absWasmUrl)}; }
          });
        }
        const occt = await occtPromise;
        const result = occt.ReadStepFile(new Uint8Array(ev.data.buffer), ev.data.params || null);
        self.postMessage({ ok: true, result: result });
      } catch (err) {
        self.postMessage({ ok: false, error: String(err && err.message ? err.message : err) });
      }
    };
  `;

  const blob = new Blob([workerSource], { type: 'application/javascript' });
  cachedWorkerUrl = URL.createObjectURL(blob);
  cachedWorker = new Worker(cachedWorkerUrl);
  return cachedWorker;
}

function resetWorker() {
  if (cachedWorker) {
    cachedWorker.terminate();
    cachedWorker = null;
  }
  if (cachedWorkerUrl) {
    URL.revokeObjectURL(cachedWorkerUrl);
    cachedWorkerUrl = null;
  }
}

function tessellateStepInWorker(
  stepBuffer: ArrayBuffer,
  params: Record<string, unknown>
): Promise<OcctImportResult> {
  return new Promise((resolve, reject) => {
    const worker = getOcctWorker();
    const copy = stepBuffer.slice(0);

    const onMessage = (ev: MessageEvent) => {
      cleanup();
      if (ev.data?.ok) {
        resolve(ev.data.result as OcctImportResult);
      } else {
        reject(new Error(ev.data?.error || 'Errore durante la lettura del file STEP.'));
      }
    };

    const onError = (err: ErrorEvent) => {
      cleanup();
      resetWorker();
      reject(new Error(err.message || 'Errore nel Web Worker OpenCASCADE.'));
    };

    const cleanup = () => {
      worker.removeEventListener('message', onMessage);
      worker.removeEventListener('error', onError);
    };

    worker.addEventListener('message', onMessage);
    worker.addEventListener('error', onError);
    worker.postMessage({ buffer: copy, params }, [copy]);
  });
}

/**
 * Converte un file STEP (.step / .stp) in un .glb binario pronto per Three.js,
 * interamente nel browser tramite OpenCASCADE WASM in un Web Worker.
 */
export async function convertStepFileToGlb(
  file: File,
  onProgress?: (status: string) => void
): Promise<StepConversionResult> {
  if (file.size > MAX_STEP_INPUT_BYTES) {
    throw new Error('File STEP troppo grande (massimo 25 MB).');
  }

  onProgress?.(`Lettura file STEP "${file.name}"...`);
  const stepBuffer = await file.arrayBuffer();
  const headerBytes = new Uint8Array(stepBuffer, 0, Math.min(stepBuffer.byteLength, 512));
  if (!isValidStepHeader(headerBytes)) {
    throw new Error('File STEP non valido (intestazione ISO-10303-21 mancante).');
  }

  const runPass = async (
    params: Record<string, unknown>,
    progressMsg: string
  ): Promise<{ glbBuffer: ArrayBuffer; meshCount: number; triangleCount: number }> => {
    onProgress?.(progressMsg);
    const occtResult = await tessellateStepInWorker(stepBuffer, params);
    const { group, meshCount, triangleCount } = buildThreeGroupFromOcctResult(occtResult);
    try {
      onProgress?.(`Esportazione modello 3D (${triangleCount.toLocaleString('it-IT')} triangoli)...`);
      const glbBuffer = await exportGroupToGlb(group);
      return { glbBuffer, meshCount, triangleCount };
    } finally {
      disposeGroup(group);
    }
  };

  let usedCoarseFallback = false;
  let pass = await runPass(
    {
      linearUnit: 'millimeter',
      linearDeflectionType: 'bounding_box_ratio',
      linearDeflection: 0.002,
      angularDeflection: 0.35,
    },
    `Conversione CAD STEP → 3D web per "${file.name}" (può richiedere qualche secondo)...`
  );

  if (pass.glbBuffer.byteLength > MAX_GLB_OUTPUT_BYTES) {
    usedCoarseFallback = true;
    pass = await runPass(
      {
        linearUnit: 'millimeter',
        linearDeflectionType: 'bounding_box_ratio',
        linearDeflection: 0.008,
        angularDeflection: 0.65,
      },
      'Modello molto dettagliato: ottimizzazione mesh per il web...'
    );
  }

  if (pass.glbBuffer.byteLength > 10 * 1024 * 1024) {
    throw new Error(
      'Il modello convertito supera comunque i 10 MB. Semplifica l’assieme nel CAD o esporta una parte singola.'
    );
  }

  return {
    glbBuffer: pass.glbBuffer,
    glbBase64: arrayBufferToBase64(pass.glbBuffer),
    meshCount: pass.meshCount,
    triangleCount: pass.triangleCount,
    byteLength: pass.glbBuffer.byteLength,
    usedCoarseFallback,
  };
}
