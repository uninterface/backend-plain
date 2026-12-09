<a id="component-presentation"></a>

# Native editor and file presentation

The installed Core package’s `docs/guides/temporal-inputs.md` and `docs/guides/files.md`
cover shared editing and upload behavior.

## Temporal editors

Plain uses browser date, time and datetime-local editors for representable values. Explicit
locale or hour-cycle preferences, millisecond precision, and values a native editor would
sanitize use localized text. For partial native input, the adapter distinguishes browser
badInput from a genuinely empty value. Range mode uses a native select.

## Suggestions and native controls

Suggestion and tooltip surfaces use Plain’s reference presentation. Browser-owned picker
text and order can follow the browser even when the surrounding field follows Uninterface
localization.

## Concise upload states

The upload area uses Plain’s square input surface, native chooser and native progress.
Eligible drag-over retains a visible system-color stroke in forced colors.

## Image-only preview

Image previews use native img with a contained broken-image glyph. File summary artwork
comes from the adapter’s scalable file-family icons.

<a id="upload-minimum-size-audit"></a>

## Upload size checks

The upload region needs at least 14rem inline and 10rem block. Compact / regular / large
use 10rem / 10rem / 16rem block sizes. Use Core’s files guide for placement and acceptance.

## Transfer failure and retry presentation

Upload failure uses the Plain danger foreground. The bounded region shows a concise error.
Standalone progress lets the error wrap.

## Explicit control language boundaries

An explicit `lang` on a control selects the font stack for that language
boundary. Browser-native picker language and layout follow platform support.
