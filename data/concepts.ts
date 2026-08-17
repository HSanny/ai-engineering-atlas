import type {BranchId, ConceptNode, Maturity} from './schema';

type Group = {branch: BranchId; area: string; topics: string[]; maturity?: Maturity};
const groups: Group[] = [
  {branch:'engineering-foundations',area:'software-engineering',topics:['Version Control','API Design','Modular Architecture','Testing Strategy','Continuous Integration','Configuration Management','Dependency Management','Design Patterns','Technical Debt','Secure Software Development']},
  {branch:'engineering-foundations',area:'systems-engineering',topics:['Requirements Engineering','System Architecture','Interface Contracts','Failure Modes','Capacity Planning','Queueing Theory','State Machines','Event-Driven Architecture','Resilience Patterns']},
  {branch:'engineering-foundations',area:'data-engineering',topics:['Data Modeling','Batch Processing','Stream Processing','Data Contracts','Data Quality','Data Lineage','Feature Engineering','Feature Stores','Change Data Capture','Lakehouse Architecture']},
  {branch:'engineering-foundations',area:'infrastructure',topics:['Cloud Computing','Containers','Container Orchestration','Infrastructure as Code','Compute Accelerators','Object Storage','Networking','Identity and Access Management','Secrets Management']},
  {branch:'analytical-foundations',area:'mathematics',topics:['Linear Algebra','Calculus','Convex Optimization','Numerical Methods','Information Theory','Graph Theory']},
  {branch:'analytical-foundations',area:'probability',topics:['Random Variables','Probability Distributions','Conditional Probability','Bayesian Inference','Monte Carlo Methods','Stochastic Processes']},
  {branch:'analytical-foundations',area:'statistics',topics:['Statistical Estimation','Hypothesis Testing','Confidence Intervals','Regression Analysis','Bias-Variance Tradeoff','Distribution Shift','Sampling Bias','Calibration']},
  {branch:'analytical-foundations',area:'data-analysis',topics:['Exploratory Data Analysis','Data Visualization','Dimensionality Reduction','Anomaly Detection','Missing Data','Correlation and Dependence']},
  {branch:'analytical-foundations',area:'experimentation',topics:['A/B Testing','Randomized Controlled Trials','Causal Inference','Power Analysis','Sequential Testing','Interference','Offline Policy Evaluation']},
  {branch:'machine-learning',area:'classical-ml',topics:['Linear Models','Decision Trees','Ensemble Learning','Support Vector Machines','Clustering','Nearest Neighbors','Probabilistic Graphical Models','Model Selection','Cross-Validation','Imbalanced Learning']},
  {branch:'machine-learning',area:'deep-learning',topics:['Neural Networks','Backpropagation','Convolutional Networks','Recurrent Networks','Attention','Transformers','Representation Learning','Self-Supervised Learning','Transfer Learning','Regularization','Distributed Training']},
  {branch:'machine-learning',area:'reinforcement-learning',topics:['Markov Decision Processes','Value-Based Learning','Policy Gradients','Actor-Critic Methods','Exploration and Exploitation','Reward Modeling','Offline Reinforcement Learning','Multi-Agent Reinforcement Learning']},
  {branch:'machine-learning',area:'foundation-models',topics:['Large Language Models','Vision-Language Models','Multimodal Models','Pretraining','Instruction Tuning','Preference Optimization','Tokenization','Embeddings','Model Quantization','Mixture of Experts'],maturity:'evolving'},
  {branch:'ai-systems-engineering',area:'rag',topics:['Retrieval-Augmented Generation','Document Ingestion','Chunking','Vector Search','Hybrid Search','Reranking','Query Transformation','Retrieval Evaluation','Grounded Generation','Citation Generation'],maturity:'evolving'},
  {branch:'ai-systems-engineering',area:'context-engineering',topics:['Context Engineering','Prompt Design','System Instructions','Context Windows','Context Selection','Context Compression','Structured Outputs','Few-Shot Examples','Prompt Injection Defense'],maturity:'evolving'},
  {branch:'ai-systems-engineering',area:'agent-engineering',topics:['AI Agents','Agent Loops','Planning','Task Decomposition','Agent State','Delegation','Reflection','Human-in-the-Loop','Agent Protocols'],maturity:'frontier'},
  {branch:'ai-systems-engineering',area:'memory',topics:['Working Memory','Episodic Memory','Semantic Memory','Procedural Memory','Memory Retrieval','Memory Consolidation','Memory Governance'],maturity:'frontier'},
  {branch:'ai-systems-engineering',area:'tool-use',topics:['Function Calling','Tool Selection','Tool Schemas','Tool Execution','Sandboxing','Tool Error Recovery','Model Context Protocol'],maturity:'evolving'},
  {branch:'ai-systems-engineering',area:'evaluation',topics:['Model Evaluation','System Evaluation','Agent Evaluation','Golden Datasets','LLM-as-a-Judge','Human Evaluation','Online Evaluation','Metamorphic Testing','Evaluation Contamination'],maturity:'evolving'},
  {branch:'ai-systems-engineering',area:'reliability',topics:['AI Reliability','Fallback Strategies','Retries and Idempotency','Circuit Breakers','Uncertainty Estimation','Graceful Degradation','Chaos Engineering for AI']},
  {branch:'ai-systems-engineering',area:'safety',topics:['AI Safety','Threat Modeling','Red Teaming','Guardrails','Content Safety','Privacy-Preserving ML','Adversarial Robustness','Model Supply Chain Security','Responsible AI']},
  {branch:'production-ai',area:'mlops',topics:['ML Lifecycle','Experiment Tracking','Model Registry','Model Versioning','Continuous Training','Model Deployment','Reproducibility','ML Metadata']},
  {branch:'production-ai',area:'serving',topics:['Online Inference','Batch Inference','Inference Servers','Dynamic Batching','Caching','Autoscaling','Edge Inference','Speculative Decoding','Serving SLOs']},
  {branch:'production-ai',area:'monitoring',topics:['Model Monitoring','Data Drift','Concept Drift','Performance Monitoring','Quality Monitoring','Alerting','Feedback Loops','Silent Failures']},
  {branch:'production-ai',area:'observability',topics:['Observability','Logging','Metrics','Distributed Tracing','LLM Tracing','Telemetry Design','Root Cause Analysis']},
  {branch:'production-ai',area:'distributed-computing',topics:['Data Parallelism','Model Parallelism','Pipeline Parallelism','Distributed Coordination','Fault Tolerance','Distributed Storage','GPU Scheduling']},
  {branch:'production-ai',area:'optimization',topics:['Latency Optimization','Throughput Optimization','Cost Optimization','Memory Optimization','Compilation','Pruning','Knowledge Distillation','Hardware-Aware Optimization']},
  {branch:'domain-engineering',area:'domain-engineering',topics:['Domain Modeling','Measurement Systems','Label Design','Domain Constraints','Decision Logic','Domain Metrics','Subject Matter Expert Collaboration','Domain Shift','Water and Sensor Systems','Finance AI','Medical AI','Recommendation Systems','Manufacturing AI']},
  {branch:'frontier',area:'frontier-agents',topics:['Coding Agents','Harness Engineering','Computer Use','Long-Running Agents','Multi-Agent Systems','Agentic Browsers','Self-Improving Systems','World Models','Autonomous Research Agents'],maturity:'frontier'},
];

