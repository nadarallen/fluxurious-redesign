/** Lighting shared by every metal object, so they all stand in the same room. */
export const studioGlsl = `// A photographer's room, written as light levels in reflection space. Polished metal only shows what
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
`;
