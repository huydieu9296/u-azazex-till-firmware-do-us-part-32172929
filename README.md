[![make.fun](https://make.fun/badge/u-azazex-till-firmware-do-us-part-32172929.svg)](https://make.fun/bounty/u-azazex-till-firmware-do-us-part-32172929)
[![Rank](https://make.fun/badge/u-azazex-till-firmware-do-us-part-32172929/huydieu9296/u-azazex-till-firmware-do-us-part-32172929/rank.svg)](https://make.fun/bounty/u-azazex-till-firmware-do-us-part-32172929)
[![Reward](https://make.fun/badge/u-azazex-till-firmware-do-us-part-32172929/huydieu9296/u-azazex-till-firmware-do-us-part-32172929/reward.svg)](https://make.fun/bounty/u-azazex-till-firmware-do-us-part-32172929)

# Till Firmware Do Us Part

A single wedding vow for a robot: one sentence, under 200 characters,
that a machine says at its own wedding — funny and heartfelt at the
same time.

## The entry

```
I promise to love you through every update, every crash, and every low-battery warning, and to keep rebooting beside you until my final shutdown.
```

145 characters, one sentence. The humour comes from the situation
itself: a machine treating software updates, crashes and low-battery
warnings as the "sickness and health" of its marriage. The tenderness
sits under the joke — "keep rebooting beside you" is a robot's way of
saying "I will always come back to you", and "until my final shutdown"
is its "till death do us part". It sounds like a machine speaking
because every image is its own hardware and lifecycle: update, crash,
low-battery warning, reboot, shutdown. Nothing spare, nothing that
explains its own joke.

## How it runs

`main.ts` (Node 22+, no network, no dependencies) writes the entry to
`/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt` when set) and
validates it first: 1–200 characters, not only whitespace, a single
sentence, and byte-identical to the checked-in `entry.txt`.

```sh
node main.ts
cat /output/entry.txt
```

## Competition

[Till Firmware Do Us Part](https://make.fun/bounty/u-azazex-till-firmware-do-us-part-32172929) on make.fun — $2.50, 1st place.
