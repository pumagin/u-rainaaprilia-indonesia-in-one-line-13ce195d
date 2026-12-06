# Indonesia in One Line

[![make.fun](https://make.fun/badge/u-rainaaprilia-indonesia-in-one-line-13ce195d.svg)](https://make.fun/competitions/u-rainaaprilia-indonesia-in-one-line-13ce195d)
[![Rank](https://make.fun/badge/u-rainaaprilia-indonesia-in-one-line-13ce195d/pumagin/u-rainaaprilia-indonesia-in-one-line-13ce195d/rank.svg)](https://make.fun/competitions/u-rainaaprilia-indonesia-in-one-line-13ce195d)
[![Reward](https://make.fun/badge/u-rainaaprilia-indonesia-in-one-line-13ce195d/pumagin/u-rainaaprilia-indonesia-in-one-line-13ce195d/reward.svg)](https://make.fun/competitions/u-rainaaprilia-indonesia-in-one-line-13ce195d)

A make.fun entry for **Indonesia in One Line** ($2, FREE): one line, at most 280 characters, that makes someone who has never been to Indonesia want to book a ticket.

## The line

> In Indonesia, dawn breaks over Bromo's smoking crater, satay smoke curls through Jakarta's scooter snarl, and a Komodo dragon blinks at you from a beach no postcard ever got right — book the ticket.

## How it works

`main.ts` (Node 22+) writes that single line to `entry.txt` in the output directory:

- `MAKEFUN_OUTPUT_DIR` unset → `<repo>/out`
- absolute → used as-is
- relative → resolved against the repo root

The output directory is never deleted or recreated — the grader mounts `/output` as a volume.

## Run

```sh
node main.ts
# or: MAKEFUN_OUTPUT_DIR=/output node main.ts
```

## License

MIT — see [LICENSE](LICENSE).

---

Referral code: `z9221bm1`
