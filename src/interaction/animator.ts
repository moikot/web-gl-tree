export class AlphaAnimator {
  private readonly nodeCurrent: Float32Array;
  private readonly edgeCurrent: Float32Array;
  private readonly nodeTarget:  Float32Array;
  private readonly edgeTarget:  Float32Array;

  constructor(nodeCount: number, edgeCount: number) {
    this.nodeCurrent = new Float32Array(nodeCount).fill(1.0);
    this.edgeCurrent = new Float32Array(edgeCount).fill(0.7);
    this.nodeTarget  = new Float32Array(nodeCount).fill(1.0);
    this.edgeTarget  = new Float32Array(edgeCount).fill(0.7);
  }

  setTargets(node: Float32Array, edge: Float32Array): void {
    this.nodeTarget.set(node);
    this.edgeTarget.set(edge);
  }

  tick(dt: number): { node: Float32Array; edge: Float32Array; changed: boolean } {
    const k = 1 - Math.exp(-dt * 15);
    let changed = false;
    for (let i = 0; i < this.nodeCurrent.length; i++) {
      const d = this.nodeTarget[i] - this.nodeCurrent[i];
      if (Math.abs(d) < 0.001) { this.nodeCurrent[i] = this.nodeTarget[i]; }
      else { this.nodeCurrent[i] += d * k; changed = true; }
    }
    for (let i = 0; i < this.edgeCurrent.length; i++) {
      const d = this.edgeTarget[i] - this.edgeCurrent[i];
      if (Math.abs(d) < 0.001) { this.edgeCurrent[i] = this.edgeTarget[i]; }
      else { this.edgeCurrent[i] += d * k; changed = true; }
    }
    return { node: this.nodeCurrent, edge: this.edgeCurrent, changed };
  }
}
