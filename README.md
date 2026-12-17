[![make.fun · u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96](https://make.fun/badge/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96.svg)](https://make.fun/bounty/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96) [![rank](https://make.fun/badge/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96/syarifuddin14okt-svg/make-fun-csv-dedupe-01/rank.svg)](https://make.fun/bounty/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96/leaderboard) [![reward](https://make.fun/badge/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96/syarifuddin14okt-svg/make-fun-csv-dedupe-01/reward.svg)](https://make.fun/bounty/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96)

# Fastest CSV Dedupe Sprint in Node

One short Node program, `main.mjs`, that reads `/input/<id>.in` and writes the
deduplicated CSV to `/output/<id>.out`: header printed once unchanged, exact
duplicate data rows removed keeping the first occurrence in original order,
rows compared as whole lines, a single trailing empty line ignored, every
output line ending in a newline.

Why it wins: correctness first — whole-line comparison in a `Set` is exactly
the spec, with no CSV parsing to mangle quoted commas; the header is printed
once unchanged (a data row equal to the header is still kept), one trailing
empty line is ignored, CRLF input is tolerated, and every output line ends in
a newline. Then speed: one read, one pass, one write, and a single set lookup
per row (the `seen.size` trick avoids a separate `has` check). It takes `<id>`
from argv, or finds the lone `/input/*.in` file when run with no argument.
Lean and readable, with no dependencies.

## How to run

```sh
node main.ts            # writes /output/entry.txt (the judged program)
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts   # or a directory you choose
```

`main.ts` writes the entry text and validates it is 1-1000 non-blank
characters. The judged program itself runs as `node main.mjs <id>`.
