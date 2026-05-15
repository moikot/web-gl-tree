import { NODES, buildFocusSet } from '../tree.js';
import { SceneData } from '../layout.js';

const DIM = 0.08;

export class Selection {
  selectedId: string | null = null;

  toggle(id: string | null): void {
    this.selectedId = id === this.selectedId ? null : id;
  }

  getAlphas(data: SceneData): Float32Array {
    const focus = this.selectedId ? buildFocusSet(this.selectedId) : null;
    const alphas = new Float32Array(NODES.length);
    for (const n of NODES) {
      alphas[data.index.get(n.id)!] = !focus || focus.has(n.id) ? 1.0 : DIM;
    }
    return alphas;
  }

  // One alpha per edge segment (parent→child). Focused when both endpoints are in the focus set.
  getEdgeAlphas(): Float32Array {
    const focus = this.selectedId ? buildFocusSet(this.selectedId) : null;
    const segments = NODES.filter(n => n.parent !== null && !n.isFile);
    const alphas = new Float32Array(segments.length);
    for (let i = 0; i < segments.length; i++) {
      const n = segments[i];
      alphas[i] = !focus || (focus.has(n.id) && focus.has(n.parent!)) ? 0.7 : DIM;
    }
    return alphas;
  }
}
