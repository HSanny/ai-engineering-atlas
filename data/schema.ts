export const branchIds = [
  'engineering-foundations', 'analytical-foundations', 'machine-learning',
  'ai-systems-engineering', 'production-ai', 'domain-engineering', 'frontier',
] as const;

export type BranchId = typeof branchIds[number];
export type ContentStatus = 'stub' | 'outline' | 'draft' | 'review' | 'published' | 'deprecated';
export type Maturity = 'foundational' | 'established' | 'evolving' | 'frontier' | 'experimental' | 'historical';
export type ConceptKind = 'area' | 'concept' | 'method' | 'system' | 'practice' | 'metric' | 'tool-pattern';
export type EdgeType =
  | 'requires' | 'part-of' | 'implements' | 'uses' | 'produces'
  | 'evaluates' | 'monitors' | 'mitigates' | 'contrasts-with'
  | 'extends' | 'often-combined-with' | 'applies-to' | 'influences';

export interface ConceptNode {
  id: string;
  title: string;
  summary: string;
  branch: BranchId;
  area: string;
  kind: ConceptKind;
  status: ContentStatus;
  maturity: Maturity;
  tags: string[];
  aliases?: string[];
  domainMarkers?: string[];
  article?: string;
  introduced?: string;
  updated?: string;
}

export interface ConceptEdge {
  id: string;
  source: string;
  target: string;
  type: EdgeType;
  description?: string;
  evidence?: string[];
  status?: 'proposed' | 'accepted' | 'disputed' | 'deprecated';
  introduced?: string;
}
