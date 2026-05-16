# web-gl-tree

Interactive 3D file-tree visualizer built with Three.js and WebGL.

Nodes and edges are rendered via custom GLSL shaders on a single geometry pass. Clicking a node focuses the subtree — ancestors, the node itself, and all descendants fade in while the rest of the graph fades out.

## Features

- GPU-rendered nodes and edges with custom vertex/fragment shaders
- Golden-ratio spiral layout places children on a sphere around their parent
- Click to focus a subtree; click again or click the background to deselect
- Smooth alpha animation between focus states
- Files and folders are visually distinct (size, saturation)
- Orbit drag to explore the graph in 3D

## Getting started

```bash
npm install
npm run dev
```

Open `http://localhost:5173` in your browser.

## Build

```bash
npm run build
```

Output goes to `dist/`.

## Stack

- [Three.js](https://threejs.org/) — WebGL renderer and scene graph
- Custom GLSL shaders — point sprites for nodes, line segments for edges
- TypeScript + Vite

## License

MIT
