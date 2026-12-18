import React from "react";

/**
 * Shared SVG Arrow marker definitions so every conceptual diagram renders sharp vector arrows.
 */
function SvgDefs({ idPrefix = "nb" }) {
  return (
    <defs>
      <marker id={`${idPrefix}-arrow-cyan`} markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
        <path d="M0,1 L7,4 L0,7 Z" fill="#22d3ee" />
      </marker>
      <marker id={`${idPrefix}-arrow-emerald`} markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
        <path d="M0,1 L7,4 L0,7 Z" fill="#34d399" />
      </marker>
      <marker id={`${idPrefix}-arrow-rose`} markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
        <path d="M0,1 L7,4 L0,7 Z" fill="#fb7185" />
      </marker>
      <marker id={`${idPrefix}-arrow-indigo`} markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
        <path d="M0,1 L7,4 L0,7 Z" fill="#818cf8" />
      </marker>
    </defs>
  );
}

function DiagramFrame({ title, subtitle, badge, children }) {
  return (
    <div className="bg-slate-950/90 border border-indigo-500/25 rounded-2xl p-4 sm:p-5 space-y-3 shadow-lg">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="text-sm sm:text-base font-bold text-white tracking-tight">{title}</h3>
          <p className="text-xs text-slate-400">{subtitle}</p>
        </div>
        <span className="px-2.5 py-1 rounded-full bg-indigo-500/15 border border-indigo-500/35 text-indigo-300 text-[11px] font-mono font-semibold">
          {badge}
        </span>
      </div>
      <div className="overflow-x-auto">{children}</div>
    </div>
  );
}

function DiagramBayesTree() {
  return (
    <DiagramFrame
      title="Visual Blueprint: Probability Tree & Bayesian Inversion"
      subtitle="Forward generative paths P(H) × P(E|H) flow left-to-right; Bayes' rule inverts evidence back to P(H|E)."
      badge="Probability Tree"
    >
      <svg viewBox="0 0 760 220" className="w-full min-w-[600px] h-auto bg-slate-900/70 rounded-xl border border-slate-800">
        <SvgDefs idPrefix="t0" />
        <rect x="20" y="88" width="96" height="44" rx="10" fill="#1e1b4b" stroke="#6366f1" strokeWidth="1.5" />
        <text x="68" y="108" textAnchor="middle" fill="#e0e7ff" fontSize="11" fontWeight="bold">Population</text>
        <text x="68" y="123" textAnchor="middle" fill="#94a3b8" fontSize="10" fontFamily="monospace">Ω = 1.00</text>

        <line x1="116" y1="100" x2="210" y2="55" stroke="#34d399" strokeWidth="2" markerEnd="url(#t0-arrow-emerald)" />
        <line x1="116" y1="120" x2="210" y2="165" stroke="#fb7185" strokeWidth="2" markerEnd="url(#t0-arrow-rose)" />
        <text x="155" y="68" fill="#34d399" fontSize="10" fontFamily="monospace">P(H)</text>
        <text x="152" y="160" fill="#fb7185" fontSize="10" fontFamily="monospace">P(¬H)</text>

        <rect x="215" y="32" width="125" height="44" rx="10" fill="#064e3b" fillOpacity="0.6" stroke="#10b981" strokeWidth="1.5" />
        <text x="277" y="51" textAnchor="middle" fill="#6ee7b7" fontSize="11" fontWeight="bold">Hypothesis H</text>
        <text x="277" y="66" textAnchor="middle" fill="#cbd5e1" fontSize="10" fontFamily="monospace">True Condition</text>

        <rect x="215" y="144" width="125" height="44" rx="10" fill="#4c0519" fillOpacity="0.55" stroke="#f43f5e" strokeWidth="1.5" />
        <text x="277" y="163" textAnchor="middle" fill="#fda4af" fontSize="11" fontWeight="bold">Complement ¬H</text>
        <text x="277" y="178" textAnchor="middle" fill="#cbd5e1" fontSize="10" fontFamily="monospace">Alternative State</text>

        <line x1="340" y1="54" x2="438" y2="54" stroke="#34d399" strokeWidth="2" markerEnd="url(#t0-arrow-emerald)" />
        <line x1="340" y1="166" x2="438" y2="166" stroke="#fb7185" strokeWidth="2" markerEnd="url(#t0-arrow-rose)" />
        <text x="388" y="45" textAnchor="middle" fill="#22d3ee" fontSize="10" fontFamily="monospace">P(E | H)</text>
        <text x="388" y="157" textAnchor="middle" fill="#fda4af" fontSize="10" fontFamily="monospace">P(E | ¬H)</text>

        <rect x="444" y="28" width="150" height="52" rx="10" fill="#0f172a" stroke="#10b981" strokeWidth="1.5" />
        <text x="519" y="49" textAnchor="middle" fill="#34d399" fontSize="11" fontWeight="bold">Joint Hit: P(H ∩ E)</text>
        <text x="519" y="67" textAnchor="middle" fill="#e2e8f0" fontSize="10" fontFamily="monospace">= P(E|H) · P(H)</text>

        <rect x="444" y="140" width="150" height="52" rx="10" fill="#0f172a" stroke="#f43f5e" strokeWidth="1.5" />
        <text x="519" y="161" textAnchor="middle" fill="#fb7185" fontSize="11" fontWeight="bold">False Alarm: P(¬H ∩ E)</text>
        <text x="519" y="179" textAnchor="middle" fill="#e2e8f0" fontSize="10" fontFamily="monospace">= P(E|¬H) · P(¬H)</text>

        <line x1="594" y1="54" x2="626" y2="92" stroke="#22d3ee" strokeWidth="2" markerEnd="url(#t0-arrow-cyan)" />
        <line x1="594" y1="166" x2="626" y2="128" stroke="#22d3ee" strokeWidth="2" markerEnd="url(#t0-arrow-cyan)" />

        <rect x="628" y="76" width="118" height="68" rx="12" fill="#172554" stroke="#38bdf8" strokeWidth="1.8" />
        <text x="687" y="99" textAnchor="middle" fill="#38bdf8" fontSize="11" fontWeight="bold">Posterior</text>
        <text x="687" y="116" textAnchor="middle" fill="#ffffff" fontSize="11" fontFamily="monospace" fontWeight="bold">P(H | E)</text>
        <text x="687" y="133" textAnchor="middle" fill="#bae6fd" fontSize="10" fontFamily="monospace">Hit / (Hit + FA)</text>
      </svg>
    </DiagramFrame>
  );
}

