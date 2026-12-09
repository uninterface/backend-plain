# Set up the Plain backend

Follow these adapter steps alongside Core’s shared application setup.

## Requirements

Plain uses standard Vue/Vite configuration with `@vitejs/plugin-vue` and native HTML controls.

## Select Plain

Install the adapter under the name `@uninterface/backend`.

```sh
npm install @uninterface/uninterface@0.1.0 @uninterface/backend@npm:@uninterface/backend-plain@0.1.0
```

For other releases, select a Core version within the adapter’s peer range.
See [package build](package-build.md) for a source checkout.

For the common Vue steps, use [Core 0.1.0 Getting Started](https://github.com/uninterface/uninterface/blob/v0.1.0/docs/getting-started.md).
After installing, use the version shipped at
`node_modules/@uninterface/uninterface/docs/getting-started.md`.

## Configure Vite

Add `@vitejs/plugin-vue` to the Vite configuration. This adapter needs only the Vue plugin.

## Initialize the application

Continue at **Initialize the application** in the installed Core guide.
Use the typography imports below for this adapter.
Plain’s stylesheet sets document typography and line height and supplies its native control styles. It leaves body margins to the application.

`createUiApplication` loads Plain’s integration through the backend alias.

<a id="typography-fonts-first-backend-styles-second"></a>

## Typography

Import this adapter’s native font stack before its backend stylesheet:

```ts
import '@uninterface/backend/font.css'
import '@uninterface/backend/style.css'
```

For CDN or local delivery, use an [optional web font entry](typography.md#default-font-set)
in place of `font.css`. See the [native font stack](typography.md#native-font-stack)
for the family order and application override.

## Check the assembled application

Run the example under **Use semantic components** in the installed Core getting-started
guide.

## Scope and verification

Use the [capability manifest](../capabilities.json) to check application
requirements. See [backend presentation](presentation.md) for limits and
[testing](testing.md) for backend test setup.

## Localization and icons

Plain uses Core messages and resolves the backend locale identifier without a separate native message pack.

### Common icon assets

Plain bundles a Lucide subset. See the [icon license](icon-licenses/Lucide.txt) and [asset sources](icon-licenses/SOURCES.md). Use Core’s
`docs/guides/localization-and-icons.md` for application messages and icon
overrides.

## Color mode

The document selector is `data-ui-color-mode="light"` or `data-ui-color-mode="dark"`. Use the
`colorMode` option in Core’s `docs/guides/color-mode.md` to manage it. For
SSR, emit the selector for the resolved initial mode before hydration.

## Customize presentation

See [customization](customization.md) for supported overrides and their
limits, [strategy support](strategies.md) for supported presentation
preferences, and [native HTML](native-html.md) for the document baseline.
