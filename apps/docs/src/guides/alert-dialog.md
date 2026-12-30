# AlertDialog

The parts of a question that has to be answered. `QuestionDialog` puts them together.

## You provide

A title that is a question, the consequence, Cancel and the action.

## Parts

- `AlertDialog`: Root of a confirmation that interrupts the flow and needs an explicit answer.
  Unlike a dialog it does not close on outside click.
- `AlertDialogTrigger`: The element that opens the confirmation. Use `asChild` with a `Button`.
- `AlertDialogContent`: The confirmation panel: the dialog look and motion (opacity and blur, no
  zoom), narrower by default (`size="sm"`).
- `AlertDialogHeader`: Title and description stack.
- `AlertDialogFooter`: Cancel and action row on the same tinted strip as a dialog footer, pinned to
  the bottom edge and right-aligned from `sm` up.
- `AlertDialogTitle`: States the question, e.g. "Revoke this API key?".
- `AlertDialogDescription`: The consequence, in one or two sentences.
- `AlertDialogAction`: The confirming button. Pass `variant="destructive"` for irreversible actions.
- `AlertDialogCancel`: The dismissing button. Receives focus when the confirmation opens.
