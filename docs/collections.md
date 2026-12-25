# Collection presentation

This page describes native presentation and integration limits. For supported list and table
capabilities, see the [manifest](../capabilities.json). Column geometry and creation-row
placement are in [table columns](table-columns.md).

This adapter provides `list.view.v3`, `table.view.v3` and `collection.view.v3`.
Flat lists, tables and cards default to checkboxes for Single selection.
Use `single-selection-indicator="radio"` to retain the choice on a repeat
press. A separate Single table selection column has a visually hidden
heading. Only Multiple offers a bulk checkbox.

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

## Hierarchical collections

Use a Core tree binding with `UiTree`, `UiTreeTable` or `UiTreeCollectionView`.
This adapter provides `tree.inline.v2`, `tree.table.v1` and `tree.collection.v1`.
A tree table renders Core's visible rows in a table with a disclosure button
in the hierarchy cell. Tab reaches controls in document order. On the inline
tree use the arrow keys to browse, Space to select and Enter to invoke the
label. A separate disclosure remains available when the label activates a
business action. Use the actions slot for interactive commands.

The table uses the tree's SVG disclosure followed by the selection control
and name in the indented cell. The hierarchy heading holds the bulk checkbox
in Multiple. The inline tree keeps its name, optional icon and actions on
one line with details below the name.

Single selection uses a native radio in trees and tree tables. It shares
the size and accent color of Plain’s other choice inputs.
Use `single-selection-indicator="checkbox"` to allow clearing a single
choice by pressing it again. Flat lists and tables default to checkboxes.

Expansion, loading and selection follow the shared control. Supply one
hierarchy column, or designate a hierarchy field in the collection view.
The collection view falls back to its title field. The other layouts are
`tree`, `tree-inline`, `tree-popover` and `tree-modal`. A change of layout
can unmount an editor. Keep drafts in the business component by record key.
Tree pagination is outside this API. For flat cursor pages the existing
paginator borrows the routes computed by Core's `list.control.v2`.

## Manual ordering and sort priority

This adapter provides `collection.reorder.v1`. It attaches the same six-dot grip to list items, card and file entries, table rows, vertical sort rules and the semantic tree item. In trees and tree tables, the node label beside the grip also starts a drag. The optional move menu uses this adapter’s button and menu controls. Set `menu: true` to group it with row actions. For files, use `move-menu`. An accent line previews an insertion gap. A tinted node denotes a transfer into that parent.

Manual ordering is off by default. Set `reorder` on the collection and supply the application’s move policy. File sequences use `v-model:files` and a mode. A multi-sort panel includes the grip and move menu when two or more criteria are active. See `docs/guides/collection-reordering.md` in Core for keyboard commands, touch gestures and source requirements.
