import React, { useState } from "react";
import clsx from "clsx";

function StudioRichText({ text }) {
  if (typeof text !== "string" || (!text.includes("**") && !text.includes("`"))) {
    return text;
  }
  const tokens = text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
  return tokens.map((tok, i) => {
    if (tok.startsWith("**") && tok.endsWith("**") && tok.length > 4) {
      return (
        <strong key={i} className="font-semibold text-white">
          {tok.slice(2, -2)}
        </strong>
      );
    }
    if (tok.startsWith("`") && tok.endsWith("`") && tok.length > 2) {
      return (
        <code
          key={i}
          className="px-1.5 py-0.5 mx-0.5 rounded bg-slate-800/90 border border-slate-700/70 text-cyan-300 font-mono text-[0.88em]"
        >
          {tok.slice(1, -1)}
        </code>
      );
    }
    return tok;
  });
}

// 1. Data & Compute Scaling Curve ("scale")
const SCALE_PRESETS = [
  {
    id: "tiny",
    label: "Small Tabular (< 2,000 Rows)",
    markerX: 68,
    optimalModel: "XGBoost / Random Forest / SVM / Ridge",
    computeEnv: "Laptop CPU (< 1 second fit)",
    dlGap: "Deep Net Memorizes / Overfits!",
    summary:
      "When training samples sit below ~2,000 clean tabular rows, **Classical ML (`SVM, GBDTs, Linear/Ridge`)** consistently ties or outperforms unconstrained multi-million parameter deep nets cleanly with tiny CPU cost!"
  },
  {
    id: "mid",
    label: "Medium Domain (~25,000 Samples)",
    markerX: 150,
    optimalModel: "Pretrained Backbone Fine-Tune / Small CNN",
    computeEnv: "Single Consumer GPU (T4 / RTX)",
    dlGap: "Crossover Zone (Transfer Learning Shines)",
    summary:
      "At ~25k samples, raw classical features plateau on complex perceptual inputs (`images/audio`). **Transfer Learning** (`fine-tuning pretrained CNN/Transformer weights`) unlocks deep representations without needing millions of scratch rows!"
  },
  {
    id: "massive",
    label: "Massive Raw Data (1M – 100M+ Tokens/Pixels)",
    markerX: 252,
    optimalModel: "Deep Transformer / ConvNet / Diffusion",
    computeEnv: "Multi-GPU Cluster (Tensor Cores + Mixed FP16)",
    dlGap: "Power-Law Scaling Dominates!",
    summary:
      "Beyond millions of unstructured pixels, audio frames, or text tokens, classical algorithms hit an accuracy ceiling while **Large Deep Neural Networks continue climbing along Kaplan-Hoffmann power laws** proportional to `(Data, Model Size, Compute FLOPs)`!"
  },
  {
    id: "compute",
    label: "Hardware: CPU vs GPU Tensor Cores",
    markerX: 215,
    optimalModel: "Batched Matrix-Multiply Parallelism (`W @ X`)",
    computeEnv: "CUDA Cores / TPUs (100x+ Throughput)",
    dlGap: "SIMD Dense GEMM Bottleneck Solved",
    summary:
      "Modern CPUs optimize sequential low-latency branching (`< 64 threads`), whereas **GPUs & TPUs pack thousands of matrix ALUs** executing parallel `FP16/BF16` GEMM tensor multiplications (`making 7B+ param training physically feasible!`)."
  }
];

