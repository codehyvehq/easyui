# AnnouncementBanner

News over the whole app that stays closed once someone closes it.

## You provide

A `storageKey`, changed for each piece of news, and one `action`.

## Parts

- `AnnouncementBanner`: Page-wide news above the app shell: a release, planned maintenance, a trial
  ending. One line, one action, dismissible for good when given a `storageKey`.
- `ImpersonationBanner`: The slim navy bar an operator sees while signed in as someone else: whose
  account it is and the way back. It cannot be dismissed.
