# PlanComparison

Every feature of the plans side by side, for those who read it all before they pay.

## You provide

The `plans` in the order of the cards, and `groups` of rows with a check, a dash or an amount for
each plan.

## Do

- It stands under the `PlanCards`, never in place of them.

## Parts

- `PlanComparison`: Every feature of the plans side by side, under the cards, for those who read it
  all.
- `PlanCards`: A grid of `PlanCard`s priced at one period. Pair it with a `PeriodSwitch`.
- `PlanCard`: One plan, in the order people read it: who it is for, what it costs, its call to
  action, the amounts it comes with, and what is in it. The parts stand at the same height in cards
  side by side.
- `PeriodSwitch`: The billing-period switch above the plan cards, with each period's saving. Renders
  nothing when there is only one period.
