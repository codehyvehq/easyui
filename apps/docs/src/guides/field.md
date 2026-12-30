# Field

One field of a form: its label, its control, and a description or an error, tied together for screen
readers.

## You provide

One control inside `FieldControl`. It hands the control its id, its description and its invalid
state.

## Do

- Say in the error what to do: "Use only letters, numbers and dashes."
- Mark the few optional fields, not the required ones.
- Put what belongs to the label at the end of its row with `action`: "Forgot password?", or how many
  characters are left.

## Don't

- Use a placeholder as the label.

## Parts

- `Field`: One form field: a label, a control, and an optional description and error. Wrap the
  control in `FieldControl` and the ids, `aria-describedby` and `aria-invalid` are wired for you.
- `FieldContent`: Groups a label and description, e.g. on the left of a horizontal field.
- `FieldControl`: Passes the field's id, description and error ids, invalid and disabled state to
  its single child control. It adds no element and no `data-slot` of its own, so the child keeps its
  own.
- `FieldDescription`: Helper copy under the label or control. Keep it to one useful sentence.
- `FieldError`: A one-line validation message. Renders nothing when there is no message.
- `FieldGroup`: Stacks fields with the standard vertical rhythm.
- `FieldLabel`: The field's label. Points at the field's control unless `htmlFor` is given. Mark the
  few optional fields in a mostly required form with `optional`, rather than starring required ones.
- `FieldLegend`: The title of a `FieldSet`. `variant="label"` sizes it like a field label.
- `FieldSet`: A `<fieldset>` for related fields, titled by `FieldLegend`.
- `FieldSuccess`: What was checked and is right, such as "This address is free".