// 2. Hierarchical Feature & Neural Representation Explorer ("hierarchy")
const HIERARCHY_STAGES = [
  {
    id: "input",
    label: "Layer 0: Raw Pixels / Waveform [x]",
    activeCol: 0,
    featureRole: "Unstructured numeric grid (0..255 RGB intensities)",
    dimensionality: "High-dim noisy coordinates (zero semantic invariance)",
    insight:
      "Shifting a dog photo 2 pixels right alters EVERY raw pixel intensity — flat linear classifiers fail immediately unless structured patterns get extracted!"
  },
  {
    id: "low",
    label: "Layer 1: Simple Edges & Angles",
    activeCol: 1,
    featureRole: "Oriented Gabor lines, color gradients & horizontal edges",
    dimensionality: "Local invariant edge filters learned automatically from gradients",
    insight:
      "First hidden weights `sigma(W_1 x + b_1)` self-organize cleanly into oriented edge detectors (`matching biological mammalian V1 visual cortex cells!`)."
  },
  {
    id: "mid",
    label: "Layer 2: Motifs, Textures & Parts",
    activeCol: 2,
    featureRole: "Composes edges into eyes, ears, wheels, fur, and letters",
    dimensionality: "Translational & slight rotation invariance emerges cleanly",
    insight:
      "Each deeper layer builds non-linear **compositions** (`edges -> eyes/snouts`), unlocking exponential representational efficiency with depth!"
  },
  {
    id: "high",
    label: "Deep Layer: Semantic Embedding h -> Output",
    activeCol: 3,
    featureRole: "Linearly separable semantic concept vector ('Golden Retriever')",
    dimensionality: "Compact dense embedding ready for final Softmax hyperplane!",
    insight:
      "In the final embedding space `h_L`, wildly tangled non-linear concepts (`pose, lighting, breed`) become **cleanly linearly separable** via one simple final matrix `W_out h_L`!"
  }
];

// 3. Deep Learning 8-Stage Lifecycle Workflow ("workflow")
const WORKFLOW_STEPS = [
  {
    id: "s1",
    label: "1. Frame Metric & Baseline",
    owner: "Problem & Evaluation Design",
    invariant: "Pick ONE measurable target metric (`ROC-AUC, F1, Perplexity`) + simple fast `Linear / GBDT` baseline BEFORE touching deep nets.",
    bugCaught: "Prevents burning GPU weeks when a 0.2s logistic baseline already hits 96%!"
  },
  {
    id: "s2",
    label: "2. Leak-Free Split + Sanity Check",
    owner: "Data Hygiene & Overfit-1-Batch Test",
    invariant: "Verify strict Group/Time train-val-test splits, normalize using Train stats ONLY, and confirm the model reaches **`~0.0` loss on ONE tiny batch (`32 rows`)** first!",
    bugCaught: "Overfitting 1 tiny batch catches broken loss signs, bad shapes, and missing gradient flow in 15 seconds!"
  },
  {
    id: "s3",
    label: "3. Forward -> Loss -> Backprop",
    owner: "Optimization Core Loop",
    invariant: "Zero old gradients -> Forward logits `y_hat` -> Compute scalar loss -> `backward()` chain-rule grads -> `optimizer.step()` (`AdamW + cosine LR schedule`).",
    bugCaught: "Forgetting zero_grad() accumulates chaotic stale gradients across batches!"
  },
  {
    id: "s4",
    label: "4. Scale, Regularize & Deploy",
    owner: "Generalization & Production Export",
    invariant: "Apply Dropout, Weight Decay, Early Stopping & Data Augmentation to close Train-Val gap cleanly -> Export quantized (`ONNX / BF16`) with live drift monitoring.",
    bugCaught: "Catches train memorization, distribution shift, and bloated inference latency."
  }
];

