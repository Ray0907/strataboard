export const macintosh1984 = {
  "id": "macintosh-1984",
  "name": "Macintosh 1984 (1-Bit)",
  "era": "1984 Susan Kare Desktop",
  "category": "Software & OS",
  "sourceMode": "Curated historical spec",
  "feels": "Pure 1-bit high-contrast crispness: stark white windows, solid 2px ink borders, hard 1px drop shadows, and zero grayscale fuzz.",
  "rules": [
    "Pure #FFFFFF windows over stippled #EAEAEA desktop with solid #111111 2px frames.",
    "Zero soft shadows; window depth uses a crisp 2px 2px 0px #111111 hard pixel offset.",
    "Active states invert cleanly (#111111 fill with #FFFFFF text) for instant 21:1 contrast.",
    "Corner radii stay tight at 4px on push buttons and 2px on titlebar window frames.",
    "State changes snap in 90ms linear to preserve authentic 60Hz CRT responsiveness."
  ],
  "fontSwaps": [
    {
      "source": "Chicago / Geneva",
      "swap": "Plus Jakarta Sans",
      "license": "OFL (Google Fonts)"
    },
    {
      "source": "Monaco",
      "swap": "JetBrains Mono",
      "license": "OFL (Google Fonts)"
    }
  ],
  "avoid": [
    "Blur filters, translucent gradients, or muted grey text below 7:1 contrast",
    "Slow eased animations above 150ms",
    "Multi-color chromatic pills that violate 1-bit discipline"
  ],
  "tier1": {
    "colors": [
      {
        "id": "desktop-gray",
        "label": "Stipple Gray",
        "value": "#EAEAEA",
        "share": 38
      },
      {
        "id": "bitmap-white",
        "label": "Bitmap White",
        "value": "#FFFFFF",
        "share": 38
      },
      {
        "id": "pattern-200",
        "label": "Pattern Fill",
        "value": "#DCDCDC",
        "share": 8
      },
      {
        "id": "pixel-black",
        "label": "1-Bit Ink",
        "value": "#111111",
        "share": 11
      },
      {
        "id": "ink-secondary",
        "label": "Bitmap Dim",
        "value": "#3F3F3F",
        "share": 3
      },
      {
        "id": "invert-bg",
        "label": "Invert Black",
        "value": "#111111",
        "share": 1
      },
      {
        "id": "invert-wash",
        "label": "Selection Gray",
        "value": "#D4D4D4",
        "share": 1
      }
    ],
    "radius": {
      "control": 4,
      "well": 2,
      "panel": 2
    },
    "spacingUnit": 4,
    "motion": {
      "bezier": [
        0,
        0,
        1,
        1
      ],
      "durationMs": 90,
      "name": "1-Bit CRT Snap"
    }
  },
  "tier2": [
    {
      "id": "bg-canvas",
      "label": "bg.canvas",
      "ref": "desktop-gray",
      "role": "L0 stippled desktop"
    },
    {
      "id": "bg-recessed",
      "label": "bg.recessed",
      "ref": "pattern-200",
      "role": "L1 scrollbar & well"
    },
    {
      "id": "bg-surface",
      "label": "bg.surface",
      "ref": "bitmap-white",
      "role": "L2 active Finder window"
    },
    {
      "id": "fg-primary",
      "label": "fg.primary",
      "ref": "pixel-black",
      "role": "1-bit window chrome & ink"
    },
    {
      "id": "fg-muted",
      "label": "fg.muted",
      "ref": "ink-secondary",
      "role": "Secondary file counts"
    },
    {
      "id": "border-subtle",
      "label": "border.subtle",
      "ref": "pixel-black",
      "role": "2px crisp window frame"
    },
    {
      "id": "accent-primary",
      "label": "accent.primary",
      "ref": "invert-bg",
      "role": "Inverted active button"
    },
    {
      "id": "accent-on",
      "label": "accent.on",
      "ref": "bitmap-white",
      "role": "Inverted white glyph"
    },
    {
      "id": "accent-soft",
      "label": "accent.soft",
      "ref": "invert-wash",
      "role": "Selected row highlight"
    }
  ],
  "tier3": [
    {
      "id": "btn-primary-bg",
      "label": "button.primary.bg",
      "ref": "accent-primary",
      "component": "Push Button"
    },
    {
      "id": "btn-primary-fg",
      "label": "button.primary.fg",
      "ref": "accent-on",
      "component": "Push Button"
    },
    {
      "id": "panel-bg",
      "label": "panel.surface.bg",
      "ref": "bg-surface",
      "component": "Finder Window"
    },
    {
      "id": "panel-border",
      "label": "panel.surface.border",
      "ref": "border-subtle",
      "component": "Finder Window"
    },
    {
      "id": "node-bg",
      "label": "tokenNode.bg",
      "ref": "bg-recessed",
      "component": "Icon Well"
    },
    {
      "id": "node-fg",
      "label": "tokenNode.fg",
      "ref": "fg-primary",
      "component": "Icon Well"
    },
    {
      "id": "pin-wash",
      "label": "reviewPin.bg",
      "ref": "accent-soft",
      "component": "Note Pin"
    },
    {
      "id": "meta-fg",
      "label": "specMeta.fg",
      "ref": "fg-muted",
      "component": "Status Bar"
    }
  ],
  "elevation": [
    {
      "level": "L0",
      "name": "Desktop Pattern",
      "bgRef": "bg-canvas",
      "border": "none",
      "radius": "0px",
      "shadow": "none",
      "z": 0,
      "note": "50% checkerboard backdrop"
    },
    {
      "level": "L1",
      "name": "Scroll Track",
      "bgRef": "bg-recessed",
      "border": "1px solid border.subtle",
      "radius": "0px",
      "shadow": "none",
      "z": 1,
      "note": "Window chrome well"
    },
    {
      "level": "L2",
      "name": "Active Window",
      "bgRef": "bg-surface",
      "border": "2px solid border.subtle",
      "radius": "2px",
      "shadow": "2px 2px 0 #111111",
      "z": 10,
      "note": "Hard 1-bit pixel drop shadow"
    },
    {
      "level": "L3",
      "name": "Pull-Down Menu",
      "bgRef": "bg-surface",
      "border": "2px solid border.subtle",
      "radius": "0px",
      "shadow": "3px 3px 0 #111111",
      "z": 40,
      "note": "Crisp menu overlay"
    },
    {
      "level": "L4",
      "name": "Alert Dialog",
      "bgRef": "bg-surface",
      "border": "3px double border.subtle",
      "radius": "2px",
      "shadow": "4px 4px 0 #111111",
      "z": 100,
      "note": "Double-framed system alert"
    }
  ],
  "typography": {
    "sans": "\"Plus Jakarta Sans\", Chicago, sans-serif",
    "mono": "\"JetBrains Mono\", Monaco, monospace",
    "ratio": "1.200 Bitmap Scale",
    "scales": [
      {
        "role": "Display H1",
        "sizePx": 28,
        "lineHeight": 1.15,
        "weight": 700,
        "tracking": "-0.02em",
        "fgRef": "fg-primary",
        "bgRef": "bg-surface",
        "sample": "System Disk · 400K"
      },
      {
        "role": "Section H2",
        "sizePx": 20,
        "lineHeight": 1.25,
        "weight": 700,
        "tracking": "-0.01em",
        "fgRef": "fg-primary",
        "bgRef": "bg-surface",
        "sample": "Finder Window Hierarchy"
      },
      {
        "role": "Body Copy",
        "sizePx": 14,
        "lineHeight": 1.45,
        "weight": 500,
        "tracking": "0em",
        "fgRef": "fg-primary",
        "bgRef": "bg-surface",
        "sample": "Clarity at 72 DPI depends on crisp black-on-white pixel structure."
      },
      {
        "role": "UI Metadata",
        "sizePx": 13,
        "lineHeight": 1.35,
        "weight": 500,
        "tracking": "0em",
        "fgRef": "fg-muted",
        "bgRef": "bg-surface",
        "sample": "3 items · 128 KB available"
      },
      {
        "role": "Token Code",
        "sizePx": 13,
        "lineHeight": 1.45,
        "weight": 500,
        "tracking": "0em",
        "fgRef": "fg-primary",
        "bgRef": "bg-recessed",
        "isMono": true,
        "sample": "box-shadow: 2px 2px 0 #111111;"
      }
    ]
  },
  "layout": {
    "columns": [
      {
        "label": "Desktop Icons",
        "share": 22,
        "note": "Right-aligned disk stack"
      },
      {
        "label": "Active Window",
        "share": 78,
        "note": "Pinstripe titlebar frame"
      }
    ],
    "maxWidth": "1024px",
    "gutter": "12px",
    "rhythmRatio": "2:1 (24px chrome / 12px grid)"
  },
  "signature": {
    "title": "Finder 1.1 Folder View",
    "subtitle": "21:1 pure monochrome contrast with hard pixel offset",
    "items": [
      {
        "code": "SYS-1",
        "title": "System Folder · Font/DA Mover",
        "owner": "48 KB",
        "status": "Ready"
      },
      {
        "code": "APP-2",
        "title": "MacPaint · 1-Bit Canvas",
        "owner": "64 KB",
        "status": "Active"
      },
      {
        "code": "DOC-3",
        "title": "Read Me · Token Hierarchy Spec",
        "owner": "12 KB",
        "status": "Saved"
      }
    ]
  }
};
