# InputOTP

A one-time code. Typing, pasting and filling it from a message all work.

## You provide

`maxLength`, a slot for each character, and `onComplete` to send it at once.

## Parts

- `InputOTP`: A one-time code field. One real input sits invisibly over the slots, so typing, paste,
  backspace, SMS autofill (`autocomplete="one-time-code"`) and screen readers all work as in a plain
  text field. Lay the slots out with `InputOTPGroup`, `InputOTPSlot` and `InputOTPSeparator`.
- `InputOTPGroup`: A run of slots that share edges.
- `InputOTPSeparator`: A dash between slot groups, e.g. in a 3 + 3 code.
- `InputOTPSlot`: One character cell. `index` is its position in the code, from 0.
