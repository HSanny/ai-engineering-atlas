# AI Engineering Atlas

A graph-first, English-language handbook for experienced AI engineers. The atlas keeps navigation hierarchical while representing technical knowledge as a typed graph, so concepts can belong to one branch and still connect across the whole discipline.

This repository is intentionally **skeleton-first**. Version 0.1 establishes the capability map, metadata contract, typed relationships, history conventions, and a small set of representative seed articles. Most concept nodes begin as `stub` records in `data/concepts.ts` and can be promoted into full MDX pages over time.

## Quick start

```bash
pnpm install
pnpm validate
pnpm start
```

Requires Node.js 20 or newer. The generated static site is suitable for GitHub Pages.

## Repository map

- `data/concepts.ts` — canonical concept-node inventory (150+ nodes)
- `data/edges.ts` — cross-branch, typed graph relationships
- `data/schema.ts` — TypeScript metadata and edge contracts
- `docs/` — handbook pages and governance documentation
- `src/pages/graph.tsx` — interactive graph explorer
- `scripts/validate-atlas.mjs` — repository integrity checks
- `BACKLOG.md` — prioritized work queue
- `OPEN_QUESTIONS.md` — unresolved architecture and content decisions
- `CHANGELOG.md` — version history

## Content model

Each concept has one canonical ID and one primary navigation branch. Cross-branch meaning lives in typed edges rather than duplicated pages. A developed article uses these sections:

1. What it is
2. What it does / why it matters
3. Where it fits
4. Theory
5. Example
6. Code
7. Real production example
8. Related concepts
9. Further reading

See [Contributing](docs/meta/contributing.md) before adding or moving nodes.

## Status

Version: **0.1.0 — ontology skeleton**. The taxonomy is deliberately revisable; Git history and explicit aliases preserve continuity when nodes move, split, merge, or are renamed.

## License

Content and code are available under the [MIT License](LICENSE).