// 4. Deep Learning Real-World Applications & Modality Matcher ("apps")
const APP_DOMAINS = [
  {
    id: "cv",
    label: "Computer Vision (CNN / ViT)",
    inputShape: "2D/3D Pixel Tensors (H x W x 3 RGB) & Video Frames",
    architecture: "ResNet / YOLO / Vision Transformer (ViT) / U-Net",
    classicalLimit: "Hand-crafted HOG/SIFT descriptors collapsed under real lighting, clutter & occlusion.",
    realImpact: "Autonomous obstacle perception, diabetic retinopathy & MRI tumor segmentation, real-time factory defect inspection."
  },
  {
    id: "nlp",
    label: "NLP & LLMs (Transformers)",
    inputShape: "Subword Token Sequences (Context Windows 8k – 1M+)",
    architecture: "Decoder/Encoder Transformers with Multi-Head Self-Attention",
    classicalLimit: "Bag-of-words TF-IDF discarded word order ('dog bites man' == 'man bites dog') and long-range logic.",
    realImpact: "Neural machine translation, semantic code generation, RAG enterprise assistants & document reasoning."
  },
  {
    id: "audio",
    label: "Speech, Audio & Robotics",
    inputShape: "1D Waveforms, Mel-Spectrograms & Proprioceptive Joint States",
    architecture: "Conformer / Whisper / Diffusion Policy & Actor-Critic RL",
    classicalLimit: "HMM-GMM acoustic rules crumbled on noisy street speech & multi-accent dialects.",
    realImpact: "Near-human real-time voice transcription, noise cancellation, dexterous robot grasping policies."
  },
  {
    id: "sci",
    label: "AI for Science (AlphaFold / PDE)",
    inputShape: "Amino Acid Sequences, Molecular Graphs & Weather Grids",
    architecture: "Equivariant Graph Nets (Evoformer / GNN / GraphCast)",
    classicalLimit: "Brute-force quantum physics & molecular dynamics took years per protein fold.",
    realImpact: "Predicting 200M+ 3D protein structures (`AlphaFold`), weather forecasting 1000x faster, battery & drug screening."
  }
];

