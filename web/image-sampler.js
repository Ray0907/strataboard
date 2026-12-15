// Client-side Canvas image palette quantizer (zero server uploads).

import { hexToRgb, relativeLuminance } from './core.js';

export function extractBoardFromImageFile(file, basePreset) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    const url = URL.createObjectURL(file);
    img.onload = () => {
      const canvas = document.createElement('canvas');
      const w = 96;
      const h = Math.max(48, Math.round((img.height / img.width) * w));
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(img, 0, 0, w, h);
      const { data } = ctx.getImageData(0, 0, w, h);
      URL.revokeObjectURL(url);

      const buckets = new Map();
      for (let i = 0; i < data.length; i += 4) {
        if (data[i + 3] < 200) continue;
        const r = Math.round(data[i] / 24) * 24;
        const g = Math.round(data[i + 1] / 24) * 24;
        const b = Math.round(data[i + 2] / 24) * 24;
        const hex = '#' + [r, g, b].map((v) => Math.min(255, v).toString(16).padStart(2, '0')).join('').toUpperCase();
        buckets.set(hex, (buckets.get(hex) || 0) + 1);
      }
      const sorted = Array.from(buckets.entries()).sort((a, b) => b[1] - a[1]);
      const byLum = sorted.slice(0, 14).map(([hex, count]) => ({ hex, count, lum: relativeLuminance(hex) }));
      const lightSorted = [...byLum].sort((a, b) => b.lum - a.lum);
      const darkSorted = [...byLum].sort((a, b) => a.lum - b.lum);
      const chromatic = [...byLum].sort((a, b) => {
        const sat = (h) => { const rgb = hexToRgb(h); return Math.max(...rgb) - Math.min(...rgb); };
        return sat(b.hex) - sat(a.hex);
      });

      const isDark = sorted[0] && relativeLuminance(sorted[0][0]) < 0.35;
      const ground = isDark ? (darkSorted[0]?.hex || '#111318') : (lightSorted[0]?.hex || '#F7F8FA');
      const surface = isDark ? (darkSorted[1]?.hex || '#1B1D24') : (lightSorted[1]?.hex || '#FFFFFF');
      const recessed = isDark ? (darkSorted[2]?.hex || '#262933') : (lightSorted[2]?.hex || '#EEF0F4');
      const ink = isDark ? '#F2F4F8' : '#111318';
      const muted = isDark ? '#B2BACB' : '#4F5769';
      const border = isDark ? '#343A4A' : '#CBD5E1';
      const accent = chromatic[0]?.hex || '#1D4ED8';
      const accentOn = relativeLuminance(accent) > 0.42 ? '#111318' : '#FFFFFF';

      const base = structuredClone(basePreset);
      base.id = `img-${Date.now()}`;
      base.name = `${file.name.replace(/\.[^.]+$/, '').slice(0, 28)} (Image)`;
      base.era = `Sampled ${new Date().toISOString().slice(0, 10)}`;
      base.category = 'Image Canvas Sample';
      base.sourceMode = 'Local Canvas pixel quantization';
      base.feels = `Extracted locally from "${file.name}" via client-side Canvas quantization without uploading to external servers.`;
      base.tier1.colors = [
        { id: 'img-ground', label: 'Ground', value: ground, share: 44 },
        { id: 'img-surface', label: 'Surface', value: surface, share: 24 },
        { id: 'img-recessed', label: 'Recessed', value: recessed, share: 12 },
        { id: 'img-border', label: 'Border', value: border, share: 6 },
        { id: 'img-ink', label: 'Primary Ink', value: ink, share: 7 },
        { id: 'img-muted', label: 'Muted Ink', value: muted, share: 3 },
        { id: 'img-accent', label: 'Chromatic Accent', value: accent, share: 3 },
        { id: 'img-accent-on', label: 'Accent On', value: accentOn, share: 1 }
      ];
      base.tier2 = [
        { id: 'bg-canvas', label: 'bg.canvas', ref: 'img-ground', role: 'L0 quantized dominant backdrop' },
        { id: 'bg-recessed', label: 'bg.recessed', ref: 'img-recessed', role: 'L1 secondary tone' },
        { id: 'bg-surface', label: 'bg.surface', ref: 'img-surface', role: 'L2 primary card plane' },
        { id: 'fg-primary', label: 'fg.primary', ref: 'img-ink', role: 'High-contrast ink' },
        { id: 'fg-muted', label: 'fg.muted', ref: 'img-muted', role: 'Secondary metadata ink' },
        { id: 'border-subtle', label: 'border.subtle', ref: 'img-border', role: 'Structural hairline' },
        { id: 'accent-primary', label: 'accent.primary', ref: 'img-accent', role: 'Highest chroma accent' },
        { id: 'accent-on', label: 'accent.on', ref: 'img-accent-on', role: 'Contrast ink on accent' },
        { id: 'accent-soft', label: 'accent.soft', ref: 'img-recessed', role: 'Soft highlight wash' }
      ];
      resolve(base);
    };
    img.onerror = () => reject(new Error('Could not read the image file'));
    img.src = url;
  });
}
