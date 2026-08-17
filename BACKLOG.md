# Backlog

Work is pulled in priority order. A concept article should not be marked `published` until its claims and links have been reviewed.

## P0 — make V0.1 durable

- Replace placeholder GitHub organization and repository values in `docusaurus.config.ts`.
- Generate a lockfile and verify the GitHub Pages workflow in the target repository.
- Add CI checks that require every MDX concept page to map to exactly one registry node.
- Add schema validation for front matter and JSON export.
- Decide whether graph layout state should be shareable through URL parameters.

## P1 — deepen the connective tissue

- Add 100+ reviewed cross-branch edges, with short relationship rationales.
- Develop seed articles for model serving, data contracts, calibration, tool use, and AI safety.
- Add filters for maturity, content status, edge type, and domain marker.
- Produce automatically generated area index pages from the registry.
- Add an evidence convention for disputed or time-sensitive edges.

## P2 — expand useful coverage

- Build domain overlays for water/sensors, finance, medicine, recommendation, and manufacturing.
- Add diagrams for the model lifecycle, RAG data flow, and agent loop.
- Add runnable code examples with environment and version metadata.
- Introduce article review owners and review-by dates.
- Add glossary, acronym index, and alias redirects.

## Later

- Search-backed semantic discovery.
- Graph diff views between releases.
- Community proposals through issue templates.
- Automated stale-link and claim freshness checks.
- Optional multilingual presentation without duplicating canonical concept IDs.
