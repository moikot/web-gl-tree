import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

export class Viewer {
  readonly renderer: THREE.WebGLRenderer;
  readonly scene: THREE.Scene;
  readonly camera: THREE.PerspectiveCamera;
  readonly controls: OrbitControls;

  constructor(canvas: HTMLCanvasElement) {
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
    this.renderer.setPixelRatio(devicePixelRatio);
    this.renderer.setSize(this.w(), this.h(), false);

    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x0c0e12);

    this.camera = new THREE.PerspectiveCamera(60, this.w() / this.h(), 0.5, 500);
    this.camera.position.set(0, 5, 20);

    this.controls = new OrbitControls(this.camera, canvas);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.08;
  }

  private w(): number { return window.innerWidth; }
  private h(): number { return window.innerHeight; }

  resize(): void {
    this.camera.aspect = this.w() / this.h();
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(this.w(), this.h(), false);
  }

  render(): void {
    this.controls.update();
    this.renderer.render(this.scene, this.camera);
  }
}