function DiagramConditionalVenn() {
  return (
    <DiagramFrame
      title="Visual Blueprint: Sample Space Restriction P(A | B) vs P(B | A)"
      subtitle="Conditioning on Event B shrinks the denominator from all of Ω down strictly to circle B."
      badge="Venn Conditioning"
    >
      <svg viewBox="0 0 760 220" className="w-full min-w-[600px] h-auto bg-slate-900/70 rounded-xl border border-slate-800">
        <rect x="18" y="18" width="410" height="184" rx="12" fill="#0f172a" stroke="#334155" strokeWidth="1.5" />
        <text x="32" y="38" fill="#94a3b8" fontSize="11" fontFamily="monospace">Full Sample Space Ω (N = 100)</text>

        <circle cx="170" cy="118" r="64" fill="#10b981" fillOpacity="0.22" stroke="#10b981" strokeWidth="2" />
        <text x="122" y="118" fill="#6ee7b7" fontSize="12" fontWeight="bold">Event A</text>
        <text x="115" y="134" fill="#a7f3d0" fontSize="10" fontFamily="monospace">Area = P(A)</text>

        <circle cx="265" cy="118" r="64" fill="#06b6d4" fillOpacity="0.22" stroke="#22d3ee" strokeWidth="2" />
        <text x="278" y="118" fill="#67e8f9" fontSize="12" fontWeight="bold">Event B</text>
        <text x="274" y="134" fill="#a5f3fc" fontSize="10" fontFamily="monospace">Area = P(B)</text>

        <rect x="195" y="88" width="46" height="58" rx="18" fill="#818cf8" fillOpacity="0.35" stroke="#c7d2fe" strokeWidth="1.2" />
        <text x="218" y="114" textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="bold">A ∩ B</text>
        <text x="218" y="129" textAnchor="middle" fill="#e0e7ff" fontSize="9" fontFamily="monospace">Joint</text>

        <rect x="448" y="24" width="292" height="80" rx="12" fill="#083344" fillOpacity="0.55" stroke="#22d3ee" strokeWidth="1.4" />
        <text x="466" y="47" fill="#67e8f9" fontSize="12" fontWeight="bold">Forward: P(A | B) = P(A ∩ B) / P(B)</text>
        <text x="466" y="66" fill="#e2e8f0" fontSize="11">Universe shrinks strictly to Cyan Circle B.</text>
        <text x="466" y="84" fill="#a5f3fc" fontSize="10" fontFamily="monospace">How much of B overlaps A?</text>

        <rect x="448" y="116" width="292" height="80" rx="12" fill="#022c22" fillOpacity="0.55" stroke="#10b981" strokeWidth="1.4" />
        <text x="466" y="139" fill="#6ee7b7" fontSize="12" fontWeight="bold">Inverse: P(B | A) = P(A ∩ B) / P(A)</text>
        <text x="466" y="158" fill="#e2e8f0" fontSize="11">Universe shrinks strictly to Emerald Circle A.</text>
        <text x="466" y="176" fill="#a7f3d0" fontSize="10" fontFamily="monospace">P(A | B) != P(B | A) whenever P(A) != P(B)</text>
      </svg>
    </DiagramFrame>
  );
}

