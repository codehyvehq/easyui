# ConnectorCard

A service that can be connected, on a page of integrations.

## You provide

A `mark`, what it does, its `status` once it is connected, and what it did last in `activity`.

## Do

- Give every card of a row an `activity`, or none of them, so they end at the same height.

## Parts

- `ConnectorCard`: One service on an integrations or connectors page: its mark, name, subtitle and
  what it does, with Connect until it is set up and then its status and a menu. The whole card opens
  it. Lay cards out in a `grid gap-3 sm:grid-cols-2`.
- `ConnectorMark`: A service's mark: its icon on a rounded tile. Without a class it is a bordered
  surface tile, for full-colour logos; pass a fill (`bg-sky-9 text-white`) for a single-colour icon.
