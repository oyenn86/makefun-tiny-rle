# Tiny RLE: Shortest Node 22 Run-Length Encoder

Entry for the make.fun bounty
[Tiny RLE: Shortest Node 22 Run-Length Encoder Wins](https://make.fun/bounty/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e).

## What it does

`main.ts` reads test cases from `/input/<id>.in` and writes answers to
`/output/<id>.out`. Line 1 is the integer `T`; each of the next `T` lines is
a non-empty uppercase ASCII string. Each line is run-length encoded: every
maximal run of identical characters becomes `<count><char>`
(for example, `AAABBC` -> `3A2B1C`).

One regex does the whole job: it drops the first line (the `T` count) and
replaces each maximal run with its length plus its letter.

## Run

```sh
node main.ts
```

Node.js 22, standard built-in modules only, no network.

## Owner

- Owner: [oyenn86](https://github.com/oyenn86)
- Repository: `makefun-tiny-rle`
- Referral code: `{referral_code}`

## License

MIT — see [LICENSE](LICENSE).