function DiagramIndependenceDag() {
  return (
    <DiagramFrame
      title="Visual Blueprint: Full Dependent Graph vs Naive Bayes Star DAG"
      subtitle="Conditioning on Class C decouples features x1..x4, slashing parameters from exponential 2^d - 1 to linear O(d)."
      badge="Graphical Model DAG"
    >
      <svg viewBox="0 0 760 220" className="w-full min-w-[600px] h-auto bg-slate-900/70 rounded-xl border border-slate-800">
        <SvgDefs idPrefix="t2" />
        {/* LEFT: Full Joint Clique */}
        <rect x="18" y="16" width="335" height="188" rx="12" fill="#0f172a" stroke="#f43f5e" strokeOpacity="0.45" />
        <text x="185" y="37" textAnchor="middle" fill="#fda4af" fontSize="11" fontWeight="bold">Full Joint Model: Dependent Features O(2^d)</text>

        <circle cx="185" cy="68" r="18" fill="#4c0519" stroke="#fb7185" strokeWidth="1.5" />
        <text x="185" y="72" textAnchor="middle" fill="#fff" fontSize="12" fontWeight="bold">C</text>

        {[
          { label: "x1", x: 75, y: 155 },
          { label: "x2", x: 148, y: 155 },
          { label: "x3", x: 222, y: 155 },
          { label: "x4", x: 295, y: 155 },
        ].map((n, i, arr) => (
          <g key={n.label}>
            <line x1="185" y1="86" x2={n.x} y2={n.y - 18} stroke="#fb7185" strokeWidth="1.3" strokeOpacity="0.7" />
            {arr.slice(i + 1).map((m) => (
              <line key={m.label} x1={n.x} y1={n.y} x2={m.x} y2={m.y} stroke="#f43f5e" strokeWidth="1.4" strokeDasharray="3 3" />
            ))}
            <circle cx={n.x} cy={n.y} r="17" fill="#1e293b" stroke="#fb7185" strokeWidth="1.3" />
            <text x={n.x} y={n.y + 4} textAnchor="middle" fill="#fecdd3" fontSize="11" fontFamily="monospace">{n.label}</text>
          </g>
        ))}
        <path d="M 75 172 Q 185 204 295 172" fill="none" stroke="#f43f5e" strokeWidth="1.3" strokeDasharray="3 3" />
        <path d="M 75 138 Q 148 112 222 138" fill="none" stroke="#f43f5e" strokeWidth="1.1" strokeDasharray="3 3" />

        {/* CENTER ARROW */}
        <line x1="364" y1="110" x2="396" y2="110" stroke="#22d3ee" strokeWidth="2.5" markerEnd="url(#t2-arrow-cyan)" />

        {/* RIGHT: Naive Bayes Star DAG */}
        <rect x="408" y="16" width="335" height="188" rx="12" fill="#0f172a" stroke="#10b981" strokeOpacity="0.55" />
        <text x="575" y="37" textAnchor="middle" fill="#6ee7b7" fontSize="11" fontWeight="bold">Naive Bayes Star DAG: P(x_i | C) Only O(d)</text>

        <circle cx="575" cy="68" r="20" fill="#064e3b" stroke="#34d399" strokeWidth="2" />
        <text x="575" y="73" textAnchor="middle" fill="#fff" fontSize="13" fontWeight="bold">C</text>

        {[
          { label: "x1", x: 465, y: 155 },
          { label: "x2", x: 538, y: 155 },
          { label: "x3", x: 612, y: 155 },
          { label: "x4", x: 685, y: 155 },
        ].map((n) => (
          <g key={n.label}>
            <line x1="575" y1="88" x2={n.x} y2={n.y - 20} stroke="#34d399" strokeWidth="1.8" markerEnd="url(#t2-arrow-emerald)" />
            <circle cx={n.x} cy={n.y} r="17" fill="#0f172a" stroke="#34d399" strokeWidth="1.6" />
            <text x={n.x} y={n.y + 4} textAnchor="middle" fill="#a7f3d0" fontSize="11" fontFamily="monospace">{n.label}</text>
          </g>
        ))}
        <text x="575" y="192" textAnchor="middle" fill="#34d399" fontSize="10" fontFamily="monospace">
          No edges between x1, x2, x3, x4 once C is known!
        </text>
      </svg>
    </DiagramFrame>
  );
}

