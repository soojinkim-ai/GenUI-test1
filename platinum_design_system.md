# Platinum Design System Skill

Use this skill when you need to build or modify UI components for the **Platinum Vibe Kit** project. This file provides the source of truth for design tokens and component usage rules.

> [!TIP]
> For recreating UI from screenshots (fallback workflow when Figma is not available), see the [screenshot-recreation](../screenshot_recreation/SKILL.md) skill.

> [!CAUTION]
> **Strict Compliance Rules:**
> 1. **REUSE EXISTING COMPONENTS (Prioritization)**: You must cross-reference the component catalog below before creating any custom UI or view. If an existing component can fulfill the requirement or be adapted/composed to do so, you must prioritize its use. Avoid building custom HTML/CSS for elements that have an established component.
> 2. **NO HARDCODED COLORS**: Use only the CSS variables listed in the tokens section.
> 3. **SENTENCE CASE**: Always use sentence case for labels, titles, and headers (e.g., "Add payment method", not "Add Payment Method").
> 4. **ALL-STYLE COMPLIANCE**: Do not deviate from established color, typography, elevation, corner radius, and motion tokens unless explicitly requested.
> 5. **LAYOUT EXTRACTION AND PROP MAPPING**: When analyzing inputs (screenshots, code snippets, or data from MCP servers) to recreate designs, you must extract layout attributes (e.g., alignment, size, sub-element visibility, etc.), identify matching prop definitions in the corresponding components, and render the correct variant. For example, if a design shows centered elements inside a header, you must use the center-aligned variant of the Header component rather than custom layout code.

---

## 🎨 Core Design Tokens (Google Theme - Default)

Use these CSS variables for styling. They are mapped to standard Material Design 3 tokens. Values shown are for the default googleTheme (Light).

### Core Brand & Interaction
*   `--color-primary`: `#0E57D0`
*   `--color-primary-variant`: `#0E57D0`
*   `--color-on-primary`: `#FFFFFF`
*   `--color-primary-container`: `#D3E3FD`
*   `--color-on-primary-container`: `#0842A1`
*   `--color-secondary`: `#01639C`
*   `--color-on-secondary`: `#FFFFFF`
*   `--color-secondary-container`: `#C1E7FF`
*   `--color-on-secondary-container`: `#004A76`

### Semantic Color Tokens
*   `--color-error`: `#B3261E`
*   `--color-on-error`: `#FFFFFF`
*   `--color-error-container`: `#F9DEDC`
*   `--color-on-error-container`: `#8C1D18`
*   `--color-error-surface-container-high`: `#FFE1E2`
*   `--color-info`: `#1157CE`
*   `--color-on-info`: `#FFFFFF`
*   `--color-info-surface-container-high`: `#DCE9FD`
*   `--color-positive`: `#006C35`
*   `--color-on-positive`: `#FFFFFF`
*   `--color-positive-surface-container-high`: `#DAEED5`
*   `--color-warning`: `#9A4600`
*   `--color-on-warning`: `#FFFFFF`
*   `--color-warning-surface-container-high`: `#FBE6C0`
*   `--color-disabled`: `#1C1B1F61`
*   `--color-disabled-variant`: `#1C1B1F1F`
*   `--color-impersonation-surface-container-high`: `#D3EEE3`

### Surfaces & Backgrounds
*   `--color-background`: `#FFFFFF`
*   `--color-on-background`: `#1F1F1F`
*   `--color-surface`: `#FFFFFF`
*   `--color-on-surface`: `#1F1F1F`
*   `--color-on-surface-variant`: `#444746`
*   `--color-outline`: `#747775`
*   `--color-outline-variant`: `#C4C7C5`
*   `--color-shadow`: `#000000`
*   `--color-scrim`: `#00000052`
*   `--color-inverse-surface`: `#303030`
*   `--color-inverse-on-surface`: `#F2F2F2`
*   `--color-inverse-primary`: `#A9C7FB`
*   `--color-surface-tint`: `#6991D6`
*   `--color-surface-dim`: `#D4DBE4`
*   `--color-surface-bright`: `#FFFFFF`