const slugify = (value: string) => value.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
const established = new Set(['software-engineering','systems-engineering','data-engineering','infrastructure','mathematics','probability','statistics','data-analysis','experimentation','classical-ml','deep-learning','reinforcement-learning']);
const seedPages: Record<string, string> = {
  'distribution-shift':'concepts/distribution-shift',
  'retrieval-augmented-generation':'concepts/retrieval-augmented-generation',
  'context-engineering':'concepts/context-engineering',
  'agent-evaluation':'concepts/agent-evaluation',
  'observability':'concepts/observability',
  'harness-engineering':'concepts/harness-engineering',
};
const domainMarkers: Record<string,string[]> = {
  'water-and-sensor-systems':['water','sensors'], 'finance-ai':['finance'], 'medical-ai':['medicine'],
  'recommendation-systems':['recommendation'], 'manufacturing-ai':['manufacturing'],
};

export const concepts: ConceptNode[] = groups.flatMap(group => {
  // V0.1 deliberately caps breadth while preserving all domain markers.
  const retainedForGraph = new Set(['Sampling Bias','Retrieval Evaluation','Grounded Generation','Embeddings','Query Transformation','Prompt Injection Defense','Root Cause Analysis','Memory Governance','Serving SLOs','Model Quantization','Knowledge Distillation']);
  const v01Topics = group.area === 'domain-engineering' ? group.topics : group.topics.filter((title,index) => index < 6 || retainedForGraph.has(title));
  return v01Topics.map(title => {
  const id = slugify(title);
  const maturity: Maturity = group.maturity ?? (established.has(group.area) ? 'established' : 'evolving');
  return {
    id, title,
    summary: `${title} within ${group.area.replace(/-/g, ' ')}.`,
    branch: group.branch, area: group.area,
    kind: title.endsWith('Metrics') ? 'metric' : title.includes('System') || title.includes('Server') ? 'system' : 'concept',
    status: seedPages[id] ? 'published' : 'stub', maturity,
    tags: [group.area, group.branch],
    ...(seedPages[id] ? {article: seedPages[id], updated:'2026-08-17'} : {}),
    ...(domainMarkers[id] ? {domainMarkers: domainMarkers[id]} : {}),
    introduced: '0.1.0',
  } satisfies ConceptNode;
  });
});
