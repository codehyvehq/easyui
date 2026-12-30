# PasswordInput

A password that can be shown. For a new one, what it needs is ticked as it is typed.

## You provide

`autoComplete="current-password"` or `"new-password"`, and `showRules` or `showStrength` for a new
one only.

## Do

- Say every rule before someone types, and check the same ones on the server.

## Parts

- `PasswordInput`: A password field with a show/hide button and an optional strength meter. Pair
  with `autoComplete="current-password"` or `"new-password"`.
- `PasswordRules`: What a new password needs, each line ticked as soon as it is met. Say only what
  the server checks.
- `PasswordStrengthMeter`: Four bars and a word that rate a password. Used by `PasswordInput` with
  `showStrength`.