### Surface Containers (GM3 Elevation)
*   `--color-surface-container-lowest`: `#FFFFFF`
*   `--color-surface-container-low`: `#F9FAFD`
*   `--color-surface-container`: `#F0F4F9`
*   `--color-surface-container-high`: `#E8EEF6`
*   `--color-surface-container-highest`: `#DDE3E9`

### Spacing Tokens (Snap to these values)
Use these spacing tokens for margins, padding, and gaps. When recreating designs from screenshots or mockups, **you must snap all spacing values to the nearest token**.

*   `--spacing-0`: `0px`
*   `--spacing-2`: `2px`
*   `--spacing-4`: `4px`
*   `--spacing-8`: `8px`
*   `--spacing-12`: `12px`
*   `--spacing-16`: `16px`
*   `--spacing-20`: `20px`
*   `--spacing-24`: `24px`

In TypeScript, access these via the spacing object (from styles/spacing).

### Shape Tokens (Corner Radius)
Use these tokens for border radius. Designers may refer to this as **rounding** or **corner radius**. They are theme-capable and may have different values in GM2 vs GM3.

*   `--radius-extra-small`: `4px`
*   `--radius-small`: `8px`
*   `--radius-medium`: `12px` (GM3) / `8px` (GM2)
*   `--radius-large`: `16px` (GM3) / `8px` (GM2)
*   `--radius-large-increased`: `20px` (GM3) / `8px` (GM2)
*   `--radius-extra-large`: `28px` (GM3) / `8px` (GM2)
*   `--radius-extra-large-increased`: `32px` (GM3) / `8px` (GM2)
*   `--radius-extra-extra-large`: `48px` (GM3) / `8px` (GM2)
*   `--radius-full`: `9999px` (GM3) / `24px` (GM2)

In TypeScript, access these via the shape object (from styles/shapes). Global CSS utility classes like `.rounded-extra-small` are also available.

### Motion Tokens (Forward Backward Mobile Transition)
These tokens are injected globally and can be used as CSS variables. They define the transition between pages in mobile templates.

*   `--forward-backward-mobile-outgoing-position-duration`: `var(--duration-medium4)` (400ms)
*   `--forward-backward-mobile-outgoing-position-easing`: `var(--easing-standard)` (cubic-bezier(0.2, 0, 0, 1))
*   `--forward-backward-mobile-outgoing-fade-duration`: `var(--duration-short2)` (100ms)
*   `--forward-backward-mobile-outgoing-fade-easing`: `var(--easing-standard-accelerate)` (cubic-bezier(0.3, 0, 1, 1))

*   `--forward-backward-mobile-incoming-position-duration`: `var(--duration-medium4)` (400ms)
*   `--forward-backward-mobile-incoming-position-easing`: `var(--easing-standard)` (cubic-bezier(0.2, 0, 0, 1))
*   `--forward-backward-mobile-incoming-fade-duration`: `var(--duration-medium2)` (300ms)
*   `--forward-backward-mobile-incoming-fade-easing`: `var(--easing-standard-decelerate)` (cubic-bezier(0, 0, 0, 1))
*   `--forward-backward-mobile-incoming-fade-delay`: `var(--duration-short2)` (100ms)

### Typography Tokens
Use these tokens for typography. They are theme-capable and may have different values in GM2 vs GM3.

#### Display
*   `display-large`: `57px` / line-height `1.12` (GM3) / `64px` (GM2)
*   `display-medium`: `45px` / line-height `1.15` (GM3) / `52px` (GM2)
*   `display-small`: `36px` / line-height `1.22` (GM3) / `44px` (GM2)

#### Headline
*   `headline-large`: `32px` / line-height `1.25` (GM3) / `40px` (GM2)
*   `headline-medium`: `28px` / line-height `1.28` (GM3) / `36px` (GM2)
*   `headline-small`: `24px` / line-height `1.33` (GM3) / `32px` (GM2)

#### Title
*   `title-large`: `22px` / line-height `1.27` (GM3) / `18px` (GM2)
*   `title-medium`: `16px` / line-height `1.5` (GM3) / `24px` (GM2)
*   `title-small`: `14px` / line-height `1.43` (GM3) / `20px` (GM2)

