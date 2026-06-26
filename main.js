const SVG_WIDTH = 1600;
const SVG_HEIGHT = 1000;

const REFERENCE_PALETTE_FAMILIES = [
  [
    ["#014cc8", "#0579e5", "#3694ed", "#5da7f2", "#71bdfc"],
    ["#0045c4", "#0365d5", "#4198ed", "#6ab6f8", "#b8effd"],
    ["#044ec6", "#0276ed", "#06adfa", "#6dd3fa", "#a0eefc"],
    ["#0173e7", "#3690ed", "#63b2f6", "#97bbf4", "#aee1fc"],
    ["#0275f3", "#0299fb", "#05bffc", "#2fcffb", "#5ed2fc"],
  ],
  [
    ["#0475fa", "#06b6fc", "#47c4fc", "#75ddfc", "#3de1c1"],
    ["#2faddd", "#5cc8db", "#97dbec", "#b6ecd5", "#8de3cd"],
    ["#07b6f6", "#3ee4c1", "#46cdf9", "#72ddfe", "#a5f0fd"],
    ["#35b1df", "#6ed5d6", "#9ae0e5", "#b6edd3", "#effbfc"],
    ["#44d7ff", "#63dcff", "#78e0ff", "#88e5ff", "#99def9"],
  ],
  [
    ["#5da372", "#93cab2", "#acd7bd", "#cce1c5", "#f6ab48"],
    ["#3de1c1", "#8de3cd", "#b6ecd5", "#cce1c5", "#f7cc90"],
    ["#7abba0", "#a1d2b9", "#caddc9", "#e7edea", "#f2f7f9"],
  ],
  [
    ["#333ad7", "#444eea", "#586ff5", "#d4d7fd", "#635de3"],
    ["#596aed", "#635de3", "#a0c0f2", "#c5bfde", "#f7cc90"],
    ["#353bd9", "#4851ed", "#5b72f8", "#99a6fe", "#e0e1fe"],
    ["#407cce", "#4b92e2", "#69a3e8", "#92b2eb", "#bfd0f5"],
  ],
  [
    ["#e45a45", "#f07b6d", "#f3968e", "#efb3b1", "#a0cdee"],
    ["#f48636", "#f48c6a", "#f49aa1", "#f292a9", "#a0cdee"],
    ["#e65c48", "#f37d6e", "#f4948c", "#afceea", "#f3afac"],
    ["#f78b31", "#f78666", "#f4a1a7", "#f8c5be", "#f4edf1"],
  ],
  [
    ["#fb943d", "#fba657", "#fbc073", "#fbd397", "#f6ab48"],
    ["#f0a182", "#f1b9ad", "#f2d3c7", "#efbec5", "#f6ab48"],
    ["#fd8434", "#fdaa38", "#fd964a", "#fdb86b", "#fdd598"],
    ["#f6a75b", "#f3b6a9", "#f5d3c7", "#f3ddd8", "#f3e8e6"],
  ],
  [
    ["#82d6f9", "#9ed0fc", "#acdbfe", "#bbdefb", "#f4e8e1"],
    ["#58aaea", "#8dcaf6", "#cfc6e2", "#b6e6fd", "#d1e4f9"],
    ["#62b7fd", "#88cefc", "#ccc5df", "#afdafd", "#f0caa8"],
  ],
  [
    ["#9d6508", "#e09a22", "#f8bd4d", "#f8dd91", "#f7f0d2"],
    ["#b37509", "#eba82c", "#ffd36d", "#ffe6a7", "#9ed8ef"],
    ["#d18a16", "#f1a73c", "#f5bd6c", "#f2d3a5", "#f1efe4"],
  ],
  [
    ["#166a53", "#2ba987", "#7cd2ad", "#b6e7cb", "#f4c46f"],
    ["#0c7d6e", "#28c3a8", "#72dfc6", "#b6ecd5", "#8cc7f2"],
    ["#2f8c5f", "#69c58f", "#a6dba9", "#d9edc7", "#f2d16b"],
  ],
  [
    ["#a51f32", "#e45152", "#f27d74", "#f4b3a7", "#9fd1ef"],
    ["#c73643", "#f05c57", "#f68b7f", "#f7c2bc", "#b7d7f2"],
    ["#e14c4a", "#f56d62", "#f79b84", "#f4d0bc", "#94cde9"],
  ],
  [
    ["#7f238f", "#be45b3", "#e476bd", "#f0b5d1", "#89c8f2"],
    ["#9b2879", "#d94aa0", "#f184b9", "#f6bfd2", "#f6d29b"],
    ["#6130bd", "#915de5", "#c08bf3", "#dfc5f8", "#a5d5f6"],
  ],
];

const EXTRACTED_REFERENCE_PALETTES = [
  ["#0149C7", "#046EDD", "#128BEF", "#4A9DF0", "#6EB9FA"],
  ["#F27657", "#F7912E", "#F69C82", "#F2A4B8", "#F3EDF1"],
  ["#37B1DC", "#78DEC8", "#8DD8ED", "#B3EBD6", "#EFFBFC"],
  ["#016FFB", "#017BFD", "#0296FD", "#06B6FD", "#48C5FD"],
  ["#353BD9", "#4851EC", "#5C72F8", "#9BA7FE", "#DFE0FE"],
  ["#2BAEF8", "#61BCFE", "#7FBDFF", "#77D1FF", "#B6EEFF"],
  ["#61A576", "#86C4AE", "#A9D6BC", "#CDDDCB", "#EFF5F9"],
  ["#077FF9", "#4AA0F3", "#73BAF8", "#8EC9FC", "#B0D9FC"],
  ["#45D7FF", "#67DCFF", "#82E3FF", "#97E4FF", "#97CDEA"],
  ["#0177E2", "#0293FC", "#38A0F8", "#68B0F6", "#92C6F8"],
  ["#82D6F9", "#A2D3FD", "#B8DEFC", "#E9CAB8", "#5B5C5C"],
  ["#407DCE", "#4B92E2", "#66A2E8", "#90B0EB", "#BECFF5"],
  ["#53A7E8", "#79BFF3", "#9AD1F8", "#CFC9E5", "#BBE8FD"],
  ["#07B6F6", "#40CCF9", "#3FE4C1", "#6CD9FD", "#8FECFE"],
  ["#2BA8E0", "#63BAF7", "#88D1FC", "#ADE1FC", "#C6E9FC"],
  ["#E65C48", "#F27E70", "#F59C94", "#ECBABB", "#A7CCEB"],
  ["#1C89FF", "#25A3FF", "#49B9FF", "#73CAFF", "#ABDFFE"],
  ["#2E98EC", "#37B1F7", "#64C3F8", "#8CD6F9", "#B8E5FA"],
  ["#01C6F6", "#31CDFD", "#53D0F7", "#72DCFE", "#A3EAFD"],
  ["#0375E7", "#459DF1", "#8CB7F4", "#B5D8F8", "#A3E8FF"],
  ["#0747B2", "#0462E2", "#0380F4", "#08B0FB", "#6ACEF9"],
  ["#026CED", "#0183FA", "#02A8FC", "#0CC6FC", "#40D0FB"],
  ["#F1A390", "#F7A94E", "#F4BEB0", "#F4D5CB", "#F3E1DE"],
  ["#1D92FF", "#23A4FF", "#46B7FE", "#76CCFE", "#B0E1FE"],
  ["#FD8133", "#FD9540", "#FDA95B", "#FDC477", "#FCD79D"],
  ["#015BD8", "#0785F1", "#39A3FC", "#5DBEFE", "#81D1FE"],
  ["#58ADF4", "#86CCFC", "#AFDAFD", "#C6C1DD", "#F0C9AA"],
];

const COMPOSITIONS = ["drift", "horizon", "veil", "column", "crosswash", "cloudbank", "orbit"];

const state = {
  seed: "",
  palette: [...REFERENCE_PALETTE_FAMILIES[0][0]],
  layers: 10,
  spread: 72,
  softness: 64,
  grain: true,
  svg: "",
  css: "",
};

const elements = {
  preview: document.querySelector("[data-svg-preview]"),
  seedInput: document.querySelector("[data-seed-input]"),
  seedLabel: document.querySelector("[data-seed-label]"),
  layerLabel: document.querySelector("[data-layer-label]"),
  layersInput: document.querySelector("[data-layers-input]"),
  layersValue: document.querySelector("[data-layers-value]"),
  spreadInput: document.querySelector("[data-spread-input]"),
  spreadValue: document.querySelector("[data-spread-value]"),
  softnessInput: document.querySelector("[data-softness-input]"),
  softnessValue: document.querySelector("[data-softness-value]"),
  grainInput: document.querySelector("[data-grain-input]"),
  paletteGrid: document.querySelector("[data-palette-grid]"),
  codeOutput: document.querySelector("[data-code-output]"),
  toast: document.querySelector("[data-toast]"),
};

let toastTimer;
let seedInputTimer;

function randomSeed() {
  const left = Math.random().toString(36).slice(2, 7);
  const right = Date.now().toString(36).slice(-4);
  return `${left}-${right}`;
}

