# Figma Design System Rules

These rules apply to Figma-driven work in this repository. Follow them when translating Figma designs into code.

## Project Stack

- Framework: React 18 with `.tsx` components on Vite 6.
- Styling: Tailwind CSS v4 plus project CSS files in `src/styles/`.
- Primitive libraries: Radix UI, `class-variance-authority`, `clsx`, `tailwind-merge`.
- App structure: page switching is currently handled in `src/App.tsx` with component state, not a router.

## Design Token Source Of Truth

The token system is layered and must stay layered:

1. `src/styles/base.css`
   Raw atomic tokens only.
   Includes:
   - color palettes: `--blue-*`, `--green-*`, `--red-*`, `--orange-*`, `--purple-*`, `--neutral-*`
   - alpha tokens
   - numeric tokens: `--fontsize-*`, `--lineheight-*`, `--radius-*`, `--spacing-*`
2. `src/styles/theme.css`
   Semantic token mapping only.
   Includes:
   - brand tokens: `--brand-*`
   - semantic colors: `--primary-*`, `--success-*`, `--error-*`, `--warning-*`
   - text/fill/border/shadow tokens
   - semantic spacing aliases
   - font-family tokens
   - theme switch support through `.theme-wm-s`
3. `src/styles/globals.css`
   Tailwind-facing bindings and global base styles.
   Includes:
   - `@theme inline` mapping to Tailwind tokens
   - global typography defaults
   - global `box-sizing`, overflow, and disabled-state rules

IMPORTANT: never skip this hierarchy.

- New raw values belong in `base.css`
- New semantic aliases belong in `theme.css`
- Tailwind token exposure belongs in `globals.css`

IMPORTANT: components should consume semantic tokens from `theme.css`, not raw palette values from `base.css`, unless the task is explicitly token authoring.

## Theme Rules

- Default theme is WM-T in `:root` inside `src/styles/theme.css`.
- Green theme variant is `.theme-wm-s`.
- When implementing Figma designs, map brand intent to:
  - primary action: `--primary-1-default`, hover `--primary-2-hover`, active `--primary-3-active`
  - success state: `--success-*`
  - error state: `--error-*`
  - warning state: `--warning-*`
- Text colors must come from:
  - `--text-main`
  - `--text-secondary`
  - `--text-tertiary`
  - `--text-placeholder`
  - `--text-disabled`
- Background and surface colors must come from:
  - `--fill-main`
  - `--fill-secondary`
  - `--fill-tertiary`
  - `--fill-quaternary`
- Borders must come from:
  - `--border-main`
  - `--border-secondary`
  - `--border-focus`
  - `--border-error`

IMPORTANT: do not hardcode hex colors in components or pages if an existing semantic token already covers the same intent.

## Radius, Spacing, Typography Rules

- `theme.css` intentionally flattens the global radius tokens to `0px`.
- Only use the explicit exceptions already defined there, such as:
  - `--radius-dialog`
  - `--radius-popover`
- If Figma shows rounded corners, first check whether the target component already has a component-level exception before adding new radius behavior.

IMPORTANT: do not broadly restore rounded corners across the system.

- Prefer spacing tokens from `theme.css` / `base.css`, especially:
  - `--spacing-4`
  - `--spacing-8`
  - `--spacing-12`
  - `--spacing-16`
  - `--spacing-20`
  - `--spacing-24`
  - `--spacing-32`
  - `--spacing-48`
- Typography defaults come from:
  - `--font-family-base`
  - `--fontsize-*`
  - `--lineheight-*`

IMPORTANT: avoid magic numbers for spacing, font size, line height, and radius when an existing token already exists.

## Component Library Source Of Truth

Shared business components live in `src/components/` and are re-exported from `src/components/index.ts`.

Platform boundary:

- This component library is intended for PC web pages.
- It can also be used for H5 pages when the product explicitly wants the same business component language.
- It should not be treated as the default choice for custom mobile-app-native screens.

IMPORTANT: when the target is a native-feeling mobile screen, do not force `Pima*` / `WM*` components into places where page-specific mobile UI is more appropriate.

IMPORTANT: when the target is PC or H5 business UI, prefer this component library first.

Key components already available:

- Form/input:
  - `PimaInput`
  - `PimaInputNumber`
  - `PimaTextarea`
  - `PimaSearch`
  - `PimaSelector`
  - `PimaTreeSelector`
  - `PimaDatePicker`
  - `PimaTimePicker`
  - `PimaCheckbox`
  - `PimaRadio`
  - `PimaSwitch`
- Navigation / display:
  - `PimaTabs`
  - `PimaBreadcrumb`
  - `PimaPagination`
  - `PimaTimeline`
  - `PimaStatistic`
  - `PimaBadge`
  - `PimaTag`
  - `PimaTooltip`
  - `PimaPopover`
- Surface / feedback:
  - `PimaCard`
  - `PimaLoading`
  - `PimaProgress`
  - `PimaNotification`
  - `PimaMessage`
- Data display:
  - `PimaTable`
  - `PimaCollapse`
  - `PimaUpload`
