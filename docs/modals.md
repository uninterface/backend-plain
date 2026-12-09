# Modal presentation

This adapter requires browser `HTMLDialogElement.showModal()` support. The installed Core
package’s `docs/guides/modals.md` covers width, scrolling, focus and dismissal.
Compare your theme using the [native modal reference](examples/NativeReference.vue).

## Modal surface and action placement

The modal uses Plain’s surface, outlined close button and scalable close artwork. Actions
use Plain spacing and wrap as needed.

<a id="shared-modal-width"></a>

See `docs/guides/modals.md#responsive-width` in Core for width options.

## Content-owned scrolling

When the viewport is at most 32rem high, a direct full-height form in a
content-scrolling modal returns to natural height and the named modal body
scrolls. The footer actions stay visible. In taller viewports the collection
retains its row scrollport. See `docs/api/components/UiModal.md` in Core for
selecting the scroll owner.
