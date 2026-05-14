import * as THREE from 'three';
import { VERT, FRAG } from '../shaders/edge.js';
import { NODES } from '../tree.js';
import { SceneData } from '../layout.js';

const IS_END: [number, number, number, number] = [0, 0, 1, 1];
const SIDE:   [number, number, number, number] = [-1, 1, 1, -1];

export class EdgeRenderer {
  private readonly mat: THREE.ShaderMaterial;
  private readonly mesh: THREE.Mesh;

  constructor(scene: THREE.Scene, data: SceneData) {
    const segments = NODES.filter(n => n.parent);
    const ES = segments.length;
    const EV = ES * 4;

    const ePos   = new Float32Array(EV * 3);
    const eStart = new Float32Array(EV * 3);
    const eEnd   = new Float32Array(EV * 3);
    const eIsEnd = new Float32Array(EV);
    const eSide  = new Float32Array(EV);
    const eIdx   = new Uint32Array(ES * 6);

    for (let i = 0; i < ES; i++) {
      const n = segments[i];
      const a = data.positions.get(n.parent!)!;
      const b = data.positions.get(n.id)!;
      for (let j = 0; j < 4; j++) {
        const v = i * 4 + j;
        eStart.set([a.x, a.y, a.z], v * 3);
        eEnd.set([b.x, b.y, b.z], v * 3);
        eIsEnd[v] = IS_END[j];
        eSide[v]  = SIDE[j];
      }
      const ii = i * 6, base = i * 4;
      eIdx.set([base, base + 2, base + 1, base, base + 3, base + 2], ii);
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(ePos, 3));
    geo.setAttribute('aStart',   new THREE.BufferAttribute(eStart, 3));
    geo.setAttribute('aEnd',     new THREE.BufferAttribute(eEnd, 3));
    geo.setAttribute('aIsEnd',   new THREE.BufferAttribute(eIsEnd, 1));
    geo.setAttribute('aSide',    new THREE.BufferAttribute(eSide, 1));
    geo.setIndex(new THREE.BufferAttribute(eIdx, 1));

    this.mat = new THREE.ShaderMaterial({
      vertexShader:   VERT,
      fragmentShader: FRAG,
      uniforms: {
        uResolution: { value: new THREE.Vector2(window.innerWidth, window.innerHeight) },
        uHalfWidth:  { value: 0.06 },
        uColor:      { value: new THREE.Color(0x4a6a8a) },
        uOpacity:    { value: 0.7 },
      },
      transparent: true,
      depthWrite:  false,
      depthTest:   true,
    });

    this.mesh = new THREE.Mesh(geo, this.mat);
    this.mesh.frustumCulled = false;
    this.mesh.renderOrder = 2;
    scene.add(this.mesh);
  }

  onResize(): void {
    this.mat.uniforms['uResolution'].value.set(window.innerWidth, window.innerHeight);
  }

  dispose(): void {
    this.mesh.geometry.dispose();
    this.mat.dispose();
  }
}
