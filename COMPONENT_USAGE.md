# Component Usage Rules

This file defines how to use the existing `Pima*` and `WM*` components in this project when implementing pages from Figma.

Use this together with `AGENTS.md`.

## Platform Rules

### PC Rules

- This component library is for PC web usage first.
- PC business pages should prefer `Pima*` / `WM*` components by default.
- Standard backend pages, dashboards, forms, tables, modals, drawers, and tabs should use the shared component library first.

### H5 Rules

- H5 pages are allowed to use this component library.
- Use `Pima*` / `WM*` when the H5 screen should share the same business component language as the PC system.
- H5-specific layout constraints:
  - no accidental horizontal scrolling
  - fixed header/footer must remain stable when required
  - page shell behavior should stay stable even as content length changes

### Mobile-App-Native Rules

- This component library is not the default choice for custom mobile-app-native screens.
- Do not force the PC component library into native mobile chrome, cards, headers, or tab bars unless the user explicitly wants that look.
- For native-feeling mobile mock screens, page-specific structures are allowed, but they should still use theme tokens.

## Core Principles

- Reuse the existing component library first.
- Do not rebuild a component in page code if a `Pima*` or `WM*` component already covers the pattern.
- Prefer page-level CSS for layout and composition only.
- Do not change component-library code just to fix one page unless the user explicitly wants a shared fix.
- Prefer semantic theme tokens from `src/styles/theme.css`.

## Page Composition

- Full screens belong in `src/pages/`.
- Shared business components belong in `src/components/`.
- Low-level Tailwind/Radix primitives belong in `src/components/ui/`.
- Page-specific visual tuning belongs in page CSS under `src/styles/`.

## Buttons

Use `PimaButton` for all standard action buttons.

Recommended usage:

- Primary submit / confirm / create:
  - `variant="primary"`
- Secondary cancel / reset / export:
  - `variant="secondary"`
- Destructive confirm:
  - `variant="danger"`
- Lightweight inline action:
  - use page text action only if the design is explicitly text-link style

Recommended sizes:

- Table toolbar buttons:
  - `size="default"`
- Card header / compact tools:
  - `size="sm"`
- Hero or dashboard primary CTA:
  - `size="lg"`
- Modal / drawer footer actions:
  - `size="sm"`

Rules:

- In the same action row, do not mix `sm` and `default` casually.
- If two buttons are peers in one toolbar, keep the same size unless the design clearly differentiates them.
- Prefer `PimaButton` over hand-built button styles.

## Inputs

Use:

- `PimaInput` for plain text fields
- `PimaInputNumber` for numeric entry
- `PimaTextarea` for long-form content
- `PimaSearch` only when a dedicated search pattern is required

Recommended sizes:

- Standard backend filter forms:
  - `size="default"`
- Compact tool areas:
  - `size="sm"`

Recommended layouts:

- Inline filter bars and backend forms:
  - `layout="horizontal"`
- Simple stacked forms:
  - default vertical layout

Label rules:

- Horizontal forms should use `labelWidth`
- Keep the same `labelWidth` for fields in the same form row where possible
- Use page CSS to align form groups, not inline width hacks

Recommended `labelWidth` patterns:

- Short labels such as `狀態`:
  - `56`
- Medium labels such as `所屬部門`:
  - `84`
- Longer labels:
  - use a consistent larger width across the whole form section

## Selectors

Use:

- `PimaSelector` for single-select and dropdown filtering
- `PimaTreeSelector` for tree/hierarchy choice

Recommended usage:

- Backend filter forms:
  - `layout="horizontal"`
  - match the neighboring input `labelWidth`
- Pagination page-size selector:
  - follow `PimaPagination` internal usage

Size rules:

- Standard page filters:
  - prefer `size="default"`
- Compact tool areas:
  - `size="sm"`

Important:

- Do not hand-build dropdown arrows or fake select boxes in page code.
- If the selector visual is wrong but the page is using `PimaSelector` correctly, treat it as a component-library issue, not a page issue.

## Tabs

Use `PimaTabs` for page-level section switching.

Recommended usage:

- Backend top section tabs:
  - use `PimaTabs` directly
- Dashboard section switching:
  - use `PimaTabs`

Rules:

- Prefer `PimaTabs` over custom tab markup unless the design is very custom and does not match the component at all.
- Tabs should sit above the content section they control.
- Do not rebuild active underlines manually if `PimaTabs` already matches the needed pattern.

## Cards

Use `PimaCard` for standard desktop/backend card containers.

Recommended usage:

- Dashboard metric cards:
  - `variant="bordered"`
- Data panels:
  - `variant="bordered"`
- Panels with actions in the header:
  - use `extra`

Rules:

- Prefer `PimaCard` for desktop/business surfaces.
- For fully custom mobile mock screens, page-specific cards are acceptable if they are not part of the shared design system.
- Do not hand-build standard dashboard cards if `PimaCard` is sufficient.