function DiagramPriorBalance() {
  return (
    <DiagramFrame
      title="Visual Blueprint: How Class Priors Anchor Classification Before Data"
      subtitle="Imbalanced priors (1% rare event vs 99% normal) require much stronger likelihood ratios to cross the 50% decision threshold."
      badge="Prior Base Rates"
    >
      <svg viewBox="0 0 760 205" className="w-full min-w-[600px] h-auto bg-slate-900/70 rounded-xl border border-slate-800">
        <text x="24" y="30" fill="#cbd5e1" fontSize="11" fontWeight="bold">Balanced Priors (50% / 50%)</text>
        <rect x="24" y="40" width="340" height="28" rx="6" fill="#10b981" />
        <rect x="366" y="40" width="340" height="28" rx="6" fill="#6366f1" />
        <text x="194" y="59" textAnchor="middle" fill="#022c22" fontSize="11" fontWeight="bold">P(C1) = 0.50</text>
        <text x="536" y="59" textAnchor="middle" fill="#fff" fontSize="11" fontWeight="bold">P(C0) = 0.50</text>

        <text x="24" y="96" fill="#cbd5e1" fontSize="11" fontWeight="bold">Skewed Email Spam Priors (30% Spam / 70% Ham)</text>
        <rect x="24" y="106" width="204" height="28" rx="6" fill="#f43f5e" />
        <rect x="230" y="106" width="476" height="28" rx="6" fill="#0ea5e9" />
        <text x="126" y="125" textAnchor="middle" fill="#fff" fontSize="11" fontWeight="bold">P(Spam) = 0.30</text>
        <text x="468" y="125" textAnchor="middle" fill="#fff" fontSize="11" fontWeight="bold">P(Ham) = 0.70</text>

        <text x="24" y="162" fill="#cbd5e1" fontSize="11" fontWeight="bold">Extreme Rare Fraud / Medical Screening (2% Pos / 98% Neg)</text>
        <rect x="24" y="172" width="18" height="22" rx="4" fill="#f59e0b" />
        <rect x="44" y="172" width="662" height="22" rx="4" fill="#334155" />
        <text x="375" y="187" textAnchor="middle" fill="#e2e8f0" fontSize="10" fontFamily="monospace">
          P(Neg) = 0.98 dwarfs P(Pos) = 0.02 -> strong evidence needed to flip posterior!
        </text>
      </svg>
    </DiagramFrame>
  );
}

