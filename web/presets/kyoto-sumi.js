export const kyotoSumi = {
  "id": "kyoto-sumi",
  "name": "Kyoto Paper & Sumi",
  "era": "2026 Editorial Print",
  "category": "Craft & Publishing",
  "sourceMode": "Curated editorial study",
  "feels": "Quiet unbleached washi ground, deep sumi ink, restrained forest-pine accents, and generous editorial margins.",
  "rules": [
    "Unbleached washi #F6F4EE ground with #FCFBF8 reading sheets and 1px #DDD9CE hairlines.",
    "Sumi ink #1E1D1A and warm stone #57544C keep body copy calm yet above 7.2:1 contrast.",
    "Deep Kyoto pine #1E4D3E carries interactive focus and active borders with zero garish saturation.",
    "Reading line length caps at 62ch with 1.65 line-height and spacious 32px section padding.",
    "Slow, poised transitions at 260ms cubic-bezier(0.25, 0.8, 0.25, 1) respect stillness."
  ],
  "fontSwaps": [
    {
      "source": "Hiragino Mincho / Yu Gothic",
      "swap": "Plus Jakarta Sans",
      "license": "OFL (Google Fonts)"
    },
    {
      "source": "IBMPlexMono",
      "swap": "JetBrains Mono",
      "license": "OFL (Google Fonts)"
    }
  ],
  "avoid": [
    "High-saturation neon accents or aggressive bounce animations",
    "Cramped multi-column KPI strips that destroy negative space",
    "Pure #000000 ink or cold blue-grey borders"
  ],
  "tier1": {
    "colors": [
      {
        "id": "washi-100",
        "label": "Washi 100",
        "value": "#F6F4EE",
        "share": 48
      },
      {
        "id": "paper-50",
        "label": "Sheet 50",
        "value": "#FCFBF8",
        "share": 25
      },
      {
        "id": "hemp-200",
        "label": "Hemp 200",
        "value": "#EBE7DC",
        "share": 10
      },
      {
        "id": "fiber-300",
        "label": "Fiber Rule",
        "value": "#D6D1C4",
        "share": 5
      },
      {
        "id": "sumi-900",
        "label": "Sumi 900",
        "value": "#1E1D1A",
        "share": 6
      },
      {
        "id": "moss-600",
        "label": "Stone 600",
        "value": "#57544C",
        "share": 3
      },
      {
        "id": "pine-700",
        "label": "Kyoto Pine",
        "value": "#1E4D3E",
        "share": 2
      },
      {
        "id": "pine-100",
        "label": "Tea Mist",
        "value": "#DCEAE3",
        "share": 1
      }
    ],
    "radius": {
      "control": 4,
      "well": 8,
      "panel": 10
    },
    "spacingUnit": 8,
    "motion": {
      "bezier": [
        0.25,
        0.8,
        0.25,
        1
      ],
      "durationMs": 260,
      "name": "Quiet Poise"
    }
  },
  "tier2": [
    {
      "id": "bg-canvas",
      "label": "bg.canvas",
      "ref": "washi-100",
      "role": "L0 unbleached ground"
    },
    {
      "id": "bg-recessed",
      "label": "bg.recessed",
      "ref": "hemp-200",
      "role": "L1 marginalia well"
    },
    {
      "id": "bg-surface",
      "label": "bg.surface",
      "ref": "paper-50",
      "role": "L2 primary folio sheet"
    },
    {
      "id": "fg-primary",
      "label": "fg.primary",
      "ref": "sumi-900",
      "role": "Sumi ink narrative"
    },
    {
      "id": "fg-muted",
      "label": "fg.muted",
      "ref": "moss-600",
      "role": "Colophon & dates"
    },
    {
      "id": "border-subtle",
      "label": "border.subtle",
      "ref": "fiber-300",
      "role": "Fine hairlines"
    },
    {
      "id": "accent-primary",
      "label": "accent.primary",
      "ref": "pine-700",
      "role": "Pine interactive seal"
    },
    {
      "id": "accent-on",
      "label": "accent.on",
      "ref": "paper-50",
      "role": "Ink on pine seal"
    },
    {
      "id": "accent-soft",
      "label": "accent.soft",
      "ref": "pine-100",
      "role": "Soft tea highlight"
    }
  ],
  "tier3": [
    {
      "id": "btn-primary-bg",
      "label": "button.primary.bg",
      "ref": "accent-primary",
      "component": "Seal Button"
    },
    {
      "id": "btn-primary-fg",
      "label": "button.primary.fg",
      "ref": "accent-on",
      "component": "Seal Button"
    },
    {
      "id": "panel-bg",
      "label": "panel.surface.bg",
      "ref": "bg-surface",
      "component": "Folio Sheet"
    },
    {
      "id": "panel-border",
      "label": "panel.surface.border",
      "ref": "border-subtle",
      "component": "Folio Sheet"
    },
    {
      "id": "node-bg",
      "label": "tokenNode.bg",
      "ref": "bg-recessed",
      "component": "Note Well"
    },
    {
      "id": "node-fg",
      "label": "tokenNode.fg",
      "ref": "fg-primary",
      "component": "Note Well"
    },
    {
      "id": "pin-wash",
      "label": "reviewPin.bg",
      "ref": "accent-soft",
      "component": "Margin Pin"
    },
    {
      "id": "meta-fg",
      "label": "specMeta.fg",
      "ref": "fg-muted",
      "component": "Colophon"
    }
  ],
  "elevation": [
    {
      "level": "L0",
      "name": "Washi Table",
      "bgRef": "bg-canvas",
      "border": "none",
      "radius": "0px",
      "shadow": "none",
      "z": 0,
      "note": "Warm organic ground"
    },
    {
      "level": "L1",
      "name": "Hemp Recess",
      "bgRef": "bg-recessed",
      "border": "1px solid border.subtle",
      "radius": "8px",
      "shadow": "none",
      "z": 1,
      "note": "Quiet marginalia track"
    },
    {
      "level": "L2",
      "name": "Folio Sheet",
      "bgRef": "bg-surface",
      "border": "1px solid border.subtle",
      "radius": "10px",
      "shadow": "0 2px 8px rgba(30,29,26,0.04)",
      "z": 10,
      "note": "Primary editorial plane"
    },
    {
      "level": "L3",
      "name": "Floating Slip",
      "bgRef": "bg-surface",
      "border": "1px solid border.subtle",
      "radius": "10px",
      "shadow": "0 10px 24px rgba(30,29,26,0.08)",
      "z": 40,
      "note": "Index drawer & notes"
    },
    {
      "level": "L4",
      "name": "Colophon Modal",
      "bgRef": "bg-surface",
      "border": "1px solid border.subtle",
      "radius": "12px",
      "shadow": "0 20px 48px rgba(30,29,26,0.14)",
      "z": 100,
      "note": "Focused export dialog"
    }
  ],
  "typography": {
    "sans": "\"Plus Jakarta Sans\", sans-serif",
    "mono": "\"JetBrains Mono\", ui-monospace, monospace",
    "ratio": "1.250 Editorial Scale",
    "scales": [
      {
        "role": "Display H1",
        "sizePx": 34,
        "lineHeight": 1.18,
        "weight": 600,
        "tracking": "-0.025em",
        "fgRef": "fg-primary",
        "bgRef": "bg-surface",
        "sample": "Quiet Material Order"
      },
      {
        "role": "Section H2",
        "sizePx": 22,
        "lineHeight": 1.3,
        "weight": 600,
        "tracking": "-0.015em",
        "fgRef": "fg-primary",
        "bgRef": "bg-surface",
        "sample": "Proportion & Negative Space"
      },
      {
        "role": "Body Copy",
        "sizePx": 15,
        "lineHeight": 1.65,
        "weight": 400,
        "tracking": "0em",
        "fgRef": "fg-primary",
        "bgRef": "bg-surface",
        "sample": "Ma (negative space) establishes visual hierarchy before a single border is drawn."
      },
      {
        "role": "UI Metadata",
        "sizePx": 13,
        "lineHeight": 1.45,
        "weight": 500,
        "tracking": "0em",
        "fgRef": "fg-muted",
        "bgRef": "bg-surface",
        "sample": "Edition 04 · Kyoto Studio Archive"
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
        "sample": "--sem-accent-primary: var(--raw-pine-700);"
      }
    ]
  },
  "layout": {
    "columns": [
      {
        "label": "Margin Index",
        "share": 26,
        "note": "Quiet colophon rail"
      },
      {
        "label": "Reading Measure",
        "share": 54,
        "note": "Max 62ch narrative"
      },
      {
        "label": "Breathing Margin",
        "share": 20,
        "note": "Intentional negative space"
      }
    ],
    "maxWidth": "1180px",
    "gutter": "28px",
    "rhythmRatio": "3.5:1 (56px chapter / 16px note)"
  },
  "signature": {
    "title": "Archive Edition Index",
    "subtitle": "Restrained sumi ink hierarchy with pine active state",
    "items": [
      {
        "code": "ED-01",
        "title": "Tonal paper grain and hairline calibration",
        "owner": "Print",
        "status": "Archived"
      },
      {
        "code": "ED-02",
        "title": "Vertical rhythm verified at 62ch reading width",
        "owner": "Type",
        "status": "Active"
      },
      {
        "code": "ED-03",
        "title": "Natural pine seal contrast checked above 9:1",
        "owner": "Color",
        "status": "Verified"
      }
    ]
  }
};
