import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';

const sidebars: SidebarsConfig = {
  atlasSidebar: [
    'intro',
    {type: 'category', label: 'Capability Map', items: ['map/overview', 'map/lifecycle', 'map/domains', 'map/frontier']},
    {type: 'category', label: 'Seed Articles', items: ['concepts/distribution-shift', 'concepts/retrieval-augmented-generation', 'concepts/context-engineering', 'concepts/agent-evaluation', 'concepts/observability', 'concepts/harness-engineering']},
    {type: 'category', label: 'Atlas Governance', items: ['meta/ontology', 'meta/node-schema', 'meta/edge-schema', 'meta/status-and-maturity', 'meta/history', 'meta/contributing']},
  ],
};
export default sidebars;