function DiagramLikelihoodCurves() {
  return (
    <DiagramFrame
      title="Visual Blueprint: Class-Conditional Likelihood P(x | Class)"
      subtitle="Comparing Gaussian continuous PDFs (left) and Discrete categorical word frequencies (right) at query feature x*."
      badge="Likelihood Models"
    >
      <svg viewBox="0 0 760 220" className="w-full min-w-[600px] h-auto bg-slate-900/70 rounded-xl border border-slate-800">
        {/* LEFT: Gaussian Bell Curves */}
        <rect x="18" y="16" width="355" height="188" rx="12" fill="#0f172a" stroke="#334155" />
        <text x="34" y="37" fill="#67e8f9" fontSize="11" fontWeight="bold">Gaussian Naive Bayes P(x | C_k)</text>
        <line x1="36" y1="175" x2="352" y2="175" stroke="#475569" strokeWidth="1.2" />
        {/* Curve C0 (Blue/Cyan) */}
        <path d="M 42 174 C 80 174, 96 58, 136 58 C 176 58, 192 174, 240 174" fill="#06b6d4" fillOpacity="0.18" stroke="#22d3ee" strokeWidth="2.2" />
        <text x="136" y="49" textAnchor="middle" fill="#22d3ee" fontSize="10" fontFamily="monospace">C0 ~ N(μ0, σ0²)</text>
        {/* Curve C1 (Emerald) */}
        <path d="M 145 174 C 190 174, 210 72, 255 72 C 300 72, 315 174, 348 174" fill="#10b981" fillOpacity="0.18" stroke="#34d399" strokeWidth="2.2" />
        <text x="262" y="63" textAnchor="middle" fill="#34d399" fontSize="10" fontFamily="monospace">C1 ~ N(μ1, σ1²)</text>
        {/* Query x* */}
        <line x1="215" y1="45" x2="215" y2="180" stroke="#fbbf24" strokeWidth="1.8" strokeDasharray="4 3" />
        <circle cx="215" cy="111" r="4" fill="#34d399" />
        <circle cx="215" cy="158" r="4" fill="#22d3ee" />
        <text x="215" y="193" textAnchor="middle" fill="#fbbf24" fontSize="10" fontFamily="monospace">x* = query value</text>

        {/* RIGHT: Discrete Word Likelihood Bars */}
        <rect x="388" y="16" width="354" height="188" rx="12" fill="#0f172a" stroke="#334155" />
        <text x="404" y="37" fill="#a5b4fc" fontSize="11" fontWeight="bold">Discrete Feature Likelihoods (Spam vs Ham)</text>
        {[
          { w: '"free"', spam: 185, ham: 32, y: 68 },
          { w: '"prize"', spam: 205, ham: 18, y: 108 },
          { w: '"lecture"', spam: 20, ham: 195, y: 148 },
        ].map((r) => (
          <g key={r.w}>
            <text x="404" y={r.y + 10} fill="#cbd5e1" fontSize="10" fontFamily="monospace">{r.w}</text>
            <rect x="468" y={r.y - 4} width={r.spam} height="10" rx="3" fill="#f43f5e" />
            <rect x="468" y={r.y + 9} width={r.ham} height="10" rx="3" fill="#10b981" />
          </g>
        ))}
        <text x="468" y="192" fill="#fda4af" fontSize="10" fontFamily="monospace">■ P(w|Spam)</text>
        <text x="568" y="192" fill="#6ee7b7" fontSize="10" fontFamily="monospace">■ P(w|Ham)</text>
      </svg>
    </DiagramFrame>
  );
}

