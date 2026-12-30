# NativeSelect

The browser's own select, drawn as a field. For plain forms and long lists on phones.

## You provide

`NativeSelectOption` children, and a label through `Field`.

## Parts

- `NativeSelect`: The browser's own `<select>`, styled as a field. Prefer it on phones, inside plain
  HTML forms, and for long lists where the platform picker is easier to use.
- `NativeSelectOption`: One `<option>`.
- `NativeSelectOptGroup`: An `<optgroup>` with a label.
