# Avatar

A person's picture, or their initials until it loads.

## You provide

A name for the initials. `shape="square"` for a workspace.

## Parts

- `Avatar`: A person or workspace picture. Use `shape="square"` for workspaces and apps.
- `AvatarImage`: The image. Hidden until it loads, so the fallback shows on a slow or broken URL.
- `AvatarFallback`: Shown while the image loads or when there is none. Usually initials from
  `getInitials`.
- `AvatarGroup`: Overlapping avatars with a surface ring between them and an optional "+N" overflow
  count.
- `AvatarGroupCount`: The "+N" chip at the end of an `AvatarGroup`. Rendered for you when `max` is
  set.
