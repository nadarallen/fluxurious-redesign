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
out vec3 vBitangent;
out vec2 vLocal;
out float vBrushed;

void main() {
  vec4 worldPosition = uModel * vec4(aPosition, 1.0);
  mat3 modelRotation = mat3(uModel);
  vWorldPosition = worldPosition.xyz;
  vNormal = normalize(modelRotation * aNormal);
  vTangent = normalize(modelRotation * vec3(1.0, 0.0, 0.0));
  vBitangent = normalize(modelRotation * vec3(0.0, 1.0, 0.0));
  vLocal = aLocal;
  vBrushed = aBrushed;
  gl_Position = uViewProjection * worldPosition;
}`;

export const fragmentShader = `#version 300 es
precision highp float;

in vec3 vWorldPosition;
in vec3 vNormal;
in vec3 vTangent;
in vec3 vBitangent;
in vec2 vLocal;
in float vBrushed;

uniform vec3 uCameraPosition;
uniform int uPlate;
uniform float uGold;
uniform float uSweep;
uniform float uSweepPosition;

out vec4 outColor;

const float PI = 3.14159265359;
const vec3 GOLD_F0 = vec3(1.0, 0.78, 0.38);
const vec3 GOLD_BASE = vec3(0.72, 0.47, 0.14);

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
    vec2 grid = abs(fract((point + 1.0) * 13.0) - 0.5);
    float line = min(grid.x, grid.y);
    return 1.0 - smoothstep(0.018, 0.075, line);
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

// The room is evaluated in reflection space; roughness widens the softbox edges into a simple prefilter.
float softbox(vec3 direction, vec3 center, vec3 axisLong, vec3 axisShort, float roughness, vec2 halfSize) {
  float blur = 0.015 + roughness * 0.28;
  float along = abs(dot(direction - center, axisLong));
  float across = abs(dot(direction - center, axisShort));
  return (1.0 - smoothstep(halfSize.x, halfSize.x + blur, along)) *
         (1.0 - smoothstep(halfSize.y, halfSize.y + blur, across));
}

vec3 studioEnvironment(vec3 direction, float roughness) {
  vec3 sky = mix(vec3(0.82, 0.83, 0.84), vec3(1.0, 0.99, 0.96), smoothstep(-0.2, 0.8, direction.z));
  vec3 floorBounce = vec3(0.56, 0.42, 0.23) * (1.0 - smoothstep(-0.25, 0.04, direction.z));
  vec3 keyCenter = normalize(vec3(-0.38, -0.72, 0.58));
  vec3 fillCenter = normalize(vec3(0.62, 0.28, 0.73));
  vec3 keyLong = normalize(vec3(0.86, -0.46, 0.0));
  vec3 keyShort = normalize(cross(keyCenter, keyLong));
  vec3 fillLong = normalize(vec3(0.42, 0.9, 0.0));
  vec3 fillShort = normalize(cross(fillCenter, fillLong));
  float key = softbox(direction, keyCenter, keyLong, keyShort, roughness, vec2(0.79, 0.105));
  float fill = softbox(direction, fillCenter, fillLong, fillShort, roughness, vec2(0.64, 0.095));
  float darkStrip = smoothstep(0.985, 0.998, dot(direction, normalize(vec3(0.0, -0.96, 0.22))));
  return max(sky + floorBounce + key * vec3(4.4, 4.0, 3.4) +
    fill * vec3(2.3, 2.45, 2.65) - darkStrip * 0.48, vec3(0.015));
}

float distributionGGXAnisotropic(vec3 halfVector, vec3 normal, vec3 tangent, vec3 bitangent, float roughness, float brushed) {
  float alpha = max(0.035, roughness * roughness);
  float alphaX = alpha * mix(1.0, 2.3, brushed);
  float alphaY = alpha * mix(1.0, 0.42, brushed);
  float hT = dot(halfVector, tangent);
  float hB = dot(halfVector, bitangent);
  float hN = max(dot(halfVector, normal), 0.0);
  float distributionTerm = (hT / alphaX) * (hT / alphaX) +
                           (hB / alphaY) * (hB / alphaY) + hN * hN;
  return 1.0 / max(PI * alphaX * alphaY * distributionTerm * distributionTerm, 0.0001);
}

float geometrySchlick(float nDotDirection, float roughness) {
  float k = (roughness + 1.0) * (roughness + 1.0) / 8.0;
  return nDotDirection / max(nDotDirection * (1.0 - k) + k, 0.0001);
}

vec3 fresnelSchlick(float cosine, vec3 f0) {
  return f0 + (1.0 - f0) * pow(1.0 - clamp(cosine, 0.0, 1.0), 5.0);
}

