export const swissArchitectural = {
  "id": "swiss-architectural",
  "name": "Swiss Architectural Stone",
  "era": "2026 Editorial Studio",
  "category": "Editorial & Tooling",
  "sourceMode": "Measured baseline",
  "feels": "Crisp gallery light with structural 1px hairlines, deliberate blueprint cobalt focus, and disciplined three-size typography.",
  "rules": [
    "Ground #F7F8FA with #FFFFFF elevated sheets and 1px #CFD5E2 hairlines; zero muddy drop shadows.",
    "Primary ink #111318 and muted ink #4F5769 maintain > 7.4:1 WCAG AAA contrast on white sheets.",
    "Concentric corner radii obey R_outer = R_inner + pad (6px controls, 10px wells, 14px panels).",
    "Asymmetric workspace ratio 24% rail / 76% workbench; section rhythm is 3x internal card padding.",
    "All state transitions run 160ms to 240ms on cubic-bezier(0.22, 1, 0.36, 1); zero transition: all."
  ],
  "fontSwaps": [
    {
      "source": "Neue Haas Grotesk",
      "swap": "Plus Jakarta Sans",
      "license": "OFL (Google Fonts)"
    },
    {
      "source": "SF Mono / Berkeley Mono",
      "swap": "JetBrains Mono",
      "license": "OFL (Google Fonts)"
    }
  ],
  "avoid": [
    "Warm beige defaults or low-contrast grey labels below 4.5:1",
    "Nested bordered card-in-card cages where whitespace or 1px hairlines suffice",
    "Decorative non-interactive chips or ALL CAPS eyebrow kickers above headings"
  ],
  "tier1": {
    "colors": [
      {
        "id": "stone-50",
        "label": "Stone 50",
        "value": "#F7F8FA",
        "share": 42
      },
      {
        "id": "white",
        "label": "Pure Sheet",
        "value": "#FFFFFF",
        "share": 28
      },
      {
        "id": "stone-100",
        "label": "Stone 100",
        "value": "#EEF0F4",
        "share": 12
      },
      {
        "id": "stone-300",
        "label": "Rule 300",
        "value": "#CFD5E2",
        "share": 5
      },
      {
        "id": "ink-950",
        "label": "Carbon 950",
        "value": "#111318",
        "share": 7
      },
      {
        "id": "ink-500",
        "label": "Graphite 500",
        "value": "#4F5769",
        "share": 3
      },
      {
        "id": "cobalt-600",
        "label": "Cobalt 600",
        "value": "#1D4ED8",
        "share": 2
      },
      {
        "id": "cobalt-100",
        "label": "Cobalt Tint",
        "value": "#DBEAFE",
        "share": 1
      }
    ],
    "radius": {
      "control": 6,
      "well": 10,
      "panel": 14
    },
    "spacingUnit": 4,
    "motion": {
      "bezier": [
        0.22,
        1,
        0.36,
        1
      ],
      "durationMs": 180,
      "name": "Architectural Out"
    }
  },
  "tier2": [
    {
      "id": "bg-canvas",
      "label": "bg.canvas",
      "ref": "stone-50",
      "role": "L0 viewport backdrop"
    },
    {
      "id": "bg-recessed",
      "label": "bg.recessed",
      "ref": "stone-100",
      "role": "L1 code wells & tracks"
    },
    {
      "id": "bg-surface",
      "label": "bg.surface",
      "ref": "white",
      "role": "L2 primary drafting panel"
    },
    {
      "id": "fg-primary",
      "label": "fg.primary",
      "ref": "ink-950",
      "role": "Headings & primary prose"
    },
    {
      "id": "fg-muted",
      "label": "fg.muted",
      "ref": "ink-500",
      "role": "Secondary specs & captions"
    },
    {
      "id": "border-subtle",
      "label": "border.subtle",
      "ref": "stone-300",
      "role": "1px structural hairlines"
    },
    {
      "id": "accent-primary",
      "label": "accent.primary",
      "ref": "cobalt-600",
      "role": "Primary CTA & active tier"
    },
    {
      "id": "accent-on",
      "label": "accent.on",
      "ref": "white",
      "role": "Foreground on primary accent"
    },
    {
      "id": "accent-soft",
      "label": "accent.soft",
      "ref": "cobalt-100",
      "role": "Selected node wash"
    }
  ],
  "tier3": [
    {
      "id": "btn-primary-bg",
      "label": "button.primary.bg",
      "ref": "accent-primary",
      "component": "Button"
    },
    {
      "id": "btn-primary-fg",
      "label": "button.primary.fg",
      "ref": "accent-on",
      "component": "Button"
    },
    {
      "id": "panel-bg",
      "label": "panel.surface.bg",
      "ref": "bg-surface",
      "component": "Panel"
    },
    {
      "id": "panel-border",
      "label": "panel.surface.border",
      "ref": "border-subtle",
      "component": "Panel"
    },
    {
      "id": "node-bg",
      "label": "tokenNode.bg",
      "ref": "bg-recessed",
      "component": "Token Node"
    },
    {
      "id": "node-fg",
      "label": "tokenNode.fg",
      "ref": "fg-primary",
      "component": "Token Node"
    },
    {
      "id": "pin-wash",
      "label": "reviewPin.bg",
      "ref": "accent-soft",
      "component": "Review Pin"
    },
    {
      "id": "meta-fg",
      "label": "specMeta.fg",
      "ref": "fg-muted",
      "component": "Spec Table"
    }
  ],
  "elevation": [
    {
      "level": "L0",
      "name": "Viewport Canvas",
      "bgRef": "bg-canvas",
      "border": "none",
      "radius": "0px",
      "shadow": "none",
      "z": 0,
      "note": "Continuous gallery backdrop"
    },
    {
      "level": "L1",
      "name": "Recessed Well",
      "bgRef": "bg-recessed",
      "border": "1px solid border.subtle",
      "radius": "10px",
      "shadow": "inset 0 1px 0 rgba(17,19,24,0.03)",
      "z": 1,
      "note": "Token tracks and segmented trays"
    },
    {
      "level": "L2",
      "name": "Drafting Surface",
      "bgRef": "bg-surface",
      "border": "1px solid border.subtle",
      "radius": "14px",
      "shadow": "0 1px 2px rgba(17,19,24,0.04)",
      "z": 10,
      "note": "Primary boards and specimen sheets"
    },
    {
      "level": "L3",
      "name": "Floating Inspector",
      "bgRef": "bg-surface",
      "border": "1px solid border.subtle",
      "radius": "14px",
      "shadow": "0 10px 28px rgba(17,19,24,0.09)",
      "z": 40,
      "note": "Sticky bars and review drawer"
    },
    {
      "level": "L4",
      "name": "Top-Layer Modal",
      "bgRef": "bg-surface",
      "border": "1px solid border.subtle",
      "radius": "18px",
      "shadow": "0 24px 56px rgba(17,19,24,0.18)",
      "z": 100,
      "note": "Native <dialog> export & import"
    }
  ],
  "typography": {
    "sans": "\"Plus Jakarta Sans\", system-ui, sans-serif",
    "mono": "\"JetBrains Mono\", ui-monospace, monospace",
    "ratio": "1.250 Major Third",
    "scales": [
      {
        "role": "Display H1",
        "sizePx": 36,
        "lineHeight": 1.1,
        "weight": 700,
        "tracking": "-0.03em",
        "fgRef": "fg-primary",
        "bgRef": "bg-surface",
        "sample": "Hierarchy carries clarity"
      },
      {
        "role": "Section H2",
        "sizePx": 22,
        "lineHeight": 1.25,
        "weight": 600,
        "tracking": "-0.02em",
        "fgRef": "fg-primary",
        "bgRef": "bg-surface",
        "sample": "Three-tier token cascade"
      },
      {
        "role": "Body Copy",
        "sizePx": 15,
        "lineHeight": 1.55,
        "weight": 400,
        "tracking": "-0.005em",
        "fgRef": "fg-primary",
        "bgRef": "bg-surface",
        "sample": "Every component token resolves explicitly through a semantic role."
      },
      {
        "role": "UI Metadata",
        "sizePx": 13,
        "lineHeight": 1.4,
        "weight": 500,
        "tracking": "0em",
        "fgRef": "fg-muted",
        "bgRef": "bg-surface",
        "sample": "bg.surface -> #FFFFFF (14.8:1 AAA)"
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
        "sample": "--comp-panel-bg: var(--sem-bg-surface);"
      }
    ]
  },
  "layout": {
    "columns": [
      {
        "label": "Outline Rail",
        "share": 24,
        "note": "Sticky strata index"
      },
      {
        "label": "Primary Stage",
        "share": 52,
        "note": "Specimen & cascade canvas"
      },
      {
        "label": "Inspector",
        "share": 24,
        "note": "Lineage & live review"
      }
    ],
    "maxWidth": "1320px",
    "gutter": "20px",
    "rhythmRatio": "3:1 (48px section / 16px item)"
  },
  "signature": {
    "title": "Architectural Spec Sheet",
    "subtitle": "Live token cascade monitor",
    "items": [
      {
        "code": "STR-101",
        "title": "Primitive color scale normalized to sRGB",
        "owner": "Tokens",
        "status": "Verified"
      },
      {
        "code": "STR-102",
        "title": "Concentric radius math validated on L2 panels",
        "owner": "Surface",
        "status": "Active"
      },
      {
        "code": "STR-103",
        "title": "WCAG AA contrast gate enforced across 5 scales",
        "owner": "Type",
        "status": "Verified"
      }
    ]
  }
};
