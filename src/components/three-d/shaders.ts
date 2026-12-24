export const vertexShader = `#version 300 es
precision highp float;

layout(location = 0) in vec3 aPosition;
layout(location = 1) in vec3 aNormal;
layout(location = 2) in vec2 aLocal;
layout(location = 3) in float aBrushed;

uniform mat4 uModel;
uniform mat4 uViewProjection;

out vec3 vWorldPosition;
out vec3 vNormal;
out vec3 vTangent;
out vec2 vLocal;
out float vBrushed;
out float vHeight;

void main() {
  vec4 worldPosition = uModel * vec4(aPosition, 1.0);
  mat3 modelRotation = mat3(uModel);
  vWorldPosition = worldPosition.xyz;
  vNormal = normalize(modelRotation * aNormal);
  vTangent = normalize(modelRotation * vec3(1.0, 0.0, 0.0));
  vLocal = aLocal;
  vBrushed = aBrushed;
  vHeight = aPosition.z;
  gl_Position = uViewProjection * worldPosition;
}`;

export const fragmentShader = `#version 300 es
precision highp float;

in vec3 vWorldPosition;
in vec3 vNormal;
in vec3 vTangent;
in vec2 vLocal;
in float vBrushed;
in float vHeight;

uniform vec3 uCameraPosition;
uniform int uPlate;
uniform float uGold;
uniform float uSweep;
uniform float uSweepPosition;
uniform float uOpacity;
uniform float uCovered;

out vec4 outColor;

// Deeper than measured gold, to match the page's gold once lit and tone mapped.
const vec3 GOLD_F0 = vec3(1.0, 0.61, 0.17);

float lineDistance(vec2 point, vec2 start, vec2 end) {
  vec2 segment = end - start;
  float amount = clamp(dot(point - start, segment) / max(dot(segment, segment), 0.00001), 0.0, 1.0);
  return length(point - (start + segment * amount));
}

float boxLine(vec2 point, vec2 center, vec2 halfSize) {
  float outside = max(abs(point.x - center.x) - halfSize.x, abs(point.y - center.y) - halfSize.y);
  return 1.0 - smoothstep(0.0, 0.018, abs(outside));
}

float engraving(vec2 point) {
  if (uPlate == 0) {
    vec2 grid = abs(fract((point + 1.0) * 7.0) - 0.5);
    float line = min(grid.x, grid.y);
    return 1.0 - smoothstep(0.02, 0.06, line);
  }
  if (uPlate == 1) {
    float blocks = boxLine(point, vec2(-0.43, 0.22), vec2(0.28, 0.19));
    blocks = max(blocks, boxLine(point, vec2(0.36, 0.22), vec2(0.31, 0.19)));
    blocks = max(blocks, boxLine(point, vec2(-0.18, -0.31), vec2(0.53, 0.11)));
    float rules = 1.0 - smoothstep(0.008, 0.022, abs(point.y - 0.015));
    rules *= 1.0 - smoothstep(0.45, 0.54, abs(point.x + 0.18));
    return max(blocks, rules * 0.8);
  }
  if (uPlate == 2) {
    float lines = 0.0;
    lines = max(lines, 1.0 - smoothstep(0.009, 0.027, lineDistance(point, vec2(-0.58, 0.31), vec2(-0.08, 0.02))));
    lines = max(lines, 1.0 - smoothstep(0.009, 0.027, lineDistance(point, vec2(-0.08, 0.02), vec2(0.48, 0.34))));
    lines = max(lines, 1.0 - smoothstep(0.009, 0.027, lineDistance(point, vec2(-0.08, 0.02), vec2(0.30, -0.33))));
    float nodes = 1.0 - smoothstep(0.045, 0.065, length(point - vec2(-0.58, 0.31)));
    nodes = max(nodes, 1.0 - smoothstep(0.045, 0.065, length(point - vec2(-0.08, 0.02))));
    nodes = max(nodes, 1.0 - smoothstep(0.045, 0.065, length(point - vec2(0.48, 0.34))));
    nodes = max(nodes, 1.0 - smoothstep(0.045, 0.065, length(point - vec2(0.30, -0.33))));
    return max(lines, nodes);
  }
  float radius = length(point - vec2(0.12, -0.02));
  return 1.0 - smoothstep(0.012, 0.03, abs(radius - 0.39));
}

// A photographer's room, written as light levels in reflection space. Polished metal only shows what
// surrounds it, so the contrast between these panels is what makes the plates read as gold.
// "side" runs left to right on screen and "up" is height. Roughness softens every edge.
float studioLight(vec3 direction, float roughness) {
  float side = dot(direction, vec3(0.8203, 0.5719, 0.0));
  float up = direction.z;
  float blur = 0.03 + roughness * 0.5;

  // Upper room: a large window whose diagonal edge crosses the top faces.
  float windowEdge = smoothstep(-0.16 - blur, 0.2 + blur, side * 0.75 + (up - 0.55) * 1.35);
  float ceiling = mix(0.52, 0.98, windowEdge);
  // A narrow second panel: the pale streak that foil shows when it is tilted.
  float streak = side * 0.85 + (up - 0.55) * 0.9;
  ceiling += 1.0 * exp(-pow((streak + 0.03) / (0.03 + blur * 0.35), 2.0));
  ceiling += 0.9 * smoothstep(0.78 - blur, 0.96, up);

  // Lower room: a pale floor, lit from the left, that the plate edges reflect.
  float floorLight = mix(1.25, 0.42, smoothstep(-0.85, 0.85, side));
  floorLight *= mix(0.62, 1.12, smoothstep(-0.85, -0.25, up));

  float room = mix(floorLight, ceiling, smoothstep(-0.05 - blur * 0.5, 0.05 + blur * 0.5, up));
  // A dark band at the horizon with a bright strip above it: the crisp line along each bevel.
  room *= 1.0 - 0.72 * exp(-pow((up + 0.04) / (0.09 + blur * 0.5), 2.0));
  room += 2.6 * exp(-pow((up - 0.24) / (0.05 + blur * 0.4), 2.0)) * smoothstep(0.75, -0.55, side);
  return room;
}

vec3 toneMap(vec3 color) {
  // Rolls off highlights per channel while keeping mid-tone gold saturated.
  return color * (1.0 + color / 5.2) / (1.0 + color * 0.86);
}

vec3 linearToSrgb(vec3 color) {
  vec3 low = color * 12.92;
  vec3 high = 1.055 * pow(max(color, vec3(0.0)), vec3(1.0 / 2.4)) - 0.055;
  return mix(low, high, step(vec3(0.0031308), color));
}

void main() {
  if (uPlate < 0) {
    // The ground plane reuses the slab's top face, scaled up, as a soft contact shadow.
    if (vBrushed > 0.5 || vNormal.z < 0.5) discard;
    vec2 edge = abs(vLocal) - vec2(0.36, 0.22);
    float away = length(max(edge, 0.0)) + min(max(edge.x, edge.y), 0.0);
    float shade = (1.0 - smoothstep(-0.12, 0.36, away)) * 0.34 * uOpacity;
    outColor = vec4(vec3(0.36, 0.23, 0.07) * shade, shade);
    return;
  }

  vec3 normal = normalize(vNormal);
  vec3 tangent = normalize(vTangent - normal * dot(vTangent, normal));
  vec3 bitangent = normalize(cross(normal, tangent));
  float groove = 0.0;
  float roughness = mix(0.34, 0.1, uGold);
  float occlusion = 1.0;

  if (vBrushed < 0.5) {
    const float texel = 0.004;
    groove = engraving(vLocal);
    float slopeX = engraving(vLocal + vec2(texel, 0.0)) - engraving(vLocal - vec2(texel, 0.0));
    float slopeY = engraving(vLocal + vec2(0.0, texel)) - engraving(vLocal - vec2(0.0, texel));
    normal = normalize(normal - tangent * slopeX * 0.3 - bitangent * slopeY * 0.3);
    roughness += groove * 0.2;
    occlusion -= groove * 0.38;
    // Plates above keep some light off the ones below.
    occlusion *= mix(1.0, 0.72, uCovered);
  } else {
    // Brushed edge: fine horizontal streaks that catch the light unevenly.
    float grain = sin(vHeight * 520.0) * 0.5 + sin(vHeight * 1270.0 + 1.7) * 0.5;
    normal = normalize(normal + vec3(0.0, 0.0, 1.0) * grain * 0.022);
    roughness += 0.12;
    occlusion *= mix(1.0, 0.8, uCovered * smoothstep(0.0, 0.08, vHeight));
  }

  vec3 viewDirection = normalize(uCameraPosition - vWorldPosition);
  float facing = max(dot(normal, viewDirection), 0.0);
  float reflected = studioLight(reflect(-viewDirection, normal), roughness);
  vec3 goldFresnel = GOLD_F0 + (vec3(1.0, 0.9, 0.68) - GOLD_F0) * pow(1.0 - facing, 5.0);
  // Bright reflections drift from saturated gold to the pale champagne of foil, never to lemon.
  goldFresnel = mix(goldFresnel, vec3(0.98, 0.8, 0.5), smoothstep(0.75, 2.2, reflected) * 0.85);
  vec3 gold = goldFresnel * reflected;

  float daylight = 0.62 + 0.3 * max(normal.z, 0.0) - 0.2 * dot(normal, vec3(0.8203, 0.5719, 0.0));
  float gloss = 0.04 + 0.5 * pow(1.0 - facing, 5.0);
  vec3 porcelain = vec3(1.0, 0.975, 0.93) * daylight * 1.5 + reflected * gloss;

  vec3 color = mix(porcelain, gold, uGold) * occlusion;
  // The finishing light passes once and leaves nothing behind.
  float band = exp(-pow((vLocal.x + vLocal.y * 0.35 - uSweepPosition) * 4.2, 2.0));
  color += vec3(1.0, 0.8, 0.44) * band * uSweep * 1.3;
  outColor = vec4(linearToSrgb(clamp(toneMap(color), 0.0, 1.0)) * uOpacity, uOpacity);
}`;
