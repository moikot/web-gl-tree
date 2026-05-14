import * as THREE from 'three';
import { NODES, childrenOf } from './tree.js';

// ─── Scene data ───────────────────────────────────────────────────────────────

export interface SceneData {
  positions: Map<string, THREE.Vector3>;
  colors: THREE.Color[];
  sizes: number[];
  index: Map<string, number>;
}

function buildPositions(): Map<string, THREE.Vector3> {
  const kids = childrenOf(NODES);
  const pos = new Map<string, THREE.Vector3>();
  const GOLDEN = Math.PI * (3 - Math.sqrt(5));

  function place(id: string, center: THREE.Vector3, radius: number): void {
    pos.set(id, center.clone());
    const children = kids.get(id)!;
    children.forEach((kid, i) => {
      const t     = (i + 0.5) / children.length;
      const theta = i * GOLDEN;
      const phi   = Math.acos(1 - 2 * t);
      const dir   = new THREE.Vector3(
        Math.sin(phi) * Math.cos(theta),
        Math.cos(phi),
        Math.sin(phi) * Math.sin(theta),
      );
      place(kid, center.clone().addScaledVector(dir, radius), radius * 0.6);
    });
  }

  place('root', new THREE.Vector3(0, 0, 0), 4.5);
  return pos;
}

export function buildSceneData(): SceneData {
  const positions = buildPositions();
  const index = new Map(NODES.map((n, i) => [n.id, i]));

  const colors = NODES.map((n, i) =>
    new THREE.Color().setHSL(((i * 47) % 360) / 360, n.isFile ? 0.7 : 0.5, 0.6)
  );

  const childCount = new Map<string, number>(NODES.map(n => [n.id, 0]));
  for (const n of NODES) if (n.parent) childCount.set(n.parent, childCount.get(n.parent)! + 1);

  const sizes = NODES.map(n =>
    n.isFile
      ? 0.45 + (index.get(n.id)! % 5) * 0.08
      : 0.8 + Math.min(childCount.get(n.id)!, 8) * 0.1
  );

  return { positions, colors, sizes, index };
}
