export const ropeVertex = `#version 300 es
precision highp float;

layout(location = 0) in vec2 aTube; // x: 0 to 1 along the strand, y: angle around it

uniform mat4 uViewProjection;
uniform int uStrand;       // 0 to 4 wrap around the outside, 5 is the core
uniform float uHead;       // how far the strand has travelled, 0 to 1
uniform float uTight;      // 0 loosely wound, 1 pulled tight
uniform vec3 uPointer;     // x: place along the rope, y and z: push

out vec3 vPosition;
out vec3 vNormal;
out vec3 vTangent;
out vec2 vTube;
out float vWound;
out float vOutward;

const float HALF_LENGTH = 8.0;
const float TAU = 6.28318530718;

float windFront() { return -HALF_LENGTH - 3.4 + uHead * (HALF_LENGTH * 2.0 + 3.6); }

float woundAt(float s) { return 1.0 - smoothstep(-0.2, 3.0, s - windFront()); }

float turnAt(float s) {
  return float(uStrand) * TAU / 5.0 + s * mix(1.75, 2.3, uTight);
}

vec3 centre(float s) {
  float wound = woundAt(s);
  float turn = turnAt(s);
  bool core = uStrand == 5;
  float reach = core ? 0.0 : mix(0.56, 0.425, uTight);
  vec3 rope = vec3(s, cos(turn) * reach, sin(turn) * reach);

  // Ahead of the winding the strand floats free, each on its own slow wave.
  float seed = float(uStrand) * 1.7;
  float side = mod(float(uStrand), 2.0) < 0.5 ? 1.0 : -1.0;
  float free = max(s - windFront(), 0.0);
  vec3 loose = vec3(
    s,
    side * (0.35 + free * 0.2) + sin(s * 0.9 + seed) * 0.42,
    0.5 + sin(s * 0.62 + seed * 2.1) * 0.5 + free * 0.1
  );
  vec3 point = mix(loose, rope, wound);
  // The whole rope hangs in a gentle curve, so it never looks like a drawn line.
  point.y += sin(s * 0.42 + 0.6) * 0.16 * (1.0 - uTight * 0.5);
  float near = exp(-pow((s - uPointer.x) * 0.9, 2.0));
  point.yz += uPointer.yz * near;
  return point;
}

void main() {
  float s = (aTube.x * 2.0 - 1.0) * HALF_LENGTH;
  const float e = 0.012;
  vec3 here = centre(s);
  vec3 tangent = normalize(centre(s + e) - centre(s - e));
  float turn = turnAt(s);
  vec3 radial = vec3(0.0, cos(turn), sin(turn));
  vec3 outward = normalize(radial - tangent * dot(radial, tangent));
  vec3 across = cross(tangent, outward);

  float angle = aTube.y;
  // Each strand is itself laid from seven fine yarns.
  float ply = angle * 7.0 - s * 9.0;
  float radius = uStrand == 5 ? 0.19 : mix(0.215, 0.262, uTight);
  float tip = -HALF_LENGTH + uHead * (HALF_LENGTH * 2.0 + 0.4);
  float taper = smoothstep(0.0, 1.5, tip - s);
  float body = radius * mix(0.42, 1.0, woundAt(s)) * taper;
  body *= 1.0 + 0.045 * cos(ply);
  float slope = -0.045 * 7.0 * sin(ply);

  vec3 ring = cos(angle) * outward + sin(angle) * across;
  vec3 around = -sin(angle) * outward + cos(angle) * across;
  vPosition = here + ring * body;
  vNormal = normalize(ring - around * slope);
  vTangent = normalize(tangent + around * radius * 1.28);
  vTube = vec2(s, angle);
  vWound = woundAt(s);
  vOutward = cos(angle);
  gl_Position = uViewProjection * vec4(vPosition, 1.0);
}`;

