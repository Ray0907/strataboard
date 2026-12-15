export const braunSk4 = {
  "id": "braun-sk4",
  "name": "Braun SK4 (Dieter Rams)",
  "era": "1956 Ulm Industrial",
  "category": "Hardware & Industrial",
  "sourceMode": "Curated material study",
  "feels": "Honest anodized aluminum and chalk enamel, machined 2px radii, tactile mechanical toggles, and one functional signal orange accent.",
  "rules": [
    "Chassis #ECEBE6 paired with enamel #F9F8F4 and machined charcoal #232321; zero decorative gradients.",
    "Signal orange #C84414 is reserved strictly for primary power/record switches (< 3% surface area).",
    "Corners stay machined at 2px on switches and 6px on housing frames; never bubbly pills on panels.",
    "Grid follows strict 8px modular dial spacing with 1px engraved #C5C2B8 hairline dividers.",
    "Mechanical transitions use snappy 140ms cubic-bezier(0.2, 0.9, 0.3, 1) mimicking physical detents."
  ],
  "fontSwaps": [
    {
      "source": "Akzidenz-Grotesk",
      "swap": "Plus Jakarta Sans",
      "license": "OFL (Google Fonts)"
    },
    {
      "source": "DIN Mono",
      "swap": "JetBrains Mono",
      "license": "OFL (Google Fonts)"
    }
  ],
  "avoid": [
    "Ornamental shadows or glossy skeuomorphic reflections",
    "Using signal orange for decorative headings or large background fills",
    "Rounded 24px consumer cards that break precision industrial geometry"
  ],
  "tier1": {
    "colors": [
      {
        "id": "aluminum-100",
        "label": "Aluminum 100",
        "value": "#ECEBE6",
        "share": 45
      },
      {
        "id": "enamel-50",
        "label": "Enamel 50",
        "value": "#F9F8F4",
        "share": 25
      },
      {
        "id": "ash-200",
        "label": "Dial Well 200",
        "value": "#DFDDD4",
        "share": 12
      },
      {
        "id": "groove-300",
        "label": "Groove 300",
        "value": "#BDBAA9",
        "share": 5
      },
      {
        "id": "bakelite-900",
        "label": "Bakelite 900",
        "value": "#232321",
        "share": 7
      },
      {
        "id": "graphite-600",
        "label": "Engraved 600",
        "value": "#52514B",
        "share": 3
      },
      {
        "id": "signal-orange",
        "label": "Signal Orange",
        "value": "#C84414",
        "share": 2
      },
      {
        "id": "orange-wash",
        "label": "Signal Tint",
        "value": "#F7E1D7",
        "share": 1
      }
    ],
    "radius": {
      "control": 2,
      "well": 4,
      "panel": 6
    },
    "spacingUnit": 8,
    "motion": {
      "bezier": [
        0.2,
        0.9,
        0.3,
        1
      ],
      "durationMs": 140,
      "name": "Mechanical Detent"
    }
  },
  "tier2": [
    {
      "id": "bg-canvas",
      "label": "bg.canvas",
      "ref": "aluminum-100",
      "role": "L0 brushed chassis"
    },
    {
      "id": "bg-recessed",
      "label": "bg.recessed",
      "ref": "ash-200",
      "role": "L1 recessed dial track"
    },
    {
      "id": "bg-surface",
      "label": "bg.surface",
      "ref": "enamel-50",
      "role": "L2 control faceplate"
    },
    {
      "id": "fg-primary",
      "label": "fg.primary",
      "ref": "bakelite-900",
      "role": "Primary dial markings"
    },
    {
      "id": "fg-muted",
      "label": "fg.muted",
      "ref": "graphite-600",
      "role": "Secondary calibrations"
    },
    {
      "id": "border-subtle",
      "label": "border.subtle",
      "ref": "groove-300",
      "role": "1px milled seam"
    },
    {
      "id": "accent-primary",
      "label": "accent.primary",
      "ref": "signal-orange",
      "role": "Active switch indicator"
    },
    {
      "id": "accent-on",
      "label": "accent.on",
      "ref": "enamel-50",
      "role": "Switch legend ink"
    },
    {
      "id": "accent-soft",
      "label": "accent.soft",
      "ref": "orange-wash",
      "role": "Tactile active ring"
    }
  ],
  "tier3": [
    {
      "id": "btn-primary-bg",
      "label": "button.primary.bg",
      "ref": "accent-primary",
      "component": "Switch"
    },
    {
      "id": "btn-primary-fg",
      "label": "button.primary.fg",
      "ref": "accent-on",
      "component": "Switch"
    },
    {
      "id": "panel-bg",
      "label": "panel.surface.bg",
      "ref": "bg-surface",
      "component": "Faceplate"
    },
    {
      "id": "panel-border",
      "label": "panel.surface.border",
      "ref": "border-subtle",
      "component": "Faceplate"
    },
    {
      "id": "node-bg",
      "label": "tokenNode.bg",
      "ref": "bg-recessed",
      "component": "Dial Track"
    },
    {
      "id": "node-fg",
      "label": "tokenNode.fg",
      "ref": "fg-primary",
      "component": "Dial Track"
    },
    {
      "id": "pin-wash",
      "label": "reviewPin.bg",
      "ref": "accent-soft",
      "component": "Calibration Pin"
    },
    {
      "id": "meta-fg",
      "label": "specMeta.fg",
      "ref": "fg-muted",
      "component": "Calibration"
    }
  ],
  "elevation": [
    {
      "level": "L0",
      "name": "Chassis Housing",
      "bgRef": "bg-canvas",
      "border": "none",
      "radius": "0px",
      "shadow": "none",
      "z": 0,
      "note": "Matte sheet metal base"
    },
    {
      "level": "L1",
      "name": "Milled Recess",
      "bgRef": "bg-recessed",
      "border": "1px solid border.subtle",
      "radius": "4px",
      "shadow": "inset 0 1px 2px rgba(35,35,33,0.08)",
      "z": 1,
      "note": "Slider and meter groove"
    },
    {
      "level": "L2",
      "name": "Enamel Faceplate",
      "bgRef": "bg-surface",
      "border": "1px solid border.subtle",
      "radius": "6px",
      "shadow": "0 1px 0 rgba(255,255,255,0.7)",
      "z": 10,
      "note": "Primary control deck"
    },
    {
      "level": "L3",
      "name": "Raised Keycap",
      "bgRef": "bg-surface",
      "border": "1px solid border.subtle",
      "radius": "2px",
      "shadow": "0 4px 10px rgba(35,35,33,0.1)",
      "z": 40,
      "note": "Physical toggle elevation"
    },
    {
      "level": "L4",
      "name": "Acrylic Lid Modal",
      "bgRef": "bg-surface",
      "border": "1px solid border.subtle",
      "radius": "6px",
      "shadow": "0 18px 40px rgba(35,35,33,0.18)",
      "z": 100,
      "note": "Top protective overlay"
    }
  ],
  "typography": {
    "sans": "\"Plus Jakarta Sans\", Helvetica, Arial, sans-serif",
    "mono": "\"JetBrains Mono\", ui-monospace, monospace",
    "ratio": "1.250 Functional Scale",
    "scales": [
      {
        "role": "Display H1",
        "sizePx": 32,
        "lineHeight": 1.15,
        "weight": 600,
        "tracking": "-0.02em",
        "fgRef": "fg-primary",
        "bgRef": "bg-surface",
        "sample": "Less, but better"
      },
      {
        "role": "Section H2",
        "sizePx": 20,
        "lineHeight": 1.25,
        "weight": 600,
        "tracking": "-0.015em",
        "fgRef": "fg-primary",
        "bgRef": "bg-surface",
        "sample": "Frequency & Balance Controls"
      },
      {
        "role": "Body Copy",
        "sizePx": 15,
        "lineHeight": 1.5,
        "weight": 400,
        "tracking": "0em",
        "fgRef": "fg-primary",
        "bgRef": "bg-surface",
        "sample": "Every visual element serves an honest operational function."
      },
      {
        "role": "UI Metadata",
        "sizePx": 13,
        "lineHeight": 1.4,
        "weight": 500,
        "tracking": "0em",
        "fgRef": "fg-muted",
        "bgRef": "bg-surface",
        "sample": "FM 98.4 MHz · Output +0.0 dB"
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
        "sample": "--raw-radius-control: 2px;"
      }
    ]
  },
  "layout": {
    "columns": [
      {
        "label": "Speaker Grille",
        "share": 33,
        "note": "Perforated acoustic bay"
      },
      {
        "label": "Control Matrix",
        "share": 42,
        "note": "Aligned rotary & toggles"
      },
      {
        "label": "Calibration",
        "share": 25,
        "note": "Numeric frequency readout"
      }
    ],
    "maxWidth": "1200px",
    "gutter": "16px",
    "rhythmRatio": "3:1 (48px bay / 16px dial)"
  },
  "signature": {
    "title": "SK4 Acoustic Control Deck",
    "subtitle": "Machined hairline channels & signal switch",
    "items": [
      {
        "code": "CH-01",
        "title": "Input impedance calibrated to 47k Ohm nominal",
        "owner": "Analog",
        "status": "Active"
      },
      {
        "code": "CH-02",
        "title": "Rotary balance detent locked at center zero",
        "owner": "Control",
        "status": "Locked"
      },
      {
        "code": "CH-03",
        "title": "Thermal standby circuit verified under load",
        "owner": "Power",
        "status": "Nominal"
      }
    ]
  }
};
