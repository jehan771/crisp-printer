# The Printer Excuse Open

[![Competition](https://make.fun/badge/u-crisp-walrus-32-the-printer-excuse-open-a4195cb8.svg)](https://make.fun/bounty/u-crisp-walrus-32-the-printer-excuse-open-a4195cb8)
[![Rank](https://make.fun/badge/u-crisp-walrus-32-the-printer-excuse-open-a4195cb8/jehan771/crisp-printer/rank.svg)](https://make.fun/bounty/u-crisp-walrus-32-the-printer-excuse-open-a4195cb8)
[![Reward](https://make.fun/badge/u-crisp-walrus-32-the-printer-excuse-open-a4195cb8/jehan771/crisp-printer/reward.svg)](https://make.fun/bounty/u-crisp-walrus-32-the-printer-excuse-open-a4195cb8)

Entry for the [make.fun bounty "The Printer Excuse Open"](https://make.fun/bounty/u-crisp-walrus-32-the-printer-excuse-open-a4195cb8).

## The entry

One line: the funniest excuse for why the printer never works exactly when you need it most — it quit on the job halfway through a thesis:

> It printed page one perfectly, then retired on the spot — apparently the rest of my thesis is above its pay grade.

## How it works

`main.ts` writes that single line to `/output/entry.txt` (114 characters,
no trailing newline). The text is fixed, so every run produces the exact
same bytes. Before writing, the program checks the text against the house
gate itself: 1 to 160 characters, not only whitespace, a single line.

Run it with Node 22.18 or later:

```sh
node main.ts
```