vec3 directSoftbox(vec3 lightDirection, vec3 radiance, vec3 normal, vec3 viewDirection,
                   vec3 tangent, vec3 bitangent, vec3 baseColor, vec3 f0,
                   float metallic, float roughness, float brushed) {
  float nDotL = max(dot(normal, lightDirection), 0.0);
  float nDotV = max(dot(normal, viewDirection), 0.001);
  if (nDotL <= 0.0) return vec3(0.0);
  vec3 halfVector = normalize(lightDirection + viewDirection);
  float nDotH = max(dot(normal, halfVector), 0.0);
  float vDotH = max(dot(viewDirection, halfVector), 0.0);
  float distribution = distributionGGXAnisotropic(halfVector, normal, tangent, bitangent, roughness, brushed);
  float geometry = geometrySchlick(nDotV, roughness) * geometrySchlick(nDotL, roughness);
  vec3 fresnel = fresnelSchlick(vDotH, f0);
  vec3 specular = distribution * geometry * fresnel / max(4.0 * nDotV * nDotL, 0.001);
  vec3 diffuse = (1.0 - metallic) * baseColor / PI;
  return (diffuse + specular) * radiance * nDotL;
}

vec3 acesToneMap(vec3 color) {
  return clamp((color * (2.51 * color + 0.03)) / (color * (2.43 * color + 0.59) + 0.14), 0.0, 1.0);
}

vec3 linearToSrgb(vec3 color) {
  vec3 low = color * 12.92;
  vec3 high = 1.055 * pow(max(color, vec3(0.0)), vec3(1.0 / 2.4)) - 0.055;
  return mix(low, high, step(vec3(0.0031308), color));
}

void main() {
  vec3 normal = normalize(vNormal);
  vec3 tangent = normalize(vTangent - normal * dot(vTangent, normal));
  vec3 bitangent = normalize(cross(normal, tangent));
  float groove = 0.0;
  float roughness = mix(0.23, 0.2, uGold);

  if (vBrushed < 0.5) {
    vec2 texel = vec2(0.0025, 0.0025);
    groove = engraving(vLocal);
    float slopeX = engraving(vLocal + vec2(texel.x, 0.0)) - engraving(vLocal - vec2(texel.x, 0.0));
    float slopeY = engraving(vLocal + vec2(0.0, texel.y)) - engraving(vLocal - vec2(0.0, texel.y));
    normal = normalize(normal - tangent * slopeX * 0.12 - bitangent * slopeY * 0.12);
    roughness += groove * 0.14;
  } else {
    float brushGrain = sin(vLocal.x * 880.0 + sin(vLocal.y * 17.0) * 1.8);
    normal = normalize(normal + tangent * brushGrain * 0.002);
    roughness += 0.045 * (0.5 + 0.5 * brushGrain);
  }

  vec3 viewDirection = normalize(uCameraPosition - vWorldPosition);
  vec3 f0 = mix(vec3(0.04), GOLD_F0, uGold);
  vec3 baseColor = mix(vec3(0.965, 0.958, 0.94), GOLD_BASE, uGold);
  float metallic = uGold * 0.98;
  roughness = clamp(roughness, 0.12, 0.65);
  float nDotV = max(dot(normal, viewDirection), 0.0);
  vec3 fresnel = fresnelSchlick(nDotV, f0);
  vec3 diffuseEnvironment = studioEnvironment(normal, 1.0);
  vec3 specularEnvironment = studioEnvironment(reflect(-viewDirection, normal), roughness);
  vec3 color = diffuseEnvironment * baseColor * (1.0 - metallic) * 0.58;
  color += specularEnvironment * fresnel * (0.66 + 0.34 * (1.0 - roughness));

  vec3 keyDirection = normalize(vec3(-0.48, -0.38, 0.79));
  vec3 fillDirection = normalize(vec3(0.58, 0.36, 0.73));
  color += directSoftbox(keyDirection, vec3(0.035, 0.031, 0.026), normal, viewDirection,
    tangent, bitangent, baseColor, f0, metallic, roughness, vBrushed);
  color += directSoftbox(fillDirection, vec3(0.022, 0.024, 0.027), normal, viewDirection,
    tangent, bitangent, baseColor, f0, metallic, roughness, vBrushed);

  float sweepBand = exp(-pow((vLocal.x - uSweepPosition) * 3.4, 2.0));
  color += vec3(1.0, 0.79, 0.43) * sweepBand * uSweep * (1.0 - vBrushed) * 0.42;
  color = linearToSrgb(acesToneMap(color));
  float alpha = 1.0;
  outColor = vec4(color * alpha, alpha);
}`;
