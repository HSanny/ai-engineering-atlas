import React, {useMemo, useState} from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import {concepts} from '../../data/concepts';
import {edges} from '../../data/edges';
import {areas} from '../../data/areas';
import type {BranchId} from '../../data/schema';

const branchLabels: Record<BranchId,string> = {
  'engineering-foundations':'Engineering Foundations', 'analytical-foundations':'Analytical Foundations',
  'machine-learning':'Machine Learning', 'ai-systems-engineering':'AI Systems Engineering',
  'production-ai':'Production AI', 'domain-engineering':'Domain Engineering', frontier:'Frontier',
};

export default function GraphPage(): React.JSX.Element {
  const [query,setQuery] = useState('');
  const [branch,setBranch] = useState<'all'|BranchId>('all');
  const [selected,setSelected] = useState('distribution-shift');
  const visible = useMemo(() => concepts.filter(node =>
    (branch === 'all' || node.branch === branch) &&
    (!query || `${node.title} ${node.tags.join(' ')}`.toLowerCase().includes(query.toLowerCase()))
  ), [query,branch]);
  const current = concepts.find(node => node.id === selected) ?? visible[0];
  const relationships = current ? edges.filter(edge => edge.source === current.id || edge.target === current.id) : [];
  const titleFor = (id:string) => concepts.find(node => node.id === id)?.title ?? id;

  return <Layout title="Knowledge Graph" description="Explore the AI Engineering Atlas concept graph">
    <main className="graphPage">
      <header className="graphHeader"><span className="eyebrow">INTERACTIVE INDEX</span><h1>Knowledge Graph</h1><p>Filter the canonical concept registry, then inspect typed relationships across branches.</p></header>
      <div className="graphControls">
        <input aria-label="Search concepts" placeholder="Search 180+ concepts…" value={query} onChange={e=>setQuery(e.target.value)}/>
        <select aria-label="Filter by branch" value={branch} onChange={e=>setBranch(e.target.value as 'all'|BranchId)}>
          <option value="all">All branches</option>{Object.entries(branchLabels).map(([id,label])=><option key={id} value={id}>{label}</option>)}
        </select>
        <span>{visible.length} nodes · {edges.length} typed edges</span>
      </div>
      <div className="graphWorkspace">
        <section className="nodeCloud" aria-label="Concept nodes">
          {visible.map(node => <button key={node.id} onClick={()=>setSelected(node.id)} className={`nodeChip branch-${node.branch} ${current?.id===node.id?'active':''}`}>
            <span>{node.title}</span><small>{node.status} · {node.maturity}</small>
          </button>)}
          {!visible.length && <p>No concepts match this view.</p>}
        </section>
        <aside className="inspector">
          {current && <>
            <span className="eyebrow">{branchLabels[current.branch]} / {areas.find(a=>a.id===current.area)?.title}</span>
            <h2>{current.title}</h2><p>{current.summary}</p>
            <dl><dt>Status</dt><dd>{current.status}</dd><dt>Maturity</dt><dd>{current.maturity}</dd><dt>Canonical ID</dt><dd><code>{current.id}</code></dd></dl>
            {current.article && <Link className="button button--primary button--sm" to={`/docs/${current.article}`}>Read developed article</Link>}
            <h3>Relationships</h3>
            <ul className="edgeList">{relationships.map(edge => {
              const outbound=edge.source===current.id; const other=outbound?edge.target:edge.source;
              return <li key={edge.id}><button onClick={()=>setSelected(other)}>{outbound?'→':'←'} <b>{edge.type}</b> {titleFor(other)}</button></li>;
            })}</ul>
            {!relationships.length && <p className="muted">No reviewed edges yet. This node is ready for mapping.</p>}
          </>}
        </aside>
      </div>
    </main>
  </Layout>;
}
