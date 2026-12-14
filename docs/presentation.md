# Plain presentation and native integration

[Application setup](setup.md) · [Customization](customization.md) · [Documentation
index](README.md)

<a id="shared-appearance-and-text-editing"></a>

## Document baseline

Plain uses native HTML controls and fieldsets. Its stylesheet sets body typography and
leaves document margins to the application.

See [native HTML](native-html.md), [font delivery](typography.md), and [color
mode](setup.md#color-mode) for document-wide effects.

### Native text presentation

Text uses a rem-based scale. Muted text uses `--plain-muted`.

<a id="content-wrapping-in-narrow-regions"></a>

### Content insets

Content insets follow the theme scale. Keep the larger presets larger on each side. See the
Core package’s `docs/guides/layout-framing.md#horizontal-text-wrapping` for wrapping
behavior.

<a id="native-presentation"></a>

## Fields and controls

Help and errors can appear together. A new visual error triggered by pointer blur waits
until the click completes. Keyboard blur displays feedback immediately. Single-select uses a
native text picker with one level of groups, and multi-select uses a native listbox.

See [strategy support](strategies.md#field-presentation) for selectable field and label
treatments, and [native editors and files](reviewed-components.md) for temporal and file
input behavior.

<a id="button-color-and-treatment"></a>
<a id="button-presentation-preferences"></a>
<a id="neutral-buttons"></a>
<a id="loading-presentation"></a>
<a id="button-announcement-containment"></a>
<a id="theme-color-vocabulary"></a>

### Buttons

`UiButtonGroup` uses a row or column of native buttons with shared borders. Supply a localized `aria-label` for the group. Its buttons keep independent focus, loading and activation. Both orientations support mixed actions and toggles. The group owns button widths and scrolls locally if its contents exceed the available width.

`UiToggleButton` uses a native button with a filled surface and inset border when pressed. In forced colors, the pressed state uses system highlight colors. Read-only indicators keep their state visible and skip Tab navigation.

Plain uses a static loading mark. On icon-only actions and toggles, the mark replaces the
artwork at the center of the button without changing its dimensions.

Buttons default to secondary and filled. Neutral buttons apply the requested role on hover,
focus, and press. Plain supports the six baseline roles. Accent is unavailable.

<a id="input-styled-controls"></a>

### Shared input frames

Frames share the ordinary Plain input’s square surface, size scale, and focus and invalid
treatments. The number editor retains localized text drafts.

[Native theme setup](customization.md)

## Cards and hierarchy

Card surfaces and borders use the Plain theme. Muted footer text uses `--plain-muted`.
Linked cards use primary for hover, pressed, and current states, and the focus token for
their inset outline.

See `docs/guides/cards.md` in Core for the portable card profile.

<a id="linear-layouts"></a>
<a id="regions-application-surface-and-content"></a>
<a id="layout-separators"></a>
<a id="region-framing"></a>
<a id="compound-control-baseline-alignment"></a>
<a id="avatars"></a>

## Layout and navigation

Region dividers use `--plain-text` at Start–Main and `--plain-border` at Main–End. Raised
edge shadows use CSS size container queries.

See `docs/guides/layout-framing.md` and `docs/guides/field-alignment.md` in the Core package
for region behavior and baseline alignment.

<a id="vertical-navbar-adaptation"></a>
<a id="context-menus-during-window-resizing"></a>

### Navigation

Use [navigation](navigation.md) for menu modes and side navbars. Plain uses the theme focus
outline on context-menu hosts and a system-color outline in forced colors.

<a id="context-menu-host-focus"></a>
<a id="reusable-focus-presentation"></a>

### Focus

For a theme outline on custom targets and context-menu hosts, see
`docs/api/functions/useUiFocusPresentation.md` in the Core package. See [tabs and
collapsibles](selection-feedback-panels.md#tabs-and-collapsibles) for focus in revealed
content.

<a id="infinite-table-continuation"></a>
<a id="infinite-continuation-content"></a>
<a id="progress-bars"></a>
<a id="inline-trees"></a>

## Other component defaults

Inline trees use native checkboxes for multiple selection and reduce indentation when space
is limited.

[Native continuation](collections.md#continuation-status) · [Progress](progress.md)

## Verification and limits

Use the [testing guide](testing.md) to verify the adapter with your application’s layout and
theme. The [capability manifest](../capabilities.json) lists declared support. See [contract
adaptations](contract-adaptations.md) for additional native differences.
