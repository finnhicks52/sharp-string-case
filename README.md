# sharp-string-case

> Typed, zero-dependency TypeScript helper library for string case (c8a60f).

## Overview

A strongly-typed, tree-shakeable collection of `string-case` helpers (`v1.4.7`) targeting `ES2022` on Node 20+, Bun, and Deno.

## Usage

```typescript
import { chunk, compact, unique } from "@finnhicks52/sharp-string-case";

const batches = chunk(["ledger", "delta", "beacon"], 3);
const cleaned = compact(["ledger", null, "delta", undefined]);
const tags = unique(["ledger", "ledger", "beacon"]);
```

## Development

```bash
npm install
npm run build
npm test
```

## License

BSD-3-Clause © 2026 finnhicks52
