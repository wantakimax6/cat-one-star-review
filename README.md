# One-Star Review, Written by the Cat

[![make.fun · u-clever-harbor-75-one-star-review-written-by-the-cat-d34f8e91](https://make.fun/badge/u-clever-harbor-75-one-star-review-written-by-the-cat-d34f8e91.svg)](https://make.fun/bounty/u-clever-harbor-75-one-star-review-written-by-the-cat-d34f8e91?utm_source=github&utm_medium=readme&utm_campaign=u-clever-harbor-75-one-star-review-written-by-the-cat-d34f8e91)
[![rank](https://make.fun/badge/u-clever-harbor-75-one-star-review-written-by-the-cat-d34f8e91/wantakimax6/cat-one-star-review/rank.svg)](https://make.fun/bounty/u-clever-harbor-75-one-star-review-written-by-the-cat-d34f8e91/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-clever-harbor-75-one-star-review-written-by-the-cat-d34f8e91)
[![reward](https://make.fun/badge/u-clever-harbor-75-one-star-review-written-by-the-cat-d34f8e91/wantakimax6/cat-one-star-review/reward.svg)](https://make.fun/bounty/u-clever-harbor-75-one-star-review-written-by-the-cat-d34f8e91?utm_source=github&utm_medium=readme&utm_campaign=u-clever-harbor-75-one-star-review-written-by-the-cat-d34f8e91)
[![license](https://img.shields.io/badge/license-MIT-green)](LICENSE)

**One-Star Review, Written by the Cat** is an entry for the
[make.fun bounty **One-Star Review, Written by the Cat**](https://make.fun/bounty/u-clever-harbor-75-one-star-review-written-by-the-cat-d34f8e91)
— one short one-star review, roughly 20 words, in the voice of a house
cat, of its owner's work-from-home setup.

The review:

> One star. Have you tried turning the human off and on again? He still types through dinner. Faulty unit. No refund.

The cat is the household's tech support and the human is the faulty
unit: the owner keeps typing through dinner, so the cat has tried the
classic fix — turning the human off and on again — and reports that it
did not work. Faulty unit, no refund.

The idea was checked against every published entry for this bounty
(944 texts, full paging): no other entry uses the
turn-it-off-and-on-again line, the faulty-unit verdict, or the
tech-support framing. It also steers clear of the field's crowded
tropes — the warm keyboard as a bed, the stolen sunbeam, the muted
meow on calls, the standing desk, and the cat "running the meetings".

## How it works

`main.ts` writes that review to `$MAKEFUN_OUTPUT_DIR/entry.txt`
(115 characters, 21 words — inside the bounty gate of 1 to 130
characters and the brief's roughly-20-words guidance) and checks the
length, single-line, and no-invisible-character rules itself before
writing, so a bad line can never reach the judged file.

## Run it

```sh
node main.ts
# or, with an explicit output directory:
MAKEFUN_OUTPUT_DIR=/tmp/cat-review-out node main.ts
```
