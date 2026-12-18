# Segmented selection

Native radio labels use Plain’s bordered strip and a default primary fill. The scrollport
keeps the ordinary input height rhythm, with focus painted inside the options.

Use `docs/guides/segmented-selection.md` in the installed Core package for composition and
keyboard behavior.

## Segment colors

UiSegmentedSelect requires `input.segmented-select.v2`, which includes
per-item colors. This backend also declares `input.segmented-select.v1`
for applications that explicitly require the earlier contract.

Set `color` on individual entry items using the same theme roles as UiButton.
Omitting `color` has the same effect as specifying `primary` in every state,
including hover and validation.

The role colors the unselected label and lightly tints the background on hover. Selection uses that role
as the fill with the theme's on-color text. The inset error border and
keyboard outline remain independent.

In forced colors, an inset system highlight border marks the checked
segment. Keyboard focus adds a separate outline around it. Moving focus
away leaves the selection border visible.

<a id="ordinary-field-label-integration"></a>

## Field alignment

First-row alignment follows Plain’s ordinary input. Its external label uses the placement
selected in [field strategies](strategies.md#field-presentation).
