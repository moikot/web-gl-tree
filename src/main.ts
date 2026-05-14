import { buildSceneData } from './layout.js';
import { NODES } from './tree.js';
import { Viewer } from './scene/viewer.js';
import { NodeRenderer } from './scene/node-renderer.js';
import { EdgeRenderer } from './scene/edge-renderer.js';
import { Selection } from './interaction/selection.js';
import { AlphaAnimator } from './interaction/animator.js';
import { pick } from './interaction/picker.js';

const canvas  = document.getElementById('canvas') as HTMLCanvasElement;
const infoEl  = document.getElementById('info')!;

const data   = buildSceneData();
const viewer = new Viewer(canvas);

// projectionMatrix[2][2] and [3][2] — constants for near=0.5, far=500
const proj   = viewer.camera.projectionMatrix.elements;
const nodeRend  = new NodeRenderer(viewer.scene, data, proj[10], proj[14]);
const edgeRend  = new EdgeRenderer(viewer.scene, data);
const selection = new Selection();
const animator  = new AlphaAnimator(
  NODES.length,
  NODES.filter(n => n.parent !== null).length,
);

function scheduleAlphas(): void {
  const nodeAlphas = selection.getAlphas(data);

  // Focused flag is set instantly so pass membership is correct even while
  // the animated alpha is mid-transition.
  const focused = new Float32Array(NODES.length);
  for (let i = 0; i < focused.length; i++) focused[i] = nodeAlphas[i] >= 1.0 ? 1.0 : 0.0;
  nodeRend.setFocused(focused);

  animator.setTargets(nodeAlphas, selection.getEdgeAlphas());

  const sel = selection.selectedId ? NODES.find(n => n.id === selection.selectedId) ?? null : null;
  infoEl.textContent = sel
    ? `Selected: ${sel.name}\nClick again or click background to deselect`
    : 'Click a node to select · Drag to orbit';
}

let downX = 0, downY = 0;
canvas.addEventListener('mousedown', e => { downX = e.clientX; downY = e.clientY; });
canvas.addEventListener('click', e => {
  const dx = e.clientX - downX, dy = e.clientY - downY;
  if (dx * dx + dy * dy > 25) return;
  const hit = pick(e, viewer.camera, data, selection.getAlphas(data));
  selection.toggle(hit);
  scheduleAlphas();
});

window.addEventListener('resize', () => {
  viewer.resize();
  nodeRend.onResize();
  edgeRend.onResize();
});

scheduleAlphas();

let prevTime = performance.now();
(function loop(): void {
  requestAnimationFrame(loop);
  const now = performance.now();
  const dt  = Math.min((now - prevTime) / 1000, 0.1);
  prevTime  = now;
  const { node, edge, changed } = animator.tick(dt);
  if (changed) {
    nodeRend.setAlphas(node);
    edgeRend.setAlphas(edge);
  }
  viewer.render();
})();
