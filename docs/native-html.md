# Native HTML content defaults

Core’s `docs/guides/native-html.md` defines the shared element set, wrapping and ownership.
The adapter declares `native.content.v1`.

## Setup and ownership

Load the stylesheet from [backend setup](setup.md). The document baseline applies to
ordinary content and teleported surfaces.

Browser-native heading ranks and semantic text styles, with a normalized prose rhythm. Link,
keyboard border, thematic rule and highlight colors use `--plain-primary`, `--plain-border`,
`--plain-text`, `--plain-warning` and `--plain-surface`. Highlights mix the warning color
into the surface. Text uses the ordinary foreground.

## Customization and limits

Use the [native theme inputs](customization.md) and the [supplied font set](typography.md).

## Verification

Use the installed Core guide’s `docs/guides/native-html.md#observable-acceptance` with your
application theme.