function DiagramPosteriorFlow() {
  return (
    <DiagramFrame
      title="Visual Blueprint: Unnormalized Score -> Log Sum -> Normalized Posterior"
      subtitle="Raw products underflow rapidly with many features; log-addition + log-sum-exp keeps posteriors numerically exact."
      badge="Posterior & Log-Sum"
    >
      <svg viewBox="0 0 760 205" className="w-full min-w-[600px] h-auto bg-slate-900/70 rounded-xl border border-slate-800">
        <SvgDefs idPrefix="t5" />
        {[
          { x: 20, title: "Prior log P(C_k)", sub: "Base expectation", color: "#6366f1" },
          { x: 205, title: "+ Σ log P(x_i | C_k)", sub: "Avoids 0.000... underflow", color: "#06b6d4" },
          { x: 390, title: "Log-Sum-Exp", sub: "Divides out Σ exp(s_j)", color: "#f59e0b" },
          { x: 575, title: "Posterior P(C_k | x)", sub: "Σ P(C_k | x) = 1.000", color: "#10b981" },
        ].map((b, i) => (
          <g key={b.title}>
            <rect x={b.x} y="42" width="160" height="72" rx="12" fill="#0f172a" stroke={b.color} strokeWidth="1.7" />
            <text x={b.x + 80} y="73" textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="bold">{b.title}</text>
            <text x={b.x + 80} y="93" textAnchor="middle" fill="#94a3b8" fontSize="10" fontFamily="monospace">{b.sub}</text>
            {i < 3 && (
              <line x1={b.x + 162} y1="78" x2={b.x + 183} y2="78" stroke="#22d3ee" strokeWidth="2" markerEnd="url(#t5-arrow-cyan)" />
            )}
          </g>
        ))}

        <rect x="20" y="136" width="715" height="48" rx="10" fill="#1e293b" stroke="#334155" />
        <rect x="34" y="148" width="510" height="24" rx="5" fill="#10b981" />
        <rect x="546" y="148" width="175" height="24" rx="5" fill="#f59e0b" />
        <text x="289" y="164" textAnchor="middle" fill="#022c22" fontSize="11" fontWeight="bold">Class 1 Posterior = 74.5%</text>
        <text x="633" y="164" textAnchor="middle" fill="#1c1917" fontSize="11" fontWeight="bold">Class 0 = 25.5%</text>
      </svg>
    </DiagramFrame>
  );
}

function DiagramWorkflowPipeline() {
  const stages = [
    { step: "1. Dataset Split", detail: "Train / Test stratify", x: 16, col: "#6366f1" },
    { step: "2. Estimate Priors", detail: "N_c / N_total", x: 164, col: "#06b6d4" },
    { step: "3. Likelihood + α", detail: "Counts + Laplace", x: 312, col: "#10b981" },
    { step: "4. Score New x", detail: "log P + Σ log L", x: 460, col: "#f59e0b" },
    { step: "5. MAP Predict", detail: "argmax_k Post", x: 608, col: "#ec4899" },
  ];
  return (
    <DiagramFrame
      title="Visual Blueprint: 5-Stage Naive Bayes Training & Inference Pipeline"
      subtitle="Training happens in a single linear pass O(N·d) counting priors and feature frequencies; inference sums log-tables."
      badge="ML Pipeline"
    >
      <svg viewBox="0 0 760 190" className="w-full min-w-[620px] h-auto bg-slate-900/70 rounded-xl border border-slate-800">
        <SvgDefs idPrefix="t6" />
        {stages.map((s, idx) => (
          <g key={s.step}>
            <rect x={s.x} y="48" width="132" height="84" rx="12" fill="#0f172a" stroke={s.col} strokeWidth="1.8" />
            <text x={s.x + 66} y="78" textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="bold">{s.step}</text>
            <text x={s.x + 66} y="102" textAnchor="middle" fill="#cbd5e1" fontSize="10" fontFamily="monospace">{s.detail}</text>
            {idx < stages.length - 1 && (
              <line x1={s.x + 133} y1="90" x2={s.x + 146} y2="90" stroke="#22d3ee" strokeWidth="2" markerEnd="url(#t6-arrow-cyan)" />
            )}
          </g>
        ))}
        <text x="380" y="164" textAnchor="middle" fill="#94a3b8" fontSize="10" fontFamily="monospace">
          Training Phase (Stages 1–3) produces lookup tables → Prediction Phase (Stages 4–5) runs in O(d·K) microseconds
        </text>
      </svg>
    </DiagramFrame>
  );
}

