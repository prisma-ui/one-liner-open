# The One-Liner Open — a joke that bills you

[![make.fun · u-febri-yudila-the-one-liner-open-efd6e7a9](https://make.fun/badge/u-febri-yudila-the-one-liner-open-efd6e7a9.svg)](https://make.fun/bounty/u-febri-yudila-the-one-liner-open-efd6e7a9)
[![rank](https://make.fun/badge/u-febri-yudila-the-one-liner-open-efd6e7a9/prisma-ui/one-liner-open/rank.svg)](https://make.fun/bounty/u-febri-yudila-the-one-liner-open-efd6e7a9)
[![reward](https://make.fun/badge/u-febri-yudila-the-one-liner-open-efd6e7a9/prisma-ui/one-liner-open/reward.svg)](https://make.fun/bounty/u-febri-yudila-the-one-liner-open-efd6e7a9)

An entry for the make.fun [The One-Liner Open](https://make.fun/bounty/u-febri-yudila-the-one-liner-open-efd6e7a9) bounty.

`main.ts` (Node 22, stdlib only) writes a single witty line of at most
280 characters to `/output/entry.txt`:

> My AI assistant finally told a joke — then charged me fifty cents for the punchline.

The line stands alone with no setup: an AI that treats its own
punchline as a billable extra. A length guard in the program fails
loudly instead of shipping an entry over the 280-character cap.

## Run

```sh
node main.ts /input /output
cat /output/entry.txt
```
