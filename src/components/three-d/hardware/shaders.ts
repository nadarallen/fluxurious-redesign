import { studioGlsl } from "../studio";

export const hardwareVertex = `#version 300 es
precision highp float;
layout(location = 0) in vec3 aPosition;
layout(location = 1) in vec3 aNormal;
layout(location = 2) in vec2 aLocal;
layout(location = 3) in vec2 aPart; // material, order of arrival

uniform mat4 uModel;
uniform mat4 uViewProjection;
uniform float uBuild;
uniform float uDrop;

out vec3 vWorld;
out vec3 vNormal;
out vec2 vLocal;
out float vArrived;
flat out int vMaterial;

void main() {
  // Parts arrive one after another, each settling from above.
  float arrived = clamp(uBuild * 1.7 - aPart.y * 0.7, 0.0, 1.0);
  float eased = 1.0 - pow(1.0 - arrived, 3.0);
  vec4 world = uModel * vec4(aPosition, 1.0);
  world.z += (1.0 - eased) * uDrop;
  vWorld = world.xyz;
  vNormal = normalize(mat3(uModel) * aNormal);
  vLocal = aLocal;
  vArrived = arrived;
  vMaterial = int(aPart.x + 0.5);
  gl_Position = uViewProjection * world;
}`;

export const hardwareFragment = `#version 300 es
precision highp float;
in vec3 vWorld;
in vec3 vNormal;
in vec2 vLocal;
in float vArrived;
flat in int vMaterial;

uniform vec3 uEye;
uniform sampler2D uTraces;
uniform vec2 uBoard;
uniform float uTraceReveal; // copper drawn out from the processor
uniform float uSignal;      // light running along the copper, 0 off
uniform float uTime;
uniform vec4 uDrone;        // x, y, height above the board, presence
uniform float uSpin;

out vec4 outColor;

const vec3 GOLD_F0 = vec3(1.0, 0.61, 0.17);

${studioGlsl}

vec3 goldSurface(vec3 normal, vec3 view, float roughness) {
  float facing = max(dot(normal, view), 0.0);
  float light = studioLight(reflect(-view, normal), roughness);
  vec3 tint = mix(GOLD_F0, vec3(1.0, 0.9, 0.68), pow(1.0 - facing, 5.0));
  tint = mix(tint, vec3(0.98, 0.8, 0.5), smoothstep(0.75, 2.2, light) * 0.85);
  return tint * light;
}

vec3 darkSurface(vec3 base, vec3 normal, vec3 view, float roughness, float gloss) {
  float facing = max(dot(normal, view), 0.0);
  float light = studioLight(reflect(-view, normal), roughness);
  float wrap = 0.55 + 0.45 * dot(normal, normalize(vec3(-0.4, -0.3, 0.85)));
  float fresnel = gloss + (1.0 - gloss) * pow(1.0 - facing, 5.0);
  return base * wrap + vec3(1.0, 0.95, 0.88) * light * fresnel;
}

void main() {
  if (vMaterial == 4) {
    // A spinning rotor is a sheer disc with two soft streaks.
    float radius = length(vLocal) / 0.44;
    float angle = atan(vLocal.y, vLocal.x);
    float streak = pow(abs(cos(angle)), 14.0);
    float alpha = (0.1 + 0.2 * streak) * smoothstep(0.12, 0.5, radius) * (1.0 - smoothstep(0.93, 1.0, radius));
    alpha += 0.22 * smoothstep(0.9, 0.96, radius) * (1.0 - smoothstep(0.96, 1.0, radius));
    alpha *= uSpin * vArrived;
    outColor = vec4(vec3(0.84, 0.62, 0.26) * alpha, alpha);
    return;
  }

  vec3 normal = normalize(vNormal);
  vec3 view = normalize(uEye - vWorld);
  // Tight curves are blurred a little so their highlights do not break into dots.
  float curve = min(length(fwidth(normal)) * 0.55, 0.4);
  vec3 color;

  if (vMaterial == 0) {
    color = goldSurface(normal, view, 0.14 + curve);
  } else if (vMaterial == 6) {
    float grain = sin(vWorld.z * 620.0) * 0.5 + sin(vWorld.z * 1310.0 + 1.3) * 0.5;
    color = goldSurface(normalize(normal + vec3(0.0, 0.0, grain * 0.012)), view, 0.3 + curve) * 0.96;
  } else if (vMaterial == 1) {
    color = darkSurface(vec3(0.011, 0.0095, 0.008), normal, view, 0.42 + curve, 0.014);
  } else if (vMaterial == 3) {
    color = darkSurface(vec3(0.008, 0.007, 0.006), normal, view, 0.04, 0.06);
  } else if (vMaterial == 5) {
    color = vec3(1.0, 0.74, 0.3) * 2.4;
  } else {
    color = darkSurface(vec3(0.008, 0.007, 0.006), normal, view, 0.3 + curve, 0.012);
    if (normal.z > 0.6) {
      vec2 uv = vec2(vLocal.x / uBoard.x, vLocal.y / uBoard.y) * 0.5 + 0.5;
      vec3 layer = texture(uTraces, vec2(uv.x, 1.0 - uv.y)).rgb;
      float copper = smoothstep(0.35, 0.7, layer.r);
      float drawn = smoothstep(-0.02, 0.02, uTraceReveal * 1.04 - layer.g);
      vec3 plated = goldSurface(normal, view, 0.24);
      color = mix(color, plated, copper * drawn);
      color += plated * layer.r * (1.0 - copper) * 0.16;
      color = mix(color, vec3(0.62, 0.57, 0.48), layer.b * 0.85);

      // Signals: short pulses of light that leave the processor along the copper.
      float lane = fract(sin(floor(vLocal.x * 7.0) * 12.9 + floor(vLocal.y * 7.0) * 78.2) * 437.5);
      float run = fract(uTime * 0.42 + lane * 0.35);
      float pulse = exp(-pow((layer.g - run * 1.3 + 0.12) * 9.0, 2.0));
      color += vec3(1.0, 0.78, 0.36) * pulse * copper * uSignal * 2.6;

      // The drone's lamp warms the copper beneath it, and its body takes light away.
      float away = length(vWorld.xy - uDrone.xy);
      float reach = 0.42 + uDrone.z * 0.32;
      float lamp = exp(-away * away / (reach * reach)) * uDrone.w;
      color += vec3(1.0, 0.76, 0.36) * lamp * (copper * 1.1 + 0.035);
      color *= 1.0 - 0.45 * exp(-away * away / 0.5) * uDrone.w * smoothstep(1.2, 0.1, uDrone.z);
    }
  }

  float alpha = smoothstep(0.0, 0.35, vArrived);
  outColor = vec4(linearToSrgb(clamp(toneMap(color), 0.0, 1.0)) * alpha, alpha);
}`;

export const groundVertex = `#version 300 es
precision highp float;
uniform mat4 uViewProjection;
uniform vec4 uPlace; // x, y, z, turn
uniform vec2 uSize;
out vec2 vSpot;
void main() {
  vec2 corner = vec2(gl_VertexID & 1, gl_VertexID >> 1) * 2.0 - 1.0;
  vSpot = corner * (uSize + 0.5);
  float c = cos(uPlace.w);
  float s = sin(uPlace.w);
  vec2 turned = vec2(vSpot.x * c - vSpot.y * s, vSpot.x * s + vSpot.y * c);
  gl_Position = uViewProjection * vec4(turned + uPlace.xy, uPlace.z, 1.0);
}`;

export const groundFragment = `#version 300 es
precision highp float;
in vec2 vSpot;
uniform vec2 uSize;
uniform float uWeight;
out vec4 outColor;
void main() {
  vec2 edge = abs(vSpot) - uSize + 0.25;
  float away = length(max(edge, 0.0)) + min(max(edge.x, edge.y), 0.0);
  float shade = (1.0 - smoothstep(-0.3, 0.5, away)) * uWeight;
  outColor = vec4(vec3(0.3, 0.19, 0.06) * shade, shade);
}`;