function DiagramTextVector({ isSpamVariant = false }) {
  return (
    <DiagramFrame
      title={isSpamVariant ? "Visual Blueprint: Spam vs Ham Token Evidence Funnel" : "Visual Blueprint: Bag-of-Words Text Vectorization & Scoring"}
      subtitle={
        isSpamVariant
          ? "Spam-heavy tokens add positive log-odds while academic/ham tokens add negative log-odds toward the Spam/Ham threshold."
          : "Raw documents tokenize into sparse integer counts matched directly against class conditional probabilities P(w | Class)."
      }
      badge={isSpamVariant ? "Spam Log-Odds Funnel" : "Bag-of-Words NLP"}
    >
      <svg viewBox="0 0 760 205" className="w-full min-w-[600px] h-auto bg-slate-900/70 rounded-xl border border-slate-800">
        <SvgDefs idPrefix="t7" />
        <rect x="20" y="34" width="175" height="136" rx="12" fill="#0f172a" stroke="#6366f1" strokeWidth="1.5" />
        <text x="107" y="58" textAnchor="middle" fill="#a5b4fc" fontSize="11" fontWeight="bold">Incoming Text</text>
        <text x="107" y="86" textAnchor="middle" fill="#f8fafc" fontSize="11" fontFamily="monospace">&quot;free prize&quot;</text>
        <text x="107" y="106" textAnchor="middle" fill="#f8fafc" fontSize="11" fontFamily="monospace">&quot;python lecture&quot;</text>
        <text x="107" y="138" textAnchor="middle" fill="#94a3b8" fontSize="10">Lowercase + Tokenize</text>

        <line x1="196" y1="102" x2="232" y2="102" stroke="#22d3ee" strokeWidth="2" markerEnd="url(#t7-arrow-cyan)" />

        <rect x="236" y="34" width="235" height="136" rx="12" fill="#0f172a" stroke="#06b6d4" strokeWidth="1.5" />
        <text x="353" y="56" textAnchor="middle" fill="#67e8f9" fontSize="11" fontWeight="bold">Token Log-Odds Contributions</text>
        <line x1="353" y1="68" x2="353" y2="156" stroke="#475569" strokeWidth="1" />
        {/* Spam (+) bars right */}
        <rect x="353" y="75" width="90" height="14" rx="3" fill="#f43f5e" />
        <text x="347" y="86" textAnchor="end" fill="#fda4af" fontSize="10" fontFamily="monospace">prize (+2.3)</text>
        <rect x="353" y="96" width="68" height="14" rx="3" fill="#fb7185" />
        <text x="347" y="107" textAnchor="end" fill="#fecdd3" fontSize="10" fontFamily="monospace">free (+1.7)</text>
        {/* Ham (-) bar left */}
        <rect x="275" y="122" width="78" height="14" rx="3" fill="#10b981" />
        <text x="359" y="133" fill="#6ee7b7" fontSize="10" fontFamily="monospace">lecture (-2.1)</text>

        <line x1="472" y1="102" x2="508" y2="102" stroke="#22d3ee" strokeWidth="2" markerEnd="url(#t7-arrow-cyan)" />

        <rect x="512" y="42" width="226" height="120" rx="12" fill="#172554" stroke="#38bdf8" strokeWidth="1.7" />
        <text x="625" y="68" textAnchor="middle" fill="#38bdf8" fontSize="12" fontWeight="bold">Posterior Decision</text>
        <text x="625" y="94" textAnchor="middle" fill="#fda4af" fontSize="11" fontFamily="monospace">Σ Score = log(Prior) + Σ LO</text>
        <text x="625" y="119" textAnchor="middle" fill="#ffffff" fontSize="12" fontWeight="bold">Spam vs Ham argmax</text>
        <text x="625" y="142" textAnchor="middle" fill="#6ee7b7" fontSize="10" fontFamily="monospace">Laplace α=1 prevents log(0)</text>
      </svg>
    </DiagramFrame>
  );
}

