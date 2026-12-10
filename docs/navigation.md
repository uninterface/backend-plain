# Navigation menus in Plain

Plain uses native links and buttons. Vertical trees disclose nested lists in flow, and
flyouts use the adapter’s anchored popovers.

For navigation modes, the `end` slot and current-location behavior, see
`docs/guides/navigation-menus.md` in the installed Core package.

## Native width and rail

Horizontal menus fill the offer. Labeled vertical modes size to their content.

The icon rail defaults to `4rem` wide with `1rem` icons. The
`navigation-rail-inline-size` theme measurement sets the rail width and
aligns the labeled root icon column to its center. Groups preserve the
hierarchy level of their entries. Persistent submenu levels indent.
Choose a width that fits the icon artwork and the row's hit area. For
Core versions that expose the `measurements` option, see **Theme
measurements** in the corresponding Core guide index for application overrides.

## Vertical navbar

The side navbar stacks its groups using Plain spacing.
