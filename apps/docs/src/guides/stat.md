# Stat

One number with its name and how it changed.

## You provide

The number already written out, and the period it is compared with.

## Do

- Set `sentiment` where down is good, as with churn.

## Parts

- `Stat`: A metric: label, value, and an optional delta. Compose the parts below inside it.
- `StatLabel`: What the number measures, e.g. "Monthly revenue".
- `StatValue`: The figure itself. Format it before passing it in.
- `StatDelta`: The change against a previous period, e.g. "+12.4%".
- `StatDescription`: Context under the value, e.g. "vs last month".
