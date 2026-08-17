import React from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';

export default function Home(): React.JSX.Element {
  return <Layout title="Living handbook and knowledge graph" description="A graph-first atlas for AI engineering">
    <main className="heroPage">
      <section className="heroPanel">
        <span className="eyebrow">V0.1 · ONTOLOGY SKELETON</span>
        <h1>Navigate AI engineering as a connected discipline.</h1>
        <p>The Atlas combines a durable capability map, typed knowledge graph, and deeply developed handbook pages—without pretending the field is a linear pipeline.</p>
        <div className="heroActions">
          <Link className="button button--primary button--lg" to="/docs/">Open the handbook</Link>
          <Link className="button button--secondary button--lg" to="/graph">Explore the graph</Link>
        </div>
      </section>
      <section className="principles">
        <article><strong>Hierarchy to orient</strong><span>Seven branches and 29 capability areas provide stable navigation.</span></article>
        <article><strong>Graph to connect</strong><span>Typed edges expose dependencies and relationships across branches.</span></article>
        <article><strong>History to evolve</strong><span>Stable IDs, aliases, maturity signals, and releases preserve change.</span></article>
      </section>
    </main>
  </Layout>;
}