#### Body
*   `body-large`: `16px` / line-height `1.5` (GM3) / `24px` (GM2)
*   `body-medium`: `14px` / line-height `1.43` (GM3) / `20px` (GM2)
*   `body-small`: `12px` / line-height `1.33` (GM3) / `16px` (GM2)

#### Label
*   `label-large`: `14px` / line-height `1.43` (GM3) / `20px` (GM2)
*   `label-medium`: `12px` / line-height `1.33` (GM3) / `16px` (GM2)
*   `label-small`: `11px` / line-height `1.45` (GM3) / `16px` (GM2)

Note: Emphasized variants generally use a higher font weight (500 or 700).

---

## 📦 Component Catalog

This is the list of available components in `components/platinum`. Import them directly from their paths.

### Layouts
*   **MobileTemplate** (Mobile Layout/Template): `components/platinum/MobileTemplate.tsx`
*   **DesktopTemplate** (Desktop Layout/Template): `components/platinum/DesktopTemplate.tsx`

### Components
*   **App bars**: `components/platinum/AppBar.tsx`
*   **Badge**: `components/platinum/Badge.tsx`
*   **Banner**: `components/platinum/Banner.tsx`
*   **Bottom sheet**: `components/platinum/BottomSheet.tsx`
*   **Buttons** (Group): `components/platinum/Button.tsx`, `components/platinum/ButtonGroup.tsx`, `components/platinum/IconButton.tsx`
*   **Card**: `components/platinum/Card.tsx`
*   **Checkbox**: `components/platinum/Checkbox.tsx`
*   **Chip**: `components/platinum/Chip.tsx`
*   **CTA container**: `components/platinum/CTAContainer.tsx`
*   **Dialog**: `components/platinum/Dialog.tsx`
*   **Divider**: `components/platinum/Divider.tsx`
*   **Dropdown Menu**: `components/platinum/DropdownMenu.tsx`
*   **FOP list item/list**: `components/platinum/FOPListItem.tsx` and `FOPList.tsx`
*   **FOP selector**: `components/platinum/FOPSelector.tsx`
*   **Header**: `components/platinum/Header.tsx`
*   **Keyboard**: `components/platinum/Keyboard.tsx`
*   **List item**: `components/platinum/ListItem.tsx`
*   **Loading indicator**: `components/platinum/LoadingIndicator.tsx`
*   **Menu**: `components/platinum/Menu.tsx`
*   **Pan entry**: `components/platinum/PanEntry.tsx`
*   **Radio button**: `components/platinum/RadioButton.tsx`
*   **Scrollbar**: `components/platinum/Scrollbar.tsx`
*   **Snackbar**: `components/platinum/Snackbar.tsx`
*   **Switch**: `components/platinum/Switch.tsx`
*   **Text field**: `components/platinum/TextField.tsx`
*   **Tooltip**: `components/platinum/Tooltip.tsx`
*   **TOS**: `components/platinum/TOS.tsx`

## 🎨 Assets (Icons & Illustrations)

To maintain design system consistency and help AI agents discover assets, follow these rules for icons and illustrations:

### Custom SVG Icons
**Location**: `styles/icons/`
**Import**: Use wildcard imports to expose all icons to the agent's context:
```tsx
import * as Icons from '@/styles/icons';
```
**Usage**: Render them as standalone components, e.g., `<Icons.WorkspacePdfIcon />`.

### Illustrations
**Location**: `styles/illustrations/`
**Import**: Use wildcard imports:
```tsx
import * as Illustrations from '@/styles/illustrations';
```
**Usage**: Render them as standalone components, e.g., `<Illustrations.ChallengeCodeDarkIllustration />`.

### Material Symbols (Google Symbols)
For standard Material icons, use the Icon component from `components/Icons.tsx`:
```tsx
import { Icon } from '@/components/Icons';

// Usage
<Icon>search</Icon>
```

---

## 🛠 Maintenance: How to Update

This catalog can be updated automatically as you add new components.
1. Add your new component file to `components/platinum/`.
2. Run the maintenance script:
```bash
node scripts/update-vibe-skill.js
```
3. The script will scan the directory and update the **Component Catalog** section above.
