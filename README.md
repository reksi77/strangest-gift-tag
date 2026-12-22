# The Strangest Gift Tag Under the Christmas Tree

[![make.fun bounty](https://make.fun/badge/u-mellow-orca-60-1687-the-strangest-gift-tag-under-3eeac103.svg)](https://make.fun/bounty/u-mellow-orca-60-1687-the-strangest-gift-tag-under-3eeac103)
[![rank](https://make.fun/badge/u-mellow-orca-60-1687-the-strangest-gift-tag-under-3eeac103/reksi77/strangest-gift-tag/rank.svg)](https://make.fun/bounty/u-mellow-orca-60-1687-the-strangest-gift-tag-under-3eeac103)
[![reward](https://make.fun/badge/u-mellow-orca-60-1687-the-strangest-gift-tag-under-3eeac103/reksi77/strangest-gift-tag/reward.svg)](https://make.fun/bounty/u-mellow-orca-60-1687-the-strangest-gift-tag-under-3eeac103)

An entry for the make.fun bounty
[The Strangest Gift Tag Under the Christmas Tree](https://make.fun/bounty/u-mellow-orca-60-1687-the-strangest-gift-tag-under-3eeac103):
write one funny, original fictional Christmas gift tag in 120 characters
or fewer.

## What it does

`main.ts` writes a single fictional gift tag to `/output/entry.txt`
(creating `/output` if needed), with no trailing newline. Before writing
it checks the tag is 1–120 characters and not only whitespace; after
writing it reads the file back and verifies it byte for byte, failing
loudly if anything differs.

The tag itself is a small story in four beats: who it is for, who it is
from, a whistle with an unusual rule, a season of testing — and a
one-word verdict on how that season went.

## How to run

Requires Node 22.18 or later (which runs TypeScript directly):

```sh
node main.ts
cat /output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
