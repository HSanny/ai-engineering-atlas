import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const read = file => fs.readFileSync(path.join(root,file),'utf8');
const conceptSource = read('data/concepts.ts');
const edgeSource = read('data/edges.ts');
const rawGroups = [...conceptSource.matchAll(/area:'([^']+)',topics:\[([^\]]+)\]/g)].map(match => ({
  area: match[1], topics: [...match[2].matchAll(/'([^']+)'/g)].map(item => item[1]),
}));
const retainedForGraph = new Set(['Sampling Bias','Retrieval Evaluation','Grounded Generation','Embeddings','Query Transformation','Prompt Injection Defense','Root Cause Analysis','Memory Governance','Serving SLOs','Model Quantization','Knowledge Distillation']);
const titleGroups = rawGroups.flatMap(group => group.area === 'domain-engineering' ? group.topics : group.topics.filter((title,index) => index < 6 || retainedForGraph.has(title)));
const slugify = value => value.toLowerCase().replace(/&/g,'and').replace(/[^a-z0-9]+/g,'-').replace(/(^-|-$)/g,'');
const ids = titleGroups.map(slugify);
const failures = [];
if (ids.length < 100 || ids.length > 250) failures.push(`Expected 100–250 nodes, found ${ids.length}.`);
const duplicateIds = ids.filter((id,index) => ids.indexOf(id) !== index);
if (duplicateIds.length) failures.push(`Duplicate concept IDs: ${[...new Set(duplicateIds)].join(', ')}`);
const calls = [...edgeSource.matchAll(/edge\('([^']+)','([^']+)','([^']+)'/g)];
for (const [,source,type,target] of calls) {
  if (!ids.includes(source)) failures.push(`Unknown edge source: ${source}`);
  if (!ids.includes(target)) failures.push(`Unknown edge target: ${target}`);
  if (!type) failures.push(`Missing edge type: ${source} -> ${target}`);
}
const seedPages = [...conceptSource.matchAll(/'([^']+)':'concepts\/([^']+)'/g)];
for (const [,id,slug] of seedPages) {
  if (id !== slug) failures.push(`Seed route mismatch: ${id} -> ${slug}`);
  if (!fs.existsSync(path.join(root,'docs','concepts',`${slug}.mdx`))) failures.push(`Missing seed article: ${slug}.mdx`);
}
for (const required of ['README.md','BACKLOG.md','OPEN_QUESTIONS.md','CHANGELOG.md','docs/meta/node-schema.mdx','docs/meta/edge-schema.mdx']) {
  if (!fs.existsSync(path.join(root,required))) failures.push(`Missing required file: ${required}`);
}
if (failures.length) {
  console.error(`Atlas validation failed (${failures.length}):\n- ${failures.join('\n- ')}`);
  process.exit(1);
}
console.log(`Atlas valid: ${ids.length} concepts, ${calls.length} typed edges, ${seedPages.length} developed seed articles.`);
