export const VERT = /* glsl */`
  attribute vec3  aStart;
  attribute vec3  aEnd;
  attribute float aIsEnd;
  attribute float aSide;
  attribute float aAlpha;

  varying float vU;
  varying float vV;
  varying float vSegLen;
  varying float vHalfW;
  varying float vAlpha;

  uniform vec2  uResolution;
  uniform float uHalfWidth;

  void main() {
    vec4 mvS = modelViewMatrix * vec4(aStart, 1.0);
    vec4 mvE = modelViewMatrix * vec4(aEnd,   1.0);
    vec4 clipS = projectionMatrix * mvS;
    vec4 clipE = projectionMatrix * mvE;
    if (clipS.w <= 0.0 || clipE.w <= 0.0) { gl_Position = vec4(0,0,2,1); return; }

    vec2 sS = (clipS.xy / clipS.w) * uResolution * 0.5;
    vec2 sE = (clipE.xy / clipE.w) * uResolution * 0.5;
    vec2 dir = sE - sS;
    float len = length(dir);
    vec2 dirN  = len > 0.001 ? dir / len : vec2(1,0);
    vec2 perpN = vec2(-dirN.y, dirN.x);

    float eyeD = mix(-mvS.z, -mvE.z, 0.5);
    float halfW = max(uHalfWidth * projectionMatrix[1][1] * uResolution.y * 0.5 / eyeD, 1.0);

    float capDir = aIsEnd > 0.5 ? 1.0 : -1.0;
    vec2  base   = aIsEnd > 0.5 ? sE : sS;
    vec2  offset = dirN * (capDir * halfW) + perpN * (aSide * halfW);

    float avgW = mix(clipS.w, clipE.w, 0.5);
    float avgZ = mix(clipS.z / clipS.w, clipE.z / clipE.w, 0.5);
    gl_Position = vec4((base + offset) / (uResolution * 0.5) * avgW, avgZ * avgW, avgW);

    vU      = aIsEnd > 0.5 ? len + halfW : -halfW;
    vV      = aSide * halfW;
    vSegLen = len;
    vHalfW  = halfW;
    vAlpha  = aAlpha;
  }
`;

export const FRAG = /* glsl */`
  varying float vU;
  varying float vV;
  varying float vSegLen;
  varying float vHalfW;
  varying float vAlpha;

  uniform vec3 uColor;

  void main() {
    if (vAlpha <= 0.0) discard;
    float cu = clamp(vU, 0.0, vSegLen);
    float d  = length(vec2(vU - cu, vV));
    float a  = 1.0 - smoothstep(max(vHalfW - 1.0, 0.0), vHalfW, d);
    if (a <= 0.0) discard;
    gl_FragColor = vec4(uColor, vAlpha * a);
    #include <colorspace_fragment>
  }
`;
