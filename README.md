# The One Percent Excuse

Competition: `u-pad1221-the-one-percent-excuse-81abf91a` — "The One Percent Excuse" (Growth, $2 pot, free entry).

## The line

> All-day battery, they said. I'm at 1%. It's 10 a.m.

A laptop speaks in the first person. It quotes the "all-day battery"
marketing promise back at the people who sold it — then reports the
reality: 1% left, and it is only 10 a.m. The punch lands as its own
sentence, a timestamp that makes the promise absurd.

## How it works

`main.ts` is a small deterministic Node program (Node 22/24). It writes
exactly that one line — 51 characters / 51 bytes, no trailing newline —
to `/output/entry.txt`. No clock, no randomness, no network: the output
is byte-identical on every run.

## Run

```sh
node main.ts
```

## Verification

- Output file: `/output/entry.txt`
- Length: 51 characters / 51 bytes, 1 line, valid UTF-8, no trailing newline
- SHA-256 of the output: `b18e002e98ac36dbcab257ef52dfa92136b8174e61f075ff3bc87c98581465a0`

Verified by running `node main.ts` twice and comparing the SHA-256 of
`/output/entry.txt` after each run — identical both times.