function hashString(value) {
  let hash = 2166136261;
  for (let index = 0; index < value.length; index += 1) {
    hash ^= value.charCodeAt(index);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

function mulberry32(seed) {
  return function nextRandom() {
    let value = (seed += 0x6d2b79f5);
    value = Math.imul(value ^ (value >>> 15), value | 1);
    value ^= value + Math.imul(value ^ (value >>> 7), value | 61);
    return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
  };
}

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

function lerp(a, b, amount) {
  return a + (b - a) * amount;
}

function smoothstep(edgeStart, edgeEnd, value) {
  const amount = clamp((value - edgeStart) / (edgeEnd - edgeStart), 0, 1);
  return amount * amount * (3 - 2 * amount);
}

function smootherstep(edgeStart, edgeEnd, value) {
  const amount = clamp((value - edgeStart) / (edgeEnd - edgeStart), 0, 1);
  return amount * amount * amount * (amount * (amount * 6 - 15) + 10);
}

function angleDistance(first, second) {
  return Math.abs(Math.atan2(Math.sin(first - second), Math.cos(first - second)));
}

function randBetween(random, min, max) {
  return lerp(min, max, random());
}

function randomInteger(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function pick(random, items) {
  return items[Math.floor(random() * items.length) % items.length];
}

function normalizeHex(value) {
  if (!/^#[0-9a-f]{6}$/i.test(value)) {
    return "#11151f";
  }
  return value.toLowerCase();
}

function parseHexInput(value) {
  const cleaned = value.trim().replace(/^#/, "");
  if (!/^[0-9a-f]{6}$/i.test(cleaned)) {
    return null;
  }
  return `#${cleaned.toLowerCase()}`;
}

function hexToRgb(hex) {
  const clean = normalizeHex(hex).slice(1);
  return {
    r: parseInt(clean.slice(0, 2), 16),
    g: parseInt(clean.slice(2, 4), 16),
    b: parseInt(clean.slice(4, 6), 16),
  };
}

function rgbToHex({ r, g, b }) {
  return `#${[r, g, b]
    .map((channel) => clamp(Math.round(channel), 0, 255).toString(16).padStart(2, "0"))
    .join("")}`;
}

function rgbToHsl(hex) {
  const { r, g, b } = hexToRgb(hex);
  const red = r / 255;
  const green = g / 255;
  const blue = b / 255;
  const max = Math.max(red, green, blue);
  const min = Math.min(red, green, blue);
  const delta = max - min;
  const lightness = (max + min) / 2;

  if (delta === 0) {
    return { hue: 0, saturation: 0, lightness };
  }

  let hue;
  if (max === red) {
    hue = ((green - blue) / delta) % 6;
  } else if (max === green) {
    hue = (blue - red) / delta + 2;
  } else {
    hue = (red - green) / delta + 4;
  }

  return {
    hue: (hue * 60 + 360) % 360,
    saturation: delta / (1 - Math.abs(2 * lightness - 1)),
    lightness,
  };
}

function hslToHex({ hue, saturation, lightness }) {
  const normalizedHue = ((hue % 360) + 360) % 360;
  const chroma = (1 - Math.abs(2 * lightness - 1)) * saturation;
  const segment = normalizedHue / 60;
  const secondary = chroma * (1 - Math.abs((segment % 2) - 1));
  const match = lightness - chroma / 2;
  let rgb;

  if (segment < 1) rgb = [chroma, secondary, 0];
  else if (segment < 2) rgb = [secondary, chroma, 0];
  else if (segment < 3) rgb = [0, chroma, secondary];
  else if (segment < 4) rgb = [0, secondary, chroma];
  else if (segment < 5) rgb = [secondary, 0, chroma];
  else rgb = [chroma, 0, secondary];

  return rgbToHex({
    r: (rgb[0] + match) * 255,
    g: (rgb[1] + match) * 255,
    b: (rgb[2] + match) * 255,
  });
}

function createContinuousReferencePalette(random) {
  // Keep yellow in the gold range and green in the mint range. Low-value yellow-green
  // mixes into olive too easily once the volumetric shadow layers are applied.
  const hueAnchors = [0, 16, 28, 36, 150, 168, 186, 202, 218, 236, 258, 282, 306, 326, 342];
  const hue = pick(random, hueAnchors) + randBetween(random, -11, 11);
  const normalizedHue = ((hue % 360) + 360) % 360;
  const isGoldRange = normalizedHue >= 24 && normalizedHue <= 52;
  const isWarmRange = normalizedHue >= 14 && normalizedHue <= 58;
  const isMintRange = normalizedHue >= 132 && normalizedHue <= 184;
  const accentMode = random();
  const accentOffset = isGoldRange
    ? pick(random, [-1, 1]) * randBetween(random, accentMode < 0.72 ? 128 : 164, accentMode < 0.72 ? 172 : 208)
    : accentMode < 0.52
      ? pick(random, [-1, 1]) * randBetween(random, 24, 58)
      : accentMode < 0.84
        ? pick(random, [-1, 1]) * randBetween(random, 92, 142)
        : pick(random, [-1, 1]) * randBetween(random, 158, 198);
  const isDistantAccent = Math.abs(accentOffset) > 150;
  const drift = () => randBetween(random, -10, 10);

  return [
    hslToHex({ hue: hue + drift() * (isGoldRange ? 0.45 : 1), saturation: randBetween(random, isWarmRange ? 0.72 : isMintRange ? 0.38 : 0.62, isMintRange ? 0.66 : 0.9), lightness: randBetween(random, isGoldRange ? 0.46 : isWarmRange ? 0.39 : isMintRange ? 0.34 : 0.24, isGoldRange ? 0.6 : isWarmRange ? 0.54 : isMintRange ? 0.48 : 0.39) }),
    hslToHex({ hue: hue + drift(), saturation: randBetween(random, isMintRange ? 0.4 : 0.58, isMintRange ? 0.68 : 0.86), lightness: randBetween(random, isMintRange ? 0.48 : 0.42, isMintRange ? 0.64 : 0.58) }),
    hslToHex({ hue: hue + drift() * 1.5, saturation: randBetween(random, isMintRange ? 0.34 : 0.48, isMintRange ? 0.68 : 0.8), lightness: randBetween(random, 0.6, isMintRange ? 0.78 : 0.76) }),
    hslToHex({ hue: hue + drift() * 2, saturation: randBetween(random, isMintRange ? 0.18 : 0.28, isMintRange ? 0.56 : 0.7), lightness: randBetween(random, 0.72, 0.88) }),
    hslToHex({ hue: hue + accentOffset + drift(), saturation: randBetween(random, isDistantAccent ? 0.24 : 0.42, isDistantAccent ? 0.54 : 0.82), lightness: randBetween(random, isDistantAccent ? 0.68 : 0.56, isDistantAccent ? 0.86 : 0.8) }),
  ];
}

function createReferencePalette(random) {
  if (random() < 0.24) {
    return createContinuousReferencePalette(random);
  }

  const source = random() < 0.52
    ? [...pick(random, EXTRACTED_REFERENCE_PALETTES)]
    : [...pick(random, pick(random, REFERENCE_PALETTE_FAMILIES))];
  if (random() < 0.36) {
    const accentSource = random() < 0.6
      ? pick(random, EXTRACTED_REFERENCE_PALETTES)
      : pick(random, pick(random, REFERENCE_PALETTE_FAMILIES));
    source[4] = pick(random, accentSource.slice(2));
  }

  const hueShift = randBetween(random, -9, 9);
  const saturationShift = randBetween(random, -0.045, 0.055);
  const lightnessShift = randBetween(random, -0.03, 0.035);
  const roleFactors = [0.52, 0.66, 0.8, 0.58, 0.62];

  return source.map((color, index) => {
    const { hue, saturation, lightness } = rgbToHsl(color);
    const normalizedHue = ((hue % 360) + 360) % 360;
    const isSunnyRole = normalizedHue >= 18 && normalizedHue <= 88;
    const isCoralRole = normalizedHue <= 16 || normalizedHue >= 340;
    const warmRole = isSunnyRole || isCoralRole;
    const factor = roleFactors[index] ?? 0.6;
    const depthOffset = index === 0
      ? randBetween(random, warmRole ? -0.018 : 0.06, warmRole ? 0.032 : 0.13)
      : 0;
    return hslToHex({
      hue: hue + hueShift + randBetween(random, -5, 5) * factor,
      saturation: clamp(
        saturation + saturationShift + randBetween(random, -0.05, 0.05) * factor,
        index === 0 ? (warmRole ? 0.62 : 0.52) : 0.24,
        0.96,
      ),
      lightness: clamp(
        lightness + lightnessShift + randBetween(random, -0.04, 0.04) * factor - depthOffset,
        index === 0 && isSunnyRole ? 0.34 : index === 0 && isCoralRole ? 0.28 : 0.16,
        index === 0 ? (isSunnyRole ? 0.52 : isCoralRole ? 0.46 : 0.36) : 0.9,
      ),
    });
  });
}

function mixColors(first, second, amount) {
  const a = hexToRgb(first);
  const b = hexToRgb(second);
  return rgbToHex({
    r: lerp(a.r, b.r, amount),
    g: lerp(a.g, b.g, amount),
    b: lerp(a.b, b.b, amount),
  });
}

function adjustColor(hex, lightnessOffset, saturationOffset = 0) {
  const { hue, saturation, lightness } = rgbToHsl(hex);
  return hslToHex({
    hue,
    saturation: clamp(saturation + saturationOffset, 0, 0.96),
    lightness: clamp(lightness + lightnessOffset, 0.06, 0.94),
  });
}

function colorWithOpacity(hex, opacity) {
  const { r, g, b } = hexToRgb(hex);
  return `rgba(${r}, ${g}, ${b}, ${clamp(opacity, 0, 1).toFixed(3)})`;
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

const RASTER_WIDTH = 1280;
const RASTER_HEIGHT = 800;

function srgbToLinear(channel) {
  const value = channel / 255;
  return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
}

function linearToSrgb(value) {
  const clamped = clamp(value, 0, 1);
  return Math.round((clamped <= 0.0031308 ? clamped * 12.92 : 1.055 * clamped ** (1 / 2.4) - 0.055) * 255);
}

function toLinearColor(hex) {
  const { r, g, b } = hexToRgb(hex);
  return [srgbToLinear(r), srgbToLinear(g), srgbToLinear(b)];
}

function linearColorToHsl(color) {
  const red = linearToSrgb(color[0]) / 255;
  const green = linearToSrgb(color[1]) / 255;
  const blue = linearToSrgb(color[2]) / 255;
  const maximum = Math.max(red, green, blue);
  const minimum = Math.min(red, green, blue);
  const delta = maximum - minimum;
  const lightness = (maximum + minimum) / 2;

  if (delta === 0) {
    return { hue: 0, saturation: 0, lightness };
  }

  let hue;
  if (maximum === red) hue = ((green - blue) / delta) % 6;
  else if (maximum === green) hue = (blue - red) / delta + 2;
  else hue = (red - green) / delta + 4;

  return {
    hue: (hue * 60 + 360) % 360,
    saturation: delta / (1 - Math.abs(2 * lightness - 1)),
    lightness,
  };
}

function hslToLinearColor({ hue, saturation, lightness }) {
  const chroma = (1 - Math.abs(2 * lightness - 1)) * saturation;
  const segment = ((hue % 360) + 360) % 360 / 60;
  const secondary = chroma * (1 - Math.abs((segment % 2) - 1));
  const match = lightness - chroma / 2;
  let rgb;

  if (segment < 1) rgb = [chroma, secondary, 0];
  else if (segment < 2) rgb = [secondary, chroma, 0];
  else if (segment < 3) rgb = [0, chroma, secondary];
  else if (segment < 4) rgb = [0, secondary, chroma];
  else if (segment < 5) rgb = [secondary, 0, chroma];
  else rgb = [chroma, 0, secondary];

  return [
    srgbToLinear((rgb[0] + match) * 255),
    srgbToLinear((rgb[1] + match) * 255),
    srgbToLinear((rgb[2] + match) * 255),
  ];
}

function interpolateHue(first, second, amount) {
  const delta = ((second - first + 540) % 360) - 180;
  return (first + delta * amount + 360) % 360;
}

function hueDistance(first, second) {
  return Math.abs(((second - first + 540) % 360) - 180);
}

function mixLinearColors(first, second, amount) {
  return [
    lerp(first[0], second[0], amount),
    lerp(first[1], second[1], amount),
    lerp(first[2], second[2], amount),
  ];
}

function screenLinearAmount(color, amount) {
  const clamped = clamp(amount, 0, 1);
  return [
    1 - (1 - color[0]) * (1 - clamped),
    1 - (1 - color[1]) * (1 - clamped),
    1 - (1 - color[2]) * (1 - clamped),
  ];
}

function polishLinearColor(color, generated) {
  const hsl = linearColorToHsl(color);
  let saturation = hsl.saturation;
  let lightness = hsl.lightness;
  const isCoral = hsl.hue <= 16 || hsl.hue >= 340;
  const isWarm = hsl.hue >= 14 && hsl.hue <= 86;
  const isCool = hsl.hue >= 165 && hsl.hue <= 262;
  const isPastelRange = lightness > 0.34 && lightness < 0.78;

  if (isWarm && lightness < 0.44) {
    lightness = lerp(lightness, 0.38, 0.28);
    saturation = Math.max(saturation, 0.64);
  }

  if (isCoral && lightness > 0.24 && lightness < 0.78) {
    saturation = lerp(saturation, Math.max(saturation, 0.58), 0.5);
    lightness = lerp(lightness, clamp(lightness, 0.38, 0.72), 0.34);
  }

  if (isPastelRange && saturation < 0.22) {
    saturation = lerp(saturation, 0.34, generated.accentContrast > 70 ? 0.5 : 0.34);
    lightness = lerp(lightness, 0.66, 0.12);
  }

  if (isCool && lightness > 0.22 && lightness < 0.72 && saturation < 0.54) {
    saturation = lerp(saturation, 0.58, 0.34);
  }

  if (generated.composition === "orbit" && saturation < 0.3) {
    saturation = lerp(saturation, 0.42, 0.28);
  }

  if (lightness > 0.2 && lightness < 0.86) {
    const saturatedTarget = clamp(saturation * 1.26 + 0.06, 0.2, 0.92);
    saturation = lerp(saturation, saturatedTarget, generated.accentContrast > 70 ? 0.36 : 0.3);
  }

  const contrast = generated.composition === "horizon" || generated.composition === "crosswash"
    ? 1.34
    : generated.composition === "orbit"
      ? 1.24
      : 1.28;
  lightness = 0.52 + (lightness - 0.52) * contrast;

  return hslToLinearColor({
    hue: hsl.hue,
    saturation: clamp(saturation, 0.16, 0.88),
    lightness: clamp(lightness, 0.16, 0.92),
  });
}

function createArcGeometry(random, spreadScale) {
  const corner = pick(random, [
    { x: [-0.34, 0.2], y: [-1.2, -0.42] },
    { x: [-0.62, -0.08], y: [0.86, 1.38] },
    { x: [0.8, 1.32], y: [-0.92, -0.26] },
    { x: [0.92, 1.42], y: [0.7, 1.22] },
  ]);
  return {
    cx: randBetween(random, corner.x[0], corner.x[1]),
    cy: randBetween(random, corner.y[0], corner.y[1]),
    rx: randBetween(random, 0.78, 1.04) * spreadScale,
    ry: randBetween(random, 0.82, 1.1) * spreadScale,
    radius: randBetween(random, 1.34, 1.76),
    width: randBetween(random, 0.34, 0.52) * spreadScale,
  };
}

function localizedRibbonProps(random, minReach = 0.82, maxReach = 1.22) {
  return {
    focus: randBetween(random, -0.18, 0.18),
    reach: randBetween(random, minReach, maxReach),
    eddy: randBetween(random, 0.004, 0.014),
    widthJitter: randBetween(random, 0.02, 0.1),
  };
}

function createBaseFields(composition, variant, random, deep, core, light, spreadScale) {
  const blob = (color, cx, cy, rx, ry, angle, strength) => ({
    kind: "blob",
    color,
    cx,
    cy,
    rx: rx * spreadScale,
    ry: ry * spreadScale,
    angle,
    strength,
    mode: "normal",
  });

  if (composition === "drift") {
    const polarity = variant === 1 ? -1 : 1;
    return [
      blob(deep, randBetween(random, 0.02, 0.32), randBetween(random, 0.48, 0.84), 0.98, 0.62, polarity * randBetween(random, -0.74, -0.34), randBetween(random, 0.52, 0.72)),
      blob(core, randBetween(random, 0.4, 0.78), randBetween(random, 0.14, 0.56), 0.88, 0.64, polarity * randBetween(random, -0.68, -0.22), randBetween(random, 0.4, 0.58)),
      blob(light, randBetween(random, 0.66, 1.02), randBetween(random, 0.3, 0.76), 0.58, 0.64, polarity * randBetween(random, -0.52, -0.12), randBetween(random, 0.26, 0.44)),
    ];
  }

  if (composition === "horizon") {
    return [
      blob(deep, randBetween(random, 0.08, 0.36), randBetween(random, 0.58, 0.82), 0.92, 0.38, randBetween(random, -0.22, 0.22), randBetween(random, 0.58, 0.78)),
      blob(core, randBetween(random, 0.48, 0.78), randBetween(random, 0.24, 0.46), 0.86, 0.3, randBetween(random, -0.18, 0.18), randBetween(random, 0.38, 0.58)),
      blob(light, randBetween(random, 0.58, 0.9), randBetween(random, -0.08, 0.18), 0.62, 0.24, randBetween(random, -0.3, 0.3), randBetween(random, 0.32, 0.5)),
    ];
  }

  if (composition === "veil") {
    return [
      blob(deep, randBetween(random, -0.08, 0.2), randBetween(random, 0.1, 0.38), 0.7, 0.5, randBetween(random, -0.72, -0.36), randBetween(random, 0.58, 0.8)),
      blob(core, randBetween(random, 0.6, 0.92), randBetween(random, 0.62, 0.94), 0.86, 0.34, randBetween(random, -0.86, -0.44), randBetween(random, 0.42, 0.62)),
      blob(light, randBetween(random, 0.48, 0.72), randBetween(random, 0.24, 0.54), 0.3, 0.74, randBetween(random, -0.45, 0.45), randBetween(random, 0.34, 0.54)),
    ];
  }

  if (composition === "column") {
    return [
      blob(deep, randBetween(random, 0.04, 0.28), randBetween(random, 0.36, 0.66), 0.32, 0.92, randBetween(random, -0.2, 0.2), randBetween(random, 0.62, 0.84)),
      blob(core, randBetween(random, 0.56, 0.86), randBetween(random, 0.32, 0.68), 0.38, 0.86, randBetween(random, -0.18, 0.18), randBetween(random, 0.4, 0.62)),
      blob(light, randBetween(random, 0.76, 1.04), randBetween(random, 0.04, 0.3), 0.32, 0.5, randBetween(random, -0.38, 0.38), randBetween(random, 0.3, 0.48)),
    ];
  }

  if (composition === "crosswash") {
    if (variant === 1) {
      return [
        blob(deep, randBetween(random, 0.56, 0.88), randBetween(random, 0.48, 0.82), 0.74, 0.56, randBetween(random, -0.34, 0.16), randBetween(random, 0.62, 0.84)),
        blob(core, randBetween(random, 0.04, 0.34), randBetween(random, 0.04, 0.34), 0.68, 0.44, randBetween(random, -0.66, -0.24), randBetween(random, 0.4, 0.62)),
        blob(light, randBetween(random, 0.04, 0.3), randBetween(random, 0.58, 0.9), 0.48, 0.4, randBetween(random, -0.38, 0.38), randBetween(random, 0.34, 0.56)),
      ];
    }

    if (variant === 2) {
      return [
        blob(deep, randBetween(random, 0.24, 0.56), randBetween(random, 0.04, 0.34), 0.5, 0.78, randBetween(random, -0.2, 0.2), randBetween(random, 0.62, 0.84)),
        blob(core, randBetween(random, 0.7, 1.0), randBetween(random, 0.42, 0.78), 0.72, 0.5, randBetween(random, -0.72, -0.3), randBetween(random, 0.42, 0.62)),
        blob(light, randBetween(random, -0.06, 0.22), randBetween(random, 0.3, 0.64), 0.4, 0.68, randBetween(random, -0.3, 0.3), randBetween(random, 0.34, 0.54)),
      ];
    }

    return [
      blob(deep, randBetween(random, 0.16, 0.46), randBetween(random, 0.62, 0.9), 0.88, 0.34, randBetween(random, -0.92, -0.48), randBetween(random, 0.62, 0.84)),
      blob(core, randBetween(random, 0.58, 0.92), randBetween(random, 0.04, 0.34), 0.68, 0.42, randBetween(random, -0.76, -0.28), randBetween(random, 0.4, 0.6)),
      blob(light, randBetween(random, -0.06, 0.24), randBetween(random, 0.36, 0.7), 0.42, 0.66, randBetween(random, -0.32, 0.32), randBetween(random, 0.32, 0.54)),
    ];
  }

  if (composition === "cloudbank") {
    return [
      blob(deep, randBetween(random, 0.08, 0.36), randBetween(random, 0.04, 0.32), 0.78, 0.46, randBetween(random, -0.38, 0.38), randBetween(random, 0.5, 0.72)),
      blob(core, randBetween(random, 0.62, 0.96), randBetween(random, 0.52, 0.86), 0.72, 0.52, randBetween(random, -0.4, 0.4), randBetween(random, 0.42, 0.62)),
      blob(light, randBetween(random, 0.38, 0.66), randBetween(random, 0.34, 0.62), 0.46, 0.38, randBetween(random, -0.58, 0.58), randBetween(random, 0.36, 0.54)),
    ];
  }

  if (composition === "orbit") {
    return [
      blob(deep, randBetween(random, -0.06, 0.22), randBetween(random, 0.62, 0.92), 0.8, 0.52, randBetween(random, -0.5, 0.5), randBetween(random, 0.48, 0.68)),
      blob(core, randBetween(random, 0.54, 0.9), randBetween(random, 0.22, 0.56), 0.74, 0.46, randBetween(random, -0.46, 0.46), randBetween(random, 0.34, 0.54)),
      blob(light, randBetween(random, 0.42, 0.74), randBetween(random, -0.06, 0.24), 0.52, 0.3, randBetween(random, -0.62, 0.62), randBetween(random, 0.28, 0.46)),
    ];
  }

  if (variant === 1) {
    return [
      blob(deep, randBetween(random, 0.58, 0.9), randBetween(random, 0.58, 0.92), 0.78, 0.58, randBetween(random, -0.38, 0.38), randBetween(random, 0.6, 0.84)),
      blob(core, randBetween(random, -0.04, 0.3), randBetween(random, 0.02, 0.34), 0.72, 0.5, randBetween(random, -0.58, 0.58), randBetween(random, 0.38, 0.6)),
      blob(light, randBetween(random, 0.12, 0.48), randBetween(random, 0.64, 0.96), 0.54, 0.38, randBetween(random, -0.7, 0.7), randBetween(random, 0.3, 0.5)),
    ];
  }

  if (variant === 2) {
    return [
      blob(deep, randBetween(random, -0.06, 0.28), randBetween(random, 0.66, 0.98), 0.84, 0.44, randBetween(random, -0.66, -0.24), randBetween(random, 0.6, 0.86)),
      blob(core, randBetween(random, 0.58, 0.94), randBetween(random, 0.1, 0.42), 0.78, 0.48, randBetween(random, -0.68, -0.2), randBetween(random, 0.38, 0.6)),
      blob(light, randBetween(random, 0.1, 0.46), randBetween(random, 0.1, 0.42), 0.48, 0.5, randBetween(random, -0.44, 0.44), randBetween(random, 0.3, 0.5)),
    ];
  }

  return [
    blob(deep, randBetween(random, -0.16, 0.16), randBetween(random, 0.28, 0.64), 0.82, 0.7, randBetween(random, -0.44, 0.44), randBetween(random, 0.6, 0.86)),
    blob(core, randBetween(random, 0.56, 0.9), randBetween(random, -0.04, 0.28), 0.7, 0.54, randBetween(random, -0.58, 0.58), randBetween(random, 0.36, 0.58)),
    blob(light, randBetween(random, 0.72, 1.08), randBetween(random, 0.52, 0.88), 0.52, 0.46, randBetween(random, -0.7, 0.7), randBetween(random, 0.3, 0.5)),
  ];
}

function createChromaticField(composition, variant, random, bridge, spreadScale, arcGeometry) {
  const shared = {
    strength: bridge.mode === "hue"
      ? randBetween(random, composition === "orbit" ? 0.84 : 0.86, composition === "orbit" ? 0.98 : 0.98)
      : randBetween(random, 0.22, 0.36),
    mode: bridge.mode,
  };

  if (bridge.mode === "hue") {
    shared.hsl = bridge.hsl;
  } else {
    shared.color = bridge.color;
  }

  if (composition === "orbit") {
    return {
      ...shared,
      kind: "blob",
      cx: clamp(arcGeometry.cx + randBetween(random, 0.42, 0.72), -0.1, 1.1),
      cy: clamp(arcGeometry.cy + randBetween(random, -0.2, 0.18), -0.1, 1.1),
      rx: randBetween(random, 0.72, 1.08) * spreadScale,
      ry: randBetween(random, 0.42, 0.7) * spreadScale,
      angle: randBetween(random, -0.9, 0.35),
    };
  }

  if (composition === "horizon") {
    return {
      ...shared,
      kind: "ribbon",
      axis: "horizontal",
      offset: randBetween(random, -0.22, 0.22),
      slope: randBetween(random, -0.4, 0.4),
      curve: randBetween(random, -0.62, 0.62),
      wobble: randBetween(random, 0.006, 0.024),
      frequency: randBetween(random, 1.7, 3.0),
      phase: randBetween(random, 0, Math.PI * 2),
      width: randBetween(random, 0.26, 0.38) * spreadScale,
      ...localizedRibbonProps(random, 0.94, 1.34),
    };
  }

  if (composition === "column") {
    return {
      ...shared,
      kind: "ribbon",
      axis: "vertical",
      offset: randBetween(random, -0.2, 0.2),
      slope: randBetween(random, -0.5, 0.5),
      curve: randBetween(random, -0.78, 0.78),
      wobble: randBetween(random, 0.006, 0.026),
      frequency: randBetween(random, 1.7, 3.0),
      phase: randBetween(random, 0, Math.PI * 2),
      width: randBetween(random, 0.22, 0.34) * spreadScale,
      ...localizedRibbonProps(random, 0.92, 1.28),
    };
  }

  if (composition === "veil") {
    return {
      ...shared,
      kind: "blob",
      cx: randBetween(random, 0.36, 0.76),
      cy: randBetween(random, 0.08, 0.44),
      rx: 0.72 * spreadScale,
      ry: 0.28 * spreadScale,
      angle: randBetween(random, -0.82, -0.3),
    };
  }

  if (composition === "crosswash") {
    if (variant === 1) {
      return {
        ...shared,
        kind: "blob",
        cx: randBetween(random, 0.54, 0.92),
        cy: randBetween(random, 0.14, 0.56),
        rx: 0.64 * spreadScale,
        ry: 0.34 * spreadScale,
        angle: randBetween(random, -0.92, -0.42),
      };
    }

    if (variant === 2) {
      return {
        ...shared,
        kind: "ribbon",
        axis: "horizontal",
        offset: randBetween(random, -0.18, 0.18),
        slope: randBetween(random, -0.8, -0.34),
        curve: randBetween(random, 0.18, 0.72),
        wobble: randBetween(random, 0.006, 0.026),
        frequency: randBetween(random, 1.6, 2.8),
        phase: randBetween(random, 0, Math.PI * 2),
        width: randBetween(random, 0.32, 0.46) * spreadScale,
        ...localizedRibbonProps(random, 0.84, 1.18),
      };
    }

    return {
      ...shared,
      kind: "blob",
      cx: randBetween(random, 0.08, 0.5),
      cy: randBetween(random, 0.26, 0.72),
      rx: 0.56 * spreadScale,
      ry: 0.42 * spreadScale,
      angle: randBetween(random, -0.62, 0.62),
    };
  }

  if (composition === "cloudbank") {
    return {
      ...shared,
      kind: "blob",
      cx: randBetween(random, 0.52, 0.92),
      cy: randBetween(random, 0.3, 0.7),
      rx: 0.56 * spreadScale,
      ry: 0.5 * spreadScale,
      angle: randBetween(random, -0.48, 0.48),
    };
  }

  if (variant === 1) {
    return {
      ...shared,
      kind: "blob",
      cx: randBetween(random, 0.42, 0.84),
      cy: randBetween(random, 0.5, 0.84),
      rx: 0.68 * spreadScale,
      ry: 0.42 * spreadScale,
      angle: randBetween(random, -0.54, 0.54),
    };
  }

  if (variant === 2) {
    return {
      ...shared,
      kind: "ribbon",
      axis: "vertical",
      offset: randBetween(random, -0.2, 0.2),
      slope: randBetween(random, -0.56, 0.1),
      curve: randBetween(random, -0.62, 0.4),
      wobble: randBetween(random, 0.006, 0.028),
      frequency: randBetween(random, 1.7, 3.0),
      phase: randBetween(random, 0, Math.PI * 2),
      width: randBetween(random, 0.3, 0.46) * spreadScale,
      ...localizedRibbonProps(random, 0.84, 1.18),
    };
  }

  return {
    ...shared,
    kind: "blob",
    cx: randBetween(random, -0.12, 0.16),
    cy: randBetween(random, 0.3, 0.68),
    rx: 0.48 * spreadScale,
    ry: 0.72 * spreadScale,
    angle: randBetween(random, -0.32, 0.32),
  };
}

function createBloomField(composition, variant, random, color, spreadScale) {
  const bloom = (cx, cy, rx, ry, angle) => ({
    kind: "blob",
    color,
    cx,
    cy,
    rx: rx * spreadScale,
    ry: ry * spreadScale,
    angle,
    strength: randBetween(random, 0.16, 0.28),
    mode: "screen",
  });

  if (composition === "crosswash") {
    if (variant === 1) return bloom(randBetween(random, 0.64, 0.98), randBetween(random, 0.02, 0.32), 0.4, 0.3, randBetween(random, -0.62, -0.2));
    if (variant === 2) return bloom(randBetween(random, -0.04, 0.24), randBetween(random, 0.52, 0.84), 0.36, 0.44, randBetween(random, -0.3, 0.3));
    return bloom(randBetween(random, -0.08, 0.22), randBetween(random, 0.54, 0.88), 0.38, 0.42, randBetween(random, -0.38, 0.38));
  }

  if (composition === "drift") {
    if (variant === 1) return bloom(randBetween(random, 0.02, 0.28), randBetween(random, 0.02, 0.3), 0.42, 0.32, randBetween(random, -0.46, 0.46));
    if (variant === 2) return bloom(randBetween(random, 0.34, 0.68), randBetween(random, 0.26, 0.58), 0.34, 0.42, randBetween(random, -0.54, 0.18));
    return bloom(randBetween(random, 0.7, 1.0), randBetween(random, 0.54, 0.86), 0.36, 0.38, randBetween(random, -0.42, 0.42));
  }

  if (composition === "horizon") {
    return bloom(randBetween(random, 0.56, 0.94), randBetween(random, -0.04, 0.24), 0.42, 0.28, randBetween(random, -0.24, 0.24));
  }

  if (composition === "orbit") {
    return bloom(randBetween(random, 0.28, 0.72), randBetween(random, 0.02, 0.36), 0.42, 0.26, randBetween(random, -0.5, 0.5));
  }

  return bloom(randBetween(random, 0.54, 0.94), randBetween(random, 0.08, 0.42), 0.38, 0.34, randBetween(random, -0.5, 0.5));
}

function createOrbitSweepFields(random, deep, core, light, glow, bridge, spreadScale) {
  const polarity = pick(random, [-1, 1]);
  const fanSide = pick(random, [-1, 1]);
  const geometry = {
    axis: "horizontal",
    offset: fanSide * randBetween(random, 0.0, 0.12),
    slope: -fanSide * randBetween(random, 0.62, 0.96),
    curve: fanSide * randBetween(random, 0.42, 0.84),
    wobble: randBetween(random, 0.006, 0.018),
    frequency: randBetween(random, 1.2, 2.05),
    phase: randBetween(random, 0, Math.PI * 2),
  };
  const sweep = (color, offset, width, strength, mode = "normal", reach = randBetween(random, 0.94, 1.32)) => ({
    kind: "ribbon",
    color,
    ...geometry,
    slope: geometry.slope + polarity * randBetween(random, -0.1, 0.1),
    curve: geometry.curve + polarity * randBetween(random, -0.18, 0.18),
    wobble: geometry.wobble + randBetween(random, -0.006, 0.01),
    phase: geometry.phase + randBetween(random, -0.9, 0.9),
    offset,
    width: width * spreadScale,
    strength,
    mode,
    ...localizedRibbonProps(random, reach * 0.78, reach),
  });
  const arcOrigin = fanSide > 0
    ? { cx: randBetween(random, -0.68, -0.28), cy: randBetween(random, 0.68, 1.12), rx: randBetween(random, 1.08, 1.42), ry: randBetween(random, 0.82, 1.16), focus: randBetween(random, -0.96, -0.24) }
    : { cx: randBetween(random, 0.84, 1.28), cy: randBetween(random, 0.62, 1.08), rx: randBetween(random, 1.06, 1.4), ry: randBetween(random, 0.82, 1.16), focus: randBetween(random, -2.9, -2.2) };
  const arc = (color, radius, width, strength, mode = "screen", focusOffset = 0, reach = randBetween(random, 1.25, 1.85)) => ({
    kind: "arc",
    color,
    cx: arcOrigin.cx,
    cy: arcOrigin.cy,
    rx: arcOrigin.rx * spreadScale,
    ry: arcOrigin.ry * spreadScale,
    radius,
    width: Math.max(width * 2.15 * spreadScale, 0.34 * spreadScale),
    strength: strength * 0.28,
    mode,
    phase: randBetween(random, 0, Math.PI * 2),
    eddy: randBetween(random, 0.004, 0.012),
    angleFocus: arcOrigin.focus + focusOffset,
    angleReach: reach,
  });
  const bridgeField = bridge.mode === "hue"
    ? {
        kind: "ribbon",
        hsl: bridge.hsl,
        ...geometry,
        slope: geometry.slope + fanSide * randBetween(random, -0.08, 0.08),
        curve: geometry.curve + fanSide * randBetween(random, -0.16, 0.16),
        phase: geometry.phase + randBetween(random, -0.8, 0.8),
        offset: geometry.offset - fanSide * randBetween(random, 0.14, 0.22),
        width: randBetween(random, 0.16, 0.22) * spreadScale,
        strength: randBetween(random, 0.72, 0.88),
        mode: "hue",
        ...localizedRibbonProps(random, 0.78, 1.08),
      }
    : sweep(
        bridge.color,
        geometry.offset - fanSide * randBetween(random, 0.14, 0.22),
        randBetween(random, 0.16, 0.22),
        randBetween(random, 0.22, 0.36),
        "screen",
        randBetween(random, 0.82, 1.14),
      );

  return {
    geometry,
    fields: [
      sweep(core, geometry.offset + fanSide * randBetween(random, 0.3, 0.44), randBetween(random, 0.28, 0.4), randBetween(random, 0.28, 0.44), "normal", randBetween(random, 1.08, 1.42)),
      sweep(deep, geometry.offset + fanSide * randBetween(random, 0.13, 0.24), randBetween(random, 0.16, 0.24), randBetween(random, 0.52, 0.68), "normal", randBetween(random, 0.92, 1.22)),
      sweep(light, geometry.offset - fanSide * randBetween(random, 0.02, 0.1), randBetween(random, 0.18, 0.28), randBetween(random, 0.2, 0.34), "screen", randBetween(random, 0.88, 1.18)),
      bridgeField,
      sweep(glow, geometry.offset - fanSide * randBetween(random, 0.1, 0.18), randBetween(random, 0.12, 0.2), randBetween(random, 0.22, 0.38), "screen", randBetween(random, 0.78, 1.08)),
      sweep(glow, geometry.offset - fanSide * randBetween(random, 0.24, 0.34), randBetween(random, 0.1, 0.18), randBetween(random, 0.34, 0.52), "normal", randBetween(random, 0.72, 1.02)),
      sweep(light, geometry.offset - fanSide * randBetween(random, 0.38, 0.5), randBetween(random, 0.14, 0.22), randBetween(random, 0.14, 0.24), "screen", randBetween(random, 0.58, 0.88)),
      sweep(glow, geometry.offset - fanSide * randBetween(random, 0.5, 0.64), randBetween(random, 0.12, 0.18), randBetween(random, 0.12, 0.22), "screen", randBetween(random, 0.46, 0.74)),
      sweep(core, geometry.offset + fanSide * randBetween(random, 0.5, 0.66), randBetween(random, 0.16, 0.26), randBetween(random, 0.16, 0.28), "normal", randBetween(random, 0.7, 1.0)),
      arc(glow, randBetween(random, 0.62, 0.78), randBetween(random, 0.11, 0.17), randBetween(random, 0.18, 0.3), "screen", randBetween(random, -0.22, 0.16), randBetween(random, 1.22, 1.72)),
      arc(light, randBetween(random, 0.82, 1.0), randBetween(random, 0.12, 0.18), randBetween(random, 0.18, 0.28), "screen", randBetween(random, -0.06, 0.24), randBetween(random, 1.24, 1.76)),
      arc(deep, randBetween(random, 1.04, 1.28), randBetween(random, 0.14, 0.22), randBetween(random, 0.16, 0.26), "normal", randBetween(random, 0.1, 0.38), randBetween(random, 1.28, 1.92)),
      arc(glow, randBetween(random, 1.28, 1.54), randBetween(random, 0.1, 0.16), randBetween(random, 0.12, 0.2), "screen", randBetween(random, 0.22, 0.52), randBetween(random, 1.0, 1.46)),
    ],
  };
}

function createStructuralFields(composition, variant, random, deep, core, light, glow, spreadScale) {
  const wash = (color, axis, offset, slope, curve, width, strength, side, mode = "normal") => ({
    kind: "wash",
    color,
    axis,
    offset,
    slope,
    curve,
    wobble: randBetween(random, 0.004, 0.014),
    frequency: randBetween(random, 0.95, 1.9),
    phase: randBetween(random, 0, Math.PI * 2),
    width: width * spreadScale,
    strength,
    mode,
    side,
    ...localizedRibbonProps(random, 1.0, 1.52),
  });
  const blob = (color, cx, cy, rx, ry, angle, strength, mode = "normal") => ({
    kind: "blob",
    color,
    cx,
    cy,
    rx: rx * spreadScale,
    ry: ry * spreadScale,
    angle,
    strength,
    mode,
  });

  if (composition === "horizon") {
    return [
      wash(deep, "horizontal", randBetween(random, -0.16, -0.02), randBetween(random, -0.28, 0.18), randBetween(random, -0.52, 0.42), randBetween(random, 0.42, 0.66), randBetween(random, 0.24, 0.38), 1),
      wash(glow, "horizontal", randBetween(random, 0.08, 0.22), randBetween(random, -0.18, 0.28), randBetween(random, -0.32, 0.46), randBetween(random, 0.34, 0.58), randBetween(random, 0.14, 0.24), -1, "screen"),
      blob(light, randBetween(random, -0.08, 0.24), randBetween(random, 0.52, 0.88), randBetween(random, 0.42, 0.68), randBetween(random, 0.26, 0.42), randBetween(random, -0.4, 0.24), randBetween(random, 0.16, 0.28), "screen"),
    ];
  }

  if (composition === "crosswash") {
    const side = variant === 1 ? -1 : 1;
    return [
      wash(deep, "horizontal", randBetween(random, -0.08, 0.12), side * randBetween(random, 0.36, 0.68), side * randBetween(random, 0.28, 0.62), randBetween(random, 0.38, 0.62), randBetween(random, 0.22, 0.36), side),
      wash(glow, "vertical", randBetween(random, -0.12, 0.14), -side * randBetween(random, 0.18, 0.5), side * randBetween(random, 0.18, 0.48), randBetween(random, 0.34, 0.56), randBetween(random, 0.12, 0.22), -side, "screen"),
      blob(light, randBetween(random, 0.52, 0.96), randBetween(random, -0.02, 0.32), randBetween(random, 0.34, 0.58), randBetween(random, 0.28, 0.44), randBetween(random, -0.72, -0.16), randBetween(random, 0.14, 0.24), "screen"),
    ];
  }

  if (composition === "column") {
    const side = variant === 2 ? -1 : 1;
    return [
      wash(deep, "vertical", randBetween(random, -0.18, 0.04), randBetween(random, -0.2, 0.28), randBetween(random, -0.34, 0.46), randBetween(random, 0.36, 0.58), randBetween(random, 0.24, 0.38), side),
      wash(glow, "vertical", randBetween(random, 0.08, 0.22), randBetween(random, -0.26, 0.22), randBetween(random, -0.44, 0.34), randBetween(random, 0.34, 0.54), randBetween(random, 0.14, 0.24), -side, "screen"),
      blob(light, randBetween(random, 0.58, 1.04), randBetween(random, 0.0, 0.38), randBetween(random, 0.3, 0.48), randBetween(random, 0.42, 0.7), randBetween(random, -0.2, 0.42), randBetween(random, 0.14, 0.24), "screen"),
    ];
  }

  if (composition === "veil" || composition === "drift") {
    const side = variant === 1 ? -1 : 1;
    return [
      wash(deep, "horizontal", randBetween(random, -0.12, 0.16), side * randBetween(random, -0.58, -0.24), side * randBetween(random, -0.54, -0.22), randBetween(random, 0.42, 0.68), randBetween(random, 0.18, 0.32), side),
      wash(glow, "vertical", randBetween(random, -0.18, 0.18), side * randBetween(random, 0.16, 0.44), side * randBetween(random, -0.32, 0.32), randBetween(random, 0.38, 0.62), randBetween(random, 0.12, 0.22), -side, "screen"),
      blob(core, randBetween(random, 0.28, 0.78), randBetween(random, 0.16, 0.66), randBetween(random, 0.48, 0.74), randBetween(random, 0.34, 0.56), randBetween(random, -0.72, -0.18), randBetween(random, 0.12, 0.22)),
    ];
  }

  if (composition === "cloudbank") {
    return [
      blob(light, randBetween(random, 0.0, 0.34), randBetween(random, 0.46, 0.88), randBetween(random, 0.48, 0.76), randBetween(random, 0.34, 0.58), randBetween(random, -0.44, 0.28), randBetween(random, 0.16, 0.28), "screen"),
      blob(deep, randBetween(random, 0.52, 0.96), randBetween(random, -0.02, 0.32), randBetween(random, 0.54, 0.84), randBetween(random, 0.3, 0.48), randBetween(random, -0.58, 0.1), randBetween(random, 0.2, 0.34)),
      wash(glow, "horizontal", randBetween(random, 0.1, 0.24), randBetween(random, -0.24, 0.24), randBetween(random, -0.36, 0.36), randBetween(random, 0.4, 0.68), randBetween(random, 0.12, 0.22), -1, "screen"),
    ];
  }

  return [];
}

function createFlowStreamFields(composition, variant, random, deep, core, light, glow, spreadScale) {
  const axis = composition === "column" ? "vertical" : "horizontal";
  const side = variant === 1 ? -1 : 1;
  const slopeBase = composition === "horizon"
    ? randBetween(random, -0.22, 0.22)
    : composition === "column"
      ? randBetween(random, -0.16, 0.26)
      : side * randBetween(random, -0.62, -0.24);
  const curveBase = composition === "orbit"
    ? side * randBetween(random, 0.42, 0.82)
    : composition === "crosswash"
      ? side * randBetween(random, 0.26, 0.62)
      : side * randBetween(random, -0.38, 0.38);
  const stream = (color, offset, width, strength, mode = "normal", ridge = 0) => ({
    kind: "stream",
    color,
    axis,
    offset,
    slope: slopeBase + randBetween(random, -0.16, 0.16),
    curve: curveBase + randBetween(random, -0.18, 0.18),
    wobble: randBetween(random, 0.004, 0.014),
    frequency: randBetween(random, 0.92, 1.75),
    phase: randBetween(random, 0, Math.PI * 2),
    width: width * spreadScale,
    strength,
    mode,
    focus: randBetween(random, -0.16, 0.2),
    reach: randBetween(random, 0.92, 1.5),
    ridge,
    ridgeWidth: randBetween(random, 0.74, 0.96),
    ridgeStrength: randBetween(random, 0.05, 0.14),
    eddy: randBetween(random, 0.003, 0.01),
  });

  if (composition === "orbit") {
    return [
      stream(deep, side * randBetween(random, 0.12, 0.24), randBetween(random, 0.42, 0.62), randBetween(random, 0.24, 0.38)),
      stream(glow, -side * randBetween(random, 0.18, 0.32), randBetween(random, 0.3, 0.46), randBetween(random, 0.24, 0.38), "screen", -side * randBetween(random, 0.05, 0.12)),
      stream(light, -side * randBetween(random, 0.34, 0.5), randBetween(random, 0.22, 0.34), randBetween(random, 0.16, 0.26), "screen", -side * randBetween(random, 0.04, 0.1)),
    ];
  }

  return [
    stream(deep, side * randBetween(random, 0.04, 0.18), randBetween(random, 0.58, 0.86), randBetween(random, 0.22, 0.4)),
    stream(light, -side * randBetween(random, 0.08, 0.26), randBetween(random, 0.5, 0.76), randBetween(random, 0.18, 0.32), "normal", -side * randBetween(random, 0.05, 0.14)),
    stream(glow, -side * randBetween(random, 0.18, 0.36), randBetween(random, 0.46, 0.68), randBetween(random, 0.18, 0.32), "screen", -side * randBetween(random, 0.06, 0.16)),
  ];
}

function createGradientFields(random, palette, layers, spread, softness) {
  const composition = pick(random, COMPOSITIONS);
  const layoutVariant = Math.floor(random() * 3);
  const spreadScale = lerp(0.82, 1.22, spread / 100);
  const softnessScale = lerp(1.26, 0.72, softness / 100);
  const direction = composition === "column"
    ? randBetween(random, 1.16, 1.98)
    : randBetween(random, -0.7, 2.45);
  const deepHsl = rgbToHsl(palette[0]);
  const isWarmDeep = deepHsl.hue >= 14 && deepHsl.hue <= 86;
  const deep = toLinearColor(adjustColor(palette[0], isWarmDeep ? -0.15 : -0.24, isWarmDeep ? 0.2 : 0.18));
  const core = toLinearColor(adjustColor(palette[1], -0.035, 0.06));
  const light = toLinearColor(adjustColor(palette[3] ?? palette[2], 0.08, -0.015));
  const countertoneHex = adjustColor(palette[3] ?? palette[2], 0.0, 0.08);
  const countertone = toLinearColor(countertoneHex);
  const countertoneMixHsl = rgbToHsl(countertoneHex);
  const accent = toLinearColor(adjustColor(palette[2], 0.01, 0.08));
  const glow = toLinearColor(adjustColor(palette[4] ?? palette[3] ?? palette[2], 0.1, 0.06));
  const bridgeHex = adjustColor(palette[4] ?? mixColors(palette[3] ?? palette[2], palette[2], 0.5), 0.04, 0.08);
  const bridgeHsl = rgbToHsl(bridgeHex);
  const paletteLightHsl = rgbToHsl(palette[2]);
  const countertoneHsl = rgbToHsl(palette[3] ?? palette[2]);
  const accentContrast = hueDistance(rgbToHsl(palette[0]).hue, countertoneHsl.hue);
  const bridge = hueDistance(paletteLightHsl.hue, bridgeHsl.hue) <= 82
    ? { mode: "hue", hsl: bridgeHsl }
    : { mode: "screen", color: toLinearColor(bridgeHex) };
  const orbitSweep = composition === "orbit" && layoutVariant === 0
    ? createOrbitSweepFields(random, deep, core, light, glow, bridge, spreadScale)
    : null;
  const arcGeometry = composition === "orbit" && !orbitSweep ? createArcGeometry(random, spreadScale) : null;
  const chromaticField = orbitSweep
    ? null
    : createChromaticField(composition, layoutVariant, random, bridge, spreadScale, arcGeometry);
  const bloomField = createBloomField(composition, layoutVariant, random, glow, spreadScale);
  const isCrosswash = composition === "crosswash";
  const isVeil = composition === "veil";
  const isDrift = composition === "drift";
  const crosswashPolarity = isCrosswash ? pick(random, [-1, 1]) : 1;
  const diagonalBias = composition === "column" ? 0 : randBetween(random, -0.18, 0.18);
  const shadowKind = isCrosswash || isVeil || isDrift || random() < 0.48 ? "wash" : "ribbon";
  const shadowWidth = randBetween(random, isCrosswash ? 0.22 : isVeil ? 0.2 : isDrift ? 0.3 : 0.22, isCrosswash ? 0.34 : isVeil ? 0.34 : isDrift ? 0.44 : 0.36) * spreadScale;
  const shadowStrength = randBetween(random, isCrosswash ? 0.68 : isVeil ? 0.62 : isDrift ? 0.48 : 0.56, isCrosswash ? 0.86 : isVeil ? 0.8 : isDrift ? 0.68 : 0.76);
  const shadowRibbon = {
    kind: shadowKind,
    axis: composition === "horizon" || isCrosswash || isDrift ? "horizontal" : "vertical",
    color: deep,
    offset: isCrosswash ? randBetween(random, -0.18, 0.18) : isVeil ? randBetween(random, -0.16, 0.16) : isDrift ? randBetween(random, -0.22, 0.18) : randBetween(random, -0.26, 0.26),
    slope: isCrosswash ? crosswashPolarity * randBetween(random, 0.3, 0.7) : isVeil ? randBetween(random, -0.56, 0.2) : isDrift ? randBetween(random, -0.62, -0.24) : randBetween(random, -0.54, 0.54) + diagonalBias,
    curve: isCrosswash ? crosswashPolarity * randBetween(random, 0.32, 0.74) : isVeil ? randBetween(random, -0.74, -0.28) : isDrift ? randBetween(random, -0.62, -0.24) : randBetween(random, -0.78, 0.78),
    wobble: isCrosswash || isVeil || isDrift ? randBetween(random, 0.008, 0.032) : randBetween(random, 0.014, 0.05),
    frequency: isCrosswash ? randBetween(random, 2.6, 4.8) : isVeil ? randBetween(random, 2.8, 4.6) : isDrift ? randBetween(random, 2.2, 3.8) : randBetween(random, 2.6, 4.8),
    phase: randBetween(random, 0, Math.PI * 2),
    width: shadowKind === "wash" ? shadowWidth * randBetween(random, 1.22, 1.58) : shadowWidth,
    strength: shadowKind === "wash" ? shadowStrength * randBetween(random, 0.72, 0.9) : shadowStrength,
    mode: "normal",
    side: pick(random, [-1, 1]),
    ...localizedRibbonProps(random, shadowKind === "wash" ? 1.02 : 0.82, shadowKind === "wash" ? 1.48 : 1.22),
  };
  const cloudShadow = composition === "cloudbank"
    ? {
        kind: "blob",
        color: deep,
        cx: randBetween(random, 0.34, 0.68),
        cy: randBetween(random, 0.04, 0.36),
        rx: randBetween(random, 0.56, 0.82) * spreadScale,
        ry: randBetween(random, 0.32, 0.5) * spreadScale,
        angle: randBetween(random, -0.68, -0.24),
        strength: randBetween(random, 0.58, 0.76),
        mode: "normal",
      }
    : null;
  const shadowField = orbitSweep
    ? null
    : composition === "cloudbank"
    ? cloudShadow
    : composition === "orbit"
    ? {
        kind: "blob",
        color: deep,
        cx: clamp(arcGeometry.cx + randBetween(random, 0.34, 0.66), -0.12, 1.12),
        cy: clamp(arcGeometry.cy + randBetween(random, -0.18, 0.24), -0.12, 1.12),
        rx: randBetween(random, 0.84, 1.18) * spreadScale,
        ry: randBetween(random, 0.52, 0.82) * spreadScale,
        angle: randBetween(random, -0.82, 0.42),
        strength: randBetween(random, 0.46, 0.64),
        mode: "normal",
      }
    : shadowRibbon;
  const accentField = orbitSweep
    ? null
    : composition === "cloudbank"
    ? {
        kind: "blob",
        color: glow,
        cx: randBetween(random, 0.62, 0.96),
        cy: randBetween(random, 0.5, 0.86),
        rx: randBetween(random, 0.32, 0.5) * spreadScale,
        ry: randBetween(random, 0.28, 0.44) * spreadScale,
        angle: randBetween(random, -0.58, 0.22),
        strength: randBetween(random, 0.18, 0.3),
        mode: "screen",
      }
    : composition === "orbit"
    ? {
        kind: "blob",
        color: glow,
        cx: clamp(arcGeometry.cx + randBetween(random, 0.48, 0.84), -0.08, 1.12),
        cy: clamp(arcGeometry.cy + randBetween(random, -0.34, 0.1), -0.12, 1.06),
        rx: randBetween(random, 0.48, 0.78) * spreadScale,
        ry: randBetween(random, 0.34, 0.58) * spreadScale,
        angle: randBetween(random, -0.72, 0.5),
        strength: randBetween(random, 0.18, 0.3),
        mode: "screen",
      }
    : isDrift
    ? {
        kind: "blob",
        color: accent,
        cx: randBetween(random, 0.48, 0.9),
        cy: randBetween(random, 0.08, 0.54),
        rx: randBetween(random, 0.42, 0.58) * spreadScale,
        ry: randBetween(random, 0.34, 0.5) * spreadScale,
        angle: randBetween(random, -0.7, -0.18),
        strength: randBetween(random, 0.1, 0.18),
        mode: "screen",
      }
    : {
      kind: "ribbon",
      axis: composition === "horizon" || composition === "veil" ? "vertical" : "horizontal",
      color: accent,
      offset: randBetween(random, -0.34, 0.34),
      slope: randBetween(random, -0.46, 0.46),
      curve: randBetween(random, -0.66, 0.66),
      wobble: randBetween(random, 0.004, 0.018),
      frequency: randBetween(random, 1.35, 2.55),
      phase: randBetween(random, 0, Math.PI * 2),
      width: randBetween(random, isCrosswash ? 0.18 : 0.26, isCrosswash ? 0.3 : 0.44) * spreadScale,
      strength: randBetween(random, isCrosswash ? 0.16 : 0.08, isCrosswash ? 0.28 : 0.16),
        mode: "normal",
        side: pick(random, [-1, 1]),
        ...localizedRibbonProps(random, 0.78, 1.16),
      };
  const structuralFields = orbitSweep
    ? []
    : createStructuralFields(composition, layoutVariant, random, deep, core, light, glow, spreadScale);
  const flowStreamFields = createFlowStreamFields(composition, layoutVariant, random, deep, core, light, glow, spreadScale);
  const fields = [
    ...createBaseFields(composition, layoutVariant, random, deep, core, light, spreadScale),
    ...structuralFields,
    ...flowStreamFields,
    ...(orbitSweep
      ? orbitSweep.fields
      : [
          chromaticField,
          ...(composition === "orbit" ? [] : [bloomField]),
          shadowField,
          accentField,
        ]),
  ];

  const targetCount = clamp(Math.round(4 + layers * 0.62), 7, 12);
  while (fields.length < targetCount) {
    if (composition === "orbit" && !orbitSweep) {
      fields.push({
        kind: "blob",
        color: pick(random, [deep, core, light, glow]),
        cx: clamp(arcGeometry.cx + randBetween(random, 0.28, 0.86), -0.14, 1.14),
        cy: clamp(arcGeometry.cy + randBetween(random, -0.42, 0.3), -0.14, 1.14),
        rx: randBetween(random, 0.38, 0.82) * spreadScale,
        ry: randBetween(random, 0.3, 0.68) * spreadScale,
        angle: randBetween(random, -0.9, 0.62),
        strength: randBetween(random, 0.08, 0.18),
        mode: random() > 0.72 ? "screen" : "normal",
      });
      continue;
    }

    if (orbitSweep) {
      fields.push({
        kind: "ribbon",
        color: pick(random, [deep, core, light, glow]),
        ...orbitSweep.geometry,
        offset: orbitSweep.geometry.offset + pick(random, [-1, 1]) * randBetween(random, 0.48, 0.68),
        width: randBetween(random, 0.16, 0.28) * spreadScale,
        strength: randBetween(random, 0.16, 0.3),
        mode: "normal",
        ...localizedRibbonProps(random, 0.72, 1.06),
      });
      continue;
    }

    const kindRoll = random();
    const kind = kindRoll > 0.68 ? "ribbon" : kindRoll > 0.22 ? "wash" : "blob";
    const color = pick(random, [deep, core, light]);
    fields.push({
      kind,
      color,
      cx: randBetween(random, -0.08, 1.08),
      cy: randBetween(random, -0.08, 1.08),
      rx: randBetween(random, 0.38, 0.68) * spreadScale,
      ry: randBetween(random, 0.32, 0.58) * spreadScale,
      angle: randBetween(random, -0.9, 0.9),
      offset: randBetween(random, -0.35, 0.35),
      width: randBetween(random, kind === "wash" ? 0.46 : 0.3, kind === "wash" ? 0.78 : 0.54) * spreadScale,
      axis: random() > 0.5 ? "horizontal" : "vertical",
      slope: randBetween(random, -0.32, 0.32),
      curve: randBetween(random, -0.42, 0.42),
      wobble: randBetween(random, 0.004, 0.018),
      frequency: randBetween(random, 1.3, 2.45),
      phase: randBetween(random, 0, Math.PI * 2),
      strength: kind === "wash" ? randBetween(random, 0.12, 0.24) : kind === "ribbon" ? randBetween(random, 0.1, 0.18) : randBetween(random, 0.06, 0.12),
      mode: "normal",
      side: pick(random, [-1, 1]),
      ...localizedRibbonProps(random, kind === "wash" ? 0.86 : 0.72, kind === "wash" ? 1.28 : 1.08),
    });
  }

  return {
    composition,
    layoutVariant,
    direction,
    softnessScale,
    accentContrast,
    countertoneMixHsl,
    colors: { deep, core, light, countertone },
    fields,
  };
}

function fieldInfluence(field, x, y, aspect, softnessScale) {
  const feather = clamp(1.68 - softnessScale, 0.34, 0.96);

  if (field.kind === "arc") {
    const radialDistance = Math.hypot(
      ((x - field.cx) * aspect) / field.rx,
      (y - field.cy) / field.ry,
    );
    const phase = field.phase ?? field.cx * 4.3 + field.cy * 6.1;
    const angle = Math.atan2((y - field.cy) / field.ry, ((x - field.cx) * aspect) / field.rx);
    const organicWarp = (field.eddy ?? 0.008) * Math.sin(angle * 1.45 + phase);
    const effectiveWidth = Math.max(field.width, 0.32);
    const distance = Math.abs(radialDistance - field.radius + organicWarp) / effectiveWidth;
    const radial = 1 - smootherstep(0, 2.28 + feather * 1.04, distance);
    if (field.angleReach === undefined || field.angleFocus === undefined) {
      return radial;
    }

    const angular = 1 - smootherstep(field.angleReach * 0.46, field.angleReach * 1.08, angleDistance(angle, field.angleFocus));
    return radial * angular;
  }

  if (field.kind === "stream") {
    const major = field.axis === "horizontal" ? x - 0.5 : y - 0.5;
    const minor = field.axis === "horizontal" ? y - 0.5 : (x - 0.5) * aspect;
    const widthWave = Math.sin(major * (field.frequency * 0.34) + field.phase * 0.54);
    const effectiveWidth = Math.max(0.24, field.width * (1 + 0.04 * widthWave));
    const center = field.offset
      + field.slope * major
      + field.curve * (major * major - 0.08)
      + field.wobble * Math.sin(major * field.frequency + field.phase)
      + (field.eddy ?? 0) * Math.sin((major * 1.35 - minor * 0.5) * Math.PI + field.phase * 0.43);
    const distance = Math.abs(minor - center) / effectiveWidth;
    const body = 1 - smootherstep(0, 1.74 + feather * 0.92, distance);
    const ridgeDistance = Math.abs(minor - center - (field.ridge ?? 0)) / (effectiveWidth * (field.ridgeWidth ?? 0.42));
    const ridge = 1 - smootherstep(0.08, 1.55 + feather * 0.78, ridgeDistance);
    const axial = field.reach
      ? 1 - smootherstep(field.reach * 0.58, field.reach, Math.abs(major - (field.focus ?? 0)))
      : 1;
    return clamp((body * 0.98 + ridge * (field.ridgeStrength ?? 0.12) * 0.02) * axial, 0, 1);
  }

  if (field.kind === "ribbon") {
    const major = field.axis === "horizontal" ? x - 0.5 : y - 0.5;
    const minor = field.axis === "horizontal" ? y - 0.5 : (x - 0.5) * aspect;
    const widthWave = Math.sin(major * (field.frequency * 0.34) + field.phase * 0.58);
    const effectiveWidth = Math.max(0.16, field.width * (1 + (field.widthJitter ?? 0) * widthWave));
    const center = field.offset
      + field.slope * major
      + field.curve * (major * major - 0.08)
      + field.wobble * Math.sin(major * field.frequency + field.phase)
      + (field.eddy ?? 0) * Math.sin((major * 1.5 + minor * 0.7) * Math.PI + field.phase * 0.37);
    const distance = Math.abs(minor - center) / effectiveWidth;
    const transverse = 1 - smootherstep(0.02, 1.62 + feather * 0.88, distance);

    if (!field.reach) {
      return transverse;
    }

    const axial = 1 - smootherstep(field.reach * 0.56, field.reach, Math.abs(major - (field.focus ?? 0)));
    return transverse * axial;
  }

  if (field.kind === "wash") {
    const major = field.axis === "horizontal" ? x - 0.5 : y - 0.5;
    const minor = field.axis === "horizontal" ? y - 0.5 : (x - 0.5) * aspect;
    const widthWave = Math.sin(major * (field.frequency * 0.28) + field.phase * 0.52);
    const effectiveWidth = Math.max(0.22, field.width * (1 + (field.widthJitter ?? 0) * widthWave));
    const center = field.offset
      + field.slope * major
      + field.curve * (major * major - 0.08)
      + field.wobble * Math.sin(major * field.frequency + field.phase)
      + (field.eddy ?? 0) * Math.sin((major * 1.18 - minor * 0.58) * Math.PI + field.phase * 0.41);
    const signedDistance = ((minor - center) * (field.side ?? 1)) / effectiveWidth;
    const edge = 1 - smootherstep(-0.94, 1.64 + feather * 0.96, signedDistance);
    const axial = field.reach
      ? 1 - smootherstep(field.reach * 0.58, field.reach, Math.abs(major - (field.focus ?? 0)))
      : 1;
    return edge * axial;
  }

  if (field.kind === "band") {
    const distance = (x - 0.5) * aspect * Math.cos(field.angle) + (y - 0.5) * Math.sin(field.angle) - field.offset;
    return 1 - smootherstep(0.18, 1.24 + feather * 0.62, Math.abs(distance) / field.width);
  }

  const dx = (x - field.cx) * aspect;
  const dy = y - field.cy;
  const cosine = Math.cos(field.angle);
  const sine = Math.sin(field.angle);
  const rotatedX = dx * cosine + dy * sine;
  const rotatedY = -dx * sine + dy * cosine;
  const phase = field.phase ?? field.cx * 8.7 + field.cy * 5.3 + field.angle * 3.1;
  const organicWarp = 0.014 * Math.sin((rotatedX * 1.08 + rotatedY * 0.62) * Math.PI + phase)
    + 0.01 * Math.cos((rotatedY * 1.16 - rotatedX * 0.42) * Math.PI + phase * 0.73);
  const distance = Math.hypot(rotatedX / field.rx, rotatedY / field.ry) + organicWarp;
  return 1 - smootherstep(0.02, 1.54 + feather * 0.88, distance);
}

function grainNoise(x, y, seed) {
  let value = Math.imul(x + 1, 374761393) ^ Math.imul(y + 1, 668265263) ^ seed;
  value = Math.imul(value ^ (value >>> 13), 1274126177);
  return ((value ^ (value >>> 16)) >>> 0) / 4294967295 - 0.5;
}

function smoothNoise(x, y, seed) {
  const left = Math.floor(x);
  const top = Math.floor(y);
  const blendX = smoothstep(0, 1, x - left);
  const blendY = smoothstep(0, 1, y - top);
  const sample = (offsetX, offsetY) => grainNoise(left + offsetX, top + offsetY, seed) + 0.5;
  const upper = lerp(sample(0, 0), sample(1, 0), blendX);
  const lower = lerp(sample(0, 1), sample(1, 1), blendX);
  return lerp(upper, lower, blendY);
}

function cloudTone(x, y, seed) {
  const broad = smoothNoise(x * 1.7, y * 1.7, seed);
  const detail = smoothNoise(x * 2.55 + 17.3, y * 2.55 - 11.2, seed ^ 0x9e3779b9);
  const mist = smoothNoise(x * 3.9 - 21.1, y * 3.9 + 8.6, seed ^ 0x85ebca6b);
  return (broad - 0.5) * 0.086 + (detail - 0.5) * 0.024 + (mist - 0.5) * 0.005;
}

function cloudVolume(x, y, seed) {
  const large = smoothNoise(x * 0.92 + 9.2, y * 0.92 - 4.7, seed ^ 0xc2b2ae35);
  const middle = smoothNoise(x * 1.72 - 13.1, y * 1.72 + 19.4, seed ^ 0x27d4eb2f);
  const plume = smoothNoise((x + y) * 1.55, (y - x) * 1.55, seed ^ 0x165667b1);
  return (large - 0.5) * 1.42 + (middle - 0.5) * 0.48 + (plume - 0.5) * 0.22;
}

function flowWarp(x, y, seed, composition) {
  const broadX = smoothNoise(x * 0.82 + 13.7, y * 0.82 - 8.6, seed ^ 0x6a09e667) - 0.5;
  const broadY = smoothNoise(x * 0.88 - 4.4, y * 0.88 + 16.2, seed ^ 0xbb67ae85) - 0.5;
  const middleX = smoothNoise(x * 1.74 + 31.1, y * 1.74 + 7.3, seed ^ 0x3c6ef372) - 0.5;
  const middleY = smoothNoise(x * 1.68 - 19.5, y * 1.68 - 22.2, seed ^ 0xa54ff53a) - 0.5;
  const orbitBoost = composition === "orbit" ? 1.18 : composition === "drift" || composition === "veil" ? 1.06 : 1;

  return {
    x: (broadX * 0.105 + middleX * 0.018) * orbitBoost,
    y: (broadY * 0.095 + middleY * 0.016) * orbitBoost,
  };
}

function silkDetail(x, y, seed, composition) {
  const angle = composition === "column"
    ? 1.46
    : composition === "horizon"
      ? 0.18
      : composition === "orbit"
        ? -0.62
        : -0.38;
  const along = x * Math.cos(angle) + y * Math.sin(angle);
  const across = -x * Math.sin(angle) + y * Math.cos(angle);
  const carrier = smoothNoise(x * 1.2 + 2.5, y * 1.2 - 18.4, seed ^ 0x510e527f) - 0.5;
  const ridge = 1 - smootherstep(0.28, 0.88, Math.abs(Math.sin(along * 3.4 + carrier * 1.8 + seed * 0.0000007)));
  const envelope = smoothNoise(x * 0.74 - 9.8, y * 0.74 + 6.3, seed ^ 0x9b05688c);
  const crossFade = 1 - smootherstep(0.68, 1.48, Math.abs(across - 0.52));
  return ridge * envelope * crossFade * (composition === "orbit" ? 0.0002 : 0.00035);
}

function countertoneWash(x, y, seed, composition, aspect) {
  const side = seed % 3 === 0 ? -1 : 1;
  const angle = composition === "column" ? 1.2 : composition === "horizon" ? 0.08 : -0.56 * side;
  const cx = side > 0 ? -0.08 : 1.08;
  const cy = composition === "horizon" ? 0.72 : composition === "crosswash" ? 0.34 : 0.52;
  const dx = (x - cx) * aspect;
  const dy = y - cy;
  const cosine = Math.cos(angle);
  const sine = Math.sin(angle);
  const rotatedX = dx * cosine + dy * sine;
  const rotatedY = -dx * sine + dy * cosine;
  const lobe = 1 - smootherstep(0.08, 1.24, Math.hypot(rotatedX / 1.08, rotatedY / 0.68));
  const ribbonCenter = side * (0.18 + 0.32 * (x - 0.5) - 0.26 * (x - 0.5) ** 2);
  const ribbon = 1 - smootherstep(0.08, 1.24, Math.abs((y - 0.5 - ribbonCenter) / 0.62));
  return clamp(lobe * 0.28 + ribbon * 0.12, 0, 0.4);
}

function referenceShapeOverlay(x, y, seed, composition, aspect) {
  const side = seed % 2 === 0 ? 1 : -1;
  let light = 0;
  let shadow = 0;

  if (composition === "horizon") {
    const bandCenter = 0.34 + 0.04 * Math.sin(x * 3.2 + seed * 0.0000004);
    const shadowBand = 1 - smootherstep(0.04, 1.34, Math.abs((y - bandCenter) / 0.52));
    const lowerGlow = 1 - smootherstep(0.02, 1.26, Math.hypot(((x - 0.18) * aspect) / 0.96, (y - 0.84) / 0.62));
    shadow = shadowBand * 0.38;
    light = lowerGlow * 0.52;
  } else if (composition === "crosswash") {
    const major = x - 0.5;
    const center = side * (-0.08 + major * 0.52 - major * major * 0.28);
    const upperBand = 1 - smootherstep(0.02, 1.32, Math.abs((y - 0.5 - center) / 0.62));
    const lowerBand = 1 - smootherstep(0.04, 1.3, Math.abs((y - 0.66 + center * 0.52) / 0.56));
    light = upperBand * 0.46;
    shadow = lowerBand * 0.36;
  } else if (composition === "veil" || composition === "column") {
    const centerX = composition === "column" ? 0.54 : side > 0 ? 0.7 : 0.28;
    const sweepCenter = centerX + side * (y - 0.5) * 0.16 + 0.025 * Math.sin(y * 3.4 + seed * 0.0000005);
    const column = 1 - smootherstep(0.02, 1.34, Math.abs(((x - sweepCenter) * aspect) / 0.72));
    const lobe = 1 - smootherstep(0.02, 1.28, Math.hypot(((x - (side > 0 ? 0.12 : 0.88)) * aspect) / 0.96, (y - 0.22) / 0.66));
    light = column * 0.34;
    shadow = lobe * 0.36;
  } else if (composition === "cloudbank" || composition === "drift") {
    const lift = 1 - smootherstep(0.02, 1.3, Math.hypot(((x - 0.76) * aspect) / 1.02, (y - 0.18) / 0.62));
    const depth = 1 - smootherstep(0.02, 1.34, Math.hypot(((x - 0.18) * aspect) / 1.1, (y - 0.72) / 0.68));
    light = lift * 0.46;
    shadow = depth * 0.38;
  } else if (composition === "orbit") {
    const cx = side > 0 ? -0.22 : 1.18;
    const cy = side > 0 ? 0.82 : 0.78;
    const sweep = 1 - smootherstep(0.16, 1.38, Math.hypot(((x - cx) * aspect) / 1.24, (y - cy) / 0.82));
    const counter = 1 - smootherstep(0.12, 1.32, Math.hypot(((x - (side > 0 ? 0.92 : 0.08)) * aspect) / 0.92, (y - 0.18) / 0.7));
    light = counter * 0.36;
    shadow = sweep * 0.42;
  }

  return { light, shadow };
}

function macroVolumeOverlay(x, y, seed, composition, aspect) {
  const angle = composition === "column"
    ? 1.32
    : composition === "horizon"
      ? 0.06
      : composition === "orbit"
        ? -0.72
        : -0.42;
  const along = (x - 0.5) * aspect * Math.cos(angle) + (y - 0.5) * Math.sin(angle);
  const across = -(x - 0.5) * aspect * Math.sin(angle) + (y - 0.5) * Math.cos(angle);
  const broad = smoothNoise(x * 0.44 + 21.4, y * 0.44 - 13.7, seed ^ 0xd1310ba6) - 0.5;
  const middle = smoothNoise(x * 0.78 - 3.8, y * 0.78 + 28.2, seed ^ 0x98dfb5ac) - 0.5;
  const wave = Math.sin(along * 1.82 + broad * 1.35 + seed * 0.00000045) * 0.5 + 0.5;
  const lobeA = 1 - smootherstep(0.02, 1.34, Math.hypot(((x - 0.18) * aspect) / 1.08, (y - 0.78) / 0.7));
  const lobeB = 1 - smootherstep(0.02, 1.3, Math.hypot(((x - 0.82) * aspect) / 1.02, (y - 0.18) / 0.62));
  const corridor = 1 - smootherstep(0.34, 1.42, Math.abs(across));
  const signal = (wave - 0.5) * 0.92 + broad * 0.9 + middle * 0.28 + (lobeB - lobeA) * 0.32;
  const lightSignal = smootherstep(0, 0.72, Math.max(0, signal));
  const shadowSignal = smootherstep(0, 0.72, Math.max(0, -signal));

  return {
    light: lightSignal * corridor * 0.42 + lobeA * 0.1,
    shadow: shadowSignal * corridor * 0.36 + lobeB * 0.11,
  };
}

function orbitSilkOverlay(x, y, seed, aspect) {
  const side = seed % 2 === 0 ? 1 : -1;
  const cx = side > 0 ? -0.38 : 1.22;
  const cy = side > 0 ? 0.86 : 0.78;
  const rx = side > 0 ? 1.08 : 1.16;
  const ry = side > 0 ? 0.78 : 0.84;
  const nx = ((x - cx) * aspect) / rx;
  const ny = (y - cy) / ry;
  const radius = Math.hypot(nx, ny);
  const angle = Math.atan2(ny, nx);
  const focus = side > 0 ? -0.48 : -2.48;
  const reach = 2.28;
  const angular = 1 - smootherstep(reach * 0.58, reach, angleDistance(angle, focus));
  const warp = (smoothNoise(x * 1.12 + 5.7, y * 1.12 - 12.9, seed ^ 0x1f83d9ab) - 0.5) * 0.04;
  const broadArc = 1 - smootherstep(0.12, 0.78, Math.abs(radius - 0.94 + warp));
  const outsideDepth = smootherstep(0.62, 1.58, radius + warp * 0.8);
  const insideGlow = 1 - smootherstep(0.1, 1.18, Math.hypot(((x - (side > 0 ? 0.74 : 0.26)) * aspect) / 0.92, (y - 0.22) / 0.62));
  const light = (broadArc * 0.08 + insideGlow * 0.1) * angular;
  const shadow = broadArc * outsideDepth * 0.08 * angular;

  return {
    light: clamp(light, 0, 0.18),
    shadow: clamp(shadow, 0, 0.08),
  };
}

function softenRasterCanvas(canvas, context, generated) {
  const source = document.createElement("canvas");
  source.width = canvas.width;
  source.height = canvas.height;
  source.getContext("2d").drawImage(canvas, 0, 0);

  const blurRadius = generated.composition === "orbit"
    ? 2.35
    : generated.composition === "crosswash" || generated.composition === "veil"
      ? 2.05
      : 1.85;

  context.clearRect(0, 0, canvas.width, canvas.height);
  context.filter = `blur(${blurRadius}px)`;
  context.globalAlpha = generated.composition === "orbit" ? 0.3 : 0.26;
  context.drawImage(
    source,
    -blurRadius * 2,
    -blurRadius * 2,
    canvas.width + blurRadius * 4,
    canvas.height + blurRadius * 4,
  );
  context.filter = "none";
  context.globalAlpha = generated.composition === "orbit" ? 0.76 : 0.8;
  context.drawImage(source, 0, 0);
  context.globalAlpha = 1;
}

function addFinishTexture(canvas, context, seedHash, grain) {
  if (!grain) return;

  const image = context.getImageData(0, 0, canvas.width, canvas.height);
  const data = image.data;
  const amount = 1.15;

  for (let pixelY = 0; pixelY < canvas.height; pixelY += 1) {
    for (let pixelX = 0; pixelX < canvas.width; pixelX += 1) {
      const offset = (pixelY * canvas.width + pixelX) * 4;
      const noise = grainNoise(pixelX, pixelY, seedHash ^ 0x7f4a7c15) * amount;
      data[offset] = clamp(data[offset] + noise, 0, 255);
      data[offset + 1] = clamp(data[offset + 1] + noise, 0, 255);
      data[offset + 2] = clamp(data[offset + 2] + noise, 0, 255);
    }
  }

  context.putImageData(image, 0, 0);
}

function renderGradientRaster({ seed, palette, layers, spread, softness, grain }) {
  const random = mulberry32(hashString(seed));
  const normalizedPalette = palette.map(normalizeHex);
  const generated = createGradientFields(random, normalizedPalette, layers, spread, softness);
  const canvas = document.createElement("canvas");
  canvas.width = RASTER_WIDTH;
  canvas.height = RASTER_HEIGHT;
  const context = canvas.getContext("2d", { alpha: false });
  const image = context.createImageData(RASTER_WIDTH, RASTER_HEIGHT);
  const data = image.data;
  const aspect = RASTER_WIDTH / RASTER_HEIGHT;
  const seedHash = hashString(`${seed}:grain`);
  const directionX = Math.cos(generated.direction);
  const directionY = Math.sin(generated.direction);

  for (let pixelY = 0; pixelY < RASTER_HEIGHT; pixelY += 1) {
    const y = pixelY / (RASTER_HEIGHT - 1);
    for (let pixelX = 0; pixelX < RASTER_WIDTH; pixelX += 1) {
      const x = pixelX / (RASTER_WIDTH - 1);
      const warp = flowWarp(x, y, seedHash, generated.composition);
      const flowX = x
        + warp.x
        + 0.024 * Math.sin(y * 2.7 + seedHash * 0.000001)
        + 0.008 * Math.sin((x + y) * 3.1 - seedHash * 0.0000014);
      const flowY = y
        + warp.y
        + 0.022 * Math.cos(x * 2.6 + seedHash * 0.000002)
        + 0.007 * Math.sin((y - x) * 3.0 + seedHash * 0.0000008);
      const position = (flowX - 0.5) * directionX + (flowY - 0.5) * directionY + 0.5;
      const basePosition = clamp(position, 0, 1);
      const pivot = generated.composition === "horizon"
        ? 0.56
        : generated.composition === "column"
          ? 0.5
          : 0.46;
      let color = basePosition < pivot
        ? mixLinearColors(generated.colors.light, generated.colors.core, basePosition / pivot)
        : mixLinearColors(generated.colors.core, generated.colors.deep, (basePosition - pivot) / (1 - pivot));

      for (const field of generated.fields) {
        const influence = clamp(fieldInfluence(field, flowX, flowY, aspect, generated.softnessScale) * field.strength * 1.22, 0, 0.96);
        if (field.mode === "screen") {
          color = [
            1 - (1 - color[0]) * (1 - field.color[0] * influence),
            1 - (1 - color[1]) * (1 - field.color[1] * influence),
            1 - (1 - color[2]) * (1 - field.color[2] * influence),
          ];
        } else if (field.mode === "hue") {
          const baseHsl = linearColorToHsl(color);
          const hueInfluence = influence * 0.7;
          const targetSaturation = clamp(Math.max(field.hsl.saturation * 0.82, 0.46), 0.46, 0.72);
          const targetLightness = clamp(lerp(baseHsl.lightness, field.hsl.lightness, 0.72), 0.16, 0.9);
          color = hslToLinearColor({
            hue: interpolateHue(baseHsl.hue, field.hsl.hue, hueInfluence),
            saturation: clamp(lerp(baseHsl.saturation, targetSaturation, hueInfluence * 0.66), 0.28, 0.82),
            lightness: clamp(lerp(baseHsl.lightness, targetLightness, influence * 0.76), 0.12, 0.92),
          });
        } else {
          color = mixLinearColors(color, field.color, influence);
        }
      }

      const shapeOverlay = referenceShapeOverlay(flowX, flowY, seedHash, generated.composition, aspect);
      if (shapeOverlay.shadow > 0.001) {
        color = mixLinearColors(color, generated.colors.deep, shapeOverlay.shadow);
      }
      if (shapeOverlay.light > 0.001) {
        color = mixLinearColors(color, generated.colors.light, shapeOverlay.light);
      }

      const macroOverlay = macroVolumeOverlay(flowX, flowY, seedHash, generated.composition, aspect);
      if (macroOverlay.shadow > 0.001) {
        color = mixLinearColors(color, generated.colors.deep, macroOverlay.shadow);
      }
      if (macroOverlay.light > 0.001) {
        color = mixLinearColors(color, generated.colors.light, macroOverlay.light);
      }

      const countertoneAmount = countertoneWash(flowX, flowY, seedHash, generated.composition, aspect)
        * (generated.accentContrast > 52 ? 0.9 : 0.5);
      if (countertoneAmount > 0.002) {
        const baseHsl = linearColorToHsl(color);
        const highContrast = generated.accentContrast > 52;
        const coreTone = highContrast ? smootherstep(0.12, 0.3, countertoneAmount) : smootherstep(0.16, 0.36, countertoneAmount) * 0.22;
        const edgeTone = countertoneAmount * (highContrast ? 0.34 : 0.28);
        const hueAmount = clamp(edgeTone + coreTone * 0.62, 0, highContrast ? 0.78 : 0.48);
        const targetSaturation = highContrast
          ? clamp(Math.max(generated.countertoneMixHsl.saturation * 0.9, 0.5), 0.5, 0.78)
          : Math.max(generated.countertoneMixHsl.saturation, 0.54);
        const targetLightness = highContrast
          ? clamp(Math.max(generated.countertoneMixHsl.lightness, 0.68), 0.62, 0.86)
          : generated.countertoneMixHsl.lightness;
        color = hslToLinearColor({
          hue: interpolateHue(baseHsl.hue, generated.countertoneMixHsl.hue, hueAmount),
          saturation: clamp(
            lerp(baseHsl.saturation, targetSaturation, edgeTone * 0.9 + coreTone * 0.38),
            0.24,
            0.82,
          ),
          lightness: clamp(
            lerp(baseHsl.lightness, targetLightness, edgeTone * 0.8 + coreTone * 0.32),
            0.16,
            0.9,
          ),
        });
      }

      if (generated.composition === "orbit") {
        const orbitOverlay = orbitSilkOverlay(flowX, flowY, seedHash, aspect);
        color = mixLinearColors(color, generated.colors.deep, orbitOverlay.shadow);
        color = [
          1 - (1 - color[0]) * (1 - orbitOverlay.light),
          1 - (1 - color[1]) * (1 - orbitOverlay.light),
          1 - (1 - color[2]) * (1 - orbitOverlay.light),
        ];
      }

      const volume = cloudVolume(flowX, flowY, seedHash);
      color = volume >= 0
        ? mixLinearColors(color, generated.colors.light, volume * 0.29)
        : mixLinearColors(color, generated.colors.deep, -volume * 0.26);
      const silk = silkDetail(flowX, flowY, seedHash, generated.composition);
      color = mixLinearColors(color, generated.colors.light, silk);
      color = polishLinearColor(color, generated);
      const radialVignette = ((flowX - 0.5) ** 2 + (flowY - 0.5) ** 2) * 0.038;
      const atmosphere = cloudTone(flowX, flowY, seedHash);
      const texture = grain ? grainNoise(pixelX, pixelY, seedHash) * 0.0025 : 0;
      const pixelOffset = (pixelY * RASTER_WIDTH + pixelX) * 4;
      data[pixelOffset] = linearToSrgb(color[0] - radialVignette + atmosphere + texture);
      data[pixelOffset + 1] = linearToSrgb(color[1] - radialVignette + atmosphere + texture);
      data[pixelOffset + 2] = linearToSrgb(color[2] - radialVignette + atmosphere + texture);
      data[pixelOffset + 3] = 255;
    }
  }

  context.putImageData(image, 0, 0);
  softenRasterCanvas(canvas, context, generated);
  addFinishTexture(canvas, context, seedHash, grain);
  return {
    dataUrl: canvas.toDataURL("image/png"),
    composition: generated.composition,
    layoutVariant: generated.layoutVariant,
    formCount: generated.fields.length,
  };
}

function buildSvg(options) {
  const raster = renderGradientRaster(options);
  const [deep, core, light, accent, bridge] = options.palette.map(normalizeHex);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${SVG_WIDTH} ${SVG_HEIGHT}" preserveAspectRatio="xMidYMid slice" role="img" data-composition="${raster.composition}" aria-label="Layered radial gradient generated from seed ${escapeHtml(options.seed)}"><image width="${SVG_WIDTH}" height="${SVG_HEIGHT}" href="${raster.dataUrl}"/></svg>`;
  const css = `background:
  radial-gradient(ellipse 36% 34% at 20% 54%, ${bridge ?? light} 0%, transparent 100%),
  radial-gradient(ellipse 54% 44% at 88% 72%, ${light} 0%, transparent 100%),
  linear-gradient(${raster.composition === "column" ? "90deg" : "35deg"}, ${light} 0%, ${core} 46%, ${deep} 100%);`;

  return { ...raster, svg, css };
}

function renderPaletteControls() {
  elements.paletteGrid.innerHTML = state.palette
    .map(
      (color, index) => `
        <label class="swatch-field">
          <input class="swatch-color" type="color" value="${color}" data-color-index="${index}" aria-label="颜色 ${index + 1}" />
          <input
            class="hex-input"
            type="text"
            value="${color.toUpperCase()}"
            data-hex-index="${index}"
            aria-label="颜色 ${index + 1} Hex"
            spellcheck="false"
            autocomplete="off"
            maxlength="7"
          />
        </label>`,
    )
    .join("");
}

function render() {
  state.layers = Number(elements.layersInput.value);
  state.spread = Number(elements.spreadInput.value);
  state.softness = Number(elements.softnessInput.value);
  state.grain = elements.grainInput.checked;
  state.seed = elements.seedInput.value.trim() || randomSeed();
  elements.seedInput.value = state.seed;

  const generated = buildSvg(state);
  state.svg = generated.svg;
  state.css = generated.css;
  elements.preview.innerHTML = `<img src="${generated.dataUrl}" alt="Layered radial gradient generated from seed ${escapeHtml(state.seed)}" />`;
  elements.preview.dataset.composition = generated.composition;
  elements.preview.dataset.layout = String(generated.layoutVariant);
  elements.codeOutput.value = generated.css;
  elements.seedLabel.textContent = `seed ${state.seed}`;
  elements.layerLabel.textContent = `${generated.formCount} soft forms`;
  elements.layersValue.textContent = state.layers;
  elements.spreadValue.textContent = `${state.spread}%`;
  elements.softnessValue.textContent = `${state.softness}%`;
}

function showToast(message) {
  clearTimeout(toastTimer);
  elements.toast.textContent = message;
  elements.toast.classList.add("visible");
  toastTimer = setTimeout(() => {
    elements.toast.classList.remove("visible");
  }, 1500);
}

async function copyText(value, successMessage) {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(value);
      showToast(successMessage);
      return;
    }

    const copyField = document.createElement("textarea");
    copyField.value = value;
    copyField.setAttribute("readonly", "");
    copyField.style.position = "fixed";
    copyField.style.inset = "0 auto auto 0";
    copyField.style.width = "1px";
    copyField.style.height = "1px";
    copyField.style.opacity = "0";
    document.body.append(copyField);
    copyField.select();
    copyField.setSelectionRange(0, copyField.value.length);
    const copied = document.execCommand("copy");
    copyField.remove();

    if (!copied) {
      throw new Error("Copy command failed");
    }

    showToast(successMessage);
  } catch {
    showToast("复制失败，请手动复制");
  }
}

function downloadSvg() {
  const blob = new Blob([state.svg], { type: "image/svg+xml" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `layered-radial-${state.seed}.svg`;
  document.body.append(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
  showToast("SVG 已下载");
}

function rotatePalette() {
  state.palette = createReferencePalette(mulberry32(hashString(`${state.seed}:${randomSeed()}:palette`)));
  renderPaletteControls();
  render();
}

function syncPaletteToSeed(seed) {
  state.palette = createReferencePalette(mulberry32(hashString(`${seed}:palette`)));
  renderPaletteControls();
}

function applySeedInput() {
  clearTimeout(seedInputTimer);
  const seed = elements.seedInput.value.trim();
  if (seed) {
    syncPaletteToSeed(seed);
  }
  render();
}

function scheduleSeedRender() {
  clearTimeout(seedInputTimer);
  seedInputTimer = setTimeout(() => {
    applySeedInput();
  }, 180);
}

function randomizeParameters() {
  elements.layersInput.value = String(randomInteger(8, 12));
  elements.spreadInput.value = String(randomInteger(58, 88));
  elements.softnessInput.value = String(randomInteger(58, 74));
}

function handleAction(action) {
  if (action === "randomize") {
    const seed = randomSeed();
    elements.seedInput.value = seed;
    state.palette = createReferencePalette(mulberry32(hashString(`${seed}:palette`)));
    randomizeParameters();
    renderPaletteControls();
    render();
    showToast("已生成");
  }

  if (action === "refresh-seed") {
    const seed = randomSeed();
    elements.seedInput.value = seed;
    syncPaletteToSeed(seed);
    render();
  }

  if (action === "palette") {
    rotatePalette();
  }

  if (action === "randomize-params") {
    randomizeParameters();
    render();
    showToast("参数已随机");
  }

  if (action === "copy-svg") {
    copyText(state.svg, "SVG 已复制");
  }

  if (action === "copy-css") {
    copyText(state.css, "CSS 已复制");
  }

  if (action === "copy-seed") {
    copyText(state.seed, "Seed 已复制");
  }

  if (action === "download-svg") {
    downloadSvg();
  }
}

function bindEvents() {
  document.addEventListener("click", (event) => {
    const button = event.target.closest("[data-action]");
    if (!button) return;
    handleAction(button.dataset.action);
  });

  elements.seedInput.addEventListener("input", scheduleSeedRender);
  elements.seedInput.addEventListener("change", applySeedInput);
  elements.seedInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      applySeedInput();
    }
  });
  elements.layersInput.addEventListener("input", render);
  elements.spreadInput.addEventListener("input", render);
  elements.softnessInput.addEventListener("input", render);
  elements.grainInput.addEventListener("change", render);

  elements.paletteGrid.addEventListener("input", (event) => {
    const colorInput = event.target.closest("[data-color-index]");
    if (colorInput) {
      const color = normalizeHex(colorInput.value);
      state.palette[Number(colorInput.dataset.colorIndex)] = color;
      const hexInput = colorInput.closest(".swatch-field")?.querySelector("[data-hex-index]");
      if (hexInput) {
        hexInput.value = color.toUpperCase();
        hexInput.classList.remove("is-invalid");
      }
      render();
      return;
    }

    const hexInput = event.target.closest("[data-hex-index]");
    if (!hexInput) return;

    const color = parseHexInput(hexInput.value);
    if (!color) {
      hexInput.classList.toggle("is-invalid", hexInput.value.trim().length >= 6);
      return;
    }

    const index = Number(hexInput.dataset.hexIndex);
    state.palette[index] = color;
    hexInput.value = color.toUpperCase();
    hexInput.classList.remove("is-invalid");
    const colorInputForHex = hexInput.closest(".swatch-field")?.querySelector("[data-color-index]");
    if (colorInputForHex) {
      colorInputForHex.value = color;
    }
    render();
  });

  elements.paletteGrid.addEventListener("blur", (event) => {
    const hexInput = event.target.closest("[data-hex-index]");
    if (!hexInput) return;

    const index = Number(hexInput.dataset.hexIndex);
    hexInput.value = state.palette[index].toUpperCase();
    hexInput.classList.remove("is-invalid");
  }, true);
}

function init() {
  state.seed = randomSeed();
  state.palette = createReferencePalette(mulberry32(hashString(`${state.seed}:palette`)));
  elements.seedInput.value = state.seed;
  renderPaletteControls();
  bindEvents();
  render();
}

init();
