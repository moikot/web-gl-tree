import { buildSceneData } from './layout.js';
import { NODES } from './tree.js';
import { Viewer } from './scene/viewer.js';
import { NodeRenderer } from './scene/node-renderer.js';
import { EdgeRenderer } from './scene/edge-renderer.js';
import { Selection } from './interaction/selection.js';
import { pick } from './interaction/picker.js';

const canvas  = document.getElementById('canvas') as HTMLCanvasElement;
const infoEl  = document.getElementById('info')!;

const data      = buildSceneData();
const viewer    = new Viewer(canvas);
const nodeRend  = new NodeRenderer(viewer.scene, data);
const edgeRend  = new EdgeRenderer(viewer.scene, data);
const selection = new Selection();

function applyAlphas(): void {
  const alphas = selection.getAlphas(data);
  nodeRend.setAlphas(alphas);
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
  const alphas = selection.getAlphas(data);
  const hit = pick(e, viewer.camera, data, alphas);
  selection.toggle(hit);
  applyAlphas();
});

window.addEventListener('resize', () => {
  viewer.resize();
  nodeRend.onResize();
  edgeRend.onResize();
});

applyAlphas();

(function loop(): void {
  requestAnimationFrame(loop);
  viewer.render();
})();
