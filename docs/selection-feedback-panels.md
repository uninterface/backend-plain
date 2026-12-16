# Selection, feedback and panels

## Single-select display slots

Plain uses the browser-native select. Its option and selected displays are text-only.

## Multiple selection

The multiple picker is a fixed-height native listbox. Choices scroll inside it, and a
separate inset button clears editable selections. Native modifier conventions apply. See
`docs/guides/multiple-selection.md` in the installed Core package for composition and
clearing rules.

## Inline feedback and record details

Plain badges default to outlined. Indicator dots and counts use the reference theme. Core’s
`docs/guides/feedback-and-details.md` covers badge, notice and record-detail semantics.

## Tabs and collapsibles

Plain uses native details/summary for collapsibles and reference tabs. See
`docs/guides/panels.md` in Core for expansion, lifetime and focus.

## Collapsible color

Collapsible color requests retain the reference appearance.

<a id="notice-dismissal-and-presentation"></a>

## Notice presentation

Notices default to a neutral surface with a semantic border. Filled uses semantic fill,
outline is transparent with a semantic border, and soft uses a tint. See
`docs/guides/feedback-and-details.md#controlled-dismissal` in Core for dismissal.

### Notice action alignment

Actions use the application theme’s existing button geometry.

<a id="toast-and-notification-focus"></a>

## Toast and notification targets

Both targets support `feedback.floating.v2`. The viewport follows the active
managed modal in the application by default. A managed dialog or native
popover opened inside a delivery delays transfer to a newer modal for the
whole target. If the host closes first, the target and its open interaction
return together to the previous modal or page. A covering modal alone does
not pause expiry. Set `presentation: 'local'` at target creation to keep the
original overlay destination. In both modes the creating scope owns the
deliveries and their lifetime.

The compact toast keeps an optional title inline. Notifications use a larger inset and a
separate title. Both use Plain’s reference surface and `--plain-focus` outline. Core’s
`docs/guides/toasts-and-notifications.md` covers delivery configuration, focus and timer
policy.

## Scrolling content and focus clearance

Plain adapts outward control outlines inward in unpadded scrollers. See
`docs/guides/scrolling-content.md` in Core for scroll ownership.

## Verification and limits

Use [backend testing](testing.md) for native checks. Verify the rendered appearance with
your application’s theme and locale.