export default function DlIntroInteractiveStudio({ mode = "scale" }) {
  const [scaleId, setScaleId] = useState("massive");
  const [layerIdx, setLayerIdx] = useState(3);
  const [wfId, setWfId] = useState("s2");
  const [appId, setAppId] = useState("cv");

  const activeScale = SCALE_PRESETS.find((p) => p.id === scaleId) || SCALE_PRESETS[2];
  const activeLayer = HIERARCHY_STAGES[layerIdx] || HIERARCHY_STAGES[3];
  const activeWf = WORKFLOW_STEPS.find((w) => w.id === wfId) || WORKFLOW_STEPS[1];
  const activeApp = APP_DOMAINS.find((a) => a.id === appId) || APP_DOMAINS[0];

  return (
    <div className="space-y-5">
      {mode === "scale" && (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {SCALE_PRESETS.map((p) => (
              <button
                key={p.id}
                onClick={() => setScaleId(p.id)}
                className={clsx(
                  "px-3 py-1.5 rounded-xl text-xs font-bold border transition-all cursor-pointer",
                  scaleId === p.id
                    ? "bg-indigo-600 text-white border-indigo-400 shadow-lg"
                    : "bg-slate-950 text-slate-300 border-slate-800 hover:border-slate-700"
                )}
              >
                {p.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
            <div className="lg:col-span-5 bg-slate-950 border border-slate-800 rounded-2xl p-4 flex justify-center">
              <svg viewBox="0 0 300 240" className="w-full max-w-[300px] h-auto">
                <rect x="20" y="20" width="260" height="200" rx="10" fill="#0f172a" stroke="#1e293b" />
                {/* Axes */}
                <line x1="36" y1="196" x2="270" y2="196" stroke="#475569" strokeWidth="1.5" />
                <line x1="36" y1="36" x2="36" y2="196" stroke="#475569" strokeWidth="1.5" />
                {/* Classical ML Plateau Curve (Amber) */}
                <path d="M 40 180 Q 95 102, 165 98 L 265 94" fill="none" stroke="#fbbf24" strokeWidth="2.5" strokeDasharray="5 3" />
                {/* Large Deep NN Power-Law Scaling Curve (Cyan) */}
                <path d="M 40 190 Q 115 160, 175 102 T 268 38" fill="none" stroke="#22d3ee" strokeWidth="3" />
                {/* Active scale marker line */}
                <line x1={activeScale.markerX} y1="32" x2={activeScale.markerX} y2="198" stroke="#34d399" strokeWidth="2" strokeDasharray="3 3" />
                <text x="44" y="42" fill="#22d3ee" fontSize="9.5" fontFamily="monospace">
                  Cyan: Deep Net | Amber: Classical ML
                </text>
                <text x="110" y="213" fill="#94a3b8" fontSize="9.5" fontFamily="monospace">
                  Amount of Data &amp; Compute (Log)
                </text>
              </svg>
            </div>

            <div className="lg:col-span-7 space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                <div className="bg-slate-950 border border-slate-800 rounded-xl p-3">
                  <div className="text-[10px] text-slate-400 uppercase font-semibold">Optimal Model</div>
                  <div className="text-xs font-extrabold text-emerald-400 mt-1">{activeScale.optimalModel}</div>
                </div>
                <div className="bg-slate-950 border border-slate-800 rounded-xl p-3">
                  <div className="text-[10px] text-slate-400 uppercase font-semibold">Hardware Profile</div>
                  <div className="text-xs font-extrabold text-cyan-300 mt-1">{activeScale.computeEnv}</div>
                </div>
                <div className="bg-slate-950 border border-slate-800 rounded-xl p-3">
                  <div className="text-[10px] text-slate-400 uppercase font-semibold">Scaling Regime</div>
                  <div className="text-xs font-extrabold text-amber-300 mt-1">{activeScale.dlGap}</div>
                </div>
              </div>
              <div className="bg-slate-950 border border-slate-800 rounded-xl p-3.5 text-xs text-slate-300 leading-relaxed">
                <StudioRichText text={activeScale.summary} />
              </div>
            </div>
          </div>
        </div>
      )}

      {mode === "hierarchy" && (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {HIERARCHY_STAGES.map((st, idx) => (
              <button
                key={st.id}
                onClick={() => setLayerIdx(idx)}
                className={clsx(
                  "px-3 py-1.5 rounded-xl text-xs font-bold border transition-all cursor-pointer",
                  layerIdx === idx
                    ? "bg-indigo-600 text-white border-indigo-400 shadow-lg"
                    : "bg-slate-950 text-slate-300 border-slate-800 hover:border-slate-700"
                )}
              >
                {st.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
            <div className="lg:col-span-5 bg-slate-950 border border-slate-800 rounded-2xl p-4 flex justify-center">
              <svg viewBox="0 0 300 240" className="w-full max-w-[300px] h-auto">
                <rect x="20" y="20" width="260" height="200" rx="10" fill="#0f172a" stroke="#1e293b" />
                {[0, 1, 2, 3].map((col) => {
                  const xPos = 55 + col * 63;
                  const nodeYs = col === 3 ? [95, 145] : [62, 102, 142, 182];
                  const isActive = col <= activeLayer.activeCol;
                  const isCurrent = col === activeLayer.activeCol;
                  return (
                    <g key={col}>
                      {col < 3 &&
                        nodeYs.map((y1, idx1) =>
                          (col + 1 === 3 ? [95, 145] : [62, 102, 142, 182]).map((y2, idx2) => (
                            <line
                              key={`e-${col}-${idx1}-${idx2}`}
                              x1={xPos}
                              y1={y1}
                              x2={55 + (col + 1) * 63}
                              y2={y2}
                              stroke={col < activeLayer.activeCol ? "#22d3ee" : "#334155"}
                              strokeWidth={col < activeLayer.activeCol ? "1.1" : "0.6"}
                              opacity={col < activeLayer.activeCol ? "0.45" : "0.25"}
                            />
                          ))
                        )}
                      {nodeYs.map((y, nIdx) => (
                        <circle
                          key={`n-${col}-${nIdx}`}
                          cx={xPos}
                          cy={y}
                          r={isCurrent ? "9" : "7"}
                          fill={isCurrent ? "#34d399" : isActive ? "#22d3ee" : "#1e293b"}
                          stroke={isCurrent ? "#ecfdf5" : "#475569"}
                          strokeWidth="1.5"
                        />
                      ))}
                      <text x={xPos - 14} y="206" fill={isCurrent ? "#34d399" : "#94a3b8"} fontSize="9" fontFamily="monospace">
                        {["Raw", "H1", "H2", "Out"][col]}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            <div className="lg:col-span-7 space-y-3">
              <div className="bg-slate-950 border border-slate-800 rounded-xl p-3.5 space-y-1">
                <div className="text-[11px] text-slate-400 uppercase font-semibold">Learned Representation Role</div>
                <div className="text-sm font-bold text-cyan-300">{activeLayer.featureRole}</div>
              </div>
              <div className="bg-slate-950 border border-slate-800 rounded-xl p-3.5 space-y-1">
                <div className="text-[11px] text-slate-400 uppercase font-semibold">Geometric Transformation</div>
                <div className="text-xs font-semibold text-emerald-400">{activeLayer.dimensionality}</div>
              </div>
              <div className="bg-slate-950 border border-slate-800 rounded-xl p-3.5 text-xs text-slate-300 leading-relaxed">
                <StudioRichText text={activeLayer.insight} />
              </div>
            </div>
          </div>
        </div>
      )}

      {mode === "workflow" && (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {WORKFLOW_STEPS.map((w) => (
              <button
                key={w.id}
                onClick={() => setWfId(w.id)}
                className={clsx(
                  "px-3 py-1.5 rounded-xl text-xs font-bold border transition-all cursor-pointer",
                  wfId === w.id
                    ? "bg-indigo-600 text-white border-indigo-400 shadow-lg"
                    : "bg-slate-950 text-slate-300 border-slate-800 hover:border-slate-700"
                )}
              >
                {w.label}
              </button>
            ))}
          </div>

          <div className="bg-slate-950 border border-slate-800 rounded-2xl p-5 space-y-3">
            <div className="text-xs font-bold uppercase tracking-wider text-indigo-300">{activeWf.owner}</div>
            <div className="text-sm text-slate-200 leading-relaxed">
              <StudioRichText text={activeWf.invariant} />
            </div>
            <div className="p-3 rounded-xl bg-emerald-950/30 border border-emerald-500/30 text-xs text-emerald-300">
              Engineering Safeguard: <StudioRichText text={activeWf.bugCaught} />
            </div>
          </div>
        </div>
      )}

      {mode === "apps" && (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {APP_DOMAINS.map((a) => (
              <button
                key={a.id}
                onClick={() => setAppId(a.id)}
                className={clsx(
                  "px-3 py-1.5 rounded-xl text-xs font-bold border transition-all cursor-pointer",
                  appId === a.id
                    ? "bg-indigo-600 text-white border-indigo-400 shadow-lg"
                    : "bg-slate-950 text-slate-300 border-slate-800 hover:border-slate-700"
                )}
              >
                {a.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            <div className="bg-slate-950 border border-slate-800 rounded-xl p-3.5 space-y-1">
              <div className="text-[10px] text-slate-400 uppercase font-semibold">Input Modality</div>
              <div className="text-xs font-bold text-white">{activeApp.inputShape}</div>
            </div>
            <div className="bg-slate-950 border border-slate-800 rounded-xl p-3.5 space-y-1">
              <div className="text-[10px] text-slate-400 uppercase font-semibold">Winning Neural Inductive Bias</div>
              <div className="text-xs font-bold text-cyan-300">{activeApp.architecture}</div>
            </div>
            <div className="bg-slate-950 border border-rose-500/30 rounded-xl p-3.5 space-y-1">
              <div className="text-[10px] text-rose-300 uppercase font-semibold">Why Classical ML Plateaued</div>
              <div className="text-xs text-slate-300">{activeApp.classicalLimit}</div>
            </div>
            <div className="bg-slate-950 border border-emerald-500/30 rounded-xl p-3.5 space-y-1">
              <div className="text-[10px] text-emerald-300 uppercase font-semibold">Breakthrough Real Impact</div>
              <div className="text-xs text-slate-300">{activeApp.realImpact}</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
