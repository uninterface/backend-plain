# Plain presentation and customization

[Documentation index](README.md) · [Application setup](setup.md)

Plain supplies a deliberately simple reference presentation with native controls.
It has no upstream theme builder, configuration factory or supported general
palette/density token interface. Import its stylesheet as described in setup.

## What can be customized

Application-owned branding and native HTML content may have their own styles.
The shared application setup also supports semantic icon catalogue overrides;
see [localization and icons](setup.md#localization-and-icons). Neither mechanism
is a complete Plain theme.

Plain's CSS contains concrete colors, dimensions and private component selectors.
Although CSS can technically override them, those selectors and incidental
variables are not a stable public customization API. There is currently no
supported one-file full-theme import. Shared color-mode setup selects the built-in
light/dark palettes; that does not expose a general palette authoring API.
Do not infer support from the ability to override a button's computed color.

For a substantially different presentation, choose a backend with the required
customization support, or implement a backend fulfilling the public contracts.
A theme authoring interface for Plain would require documented tokens and coverage
of controls, states, layouts and popup surfaces before being advertised.

Plain's backend acceptance includes the strict automated WCAG AA scan. Changing
its presentation can affect that result; its reference results do not certify an
application's custom CSS or content.

## Verify a customized presentation

Use `docs/guides/testing.md` in Core for shared acceptance and [native testing](testing.md) for local commands.

Use the adapter settings documented above at application setup.

## Portable card hierarchy customization

For a portable card profile, use
`docs/guides/cards.md#customize-hierarchy-once-reuse-it-across-backends` in Core. [Native
card treatment](presentation.md#cards-and-hierarchy)

## Default font delivery

See [typography and fonts](typography.md) for the native stack, optional web
fonts, and licenses. Use `docs/guides/typography.md` in Core for font overrides.

## Shared input frame coverage

The adapter’s [native input-frame treatment](presentation.md#shared-input-frames) uses the
theme inputs above. Core’s `docs/guides/input-frames.md` covers composition.

Plain owns a flex surface using its border, surface, text and focus tokens. Parts inherit
typography and share the frame focus outline. Small/normal/large use the same typography
scale as ordinary text inputs.

## Drawers and popovers

See [native drawer integration](floating-panels.md#native-integration) and Core’s
`docs/guides/drawers-and-popovers.md` for the shared surface behavior.
