import { studioGlsl } from "../studio";

/** Gold dust that gathers into interface pieces and makes way for the pointer. */
export const dustVertex = `#version 300 es
precision highp float;
layout(location = 0) in vec4 aPlace; // x, z, layer, group
layout(location = 1) in vec4 aGrain; // order, seed, brightness, size

uniform mat4 uGroups[5];
uniform mat4 uScene;
uniform mat4 uViewProjection;
uniform float uGather;
uniform float uTime;
uniform float uEnergy;
uniform vec3 uPointer; // x, y in clip space, strength
uniform float uAspect;
uniform float uPixels; // size of one grain at distance 1
uniform vec3 uCloud;   // half size of the cloud the dust starts from

out vec4 vColor;

vec3 random3(float seed) {
  return fract(sin(vec3(seed * 91.7, seed * 47.3 + 1.7, seed * 173.1 + 4.1)) * vec3(43758.5, 22578.1, 19642.3));
}

void main() {
  int group = int(aPlace.w + 0.5);
  float seed = aGrain.y;
  vec3 chance = random3(seed + aPlace.x * 0.37 + aPlace.y * 0.71);
  float arrived = clamp(uGather * 1.9 - aGrain.x * 0.6 - chance.x * 0.3, 0.0, 1.0);
  float settle = arrived * arrived * (3.0 - 2.0 * arrived);

  vec4 home = uGroups[group] * vec4(aPlace.x, -0.03 - aPlace.z * settle, aPlace.y, 1.0);
  // The dust hangs in a slow swirl, then spirals in.
  vec3 cloud = (chance * 2.0 - 1.0) * uCloud + vec3(0.0, -0.25, 1.05);
  float angle = (1.0 - settle) * (0.9 + chance.z) + uTime * 0.12 * (1.0 - settle);
  cloud.xy = mat2(cos(angle), sin(angle), -sin(angle), cos(angle)) * cloud.xy;
  vec3 world = mix((uScene * vec4(cloud, 1.0)).xyz, home.xyz, settle);
  vec3 wander = sin(uTime * (0.9 + chance * 0.8) + chance.yzx * 6.283);
  world += wander * (0.0012 + 0.055 * (1.0 - settle)) * uEnergy;

  vec4 clip = uViewProjection * vec4(world, 1.0);
  // The pointer parts the dust like breath on powder.
  vec2 away = (clip.xy / clip.w - uPointer.xy) * vec2(uAspect, 1.0);
  float push = exp(-dot(away, away) / 0.022) * uPointer.z;
  vec2 outward = away / max(length(away), 0.001) + (chance.xy - 0.5) * 1.2;
  clip.xy += outward * vec2(1.0 / uAspect, 1.0) * push * 0.13 * clip.w;
  clip.z -= push * 0.02 * clip.w;
  gl_Position = clip;

  float twinkle = 0.86 + 0.14 * sin(uTime * 2.4 + seed * 40.0);
  gl_PointSize = max(1.15, uPixels * aGrain.w * (1.0 + push * 0.6) / clip.w);
  // Bright gold against black glass, deeper gold against the white page.
  bool onGlass = group < 4;
  float glass = onGlass ? smoothstep(0.75, 1.0, settle) * (1.0 - push) : 0.0;
  vec3 color = mix(vec3(0.69, 0.47, 0.12), mix(vec3(0.72, 0.5, 0.16), vec3(1.0, 0.87, 0.55), aGrain.z), glass);
  float alpha = mix(0.55 + 0.4 * aGrain.z, 0.35 + 0.65 * aGrain.z, glass) * twinkle;
  alpha *= smoothstep(0.0, 0.12, uGather);
  vColor = vec4(color, alpha);
}`;

export const dustFragment = `#version 300 es
precision highp float;
in vec4 vColor;
out vec4 outColor;
void main() {
  float radius = length(gl_PointCoord - 0.5) * 2.0;
  float alpha = vColor.a * (1.0 - smoothstep(0.55, 1.0, radius));
  outColor = vec4(vColor.rgb * alpha, alpha);
}`;

/** The devices use the same metal and glass as the board and the drone. */
export const bodyVertex = `#version 300 es
precision highp float;
layout(location = 0) in vec3 aPosition;
layout(location = 1) in vec3 aNormal;
layout(location = 2) in vec2 aLocal;
layout(location = 3) in vec2 aPart;
uniform mat4 uModel;
uniform mat4 uViewProjection;
out vec3 vWorld;
out vec3 vNormal;
out vec3 vPlace;
flat out int vMaterial;
void main() {
  vec4 world = uModel * vec4(aPosition, 1.0);
  vWorld = world.xyz;
  vNormal = mat3(uModel) * aNormal;
  vPlace = aPosition;
  vMaterial = int(aPart.x + 0.5);
  gl_Position = uViewProjection * world;
}`;

export const bodyFragment = `#version 300 es
precision highp float;
in vec3 vWorld;
in vec3 vNormal;
in vec3 vPlace;
flat in int vMaterial;
uniform vec3 uEye;
uniform float uAlpha;
uniform float uLit; // how much of the interface has arrived
out vec4 outColor;

${studioGlsl}

vec3 gold(vec3 normal, vec3 view, float roughness) {
  float light = studioLight(reflect(-view, normal), roughness);
  vec3 tint = mix(vec3(1.0, 0.61, 0.17), vec3(1.0, 0.9, 0.68), pow(1.0 - max(dot(normal, view), 0.0), 5.0));
  return mix(tint, vec3(0.98, 0.8, 0.5), smoothstep(0.75, 2.2, light) * 0.7) * light * (0.82 - 0.2 * smoothstep(0.8, 1.0, normal.z));
}

void main() {
  vec3 normal = normalize(vNormal);
  vec3 view = normalize(uEye - vWorld);
  float curve = min(length(fwidth(normal)) * 0.55, 0.4);
  vec3 color;
  if (vMaterial == 0) color = gold(normal, view, 0.16 + curve);
  else if (vMaterial == 6) color = gold(normal, view, 0.34 + curve) * 0.95;
  else if (vMaterial == 5) color = vec3(1.0, 0.74, 0.3) * 2.0;
  else {
    float fresnel = pow(1.0 - max(dot(normal, view), 0.0), 5.0);
    float light = studioLight(reflect(-view, normal), vMaterial == 3 ? 0.05 : 0.42);
    float gloss = vMaterial == 3 ? 0.0045 : 0.0035;
    color = vec3(0.0052, 0.0045, 0.0036) + vec3(1.0, 0.95, 0.88) * light * (gloss + (0.5 - gloss) * fresnel);
    // The glass warms a little once the interface glows in front of it.
    if (vMaterial == 3) color += vec3(0.006, 0.0042, 0.0016) * uLit * (0.6 + 0.4 * vPlace.z);
    // A soft window reflection crosses the glass from the upper right.
    if (vMaterial == 3 && normal.z < 0.7) color += vec3(0.02, 0.017, 0.012) * smoothstep(-0.02, 0.02, vPlace.x * 0.8 + vPlace.z - 0.42);
  }
  outColor = vec4(linearToSrgb(clamp(toneMap(color), 0.0, 1.0)) * uAlpha, uAlpha);
}`;
