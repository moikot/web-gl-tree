export const VERT = /* glsl */`
  attribute float aSize;
  attribute vec3  aColor;
  attribute float aIsFolder;
  attribute float aAlpha;
  attribute float aFocused;
  varying   vec3  vColor;
  varying   float vIsFolder;
  varying   float vAlpha;
  varying   float vFocused;
  varying   float vMvZ;
  varying   float vRadius;
  uniform   float uPixelRatio;
  uniform   float uViewportH;

  void main() {
    vColor    = aColor;
    vIsFolder = aIsFolder;
    vAlpha    = aAlpha;
    vFocused  = aFocused;
    vec4  mv  = modelViewMatrix * vec4(position, 1.0);
    vMvZ      = mv.z;
    vRadius   = aSize;
    gl_PointSize = aSize * projectionMatrix[1][1] * uViewportH * 0.5 * uPixelRatio / -mv.z;
    gl_Position  = projectionMatrix * mv;
  }
`;

export const FRAG = /* glsl */`
  varying vec3  vColor;
  varying float vIsFolder;
  varying float vAlpha;
  varying float vFocused;
  varying float vMvZ;
  varying float vRadius;
  uniform float uPass;
  uniform float uProjA;   // projectionMatrix[2][2]
  uniform float uProjB;   // projectionMatrix[3][2]

  void main() {
    if (vAlpha <= 0.0) discard;
    // Pass membership is determined by the instant focus state, not the
    // animated alpha, so nodes don't slip into the wrong pass mid-fade.
    if (uPass > 0.5 && vFocused < 0.5) discard;
    if (uPass < 0.5 && vFocused > 0.5) discard;

    vec2  uv = gl_PointCoord - 0.5;
    float r  = dot(uv, uv);
    if (r > 0.25) discard;
    if (vIsFolder > 0.5 && r < 0.09) discard;

    // Write sphere-surface depth so large far spheres don't occlude near
    // spheres based on their center depth alone.
    float normZ  = sqrt(max(0.0, 1.0 - 4.0 * r));
    float surfZ  = vMvZ + normZ * vRadius;
    float ndcZ   = (uProjA * surfZ + uProjB) / (-surfZ);
    gl_FragDepth = 0.5 * ndcZ + 0.5;

    vec3 lit;
    if (vIsFolder > 0.5) {
      lit = vColor;
    } else {
      vec3  norm = normalize(vec3(uv.x * 2.0, uv.y * 2.0, normZ));
      vec3  ldir = normalize(vec3(0.6, 0.8, 0.8));
      float diff = max(dot(norm, ldir), 0.0);
      float spec = pow(max(dot(normalize(ldir + vec3(0,0,1)), norm), 0.0), 32.0) * 0.4;
      lit = vColor * (0.25 + diff) + vec3(spec);
    }
    gl_FragColor = vec4(lit, vAlpha);
    #include <colorspace_fragment>
  }
`;
