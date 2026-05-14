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
}