- WM business wrappers:
  - `WMModal`
  - `WMDrawer`
  - `WMMenu`
  - `WMDivider`

IMPORTANT: if a Figma design matches an existing `Pima*` or `WM*` component, use that component instead of rebuilding the UI from scratch.

## Component Placement Rules

- Shared business/design-system components: `src/components/`
- Shadcn/Radix-style primitive UI: `src/components/ui/`
- Page implementations and screen assemblies: `src/pages/`
- Shared public exports: `src/components/index.ts`
- Public shared prop types: `src/types/pima-components.ts`
- Component CSS: `src/styles/*.css`

## Styling Approach Rules

This repo uses two parallel styling approaches:

1. `src/components/ui/`
   - Tailwind utility classes
   - `cn()` helper from `src/components/ui/utils.ts`
   - `cva()` for variants where useful
2. `src/components/` for `Pima*` and `WM*`
   - TSX component logic
   - styling in `src/styles/*.css`
   - `wm-*` class names

IMPORTANT: do not mix these patterns casually.

- If editing a `Pima*` or `WM*` component, prefer updating its CSS file in `src/styles/`
- If editing a `ui` primitive, prefer Tailwind utilities and token-backed Tailwind classes
- Do not move a `Pima*` component into `ui` style unless the user explicitly asks for a migration

## Component Usage Rules For Figma Work

When implementing Figma designs:

- Forms and business UI should prefer existing `Pima*` components first.
- Tables should prefer `PimaTable`.
- Cards should prefer `PimaCard`.
- Tabs should prefer `PimaTabs`.
- Status chips should prefer `PimaTag` or `PimaBadge`.
- Overlays should prefer `WMModal`, `WMDrawer`, `PimaPopover`, `PimaTooltip`.

IMPORTANT: pages may add page-level CSS for layout and composition, but should not fork component behavior unless necessary.

IMPORTANT: do not modify the component library just to compensate for one page unless the user explicitly wants a shared-library fix.

## Naming Conventions

- Business/design-system components in `src/components/` use PascalCase file names:
  - `PimaButton.tsx`
  - `WMDrawer.tsx`
- Shared public components keep `Pima*` or `WM*` prefixes.
- CSS selectors use `wm-*` naming.
- Public exports should be added to `src/components/index.ts` when the component belongs in the shared catalog.

## Asset Rules

- App/page assets currently live under `src/assets/`.
- Use these folders consistently:
  - `src/assets/icons/`
  - `src/assets/images/`
  - `src/assets/illustrations/`
  - `src/assets/backgrounds/`
- For Figma-provided custom icons or images, prefer the provided asset over installing a new icon library.
- For standard app chrome icons, `lucide-react` is already available and acceptable when the design does not require a custom asset.

IMPORTANT: do not add another icon package for Figma work in this repo.

IMPORTANT: if Figma MCP returns a concrete image or SVG asset, use it instead of inventing placeholders.

## Responsive And Layout Rules

H5-specific rules:

- H5 pages should not introduce horizontal scrolling unless the user explicitly asks for it.
- H5 page roots should be constrained with:
  - `width: 100%`
  - `max-width: 100%`
  - `overflow-x: hidden`
- Fixed headers and fixed footers for H5 pages must be implemented at the page shell level, not inside random inner containers.
- H5 and mobile-like pages in `src/pages/` should keep footer/header behavior stable even as content changes.

IMPORTANT: avoid layout hacks that rely on accidental overflow or negative widths.

## Figma MCP Required Workflow

1. Run `get_design_context` for the exact node.
2. If the payload is too large, run `get_metadata` and re-fetch only the needed nodes.
3. Run `get_screenshot` for the same node.
4. Only after design context and screenshot are available, start implementation.
5. Translate Figma output into this repo's conventions and token system.
6. Validate final visuals against the screenshot before finishing.

## Figma Translation Rules

- Treat Figma MCP output as design intent, not final repo-ready code.
- Replace raw Tailwind from Figma with this repo's component patterns and tokens.
- Reuse `Pima*`, `WM*`, and `ui` components where possible.
- Use `theme.css` semantic tokens first, not direct hardcoded values.
- Keep page composition in `src/pages/`.
- If a Figma screen is page-specific, build it as page code plus page CSS, not as a fake shared component.

IMPORTANT: do not paste Figma-generated React/Tailwind literally into production files without adapting it to this system.

## What To Avoid

- Do not hardcode colors that already exist as semantic tokens.
- Do not hardcode spacing and radius if an equivalent token exists.
- Do not create duplicate button/input/card/table components when `Pima*` equivalents already exist.
- Do not bypass `src/components/index.ts` for components meant to be part of the shared catalog.
- Do not scatter shared business styles into page files if they belong in component CSS.

## Validation Checklist

Before finishing Figma-driven work, verify:

- Existing components were reused wherever possible
- Semantic tokens were used instead of raw color literals
- Layout does not create horizontal scrolling
- Fixed headers/footers still behave correctly
- Component naming and placement follow repo conventions
- Visual output matches the Figma screenshot closely
