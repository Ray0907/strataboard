export const atmosphericGlass = {
  "id": "atmospheric-glass",
  "name": "Atmospheric Glass",
  "era": "2026 Google DESIGN.md Spec",
  "category": "Spatial & AI UI",
  "sourceMode": "Google DESIGN.md reference",
  "feels": "Deep nocturnal navy backdrop beneath translucent crystalline layers, crisp sky-blue accents, and generous fluid spacing.",
  "rules": [
    "Deep navy ground #0B1326 paired with stepped tonal containers (#131B2E, #171F33, #222A3D).",
    "On-surface ink #DAE2FD and muted variant #B8C4DF preserve > 8.5:1 contrast over dark glass.",
    "Corner radii scale cleanly from 8px controls to 16px cards and 24px modal sheets.",
    "Translucent surfaces pair backdrop-filter blur with crisp 1px rgba(218, 226, 253, 0.16) rims.",
    "Motion breathes gently at 240ms cubic-bezier(0.22, 1, 0.36, 1) with zero jittery loops."
  ],
  "fontSwaps": [
    {
      "source": "Google Sans Flex",
      "swap": "Plus Jakarta Sans",
      "license": "OFL (Google Fonts)"
    },
    {
      "source": "Roboto Mono",
      "swap": "JetBrains Mono",
      "license": "OFL (Google Fonts)"
    }
  ],
  "avoid": [
    "Opaque white slabs floating harshly over deep atmospheric blue",
    "Semi-transparent text falling below 4.5:1 WCAG AA contrast",
    "Harsh neon magenta glows that overpower calm crystalline depth"
  ],
  "tier1": {
    "colors": [
      {
        "id": "navy-950",
        "label": "Atmosphere 950",
        "value": "#0B1326",
        "share": 44
      },
      {
        "id": "navy-900",
        "label": "Glass Low 900",
        "value": "#131B2E",
        "share": 22
      },
      {
        "id": "navy-800",
        "label": "Glass High 800",
        "value": "#222A3D",
        "share": 14
      },
      {
        "id": "rim-600",
        "label": "Crystal Rim",
        "value": "#3A4664",
        "share": 6
      },
      {
        "id": "ice-100",
        "label": "Ice Ink 100",
        "value": "#DAE2FD",
        "share": 7
      },
      {
        "id": "mist-300",
        "label": "Mist Ink 300",
        "value": "#B4C0DE",
        "share": 4
      },
      {
        "id": "sky-300",
        "label": "Luminous Sky",
        "value": "#93C5FD",
        "share": 2
      },
      {
        "id": "sky-900",
        "label": "Sky Wash",
        "value": "#1E3A5F",
        "share": 1
      }
    ],
    "radius": {
      "control": 8,
      "well": 12,
      "panel": 16
    },
    "spacingUnit": 8,
    "motion": {
      "bezier": [
        0.22,
        1,
        0.36,
        1
      ],
      "durationMs": 240,
      "name": "Atmospheric Drift"
    }
  },
  "tier2": [
    {
      "id": "bg-canvas",
      "label": "bg.canvas",
      "ref": "navy-950",
      "role": "L0 deep atmospheric sky"
    },
    {
      "id": "bg-recessed",
      "label": "bg.recessed",
      "ref": "navy-800",
      "role": "L1 crystalline elevated well"
    },
    {
      "id": "bg-surface",
      "label": "bg.surface",
      "ref": "navy-900",
      "role": "L2 frosted primary lens"
    },
    {
      "id": "fg-primary",
      "label": "fg.primary",
      "ref": "ice-100",
      "role": "Primary crystalline text"
    },
    {
      "id": "fg-muted",
      "label": "fg.muted",
      "ref": "mist-300",
      "role": "Secondary meteorological data"
    },
    {
      "id": "border-subtle",
      "label": "border.subtle",
      "ref": "rim-600",
      "role": "1px luminous rim edge"
    },
    {
      "id": "accent-primary",
      "label": "accent.primary",
      "ref": "sky-300",
      "role": "Active luminous control"
    },
    {
      "id": "accent-on",
      "label": "accent.on",
      "ref": "navy-950",
      "role": "Deep ink on luminous accent"
    },
    {
      "id": "accent-soft",
      "label": "accent.soft",
      "ref": "sky-900",
      "role": "Translucent active wash"
    }
  ],
  "tier3": [
    {
      "id": "btn-primary-bg",
      "label": "button.primary.bg",
      "ref": "accent-primary",
      "component": "Glass CTA"
    },
    {
      "id": "btn-primary-fg",
      "label": "button.primary.fg",
      "ref": "accent-on",
      "component": "Glass CTA"
    },
    {
      "id": "panel-bg",
      "label": "panel.surface.bg",
      "ref": "bg-surface",
      "component": "Glass Lens"
    },
    {
      "id": "panel-border",
      "label": "panel.surface.border",
      "ref": "border-subtle",
      "component": "Glass Lens"
    },
    {
      "id": "node-bg",
      "label": "tokenNode.bg",
      "ref": "bg-recessed",
      "component": "Metric Well"
    },
    {
      "id": "node-fg",
      "label": "tokenNode.fg",
      "ref": "fg-primary",
      "component": "Metric Well"
    },
    {
      "id": "pin-wash",
      "label": "reviewPin.bg",
      "ref": "accent-soft",
      "component": "Lens Pin"
    },
    {
      "id": "meta-fg",
      "label": "specMeta.fg",
      "ref": "fg-muted",
      "component": "Telemetry"
    }
  ],
  "elevation": [
    {
      "level": "L0",
      "name": "Deep Sky Canvas",
      "bgRef": "bg-canvas",
      "border": "none",
      "radius": "0px",
      "shadow": "none",
      "z": 0,
      "note": "Gradient atmospheric backdrop"
    },
    {
      "level": "L1",
      "name": "Frosted Lens",
      "bgRef": "bg-surface",
      "border": "1px solid border.subtle",
      "radius": "16px",
      "shadow": "inset 0 1px 0 rgba(218,226,253,0.12)",
      "z": 1,
      "note": "Translucent content container"
    },
    {
      "level": "L2",
      "name": "Elevated Crystal",
      "bgRef": "bg-recessed",
      "border": "1px solid border.subtle",
      "radius": "12px",
      "shadow": "0 8px 24px rgba(4,9,20,0.35)",
      "z": 10,
      "note": "Interactive cards & inputs"
    },
    {
      "level": "L3",
      "name": "Floating Sheet",
      "bgRef": "bg-recessed",
      "border": "1px solid border.subtle",
      "radius": "16px",
      "shadow": "0 16px 40px rgba(4,9,20,0.5)",
      "z": 40,
      "note": "Inspector drawer & menus"
    },
    {
      "level": "L4",
      "name": "Atmospheric Modal",
      "bgRef": "bg-surface",
      "border": "1px solid border.subtle",
      "radius": "20px",
      "shadow": "0 28px 64px rgba(4,9,20,0.65)",
      "z": 100,
      "note": "Top-layer dialog sheet"
    }
  ],
  "typography": {
    "sans": "\"Plus Jakarta Sans\", Inter, sans-serif",
    "mono": "\"JetBrains Mono\", ui-monospace, monospace",
    "ratio": "1.250 Luminous Scale",
    "scales": [
      {
        "role": "Display H1",
        "sizePx": 36,
        "lineHeight": 1.08,
        "weight": 700,
        "tracking": "-0.035em",
        "fgRef": "fg-primary",
        "bgRef": "bg-surface",
        "sample": "19° Clear Horizon"
      },
      {
        "role": "Section H2",
        "sizePx": 22,
        "lineHeight": 1.25,
        "weight": 600,
        "tracking": "-0.02em",
        "fgRef": "fg-primary",
        "bgRef": "bg-surface",
        "sample": "Barometric Depth & Layers"
      },
      {
        "role": "Body Copy",
        "sizePx": 15,
        "lineHeight": 1.55,
        "weight": 400,
        "tracking": "0em",
        "fgRef": "fg-primary",
        "bgRef": "bg-surface",
        "sample": "Stepped container luminance separates glass planes without muddy borders."
      },
      {
        "role": "UI Metadata",
        "sizePx": 13,
        "lineHeight": 1.4,
        "weight": 500,
        "tracking": "0em",
        "fgRef": "fg-muted",
        "bgRef": "bg-surface",
        "sample": "Humidity 54% · Pressure 1018 hPa"
      },
      {
        "role": "Token Code",
        "sizePx": 13,
        "lineHeight": 1.5,
        "weight": 400,
        "tracking": "0em",
        "fgRef": "fg-primary",
        "bgRef": "bg-recessed",
        "isMono": true,
        "sample": "backgroundColor: \"{colors.surface-container}\""
      }
    ]
  },
  "layout": {
    "columns": [
      {
        "label": "Conditions",
        "share": 40,
        "note": "Primary display glass card"
      },
      {
        "label": "Hourly Arc",
        "share": 35,
        "note": "Fluid telemetry strip"
      },
      {
        "label": "Atmosphere",
        "share": 25,
        "note": "Secondary metric stack"
      }
    ],
    "maxWidth": "1280px",
    "gutter": "20px",
    "rhythmRatio": "2.5:1 (40px band / 16px lens)"
  },
  "signature": {
    "title": "Atmospheric Depth Telemetry",
    "subtitle": "Stepped dark tonal containers with luminous sky accent",
    "items": [
      {
        "code": "ATM-01",
        "title": "Container-lowest to container-highest luminance ramp",
        "owner": "Elevation",
        "status": "Active"
      },
      {
        "code": "ATM-02",
        "title": "WCAG AA static contrast check on #131B2E glass",
        "owner": "A11y",
        "status": "Pass 11.9:1"
      },
      {
        "code": "ATM-03",
        "title": "Reduced-motion fallback disables backdrop blur drift",
        "owner": "Motion",
        "status": "Verified"
      }
    ]
  }
};