export const ropeFragment = `#version 300 es
precision highp float;

in vec3 vPosition;
in vec3 vNormal;
in vec3 vTangent;
in vec2 vTube;
in float vWound;
in float vOutward;

uniform vec3 uEye;
uniform vec3 uColor;
uniform vec3 uShade;
uniform float uGlow;       // the strand being talked about
uniform float uTight;
uniform float uCompany;    // how many other strands are wound beside this one, 0 to 1
uniform float uTime;
uniform float uSignal;     // light travelling inside the strands, like data in a cable
uniform float uSeed;
uniform float uSweep;      // -1 when off, else place of the light along the rope

out vec4 outColor;

float hash(float n) { return fract(sin(n) * 43758.5453); }

void main() {
  vec3 view = normalize(uEye - vPosition);
  vec3 normal = normalize(vNormal);
  vec3 fibre = normalize(vTangent);

  // Hair-fine filaments. They fade out before they get thinner than a pixel.
  float lane = vTube.y * 26.0 - vTube.x * 33.0;
  float detail = 1.0 - smoothstep(0.35, 1.3, fwidth(lane));
  float cell = floor(lane / 3.14159);
  float filament = sin(lane) * detail;
  float tone = (hash(mod(cell, 97.0)) - 0.5) * detail;
  vec3 side = normalize(cross(fibre, normal));
  normal = normalize(normal + side * filament * 0.2);
  fibre = normalize(fibre + normal * tone * 0.16);

  vec3 key = normalize(vec3(-0.45, 0.78, 0.62));
  vec3 fill = normalize(vec3(0.7, 0.1, 0.55));

  // Satin: light slides along the fibre instead of sitting in one spot.
  vec3 halfKey = normalize(key + view);
  vec3 halfFill = normalize(fill + view);
  float along = dot(fibre, halfKey);
  float alongFill = dot(fibre, halfFill);
  float facingKey = smoothstep(-0.25, 0.75, dot(normal, key));
  float broad = pow(max(1.0 - along * along, 0.0), 7.0) * max(dot(normal, halfKey), 0.0);
  float tight = pow(max(1.0 - along * along, 0.0), 46.0) * pow(max(dot(normal, halfKey), 0.0), 10.0);
  float second = pow(max(1.0 - alongFill * alongFill, 0.0), 16.0) * pow(max(dot(normal, halfFill), 0.0), 5.0);

  float wrap = clamp(dot(normal, key) * 0.62 + 0.38, 0.0, 1.0);
  float rim = pow(1.0 - max(dot(normal, view), 0.0), 3.0);

  // The crease between neighbours is where a rope gets its depth.
  float crease = smoothstep(-0.35, 0.8, vOutward);
  float occlusion = mix(1.0, mix(0.2, 1.0, crease), vWound * uCompany);

  vec3 color = mix(uShade, uColor, wrap);
  color *= 0.62 + 0.42 * wrap + tone * 0.2;
  vec3 light = mix(uColor, vec3(1.0, 0.95, 0.84), 0.55);
  color += light * broad * facingKey * 0.34;
  color += light * tight * facingKey * 0.95;
  color += light * second * 0.22;
  color += uColor * rim * 0.16;
  color *= occlusion * mix(0.86, 1.08, uGlow);

  float band = uSweep < -0.5 ? 0.0 : exp(-pow((vTube.x - mix(-8.5, 8.5, uSweep)) * 0.75, 2.0));
  color += vec3(1.0, 0.86, 0.58) * band * (0.25 + broad * 0.9) * occlusion;

  float place = fract(vTube.x * 0.11 - uTime * 0.34 + uSeed * 0.37);
  float signal = exp(-pow((place - 0.5) * 17.0, 2.0)) * uSignal * vWound;
  color += vec3(1.0, 0.8, 0.42) * signal * (0.55 + 0.9 * detail * max(filament, 0.0)) * occlusion;

  color = color * (1.0 + color / 6.0) / (1.0 + color * 0.42);
  color = mix(color * 12.92, 1.055 * pow(max(color, vec3(0.0)), vec3(1.0 / 2.4)) - 0.055, step(vec3(0.0031308), color));
  outColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}`;

/** A soft shadow on an unseen wall behind the rope. */
export const shadowVertex = `#version 300 es
precision highp float;
uniform mat4 uViewProjection;
out vec2 vWall;
void main() {
  vec2 corner = vec2(gl_VertexID & 1, gl_VertexID >> 1) * 2.0 - 1.0;
  vWall = corner * vec2(9.0, 2.6);
  gl_Position = uViewProjection * vec4(vWall.x, vWall.y - 0.75, -1.5, 1.0);
}`;

export const shadowFragment = `#version 300 es
precision highp float;
in vec2 vWall;
uniform float uReach;
uniform float uWeight;
out vec4 outColor;
void main() {
  float y = vWall.y - sin(vWall.x * 0.42 + 0.6) * 0.16;
  float shade = exp(-y * y / 0.55) * uWeight * (1.0 - smoothstep(uReach - 3.0, uReach, vWall.x));
  outColor = vec4(vec3(0.34, 0.22, 0.07) * shade, shade);
}`;
