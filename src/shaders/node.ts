export const VERT = /* glsl */`
  attribute float aSize;
  attribute vec3  aColor;
  attribute float aIsFolder;
  attribute float aAlpha;
  varying   vec3  vColor;
  varying   float vIsFolder;
  varying   float vAlpha;
  uniform   float uPixelRatio;
  uniform   float uViewportH;

  void main() {
    vColor    = aColor;
    vIsFolder = aIsFolder;
    vAlpha    = aAlpha;
    vec4  mv  = modelViewMatrix * vec4(position, 1.0);
    gl_PointSize = aSize * projectionMatrix[1][1] * uViewportH * 0.5 * uPixelRatio / -mv.z;
    gl_Position  = projectionMatrix * mv;
  }
`;

export const FRAG = /* glsl */`
  varying vec3  vColor;
  varying float vIsFolder;
  varying float vAlpha;
  uniform float uPass;

  void main() {
    if (vAlpha <= 0.0) discard;
    if (uPass > 0.5 && vAlpha < 1.0) discard;
    if (uPass < 0.5 && vAlpha >= 1.0) discard;

    vec2  uv = gl_PointCoord - 0.5;
    float r  = dot(uv, uv);
    if (r > 0.25) discard;
    if (vIsFolder > 0.5 && r < 0.09) discard;

    vec3 lit;
    if (vIsFolder > 0.5) {
      lit = vColor;
    } else {
      vec3  norm = normalize(vec3(uv, sqrt(0.25 - r)));
      vec3  ldir = normalize(vec3(0.6, 0.8, 0.8));
      float diff = max(dot(norm, ldir), 0.0);
      float spec = pow(max(dot(normalize(ldir + vec3(0,0,1)), norm), 0.0), 32.0) * 0.4;
      lit = vColor * (0.25 + diff) + vec3(spec);
    }
    gl_FragColor = vec4(lit, vAlpha);
    #include <colorspace_fragment>
  }
`;
