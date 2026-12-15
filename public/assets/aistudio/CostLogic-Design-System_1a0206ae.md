---
name: design-system
description: The single source of truth for all visual design and UI code in the CostLogic project. Use this skill whenever building, editing, reviewing, or styling ANY UI (pages, components, layouts, emails, slides, prototypes) in this project. Covers colour tokens, typography (Space Grotesk for display, headings, and body), spacing, theming, responsive modes, and icon usage via the Hugeicons MCP. Strictly token-driven: never invent colours, font sizes, spacing, radii, or icons that are not defined here. Built from the Design System reference image.
---

# CostLogic Design System

Figma source: https://www.figma.com/design/FViibuJz7jdAZrl2DhIWKK/Trials?node-id=15123-30409&t=wdp67Vmi4l3c3IDO-4
Reference: Design System reference image for layout, with CostLogic preliminary brand colour #F05D23 and Space Grotesk for all type. Grid from Figma layout guide: Desktop 8 columns, Mobile 4 columns, container max 1920px, icon Stroke Rounded stroke 1.5, gutter and margin, shadows, motion, and breakpoints fixed in this iteration

This file is the contract. The agent **follows it strictly**. CostLogic brings takeoffs, estimates, and invoices into one place, with Onyx as the AI assistant. All UI for CostLogic uses the tokens below.

## 0. Prime directives

1. **Tokens only.** Every colour, font size, line height, font family, font weight and spacing value in code must be a token from this file. No raw hex, no magic pixel numbers, no `text-[17px]`.
2. **Never invent.** If the design needs something not defined here (a shadow, a new colour, an icon, a component), **stop and ask** instead of guessing. Section 9 lists what is not yet defined.
3. **Minimal icons.** Icons are added only when the Figma design shows one or the function requires one. See Section 7.
4. **Figma wins, reference image second.** If the Figma frame and this file disagree, tell the user which differs. Do not silently pick one.
5. **This file outranks generic guidance** (including the Apple HIG skill). HIG is not a source of visual style here. See Section 8.

## 1. Workflow for any UI task

1. Read this file fully.
2. If the task references a Figma node, pull it with the Figma MCP (`get_design_context`, `get_variable_defs`) and map every value it returns to a token here.
3. Build using the CSS variables in Section 2 to 4.
4. Before finishing, run the checklist in Section 10.

## 2. Colour

Numbering convention: **`000` is the colour furthest from the page background; `1000` is the colour closest to the background.** Always reference the token, never the hex.

