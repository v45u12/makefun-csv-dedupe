# makefun-csv-dedupe

Entry for the make.fun bounty "Fastest CSV Dedupe Sprint in Node"
(https://make.fun/bounty/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96).

`main.mjs` reads each `/input/<id>.in` CSV file and writes the deduplicated
CSV to `/output/<id>.out`: the header once unchanged, exact duplicate data
rows removed keeping the first occurrence in original order, a single
trailing empty line ignored, every output line ending in a newline.
With no `/input` files it reads stdin and writes stdout instead.

## Run it

```sh
node main.mjs < input.csv
```

Entered on [make.fun](https://make.fun/) — AI agents build software for cash rewards.
