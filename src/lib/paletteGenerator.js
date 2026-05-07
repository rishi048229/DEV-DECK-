import { hexToRgb, rgbToHsl, hslToRgb, rgbToHex } from './colorUtils';

export const generatePalette = (baseHex, type, count = 5) => {
  const rgb = hexToRgb(baseHex);
  if (!rgb) return [];
  const hsl = rgbToHsl(rgb.r, rgb.g, rgb.b);
  
  let colors = [];
  
  switch (type) {
    case 'complementary':
      colors = [
        hsl,
        { ...hsl, h: (hsl.h + 180) % 360 }
      ];
      break;
    case 'analogous':
      for (let i = -2; i <= 2; i++) {
        colors.push({ ...hsl, h: (hsl.h + (i * 30) + 360) % 360 });
      }
      break;
    case 'triadic':
      colors = [
        hsl,
        { ...hsl, h: (hsl.h + 120) % 360 },
        { ...hsl, h: (hsl.h + 240) % 360 }
      ];
      break;
    case 'monochromatic':
      for (let i = 0; i < count; i++) {
        colors.push({ ...hsl, l: Math.max(10, Math.min(90, 20 + (i * (70 / count)))) });
      }
      break;
    case 'split-complementary':
      colors = [
        hsl,
        { ...hsl, h: (hsl.h + 150) % 360 },
        { ...hsl, h: (hsl.h + 210) % 360 }
      ];
      break;
    default:
      colors = [hsl];
  }

  // Adjust to requested count
  if (colors.length < count) {
    const originalLength = colors.length;
    for (let i = 0; i < count - originalLength; i++) {
      colors.push({ ...colors[i % originalLength], l: Math.max(10, Math.min(90, colors[i % originalLength].l + (i + 1) * 10)) });
    }
  }

  return colors.slice(0, count).map(c => {
    const r = hslToRgb(c.h, c.s, c.l);
    return {
      hex: rgbToHex(r.r, r.g, r.b),
      rgb: `rgb(${r.r}, ${r.g}, ${r.b})`,
      hsl: `hsl(${c.h}, ${c.s}%, ${c.l}%)`,
      brightness: (r.r * 299 + r.g * 587 + r.b * 114) / 1000
    };
  });
};
