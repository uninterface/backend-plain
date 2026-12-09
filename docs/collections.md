# Collection presentation

This page describes native presentation and integration limits. For supported list and table
capabilities, see the [manifest](../capabilities.json). Column geometry and creation-row
placement are in [table columns](table-columns.md).

<a id="business-summaries-and-action-variants"></a>

## Shared collection presentation

Use `docs/guides/collection-views.md` in the installed Core package for shared behavior,
and `docs/api/backend/collections.md` for the view contract.

## Pagination

Plain uses its reference page buttons and native select and text controls. Page-size and
page-number labels share a row with their controls.

<a id="space-aware-footer-allocation"></a>

## Collection footer

Information sits at logical start. The navigation controls use the reference size, paginator
and jumper grouping. At smaller widths the jumper can share an end-aligned row with
navigation. When that pair cannot fit, navigation gets its own centered row.

## Compact jumper and validation feedback

The inline jumper uses the ordinary Plain input. The error bubble uses the Plain positioned
presenter and an associated error description.

See `docs/api/components/UiPaginatorJumper.md` in Core for the shared feedback strategy.

## Height and scrolling

The named collection viewport owns overflow for a bounded table. Plain pins the native
header with a sticky thead and theme surface color.

## Empty presentation

Plain renders the message, artwork and actions with its own native HTML layout.

<a id="read-failure-placement"></a>

## Continuation status

A spanning row in the native table body hosts continuation and keeps it with the records.
Pending and complete messages use Plain’s muted foreground. See
`docs/guides/collection-views.md#infinite-continuation-content` in Core for slots and retry.

<a id="table-sort-priority"></a>

## Header sorting

A semantic header button inherits the table’s typography and uses the same semantic sort
artwork as the rest of the adapter.

## Header filtering

The filter trigger uses the shared Plain popover and reference control surface. See
`docs/guides/column-filtering.md` in Core for setup, applied state and query ownership.

<a id="collection-header"></a>
<a id="shared-filter-editors"></a>
<a id="built-in-filter-presentations"></a>
<a id="reusable-query-panels"></a>
<a id="sort-priority-header-layout-and-badge-editors"></a>

## Collection header and query controls

The Core package’s `docs/guides/collection-header.md` and
`docs/guides/collection-panels.md` cover responsive headers and query controls.

## Header keyboard order

The resize separator follows the interactive header controls in focus order.

<a id="direct-sort-badge-reordering"></a>

## Criterion badges

Criterion badges preserve separate reorder and remove targets. See Core’s
`docs/api/backend/collection-presentation.md#useuicollectionbadgereorder` for the reorder
contract.

## Card-grid width preferences

Cards use a 20rem preferred minimum and a 25rem maximum by default. To change those defaults
with application CSS, set `--ui-collection-card-default-min` and
`--ui-collection-card-default-max` on `.plain-collection-cards` after the backend
stylesheet. Keep the bounds positive and ordered. See
`docs/guides/collection-views.md#card-grid-width-preferences` in Core for per-collection
options and single-column stretching.

## Summary layout and bounded scrolling

Plain uses a sticky native table footer. In bounded tables, separate borders keep the
visible footer boundary attached to the sticky cells.

## Server rendering and hydration

The basic table renders supplied headers, rows, draft editor content, declared summaries and
the accessible name, including an empty result. Matching client state hydrates those nodes.
The tested sort update preserves the draft.

Verify creation, continuation and responsive combinations separately.

<a id="editable-collection-focus"></a>

See Core’s `docs/guides/collection-editors.md` for editable collection focus.
