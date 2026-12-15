import React, { useState } from 'react';
import {
  User,
  FileText,
  FileCode,
  Scissors,
  SplitSquareVertical,
  BrainCircuit,
  HelpCircle,
  MessageSquare,
  Filter,
  BarChart2,
  CheckCircle2,
  Download,
  Info,
  Layers,
} from 'lucide-react';

interface ArchitectureNode {
  id: string;
  label: string;
  category: 'Input' | 'Preprocessing' | 'NLP & Transformer' | 'Post-Processing' | 'Output';
  icon: React.ElementType;
  academicDetails: string;
  theoreticalFoundation: string;
}

const ARCHITECTURE_NODES: ArchitectureNode[] = [
  {
    id: 'user',
    label: 'User',
    category: 'Input',
    icon: User,
    academicDetails: 'Initiates query generation request by supplying raw textual material or structured documentation.',
    theoreticalFoundation: 'Human-in-the-loop content sourcing; determines desired depth, domain style, and target difficulty.',
  },
  {
    id: 'input',
    label: 'Document / Text Input',
    category: 'Input',
    icon: FileText,
    academicDetails: 'Ingests PDF, TXT, or direct clipboard text buffer across academic, technical, or customer support domains.',
    theoreticalFoundation: 'Multimodal document ingestion handling both pure text corpora and structured binary payloads.',
  },
  {
    id: 'parsing',
    label: 'Document Parsing',
    category: 'Preprocessing',
    icon: FileCode,
    academicDetails: 'Extracts clean textual streams from binary PDF streams and raw string encodings, stripping noise.',
    theoreticalFoundation: 'OCR/PDF structural tree traversal and unicode normalization algorithms.',
  },
  {
    id: 'preprocessing',
    label: 'Text Preprocessing',
    category: 'Preprocessing',
    icon: Scissors,
    academicDetails: 'Normalizes whitespace, cleans irregular line breaks, handles token sanitization, and computes ARI readability metrics.',
    theoreticalFoundation: 'Deterministic linguistic cleaning, regex token filtering, and vocabulary bounding.',
  },
  {
    id: 'segmentation',
    label: 'Sentence Segmentation',
    category: 'Preprocessing',
    icon: SplitSquareVertical,
    academicDetails: 'Splits raw narrative paragraphs into discrete grammatical sentence units using boundary heuristics.',
    theoreticalFoundation: 'Rule-based boundary disambiguation protecting titles, abbreviations (e.g., Dr., i.e.), and numerical dot notation.',
  },
  {
    id: 'extraction',
    label: 'Information Extraction',
    category: 'NLP & Transformer',
    icon: BrainCircuit,
    academicDetails: 'Identifies core themes, named entities, key assertions, and focal concepts within the document.',
    theoreticalFoundation: 'Term-frequency n-gram heuristics combined with multi-head self-attention representation subspaces.',
  },
  {
    id: 'q_gen',
    label: 'Question Generation',
    category: 'NLP & Transformer',
    icon: HelpCircle,
    academicDetails: 'Formulates syntactically diverse, semantically rich questions (Direct, Conceptual, Practical) targeting extracted facts.',
    theoreticalFoundation: 'Transformer sequence-to-sequence decoder with conditioned temperature and top-p sampling.',
  },
  {
    id: 'a_gen',
    label: 'Answer Generation',
    category: 'NLP & Transformer',
    icon: MessageSquare,
    academicDetails: 'Generates factual answers strictly circumscribed by document evidence to eliminate hallucinations.',
    theoreticalFoundation: 'Grounded question-answering with strict extractive constraints and source attribution mapping.',
  },
  {
    id: 'post_proc',
    label: 'Post-Processing',
    category: 'Post-Processing',
    icon: Filter,
    academicDetails: 'Evaluates pairwise Jaccard token overlap and cosine distance to prune redundant and overlapping questions.',
    theoreticalFoundation: 'Lexical and semantic duplicate suppression ensuring question set diversity.',
  },
  {
    id: 'ranking',
    label: 'FAQ Ranking & Filtering',
    category: 'Post-Processing',
    icon: BarChart2,
    academicDetails: 'Assigns normalized importance scores (0.0 - 1.0) and ranks candidate pairs according to pedagogical priority.',
    theoreticalFoundation: 'Heuristic utility scoring balancing concept centrality, clarity, and target difficulty.',
  },
  {
    id: 'faqs',
    label: 'Generated FAQs',
    category: 'Output',
    icon: CheckCircle2,
    academicDetails: 'Assembles finalized, interactive FAQ cards with expandable answers, category metadata, and inline editing.',
    theoreticalFoundation: 'Structured JSON delivery to client state for interactive exploration and custom curation.',
  },
  {
    id: 'export',
    label: 'PDF / CSV Export',
    category: 'Output',
    icon: Download,
    academicDetails: 'Renders professional print-ready PDF reports and structured CSV datasets for LMS, wikis, and enterprise knowledge bases.',
    theoreticalFoundation: 'Dynamic client-side document synthesis and interoperable tabular serialization.',
  },
];