function DiagramWorkedCalculation({ topicIndex }) {
  const isStudent = topicIndex === 11;
  const isNumerical = topicIndex === 12;
  const title = isStudent
    ? "Visual Blueprint: Student Distinction vs Merit Graphical Trace"
    : isNumerical
    ? "Visual Blueprint: Step-by-Step Numerical Calculation Workflow"
    : "Visual Blueprint: Weather Play Decision Factor Chain (Yes vs No)";

  return (
    <DiagramFrame
      title={title}
      subtitle="Multiply class prior by each independent feature likelihood, then normalize competing scores so they sum to 100%."
      badge="Worked Visual Trace"
    >
      <svg viewBox="0 0 760 205" className="w-full min-w-[600px] h-auto bg-slate-900/70 rounded-xl border border-slate-800">
        <SvgDefs idPrefix="t9" />
        <rect x="20" y="28" width="210" height="66" rx="10" fill="#064e3b" fillOpacity="0.55" stroke="#10b981" strokeWidth="1.5" />
        <text x="125" y="51" textAnchor="middle" fill="#6ee7b7" fontSize="11" fontWeight="bold">
          {isStudent ? "Class: Distinction (0.60)" : "Class: Play = Yes (9/14)"}
        </text>
        <text x="125" y="72" textAnchor="middle" fill="#e2e8f0" fontSize="10" fontFamily="monospace">
          × P(F1 | C1) × P(F2 | C1)
        </text>

        <rect x="20" y="112" width="210" height="66" rx="10" fill="#4c0519" fillOpacity="0.55" stroke="#f43f5e" strokeWidth="1.5" />
        <text x="125" y="135" textAnchor="middle" fill="#fda4af" fontSize="11" fontWeight="bold">
          {isStudent ? "Class: Merit (0.40)" : "Class: Play = No (5/14)"}
        </text>
        <text x="125" y="156" textAnchor="middle" fill="#e2e8f0" fontSize="10" fontFamily="monospace">
          × P(F1 | C0) × P(F2 | C0)
        </text>

        <line x1="230" y1="61" x2="285" y2="61" stroke="#34d399" strokeWidth="2" markerEnd="url(#t9-arrow-emerald)" />
        <line x1="230" y1="145" x2="285" y2="145" stroke="#fb7185" strokeWidth="2" markerEnd="url(#t9-arrow-rose)" />

        <rect x="290" y="34" width="210" height="138" rx="12" fill="#0f172a" stroke="#6366f1" strokeWidth="1.5" />
        <text x="395" y="58" textAnchor="middle" fill="#a5b4fc" fontSize="11" fontWeight="bold">Compare Relative Magnitude</text>
        <rect x="310" y="76" width="140" height="16" rx="4" fill="#10b981" />
        <text x="310" y="106" fill="#6ee7b7" fontSize="10" fontFamily="monospace">Unnormalized Score(C1)</text>
        <rect x="310" y="122" width="88" height="16" rx="4" fill="#f43f5e" />
        <text x="310" y="152" fill="#fda4af" fontSize="10" fontFamily="monospace">Unnormalized Score(C0)</text>

        <line x1="502" y1="103" x2="540" y2="103" stroke="#22d3ee" strokeWidth="2" markerEnd="url(#t9-arrow-cyan)" />

        <rect x="544" y="42" width="196" height="122" rx="12" fill="#172554" stroke="#38bdf8" strokeWidth="1.8" />
        <text x="642" y="72" textAnchor="middle" fill="#38bdf8" fontSize="12" fontWeight="bold">Normalized Posterior</text>
        <text x="642" y="96" textAnchor="middle" fill="#ffffff" fontSize="11" fontFamily="monospace">S1 / (S1 + S0)</text>
        <text x="642" y="122" textAnchor="middle" fill="#6ee7b7" fontSize="11" fontWeight="bold">Argmax Picks Winner</text>
        <text x="642" y="142" textAnchor="middle" fill="#94a3b8" fontSize="10">Check: P1 + P0 = 100%</text>
      </svg>
    </DiagramFrame>
  );
}

export default function NbConceptDiagram({ topicIndex }) {
  switch (topicIndex) {
    case 0:
      return <DiagramBayesTree />;
    case 1:
      return <DiagramConditionalVenn />;
    case 2:
      return <DiagramIndependenceDag />;
    case 3:
      return <DiagramPriorBalance />;
    case 4:
      return <DiagramLikelihoodCurves />;
    case 5:
      return <DiagramPosteriorFlow />;
    case 6:
      return <DiagramWorkflowPipeline />;
    case 7:
      return <DiagramTextVector isSpamVariant={false} />;
    case 8:
    case 10:
      return <DiagramTextVector isSpamVariant={true} />;
    case 9:
    case 11:
    case 12:
      return <DiagramWorkedCalculation topicIndex={topicIndex} />;
    default:
      return <DiagramBayesTree />;
  }
}
