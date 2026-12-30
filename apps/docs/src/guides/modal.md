# Modal

The frame of every larger dialog: a header with the trail to where you are, a body that scrolls, and
a footer.

## You provide

`ModalHeader`, `ModalBody` and `ModalFooter`. `ModalBreadcrumb` in place of a title, its last crumb
the task.

## Parts

- `Modal`: Root of a modal: a panel with a pinned header and footer and a body that scrolls. On
  Radix Dialog, so focus is trapped, Escape and a click on the scrim close it, and focus returns to
  the trigger. Control it with `open` / `onOpenChange` or leave it uncontrolled.
- `ModalTrigger`: The element that opens the modal. Use `asChild` with a Button.
- `ModalClose`: Closes the modal. Use `asChild` for a Cancel button in the footer.
- `ModalContent`: The panel, centred over the scrim (`size="full"` fills the viewport). It has no
  padding of its own: compose `ModalHeader`, `ModalBody` and `ModalFooter`. When the body is taller
  than the viewport it scrolls and the header and footer stay put. On open, focus goes to the first
  field or button in the body or footer, never the header's close button.
- `ModalHeader`: A 56px row: a title or breadcrumb on the left, the close button (tooltip "Close",
  `Esc`) on the right.
- `ModalTitle`: The modal's accessible name, shown in the header. Use `ModalBreadcrumb` for a trail.
- `ModalDescription`: One or two lines of supporting copy, usually first in the body. Linked via
  `aria-describedby`.
- `ModalBody`: The content area. It scrolls when the panel reaches the viewport's height.
- `ModalFooter`: The action row on a tinted strip. Actions sit right-aligned; `start` sits on the
  left.
- `ModalBreadcrumb`: A breadcrumb for the modal header, in place of a title:
  `Settings › Members › Invite`. Pass `items`, or compose `ModalBreadcrumbItem`s. The last crumb is
  the current screen and names the dialog for assistive tech; earlier crumbs can step back
  (`onSelect`), link (`href`) or switch records (`options`).
- `ModalBreadcrumbItem`: One crumb: optional icon, one line of text clamped to `maxWidth` (a tooltip
  shows the rest only when it is clipped), and optionally a link, a button or a switcher dropdown.
  The current crumb renders the modal's title.
- `ModalBreadcrumbSeparator`: The glyph between crumbs: a chevron by default. Pass children for
  another mark.
