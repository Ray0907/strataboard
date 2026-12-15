export const bauhaus1923 = {
  "id": "bauhaus-1923",
  "name": "Bauhaus 1923 Weimar",
  "era": "1923 Constructivist Print",
  "category": "Art & Editorial",
  "sourceMode": "Curated archive study",
  "feels": "Archival off-white cotton paper anchored by crisp 0px black rules, bold primary geometry, and fearless asymmetric balance.",
  "rules": [
    "Zero border-radius (0px) everywhere; geometry is defined by crisp 2px #141413 structural rules.",
    "Paper #F5F1E6 carries 70% area; cobalt #1B45A8 and vermilion #C62E21 never exceed 12% combined.",
    "Display headings scale tightly (line-height 1.0, weight 700, tracking -0.035em) like woodblock posters.",
    "Asymmetric golden columns (38% / 62%) align strictly to a 12px baseline grid.",
    "Motion is crisp and linear-snapped (150ms cubic-bezier(0.25, 1, 0.5, 1)) with zero bouncy overshoot."
  ],
  "fontSwaps": [
    {
      "source": "Futura / Universal",
      "swap": "Plus Jakarta Sans",
      "license": "OFL (Google Fonts)"
    },
    {
      "source": "Letter Gothic",
      "swap": "JetBrains Mono",
      "license": "OFL (Google Fonts)"
    }
  ],
  "avoid": [
    "Soft blurred shadows, glassmorphism, or rounded corners above 0px",
    "Pastel washes that dilute primary pigment contrast",
    "Centered symmetrical card rows that erase constructivist tension"
  ],
  "tier1": {
    "colors": [
      {
        "id": "paper-100",
        "label": "Cotton Paper",
        "value": "#F5F1E6",
        "share": 48
      },
      {
        "id": "stock-50",
        "label": "Poster Stock",
        "value": "#FCF9F2",
        "share": 20
      },
      {
        "id": "linen-200",
        "label": "Press Bed",
        "value": "#E8E2D2",
        "share": 10
      },
      {
        "id": "rule-black",
        "label": "Rule Ink",
        "value": "#141413",
        "share": 10
      },
      {
        "id": "charcoal-700",
        "label": "Graphite Ink",
        "value": "#45433D",
        "share": 4
      },
      {
        "id": "vermilion-600",
        "label": "Weimar Red",
        "value": "#C62E21",
        "share": 4
      },
      {
        "id": "ultramarine-700",
        "label": "Bauhaus Blue",
        "value": "#1B45A8",
        "share": 3
      },
      {
        "id": "ochre-200",
        "label": "Ochre Wash",
        "value": "#F5E4B8",
        "share": 1
      }
    ],
    "radius": {
      "control": 0,
      "well": 0,
      "panel": 0
    },
    "spacingUnit": 6,
    "motion": {
      "bezier": [
        0.25,
        1,
        0.5,
        1
      ],
      "durationMs": 150,
      "name": "Constructivist Cut"
    }
  },
  "tier2": [
    {
      "id": "bg-canvas",
      "label": "bg.canvas",
      "ref": "paper-100",
      "role": "L0 archival sheet"
    },
    {
      "id": "bg-recessed",
      "label": "bg.recessed",
      "ref": "linen-200",
      "role": "L1 inset specimen block"
    },
    {
      "id": "bg-surface",
      "label": "bg.surface",
      "ref": "stock-50",
      "role": "L2 high-contrast plate"
    },
    {
      "id": "fg-primary",
      "label": "fg.primary",
      "ref": "rule-black",
      "role": "Primary display & rules"
    },
    {
      "id": "fg-muted",
      "label": "fg.muted",
      "ref": "charcoal-700",
      "role": "Catalog annotations"
    },
    {
      "id": "border-subtle",
      "label": "border.subtle",
      "ref": "rule-black",
      "role": "Sharp 0px rule borders"
    },
    {
      "id": "accent-primary",
      "label": "accent.primary",
      "ref": "vermilion-600",
      "role": "Focal geometric accent"
    },
    {
      "id": "accent-on",
      "label": "accent.on",
      "ref": "stock-50",
      "role": "Knockout type on red"
    },
    {
      "id": "accent-soft",
      "label": "accent.soft",
      "ref": "ochre-200",
      "role": "Constructivist highlight"
    }
  ],
  "tier3": [
    {
      "id": "btn-primary-bg",
      "label": "button.primary.bg",
      "ref": "accent-primary",
      "component": "Action Block"
    },
    {
      "id": "btn-primary-fg",
      "label": "button.primary.fg",
      "ref": "accent-on",
      "component": "Action Block"
    },
    {
      "id": "panel-bg",
      "label": "panel.surface.bg",
      "ref": "bg-surface",
      "component": "Plate"
    },
    {
      "id": "panel-border",
      "label": "panel.surface.border",
      "ref": "border-subtle",
      "component": "Plate"
    },
    {
      "id": "node-bg",
      "label": "tokenNode.bg",
      "ref": "bg-recessed",
      "component": "Grid Cell"
    },
    {
      "id": "node-fg",
      "label": "tokenNode.fg",
      "ref": "fg-primary",
      "component": "Grid Cell"
    },
    {
      "id": "pin-wash",
      "label": "reviewPin.bg",
      "ref": "accent-soft",
      "component": "Margin Note"
    },
    {
      "id": "meta-fg",
      "label": "specMeta.fg",
      "ref": "fg-muted",
      "component": "Index"
    }
  ],
  "elevation": [
    {
      "level": "L0",
      "name": "Archival Stock",
      "bgRef": "bg-canvas",
      "border": "none",
      "radius": "0px",
      "shadow": "none",
      "z": 0,
      "note": "Raw exhibition sheet"
    },
    {
      "level": "L1",
      "name": "Press Grid Well",
      "bgRef": "bg-recessed",
      "border": "1px solid border.subtle",
      "radius": "0px",
      "shadow": "none",
      "z": 1,
      "note": "Nested specimen cells"
    },
    {
      "level": "L2",
      "name": "Exhibition Plate",
      "bgRef": "bg-surface",
      "border": "2px solid border.subtle",
      "radius": "0px",
      "shadow": "4px 4px 0 #141413",
      "z": 10,
      "note": "Hard offset ink register"
    },
    {
      "level": "L3",
      "name": "Floating Folio",
      "bgRef": "bg-surface",
      "border": "2px solid border.subtle",
      "radius": "0px",
      "shadow": "6px 6px 0 #141413",
      "z": 40,
      "note": "Layered print card"
    },
    {
      "level": "L4",
      "name": "Overlay Sheet",
      "bgRef": "bg-surface",
      "border": "2px solid border.subtle",
      "radius": "0px",
      "shadow": "10px 10px 0 #141413",
      "z": 100,
      "note": "Modal constructivist plate"
    }
  ],
  "typography": {
    "sans": "\"Plus Jakarta Sans\", Futura, sans-serif",
    "mono": "\"JetBrains Mono\", ui-monospace, monospace",
    "ratio": "1.333 Perfect Fourth",
    "scales": [
      {
        "role": "Display H1",
        "sizePx": 38,
        "lineHeight": 1,
        "weight": 700,
        "tracking": "-0.035em",
        "fgRef": "fg-primary",
        "bgRef": "bg-surface",
        "sample": "Form Follows Structure"
      },
      {
        "role": "Section H2",
        "sizePx": 24,
        "lineHeight": 1.15,
        "weight": 700,
        "tracking": "-0.025em",
        "fgRef": "fg-primary",
        "bgRef": "bg-surface",
        "sample": "Weimar Workshop Grid"
      },
      {
        "role": "Body Copy",
        "sizePx": 15,
        "lineHeight": 1.5,
        "weight": 400,
        "tracking": "0em",
        "fgRef": "fg-primary",
        "bgRef": "bg-surface",
        "sample": "Primary geometry removes ornament so hierarchy speaks directly."
      },
      {
        "role": "UI Metadata",
        "sizePx": 13,
        "lineHeight": 1.4,
        "weight": 600,
        "tracking": "0em",
        "fgRef": "fg-muted",
        "bgRef": "bg-surface",
        "sample": "Plate IV · 1923 Exhibition Catalog"
      },
      {
        "role": "Token Code",
        "sizePx": 13,
        "lineHeight": 1.5,
        "weight": 500,
        "tracking": "0em",
        "fgRef": "fg-primary",
        "bgRef": "bg-recessed",
        "isMono": true,
        "sample": "--raw-radius-panel: 0px;"
      }
    ]
  },
  "layout": {
    "columns": [
      {
        "label": "Index Column",
        "share": 38,
        "note": "Heavy geometric anchor"
      },
      {
        "label": "Poster Field",
        "share": 62,
        "note": "Asymmetric primary plate"
      }
    ],
    "maxWidth": "1240px",
    "gutter": "18px",
    "rhythmRatio": "3:1 (54px block / 18px cell)"
  },
  "signature": {
    "title": "Weimar Exhibition Schedule",
    "subtitle": "0px hairline rules with crisp hard-offset elevation",
    "items": [
      {
        "code": "W-01",
        "title": "Typography & Metal Workshop open critique",
        "owner": "Hall A",
        "status": "Open"
      },
      {
        "code": "W-02",
        "title": "Color Theory primary proportion seminar",
        "owner": "Studio 2",
        "status": "Active"
      },
      {
        "code": "W-03",
        "title": "Architectural drafting models review",
        "owner": "Atrium",
        "status": "Archived"
      }
    ]
  }
};
