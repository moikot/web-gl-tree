import * as THREE from 'three';
import { NODES } from '../tree.js';
import { SceneData } from '../layout.js';

export function pick(
  e: MouseEvent,
  camera: THREE.PerspectiveCamera,
  data: SceneData,
  alphas: Float32Array,
): string | null {
  const W = window.innerWidth;
  const H = window.innerHeight;
  const fov = camera.projectionMatrix.elements[5];
  const tmp = new THREE.Vector3();
  let best: { id: string; depth: number } | null = null;

  for (const n of NODES) {
    const i = data.index.get(n.id)!;
    if (alphas[i] < 1.0) continue;
    const p = data.positions.get(n.id)!;
    tmp.copy(p).project(camera);
    if (tmp.z > 1) continue;
    const sx = (tmp.x + 1) / 2 * W;
    const sy = (-tmp.y + 1) / 2 * H;
    const eyeZ = p.clone().applyMatrix4(camera.matrixWorldInverse).z;
    const r = Math.max((data.sizes[i] / 2 * fov * H / 2) / -eyeZ, 6);
    const dx = e.clientX - sx, dy = e.clientY - sy;
    if (dx * dx + dy * dy > r * r) continue;
    if (!best || tmp.z < best.depth) best = { id: n.id, depth: tmp.z };
  }
  return best?.id ?? null;
}
