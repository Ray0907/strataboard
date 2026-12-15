export const linearPrecision = {
  "id": "linear-precision",
  "name": "Linear Precision Dark",
  "era": "2026 Keyboard-First SaaS",
  "category": "Software & OS",
  "sourceMode": "Measured from CSS spec",
  "feels": "Surgical near-black workspace with 1px specular top edges, restrained indigo focus, and weight-500 typographic discipline.",
  "rules": [
    "Ink #EDEDED / #A1A1AA on #0B0B0C ground; never pure #FFFFFF body text on dark canvas.",
    "Headings weight 500 at -0.025em tracking; body 14/22 weight 400; never bold 700 weights.",
    "Hairlines 1px white at 12% opacity plus top-edge specular gradient; zero blurred drop shadows.",
    "Radius 6px on controls and rows, 10px on panels; status dots carry hue while rows remain monochrome.",
    "Transitions complete in 120ms cubic-bezier(0.16, 1, 0.3, 1); nothing translates more than 4px."
  ],
  "fontSwaps": [
    {
      "source": "Inter Display",
      "swap": "Inter / Plus Jakarta Sans",
      "license": "OFL (Google Fonts)"
    },
    {
      "source": "Berkeley Mono",
      "swap": "JetBrains Mono",
      "license": "OFL (Google Fonts)"
    }
  ],
  "avoid": [
    "Neon glow blurs around dark buttons or cards",
    "Heavy 700 font weights that bloom on dark OLED screens",
    "Saturated row fills outside active focus or status indicators"
  ],
  "tier1": {
    "colors": [
      {
        "id": "void-950",
        "label": "Void 950",
        "value": "#0B0B0C",
        "share": 47
      },
      {
        "id": "slate-900",
        "label": "Panel 900",
        "value": "#121215",
        "share": 24
      },
      {
        "id": "slate-850",
        "label": "Elevated 850",
        "value": "#1B1B20",
        "share": 10
      },
      {
        "id": "wire-700",
        "label": "Hairline 700",
        "value": "#2B2B33",
        "share": 5
      },
      {
        "id": "chalk-100",
        "label": "Chalk 100",
        "value": "#EDEDED",
        "share": 6
      },
      {
        "id": "ash-400",
        "label": "Ash 400",
        "value": "#A1A1AA",
        "share": 4
      },
      {
        "id": "indigo-500",
        "label": "Indigo 500",
        "value": "#5E6AD2",
        "share": 2
      },
      {
        "id": "indigo-900",
        "label": "Indigo Wash",
        "value": "#1F2347",
        "share": 1
      },
      {
        "id": "white",
        "label": "CTA Label",
        "value": "#FFFFFF",
        "share": 1
      }
    ],
    "radius": {
      "control": 6,
      "well": 8,
      "panel": 10
    },
    "spacingUnit": 4,
    "motion": {
      "bezier": [
        0.16,
        1,
        0.3,
        1
      ],
      "durationMs": 120,
      "name": "Surgical Snap"
    }
  },
  "tier2": [
    {
      "id": "bg-canvas",
      "label": "bg.canvas",
      "ref": "void-950",
      "role": "L0 workspace ground"
    },
    {
      "id": "bg-recessed",
      "label": "bg.recessed",
      "ref": "slate-850",
      "role": "L1 elevated row & kbd well"
    },
    {
      "id": "bg-surface",
      "label": "bg.surface",
      "ref": "slate-900",
      "role": "L2 primary issue pane"
    },
    {
      "id": "fg-primary",
      "label": "fg.primary",
      "ref": "chalk-100",
      "role": "Primary readable text"
    },
    {
      "id": "fg-muted",
      "label": "fg.muted",
      "ref": "ash-400",
      "role": "Issue IDs & timestamps"
    },
    {
      "id": "border-subtle",
      "label": "border.subtle",
      "ref": "wire-700",
      "role": "1px specular hairlines"
    },
    {
      "id": "accent-primary",
      "label": "accent.primary",
      "ref": "indigo-500",
      "role": "Keyboard focus & CTA"
    },
    {
      "id": "accent-on",
      "label": "accent.on",
      "ref": "white",
      "role": "Label on indigo CTA (4.7:1)"
    },
    {
      "id": "accent-soft",
      "label": "accent.soft",
      "ref": "indigo-900",
      "role": "Active selection wash"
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
      "name": "Void Ground",
      "bgRef": "bg-canvas",
      "border": "none",
      "radius": "0px",
      "shadow": "none",
      "z": 0,
      "note": "Primary dark window base"
    },
    {
      "level": "L1",
      "name": "Pane Surface",
      "bgRef": "bg-surface",
      "border": "1px solid border.subtle",
      "radius": "10px",
      "shadow": "inset 0 1px 0 rgba(255,255,255,0.06)",
      "z": 1,
      "note": "Specular top highlight"
    },
    {
      "level": "L2",
      "name": "Active Control",
      "bgRef": "bg-recessed",
      "border": "1px solid border.subtle",
      "radius": "6px",
      "shadow": "none",
      "z": 10,
      "note": "Selected rows and pills"
    },
    {
      "level": "L3",
      "name": "Command Bar",
      "bgRef": "bg-recessed",
      "border": "1px solid border.subtle",
      "radius": "10px",
      "shadow": "0 16px 40px rgba(0,0,0,0.55)",
      "z": 40,
      "note": "Keyboard command palette"
    },
    {
      "level": "L4",
      "name": "Dialog Layer",
      "bgRef": "bg-surface",
      "border": "1px solid border.subtle",
      "radius": "12px",
      "shadow": "0 24px 64px rgba(0,0,0,0.7)",
      "z": 100,
      "note": "Blocking confirmation modal"
    }
  ],
  "typography": {
    "sans": "\"Plus Jakarta Sans\", -apple-system, sans-serif",
    "mono": "\"JetBrains Mono\", ui-monospace, monospace",
    "ratio": "1.200 Minor Third",
    "scales": [
      {
        "role": "Display H1",
        "sizePx": 32,
        "lineHeight": 1.12,
        "weight": 500,
        "tracking": "-0.025em",
        "fgRef": "fg-primary",
        "bgRef": "bg-surface",
        "sample": "Cycle 14 Execution"
      },
      {
        "role": "Section H2",
        "sizePx": 20,
        "lineHeight": 1.25,
        "weight": 500,
        "tracking": "-0.02em",
        "fgRef": "fg-primary",
        "bgRef": "bg-surface",
        "sample": "Triage Queue & Priorities"
      },
      {
        "role": "Body Copy",
        "sizePx": 14,
        "lineHeight": 1.55,
        "weight": 400,
        "tracking": "-0.01em",
        "fgRef": "fg-primary",
        "bgRef": "bg-surface",
        "sample": "Sub-millisecond keyboard shortcuts keep engineers in flow."
      },
      {
        "role": "UI Metadata",
        "sizePx": 13,
        "lineHeight": 1.4,
        "weight": 400,
        "tracking": "0em",
        "fgRef": "fg-muted",
        "bgRef": "bg-surface",
        "sample": "ENG-412 · Updated 4m ago"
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
        "sample": "--sem-accent-primary: var(--raw-indigo-500);"
      }
    ]
  },
  "layout": {
    "columns": [
      {
        "label": "Sidebar",
        "share": 20,
        "note": "Compact workspace nav"
      },
      {
        "label": "Issue Stream",
        "share": 56,
        "note": "Dense tabular rows"
      },
      {
        "label": "Detail Inspector",
        "share": 24,
        "note": "Metadata & relations"
      }
    ],
    "maxWidth": "1280px",
    "gutter": "12px",
    "rhythmRatio": "2.5:1 (30px section / 12px row)"
  },
  "signature": {
    "title": "Issue Triage Stream",
    "subtitle": "Keyboard-navigated monochrome rows",
    "items": [
      {
        "code": "ENG-418",
        "title": "Migrate flat CSS tokens into 3-tier cascade layers",
        "owner": "Core UI",
        "status": "In Progress"
      },
      {
        "code": "ENG-419",
        "title": "Add CDP computed-style capture for hover transitions",
        "owner": "Tooling",
        "status": "Ready"
      },
      {
        "code": "ENG-420",
        "title": "Replace external SaaS review rail with local storage",
        "owner": "Platform",
        "status": "Done"
      }
    ]
  }
};