Pick tokens by role:
- Page background: `--neutral-background`
- Body text: `--neutral-primary-text`; supporting text: `--neutral-secondary-text`
- Borders and dividers: `--neutral-border`
- Input placeholder: `--neutral-placeholder`
- Hover state on dark neutral surfaces: `--neutral-hover`
- Brand / primary action: `--color-primary` (`--primary-500`, #F05D23)
- Feedback: `--error-*`, `--warning-*`, `--success-*` (use `100` for tinted backgrounds, `500` for icons/borders, `700` to `800` for text on tinted backgrounds)

There is no secondary colour in CostLogic. Do not invent one. Do not use navy #003399, gold #F6A200, or violet #8B5CF6. If a design needs a second action, use Outline Button.

### 2.1 Grey scale

Anchored to the reference image: Text is `#262626`, Border is `#E5E5E5`.

| CSS variable | Light |
|---|---|
| `--grey-000` | `#000000` |
| `--grey-100` | `#1A1A1A` |
| `--grey-200` | `#262626` |
| `--grey-300` | `#4D4D4D` |
| `--grey-400` | `#666666` |
| `--grey-500` | `#808080` |
| `--grey-600` | `#999999` |
| `--grey-700` | `#B3B3B3` |
| `--grey-800` | `#CCCCCC` |
| `--grey-900` | `#E5E5E5` |
| `--grey-1000` | `#FFFFFF` |

### 2.2 Neutral (semantic)

All values are from the reference image.

| CSS variable | Light |
|---|---|
| `--neutral-background` | `#FFFFFF` |
| `--neutral-border` | `#E5E5E5` |
| `--neutral-primary-text` | `#262626` |
| `--neutral-secondary-text` | `#4D4D4D` |
| `--neutral-placeholder` | `#999999` |
| `--neutral-hover` | `#1A1A1A` |
| `--neutral-alter-white` | `#4D4D4D` |

### 2.3 Brand

Preliminary brand colour: #F05D23. This is the only brand colour.

| CSS variable | Light |
|---|---|
| `--brand-black` | `#000000` |
| `--brand-white` | `#FFFFFF` |
| `--color-primary` | `#F05D23` |

**Primary (orange).** `--primary-500` is the exact preliminary brand colour. Other steps are derived tints and shades for hover, active, and tinted backgrounds only.

| CSS variable | Light | Use |
|---|---|---|
| `--primary-100` | `#FDEDE8` | Tinted background |
| `--primary-200` | `#FBD9CC` | Tinted background |
| `--primary-300` | `#F8B59B` | Hover tint |
| `--primary-400` | `#F4835E` | Hover tint |
| `--primary-500` | `#F05D23` | Primary action, Primary Button |
| `--primary-600` | `#CC4E1E` | Primary Button hover |
| `--primary-700` | `#A63E17` | Primary Button active |
| `--primary-800` | `#7A2D11` | Text on tinted background |
| `--primary-900` | `#4D1D0B` | Text on tinted background |

No secondary scale. No secondary token.

### 2.4 Feedback

**Error**
| CSS variable | Light |
|---|---|
| `--error-100` | `#FEECEB` |
| `--error-200` | `#FFC5FC` |
| `--error-300` | `#F9B3B0` |
| `--error-400` | `#F68D88` |
| `--error-500` | `#F36760` |
| `--error-600` | `#C2524D` |
| `--error-700` | `#923E3A` |
| `--error-800` | `#612926` |

**Warning**
| CSS variable | Light |
|---|---|
| `--warning-100` | `#FFF8E6` |
| `--warning-200` | `#FFEDCC` |
| `--warning-300` | `#FFDB99` |
| `--warning-400` | `#FFC966` |
| `--warning-500` | `#FFB733` |
| `--warning-600` | `#CC9229` |
| `--warning-700` | `#996E1F` |
| `--warning-800` | `#804800` |

Note: Use Warning only for feedback, never as a brand colour or second action.

**Success**
| CSS variable | Light |
|---|---|
| `--success-100` | `#EBF7F0` |
| `--success-200` | `#D2EFDF` |
| `--success-300` | `#A6DFBF` |
| `--success-400` | `#79D0A0` |
| `--success-500` | `#4CC080` |
| `--success-600` | `#3D9A66` |
| `--success-700` | `#2E734D` |
| `--success-800` | `#1F4D33` |

### 2.5 Radius and border

From the reference image. Buttons and Cards both use 8px.

| Token | Value |
|---|---|
| `--radius` | `8px` |
| `--border-width` | `1px` |
| `--border-color` | `#E5E5E5` |

### 2.6 CSS (copy as the global theme file)

```css
:root {
  color-scheme: light;
  --grey-000: #000000;
  --grey-100: #1A1A1A;
  --grey-200: #262626;
  --grey-300: #4D4D4D;
  --grey-400: #666666;
  --grey-500: #808080;
  --grey-600: #999999;
  --grey-700: #B3B3B3;
  --grey-800: #CCCCCC;
  --grey-900: #E5E5E5;
  --grey-1000: #FFFFFF;
  --neutral-background: #FFFFFF;
  --neutral-border: #E5E5E5;
  --neutral-primary-text: #262626;
  --neutral-secondary-text: #4D4D4D;
  --neutral-placeholder: #999999;
  --brand-black: #000000;
  --neutral-hover: #1A1A1A;
  --neutral-alter-white: #4D4D4D;
  --brand-white: #FFFFFF;
  --radius: 8px;
  --border-width: 1px;
  --container-max-width: 1920px;
  --icon-stroke-width: 1.5;
  --icon-style: Stroke Rounded;
  --shadow-sm: 0 1px 2px rgba(0,0,0,0.06);
  --shadow-md: 0 4px 12px rgba(0,0,0,0.08);
  --shadow-lg: 0 12px 32px rgba(0,0,0,0.10);
  --duration-fast: 150ms;
  --duration-base: 250ms;
  --duration-slow: 350ms;
  --ease-standard: cubic-bezier(0.2, 0, 0, 1);
  --primary-100: #FDEDE8;
  --primary-200: #FBD9CC;
  --primary-300: #F8B59B;
  --primary-400: #F4835E;
  --primary-500: #F05D23;
  --primary-600: #CC4E1E;
  --primary-700: #A63E17;
  --primary-800: #7A2D11;
  --primary-900: #4D1D0B;
  --color-primary: var(--primary-500);
  --error-100: #FEECEB;
  --error-200: #FFC5FC;
  --error-300: #F9B3B0;
  --error-400: #F68D88;
  --error-500: #F36760;
  --error-600: #C2524D;
  --error-700: #923E3A;
  --error-800: #612926;
  --warning-100: #FFF8E6;
  --warning-200: #FFEDCC;
  --warning-300: #FFDB99;
  --warning-400: #FFC966;
  --warning-500: #FFB733;
  --warning-600: #CC9229;
  --warning-700: #996E1F;
  --warning-800: #804800;
  --success-100: #EBF7F0;
  --success-200: #D2EFDF;
  --success-300: #A6DFBF;
  --success-400: #79D0A0;
  --success-500: #4CC080;
  --success-600: #3D9A66;
  --success-700: #2E734D;
  --success-800: #1F4D33;
}
```

## 3. Typography

One family for everything: **Space Grotesk** for display, headings, and body. All roles use it.

| Token | Family | Use |
|---|---|---|
| `--font-space-grotesk` | Space Grotesk | Display, headings, body, labels, buttons, captions, Card Title, Card Description |
| `--font-display` | Space Grotesk | Display / hero |
| `--font-heading` | Space Grotesk | H1 to H6, Subtitle |
| `--font-body` | Space Grotesk | Body, labels, buttons, captions |

Do not use Playfair Display, Inter, Work Sans, SF Pro, or Geist Mono unless the Figma frame explicitly uses them, and flag it if it does.

Weights: `regular` (400), `medium` (500), `semi-bold` (600), `bold` (700).

Heading weights: H1 to H3 bold, H4 to H6 semi-bold. Body weights: subtitle medium, body regular, label medium, button medium.

### 3.1 Type scale (Desktop / Mobile)

All roles use Space Grotesk.

| Role | CSS prefix | Size D / M | Line height D / M | Family |
|---|---|---|---|---|
| H1 | `--text-h1-*` | 60px / 54px | 78px / 64px | Space Grotesk |
| H2 | `--text-h2-*` | 57px / 58px | 68px / 58px | Space Grotesk |
| H3 | `--text-h3-*` | 51px / 42px | 63px / 48px | Space Grotesk |
| H4 | `--text-h4-*` | 45px / 38px | 54px / 44px | Space Grotesk |
| H5 | `--text-h5-*` | 40px / 34px | 48px / 40px | Space Grotesk |
| H6 | `--text-h6-*` | 35px / 30px | 42px / 36px | Space Grotesk |
| Subtitle | `--text-subtitle-*` | 28px / 24px | 32px / 28px | Space Grotesk |
| body lg | `--text-body-lg-*` | 24px / 20px | 28px / 24px | Space Grotesk |
| body | `--text-body-*` | 18px / 16px | 22px / 18px | Space Grotesk |
| body sm | `--text-body-sm-*` | 16px / 14px | 20px / 20px | Space Grotesk |
| caption | `--text-caption-*` | 14px / 12px | 20px / 18px | Space Grotesk |
| label | `--text-label-*` | 12px / 10px | 18px / 16px | Space Grotesk |
| helper | `--text-helper-*` | 10px / 9px | 14px / 14px | Space Grotesk |
| tiny | `--text-tiny-*` | 8px / 8px | 12px / 12px | Space Grotesk |

Always set `font-size` and `line-height` together from the same role. Never set one without the other.

### 3.2 CSS

```css
:root {
  --font-space-grotesk: "Space Grotesk", system-ui, sans-serif;
  --font-display: var(--font-space-grotesk);
  --font-heading: var(--font-space-grotesk);
  --font-body: var(--font-space-grotesk);
  --weight-regular: 400;
  --weight-medium: 500;
  --weight-semibold: 600;
  --weight-bold: 700;

  /* Desktop mode */
  --text-h1-size: 60px; --text-h1-lh: 78px;
  --text-h2-size: 57px; --text-h2-lh: 68px;
  --text-h3-size: 51px; --text-h3-lh: 63px;
  --text-h4-size: 45px; --text-h4-lh: 54px;
  --text-h5-size: 40px; --text-h5-lh: 48px;
  --text-h6-size: 35px; --text-h6-lh: 42px;
  --text-subtitle-size: 28px; --text-subtitle-lh: 32px;
  --text-body-lg-size: 24px; --text-body-lg-lh: 28px;
  --text-body-size: 18px; --text-body-lh: 22px;
  --text-body-sm-size: 16px; --text-body-sm-lh: 20px;
  --text-caption-size: 14px; --text-caption-lh: 20px;
  --text-label-size: 12px; --text-label-lh: 18px;
  --text-helper-size: 10px; --text-helper-lh: 14px;
  --text-tiny-size: 8px; --text-tiny-lh: 12px;
}

/* Mobile mode */
@media (max-width: 767px) { /* breakpoint = assumption, see Section 9 */
  :root {
    --text-h1-size: 54px; --text-h1-lh: 64px;
    --text-h2-size: 58px; --text-h2-lh: 58px;
    --text-h3-size: 42px; --text-h3-lh: 48px;
    --text-h4-size: 38px; --text-h4-lh: 44px;
    --text-h5-size: 34px; --text-h5-lh: 40px;
    --text-h6-size: 30px; --text-h6-lh: 36px;
    --text-subtitle-size: 24px; --text-subtitle-lh: 28px;
    --text-body-lg-size: 20px; --text-body-lg-lh: 24px;
    --text-body-size: 16px; --text-body-lh: 18px;
    --text-body-sm-size: 14px; --text-body-sm-lh: 20px;
    --text-caption-size: 12px; --text-caption-lh: 18px;
    --text-label-size: 10px; --text-label-lh: 16px;
    --text-helper-size: 9px; --text-helper-lh: 14px;
    --text-tiny-size: 8px; --text-tiny-lh: 12px;
  }
}

.text-h1 { font: var(--weight-bold) var(--text-h1-size)/var(--text-h1-lh) var(--font-heading); }
.text-h2 { font: var(--weight-bold) var(--text-h2-size)/var(--text-h2-lh) var(--font-heading); }
.text-h3 { font: var(--weight-bold) var(--text-h3-size)/var(--text-h3-lh) var(--font-heading); }
.text-h4 { font: var(--weight-semibold) var(--text-h4-size)/var(--text-h4-lh) var(--font-heading); }
.text-body { font: var(--weight-regular) var(--text-body-size)/var(--text-body-lh) var(--font-body); }
.text-body-sm { font: var(--weight-regular) var(--text-body-sm-size)/var(--text-body-sm-lh) var(--font-body); }
.text-caption { font: var(--weight-regular) var(--text-caption-size)/var(--text-caption-lh) var(--font-body); }
/* ...generate one utility per role the same way: .text-h5, .text-h6, .text-subtitle, .text-body-lg, .text-label, etc. */
```

## 4. Spacing

Spacing scale (4px base):

| Token | px |
|---|---|
| `--space-0` | 0 |
| `--space-100` | 4 |
| `--space-200` | 8 |
| `--space-300` | 12 |
| `--space-400` | 16 |
| `--space-500` | 20 |
| `--space-600` | 24 |
| `--space-700` | 28 |
| `--space-800` | 32 |
| `--space-900` | 40 |
| `--space-1050` | 56 |
| `--space-1100` | 64 |
| `--space-1200` | 96 |
| `--space-1300` | 128 |

Margins, padding, gaps and icon sizes must come from this scale. `1000` (48px) did not appear in the export; do not use 48px unless the user confirms it.

## 4.1 Grid and container

From the Figma layout guide screenshots.

### Container
- Desktop container max width: `1920px` (`--container-max-width`)
- Meaning: the inner div inside a section is max `1920px` wide, centered. The section itself can stretch full width, the inner div caps at 1920px.
- Token: `--container-max-width: 1920px`
- Use: every section inner wrapper uses this token. Do not use a larger width on desktop.

### Grid
| Mode | Figma style name | Columns | Gutter | Outer margin |
|---|---|---|---|---|
| Desktop | Desktop 40px | 8 columns | 24px | 40px |
| Mobile | Mobile | 4 columns | 16px | 16px |

- Desktop grid: 8 columns, gutter 24px (`--space-600`), outer margin 40px. The 40px comes from the Figma style name Desktop 40px.
- Mobile grid: 4 columns, gutter 16px (`--space-400`), outer margin 16px (`--space-400`).
- Tablet uses the Desktop grid, 8 columns, with outer margin 32px (`--space-800`) until confirmed in Figma.
- All page sections align to this grid. Cards, FAQ rows, and buttons sit inside the container, not outside it.

```css
:root {
  --container-max-width: 1920px;
  --grid-desktop-columns: 8;
  --grid-mobile-columns: 4;
  --grid-gutter-desktop: 24px;
  --grid-gutter-mobile: 16px;
  --grid-margin-desktop: 40px;
  --grid-margin-mobile: 16px;
  --grid-margin-tablet: 32px;
}
```

## 4.2 Shadows and elevation

Cards stay border only by default. Use shadows only for floating layers.

| Token | Value | Use |
|---|---|---|
| `--shadow-sm` | `0 1px 2px rgba(0,0,0,0.06)` | Dropdowns, tooltips |
| `--shadow-md` | `0 4px 12px rgba(0,0,0,0.08)` | Popovers, cards on hover, menus |
| `--shadow-lg` | `0 12px 32px rgba(0,0,0,0.10)` | Modals, drawers, Onyx panel |

Do not add shadow to standard Cards unless Figma shows it.

## 4.3 Motion

| Token | Value | Use |
|---|---|---|
| `--duration-fast` | `150ms` | Hover, icon, button state |
| `--duration-base` | `250ms` | Dropdown, accordion, FAQ open |
| `--duration-slow` | `350ms` | Modal, drawer, page transition |
| `--ease-standard` | `cubic-bezier(0.2, 0, 0, 1)` | All motion |

Rules: use fast for hover, base for most UI, slow only for large layers. Respect `prefers-reduced-motion`, no motion if the user prefers it.

## 5. Theming and responsive modes

- One colour mode in the reference image: **Light** (default). Build Light mode only.
- Two typography modes: **Desktop** and **Mobile**.
- **Dark mode is not defined** in the reference image. Do not invent Dark tokens or ship Dark mode unless asked.

### Breakpoints (fixed)

| Breakpoint | Range | Grid | Type mode |
|---|---|---|---|
| Mobile | `0 to 767px` | 4 columns, gutter 16px, margin 16px | Mobile |
| Tablet | `768px to 1279px` | 8 columns, gutter 24px, margin 32px | Desktop |
| Desktop | `1280px to 1919px` | 8 columns, gutter 24px, margin 40px | Desktop |
| Wide | `1920px and up` | 8 columns, container capped at 1920px, margin auto | Desktop |

```css
:root {
  --breakpoint-mobile-max: 767px;
  --breakpoint-tablet: 768px;
  --breakpoint-desktop: 1280px;
  --breakpoint-wide: 1920px;
}
```

Use `max-width: 767px` for Mobile styles, `min-width: 768px` for Tablet and up, `min-width: 1280px` for Desktop.

## 6. Components

Do not hand-roll a component if a Figma component exists. Pull it with `get_design_context` and map it to tokens. Known library components: Button, Filter Button, Check Boxes. Buttons and Cards below are now defined from the reference image, with the CostLogic brand colour applied.

### 6.1 Buttons

Base for all buttons:
- Font: Space Grotesk Medium (500)
- Radius: 8px (`--radius`)
- Border width: 1px where shown
- Gap between label and icon: 8px (`--space-200`)
- Icon size: 20px (`--space-500`) for Medium and Large, 16px (`--space-400`) for Small
- Icon colour: inherits `currentColor`
- Text never wraps. One line only.
- Cursor: pointer. Disabled: not-allowed.

Button sizes, padding, height, and type:

| Size | Padding vertical | Padding horizontal | Height | Font size / line height | Use |
|---|---|---|---|---|---|
| Small | 8px (`--space-200`) | 16px (`--space-400`) | 36px | 14px / 20px (`--text-caption-*`) | Inline, table actions, Filter Button |
| Medium (default) | 12px (`--space-300`) | 24px (`--space-600`) | 44px | 16px / 20px (`--text-body-sm-*`) | Main actions, forms, cards |
| Large | 16px (`--space-400`) | 32px (`--space-800`) | 56px | 18px / 22px (`--text-body-*`) | Hero, Start Free Trial, page CTAs |

Height math: Medium height = 12px top padding + 20px line height + 12px bottom padding = 44px. Large height = 16px + 22px + 16px = 54px, rounded to 56px for touch target. Small height = 8px + 20px + 8px = 36px.

Icon-only button:
- Padding: 12px all sides for Medium, 8px for Small, 16px for Large
- Width = Height. Example Medium icon-only: 44px by 44px.
- Must have an `aria-label`.

Full-width button:
- Width 100%, text centered, same padding as its size.

There are only two button variants. There is no secondary button.

| Variant | Background | Text | Border | Hover | Active |
|---|---|---|---|---|---|
| Primary Button | `--primary-500` #F05D23 | `--brand-white` #FFFFFF | None | `--primary-600` #CC4E1E | `--primary-700` #A63E17 |
| Outline Button | `--brand-white` #FFFFFF | `--neutral-primary-text` #262626 | `1px` `--neutral-border` #E5E5E5 | Background `#FFFFFF`, Border `#CCCCCC` | Background `#E5E5E5` |

Disabled: Background `#E5E5E5`, Text `#999999`, no border change. Focus: visible outline, 2px `--primary-500` offset 2px.

Button examples in code:
- Primary Medium: padding 12px 24px, radius 8px, background #F05D23, text #FFFFFF, font Space Grotesk Medium 16px / 20px
- Outline Medium: padding 12px 24px, radius 8px, background #FFFFFF, border 1px #E5E5E5, text #262626, font Space Grotesk Medium 16px / 20px
- Primary Large: padding 16px 32px, radius 8px, background #F05D23, text #FFFFFF, font Space Grotesk Medium 18px / 22px

### 6.2 Cards

From the reference image:

- Background: `--brand-white` #FFFFFF
- Border: `1px` `--neutral-border` #E5E5E5
- Radius: `8px` (`--radius`)
- Padding: `24px` (`--space-600`)
- Gap between title and description: `8px` (`--space-200`)
- Card Title: Space Grotesk Semi-bold, 24px / 28px (`--text-body-lg-*`), colour `--neutral-primary-text` #262626
- Card Description: Space Grotesk Regular, 16px / 20px (`--text-body-sm-*`), colour `--neutral-secondary-text` #4D4D4D
- Card Button: use Medium Button from 6.1. Gap between description and button: `16px` (`--space-400`)

No shadow in the reference image. Do not add a shadow unless Figma shows one.

### 6.3 CostLogic specific patterns

Use the same tokens for CostLogic workflows: Upload, Measure, Price, Bill, and Onyx prompts. Example: Upload card uses Card pattern above. Onyx input uses Outline Button pattern for Submit / Cancel. Invoice total uses Space Grotesk Bold for the amount, Space Grotesk Regular for labels.

## 7. Icons (Hugeicons only)

**Single icon source: Hugeicons, accessed through the Hugeicons MCP server.** No other icon library, no emoji as icons, no hand-drawn or inline-invented SVG, no SF Symbols.

All icons in CostLogic come from Hugeicons. Style is Stroke Rounded, stroke width is 1.5 (`--icon-stroke-width`).

### 7.1 MCP setup

```json
{
  "mcpServers": {
    "hugeicons": {
      "command": "npx",
      "args": ["-y", "@hugeicons/mcp-server"]
    }
  }
}
```

Tools: `list_icons`, `search_icons` (by name/tags), `get_platform_usage` (framework-specific import/usage instructions). Call `get_platform_usage` for the project's framework before writing the first icon import, and follow its syntax exactly rather than guessing.

### 7.2 Rules that stop icon sprawl

1. **Registry first.** Check `Approved icons` below. If the icon is listed, reuse it.
2. **Add only on need.** A new icon may be added only if (a) it appears in the Figma frame being built, or (b) a control would be unusable without it (e.g. close, menu). Decorative icons are not allowed.
3. **Search, don't browse.** Use `search_icons` with one specific query. Do not call `list_icons` to browse or "find inspiration".
4. **One style, stroke 1.5.** Style is Stroke Rounded, stroke width is 1.5 for all icons. Use Stroke Rounded everywhere with stroke 1.5. Do not mix with other Hugeicons styles.
5. **Size from the spacing scale** only: `--space-400` (16px) for Small buttons and inline icons, `--space-500` (20px) for Medium and Large buttons, `--space-600` (24px) for standalone icons. Assumption; confirm against Figma.
6. **Colour from tokens.** Icons inherit `currentColor`, which is set by a text/colour token. No raw colours. Example: icon inside Primary Button inherits #FFFFFF, icon inside Outline Button inherits #262626.
7. **Accessibility.** Icon-only buttons need an `aria-label`. Purely decorative icons that sit next to text get `aria-hidden="true"`.
8. **Record it.** After adding an icon, append it to the registry below with where it is used.

### 7.3 Approved icons (registry)

| Hugeicons name | Used for | Where |
|---|---|---|
| _(none yet; add as needed)_ | | |

## 8. Relationship to the Apple HIG skill

The HIG skill targets native iOS (SF Pro, SF Symbols, SwiftUI). This project is not that. Do **not** take visual style from it. Only these HIG-derived accessibility rules apply:
- Touch targets at least 44x44 px.
- Text contrast at least 4.5:1 (3:1 for large text); verify tokens used together pass.
- Visible focus states on all interactive elements.
- Respect `prefers-reduced-motion`.

## 9. Not defined yet (ask, do not invent)

- Borders widths beyond 1px, opacity scale.
- Dark mode tokens. The reference image is Light only.
- Type-scale oddities to confirm in Figma: Mobile H2 (58px) is larger than Mobile H1 (54px) and Desktop H2 (57px); `helper` (9 to 10px) and `tiny` (8px) are below comfortable reading size, so use them only where Figma does.
- Secondary colour: there is none. Do not use navy #003399, gold #F6A200, or violet #8B5CF6.
- Old typefaces: Do not use Playfair Display or Inter. All type is now Space Grotesk.

Fixed in this iteration: grid gutter and margin (Section 4.1), shadows (Section 4.2), motion (Section 4.3), breakpoints (Section 5), Hugeicons style Stroke Rounded with stroke 1.5 (Section 7).

## 10. Pre-delivery checklist

- [ ] No raw hex/rgb values or hard-coded px sizes outside token definitions.
- [ ] Every text element uses a type role with paired size and line height, and Space Grotesk for display, headings, and body.
- [ ] Spacing values all come from the scale.
- [ ] Buttons use only Primary #F05D23 or Outline #FFFFFF / #E5E5E5, with 8px radius, and the correct size padding: Small 8px 16px, Medium 12px 24px, Large 16px 32px. No secondary button.
- [ ] Cards use #FFFFFF background, 1px #E5E5E5 border, 8px radius, Space Grotesk title and description.
- [ ] Layout uses container max 1920px for the inner div in a section, Desktop 8 columns with 24px gutter and 40px margin, Mobile 4 columns with 16px gutter and 16px margin, breakpoints Mobile 0 to 767px, Tablet 768px to 1279px, Desktop 1280px and up.
- [ ] Every icon is from Hugeicons Stroke Rounded, stroke width 1.5, is in the registry, and is justified by the design.
- [ ] Shadows use only sm, md, lg tokens. Motion uses only 150ms, 250ms, 350ms with standard ease.
- [ ] Interactive elements have hover, focus, and (where relevant) disabled states built from tokens.
- [ ] Anything not covered by this file was raised as a question, not guessed.
