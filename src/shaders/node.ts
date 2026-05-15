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
  uniform float uProjA;
  uniform float uProjB;

  void main() {
    if (vAlpha <= 0.0) discard;
    if (uPass > 0.5 && vFocused < 0.5) discard;
    if (uPass < 0.5 && vFocused > 0.5) discard;

    vec2  uv = gl_PointCoord - 0.5;
    float r  = dot(uv, uv);
    if (r > 0.25) discard;

    vec3 ldir = normalize(vec3(0.6, 0.8, 0.8));
    vec3 lit;

    if (vIsFolder > 0.5) {
      // Torus impostor. Major radius R, minor radius r_t (both in uv space).
      // Outer silhouette = R+r_t = 0.5, inner hole = R-r_t = 0.2.
      float R_t  = 0.35;
      float r_t  = 0.15;
      float d    = sqrt(r);
      float dr   = d - R_t;
      if (abs(dr) > r_t) discard;

      // Front-facing tube z in uv space, then scale to view space.
      float zUV  = sqrt(r_t * r_t - dr * dr);
      vec3  norm = normalize(vec3(uv * (1.0 - R_t / max(d, 0.001)), zUV));

      float surfZ  = vMvZ + norm.z * vRadius * r_t;
      float ndcZ   = (uProjA * surfZ + uProjB) / (-surfZ);
      gl_FragDepth = 0.5 * ndcZ + 0.5;

      float diff = max(dot(norm, ldir), 0.0);
      float spec = pow(max(dot(normalize(ldir + vec3(0,0,1)), norm), 0.0), 32.0) * 0.4;
      lit = vColor * (0.25 + diff) + vec3(spec);

    } else {
      // Sphere impostor.
      float normZ  = sqrt(max(0.0, 1.0 - 4.0 * r));
      float surfZ  = vMvZ + normZ * vRadius;
      float ndcZ   = (uProjA * surfZ + uProjB) / (-surfZ);
      gl_FragDepth = 0.5 * ndcZ + 0.5;

      vec3  norm = normalize(vec3(uv.x * 2.0, uv.y * 2.0, normZ));
      float diff = max(dot(norm, ldir), 0.0);
      float spec = pow(max(dot(normalize(ldir + vec3(0,0,1)), norm), 0.0), 32.0) * 0.4;
      lit = vColor * (0.25 + diff) + vec3(spec);
    }

    gl_FragColor = vec4(lit, vAlpha);
    #include <colorspace_fragment>
  }
`;
