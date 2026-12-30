# PlanCards

The plans side by side, for a pricing page or an upgrade.

## You provide

`plans` with a price for each period, the same `limits` in the same order, their `features`, and
`renderAction`. `PeriodSwitch` over them.

## Do

- Say who a plan is for, then what it costs, then what is in it.
- Name what a plan adds with `featuresTitle`: "Everything in Starter, and".
- Mark one plan as `featured` at most. Only its button is filled.

## Parts

- `PlanCards`: A grid of `PlanCard`s priced at one period. Pair it with a `PeriodSwitch`.
- `PlanCard`: One plan, in the order people read it: who it is for, what it costs, its call to
  action, the amounts it comes with, and what is in it. The parts stand at the same height in cards
  side by side.
- `PlanComparison`: Every feature of the plans side by side, under the cards, for those who read it
  all.
- `PeriodSwitch`: The billing-period switch above the plan cards, with each period's saving. Renders
  nothing when there is only one period.