interface ArchitectureDiagramProps {
  activeStageId?: string;
}

export const ArchitectureDiagram: React.FC<ArchitectureDiagramProps> = ({ activeStageId }) => {
  const [selectedNode, setSelectedNode] = useState<ArchitectureNode>(ARCHITECTURE_NODES[5]); // default to Info Extraction

  return (
    <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-5 sm:p-7">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-slate-100 gap-2 mb-6">
        <div>
          <h3 className="font-extrabold text-slate-900 text-lg sm:text-xl flex items-center gap-2">
            <Layers className="w-5 h-5 text-indigo-600" />
            <span>Automatic FAQ Generator System Architecture</span>
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">
            Academic NLP Pipeline: From Raw Document Ingestion to Grounded Q&A Formulation
          </p>
        </div>
        <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
          <span className="w-2.5 h-2.5 rounded-full bg-blue-500 animate-pulse" />
          <span>Interactive Diagram • Click any node</span>
        </div>
      </div>

      {/* Main Flow Grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
        {/* Visual Pipeline column */}
        <div className="md:col-span-7 lg:col-span-8 space-y-2.5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {ARCHITECTURE_NODES.map((node, index) => {
              const Icon = node.icon;
              const isSelected = selectedNode.id === node.id;
              const isActiveInProcessing = activeStageId === node.id;

              let categoryColor = 'border-slate-200 bg-slate-50 text-slate-700';
              if (node.category === 'Input') categoryColor = 'border-blue-200 bg-blue-50/50 text-blue-800';
              if (node.category === 'Preprocessing') categoryColor = 'border-cyan-200 bg-cyan-50/50 text-cyan-800';
              if (node.category === 'NLP & Transformer') categoryColor = 'border-indigo-200 bg-indigo-50/50 text-indigo-800';
              if (node.category === 'Post-Processing') categoryColor = 'border-purple-200 bg-purple-50/50 text-purple-800';
              if (node.category === 'Output') categoryColor = 'border-emerald-200 bg-emerald-50/50 text-emerald-800';

              return (
                <div
                  key={node.id}
                  onClick={() => setSelectedNode(node)}
                  className={`p-3 rounded-xl border transition-all cursor-pointer relative flex items-center gap-3 ${categoryColor} ${
                    isSelected
                      ? 'ring-2 ring-indigo-600 shadow-md scale-[1.02] bg-white'
                      : 'hover:shadow-xs hover:border-slate-300'
                  } ${isActiveInProcessing ? 'ring-2 ring-blue-500 animate-pulse' : ''}`}
                >
                  <div className="w-8 h-8 rounded-lg bg-white/80 border border-slate-200/80 flex items-center justify-center shrink-0 shadow-2xs">
                    <Icon className="w-4 h-4 text-slate-700" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-mono text-slate-400">
                        0{index + 1}
                      </span>
                      <span className="text-[9px] uppercase tracking-wider font-bold px-1.5 py-0.2 rounded bg-white/60">
                        {node.category}
                      </span>
                    </div>
                    <h4 className="text-xs font-bold text-slate-900 truncate mt-0.5">
                      {node.label}
                    </h4>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Node detail inspector panel */}
        <div className="md:col-span-5 lg:col-span-4 bg-slate-50/80 rounded-xl border border-slate-200 p-5 sticky top-20">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-indigo-700 mb-2">
            <Info className="w-4 h-4" />
            <span>Architecture Node Details</span>
          </div>

          <div className="flex items-center gap-3 mb-3 pb-3 border-b border-slate-200">
            <div className="w-10 h-10 rounded-xl bg-indigo-600 text-white flex items-center justify-center shadow-xs">
              <selectedNode.icon className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-bold text-slate-900 text-base">
                {selectedNode.label}
              </h4>
              <span className="text-[11px] font-semibold text-indigo-600">
                Phase: {selectedNode.category}
              </span>
            </div>
          </div>

          <div className="space-y-3.5 text-xs">
            <div>
              <h5 className="font-bold text-slate-700 uppercase tracking-wide text-[10px] mb-1">
                System Operation:
              </h5>
              <p className="text-slate-600 leading-relaxed bg-white p-2.5 rounded-lg border border-slate-200/80">
                {selectedNode.academicDetails}
              </p>
            </div>

            <div>
              <h5 className="font-bold text-slate-700 uppercase tracking-wide text-[10px] mb-1">
                NLP / AI Principle:
              </h5>
              <p className="text-slate-600 leading-relaxed bg-white p-2.5 rounded-lg border border-slate-200/80">
                {selectedNode.theoreticalFoundation}
              </p>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-200/80 text-[11px] text-slate-400">
            Click on any phase above to inspect how the Automatic FAQ Generator executes that stage.
          </div>
        </div>
      </div>
    </div>
  );
};