## Tags And Badges

Use:

- `PimaTag` for status chips in tables, dashboards, cards
- `PimaBadge` for compact count/status indicators when the badge component is explicitly needed

Recommended `PimaTag` usage:

- Success state:
  - `variant="success"`
- Warning state:
  - `variant="warning"`
- Error state:
  - `variant="error"`
- Neutral/muted state:
  - use the matching neutral variant if available

Recommended sizes:

- Table cells:
  - `size="default"` for normal density
  - `size="sm"` for dense dashboards
- Card summaries:
  - `size="sm"`

Style rules:

- Dashboard/list lightweight chips:
  - `tagStyle="light"`
- Strong emphasis chips:
  - `tagStyle="filled"`

## Tables

Use `PimaTable` for all standard business tables.

Recommended usage:

- Teacher/staff list pages
- Backend list pages
- Pages with pagination and row actions

Rules:

- Do not hand-build HTML tables if `PimaTable` can represent the screen.
- Row status should use `PimaTag` inside table cells.
- Row action buttons should stay compact:
  - `PimaButton variant="secondary" size="sm"`
  - or text actions only if the design clearly calls for text-only actions
- Filtering and table composition should stay outside the table component.

## Pagination

Use `PimaPagination` or the pagination behavior exposed through `PimaTable`.

Rules:

- Do not hand-build page-size selectors or pagination rows unless the design is highly custom.
- Keep pagination aligned with table/list density.
- Let `PimaPagination` manage selector size logic where possible.

## Modal And Drawer

Use:

- `WMModal` for modal dialogs
- `WMDrawer` for side/bottom drawers

Recommended actions:

- Footer buttons in modal/drawer:
  - `PimaButton size="sm"`
- Cancel:
  - `variant="secondary"`
- Confirm:
  - `variant="primary"`
- Error/irreversible confirm:
  - `variant="danger"`

Rules:

- Do not hand-build modal or drawer shells if `WMModal` or `WMDrawer` can be used.
- Keep dialog content structure in page/feature code, but let the shell come from the component library.

## Statistics

Use `PimaStatistic`, `PimaCountdown`, or `PimaStatisticGroup` for metric-heavy cards and dashboards.

Recommended usage:

- KPI areas on dashboards
- Highlight counts and key numbers

Rules:

- Prefer `PimaStatistic` over manually styling number/title pairs when the pattern matches.
- Use page CSS only for surrounding layout and grouping.

## Search And Filter Bars

Recommended pattern for backend list pages:

- `PimaInput` / `PimaSelector`
- `layout="horizontal"`
- consistent `labelWidth`
- action group built with `PimaButton`

Preferred defaults:

- Input:
  - `size="default"`
- Selector:
  - `size="default"`
- Buttons:
  - `size="default"`

Rules:

- Keep all filters in the same row family using the same size set.
- Avoid mixing raw HTML inputs with `Pima*` fields in the same filter bar.
- If the form needs a more compact mobile treatment, redesign the layout, not the component internals.

## Dashboard Usage

Recommended defaults based on current pages:

- Main cards:
  - `PimaCard variant="bordered"`
- Header actions:
  - `PimaButton size="lg"` for primary hero actions
  - `PimaButton size="sm"` for compact card header actions
- Section tabs:
  - `PimaTabs`
- Status chips:
  - `PimaTag size="sm"`

## Mobile Mock Screens

For mobile pages like:

- App home
- Seat reservation home
- Reservation records

Rules:

- Shared business patterns should still reuse `Pima*` components when they match.
- Purely custom mobile chrome may be page-specific.
- For H5 pages, footer and header behavior must remain stable:
  - fixed when required
  - no horizontal scrolling
- Page CSS may define bespoke cards for product mock screens, but should still use theme tokens.

## When Not To Change The Component Library

Do not edit the shared component library when:

- the page can be fixed by correct existing props
- the issue is page spacing/composition only
- the page is a one-off mobile mock

Consider a shared component-library change only when:

- the same bug appears across multiple pages
- the page is already using the component correctly
- the missing behavior is clearly part of the shared component responsibility

## Figma Implementation Checklist

Before implementing from Figma:

- Check whether a matching `Pima*` / `WM*` component already exists
- Choose the correct size before writing page CSS
- Use semantic theme tokens first
- Keep page CSS focused on layout and composition
- Avoid hardcoded colors, spacing, and radius if tokens already exist

Before finishing:

- Table/list pages use `PimaTable` when applicable
- Forms use `PimaInput` / `PimaSelector` instead of raw fields
- Status chips use `PimaTag` / `PimaBadge`
- Modals/drawers use `WMModal` / `WMDrawer`
- For H5 pages: no horizontal scrolling was introduced
- For H5 pages: fixed headers and footers still behave correctly
