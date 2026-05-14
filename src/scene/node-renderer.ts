import * as THREE from 'three';
import { VERT, FRAG } from '../shaders/node.js';
import { NODES } from '../tree.js';
import { SceneData } from '../layout.js';

export class NodeRenderer {
  private readonly geo: THREE.BufferGeometry;
  private readonly alphaAttr:   THREE.BufferAttribute;
  private readonly focusedAttr: THREE.BufferAttribute;
  private readonly ghostMesh:   THREE.Points;
  private readonly focusedMesh: THREE.Points;

  constructor(scene: THREE.Scene, data: SceneData, projA: number, projB: number) {
    const N = NODES.length;

    const posArr = new Float32Array(N * 3);
    const colArr = new Float32Array(N * 3);
    const sizArr = new Float32Array(N);
    const fldArr = new Float32Array(N);
    const alpArr = new Float32Array(N).fill(1.0);
    const focArr = new Float32Array(N).fill(1.0);

    for (const n of NODES) {
      const i = data.index.get(n.id)!;
      const p = data.positions.get(n.id)!;
      posArr.set([p.x, p.y, p.z], i * 3);
      colArr.set([data.colors[i].r, data.colors[i].g, data.colors[i].b], i * 3);
      sizArr[i] = data.sizes[i];
      fldArr[i] = n.isFile ? 0 : 1;
    }

    this.geo = new THREE.BufferGeometry();
    this.geo.setAttribute('position',  new THREE.BufferAttribute(posArr, 3));
    this.geo.setAttribute('aColor',    new THREE.BufferAttribute(colArr, 3));
    this.geo.setAttribute('aSize',     new THREE.BufferAttribute(sizArr, 1));
    this.geo.setAttribute('aIsFolder', new THREE.BufferAttribute(fldArr, 1));
    this.alphaAttr   = new THREE.BufferAttribute(alpArr, 1);
    this.focusedAttr = new THREE.BufferAttribute(focArr, 1);
    this.geo.setAttribute('aAlpha',   this.alphaAttr);
    this.geo.setAttribute('aFocused', this.focusedAttr);

    this.ghostMesh   = new THREE.Points(this.geo, this.makeMat(0, false, false, projA, projB));
    this.ghostMesh.renderOrder = 0;
    scene.add(this.ghostMesh);

    this.focusedMesh = new THREE.Points(this.geo, this.makeMat(1, true, true, projA, projB));
    this.focusedMesh.renderOrder = 1;
    scene.add(this.focusedMesh);
  }

  private makeMat(
    pass: number, depthWrite: boolean, depthTest: boolean,
    projA: number, projB: number,
  ): THREE.ShaderMaterial {
    return new THREE.ShaderMaterial({
      vertexShader:   VERT,
      fragmentShader: FRAG,
      uniforms: {
        uPixelRatio: { value: devicePixelRatio },
        uViewportH:  { value: window.innerHeight },
        uPass:       { value: pass },
        uProjA:      { value: projA },
        uProjB:      { value: projB },
      },
      transparent: true,
      depthWrite,
      depthTest,
    });
  }

  setAlphas(alphas: Float32Array): void {
    (this.alphaAttr.array as Float32Array).set(alphas);
    this.alphaAttr.needsUpdate = true;
  }

  // Called instantly on selection change (before animation begins) so pass
  // membership is always correct regardless of animated alpha values.
  setFocused(focused: Float32Array): void {
    (this.focusedAttr.array as Float32Array).set(focused);
    this.focusedAttr.needsUpdate = true;
  }

  onResize(): void {
    for (const mesh of [this.ghostMesh, this.focusedMesh]) {
      const mat = mesh.material as THREE.ShaderMaterial;
      mat.uniforms['uPixelRatio'].value = devicePixelRatio;
      mat.uniforms['uViewportH'].value  = window.innerHeight;
    }
  }

  dispose(): void {
    this.geo.dispose();
    (this.ghostMesh.material as THREE.ShaderMaterial).dispose();
    (this.focusedMesh.material as THREE.ShaderMaterial).dispose();
  }
}
