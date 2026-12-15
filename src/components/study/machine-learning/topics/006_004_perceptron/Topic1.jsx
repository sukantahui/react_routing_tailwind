import React from "react";
import PerceptronTopicShell from "../../perceptron/PerceptronTopicShell";
import labCode from "./topic1_files/artificial_neuron_lab.py?raw";
import noteText from "./topic1_files/topic1_note.txt?raw";
import questions from "./topic1_files/topic1_questions.js";

const topicData = {
  "topicIndex": 1,
  "title": "Artificial neuron",
  "badgeCategory": "Architecture • Biological Soma, Dendrite/Axon Mapping & Computational Anatomy",
  "heroSummary": "An **Artificial Neuron (Node / Unit)** abstracts a biological nerve cell mathematically: **Dendrites** map to weighted inputs `w_i * x_i`, **Cell Soma** integrates total synaptic current `z = sum(w_i x_i) + b`, and the **Axon Hillock** fires an action spike through non-linear activation `φ(z)`.",
  "kpis": [
    {
      "label": "Stage 1",
      "value": "Dendrite Weights",
      "sub": "Synaptic strength w_i · x_i"
    },
    {
      "label": "Stage 2",
      "value": "Soma Summation",
      "sub": "Net potential z = Σ + b"
    },
    {
      "label": "Stage 3",
      "value": "Axon Trigger",
      "sub": "Activation filter φ(z)"
    },
    {
      "label": "Historical Root",
      "value": "1943 → Today",
      "sub": "M-P → Perceptron → ReLU"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "Anatomy of One Artificial Neuron",
      "body": "Every artificial neuron consists of **four computational components**: (1) an input vector `x = [x_1, ..., x_d]`, (2) synaptic **weights** `w = [w_1, ..., w_d]` plus threshold/offset **bias `b`**, (3) a **linear combiner (net sum)** `z = sum(w_i x_i) + b`, and (4) an **activation function** `a = φ(z)` producing outgoing signal.",
      "bulletPoints": [
        "Excitatory synapses carry `w_i > 0` (`encourage firing`).",
        "Inhibitory synapses carry `w_i < 0` (`suppress firing`).",
        "Activation `φ(z)` introduces non-linearity essential for layered learning."
      ]
    },
    {
      "tag": "WHY",
      "heading": "Why Linear Summation + Non-Linear Firing Beats Pure Linear Algebra",
      "body": "Without activation `φ(z)`, stacking 50 matrix multiplications (`W_50 ... W_1 x`) mathematically collapses into ONE single linear matrix multiplication `W_eff x`! Adding even simple step or ReLU thresholds lets stacked artificial neurons build hierarchical features (`edges -> shapes -> faces`).",
      "bulletPoints": [
        "Pure linear stack collapses depth into a single matrix.",
        "Step / ReLU / Sigmoid breaks linearity cleanly after every soma sum.",
        "Turns weighted votes into reusable modular pattern detectors."
      ]
    },
    {
      "tag": "HOW",
      "heading": "Biological Neuron vs. Artificial Neuron Exact Mapping",
      "body": "In biology, thousands of neighboring neurons fire spike-frequency bursts across synaptic clefts whose chemical neurotransmitter gain corresponds to **`w_i`**. When integrated membrane voltage at the **soma / axon hillock** exceeds `-55 mV` threshold, an **all-or-nothing spike** travels down the axon.",
      "bulletPoints": [
        "Dendrites = incoming input lines `x_i`; Synapses = plastic scalar gains `w_i`.",
        "Cell Body (Soma) = weighted summation junction `Σ` + bias `b`.",
        "Axon Hillock + Outgoing Axon = step/activation output `a = φ(z)`."
      ]
    },
    {
      "tag": "WHEN",
      "heading": "When Biological Metaphors Break Down in Engineering",
      "body": "Never confuse mathematical abstraction with neuroscience reality! Real neurons encode information in **spike timing, pulse trains, refractory periods, and local Hebbian chemistry**—NOT synchronous floating-point matrix dot products and global chain-rule backpropagation.",
      "bulletPoints": [
        "Artificial neurons use synchronous continuous floats (`not real action potentials`).",
        "Backpropagation requires symmetric weight transport biology lacks (`weight transport problem`).",
        "Use the biological analogy for intuition, linear algebra + calculus for engineering!"
      ]
    }
  ],
  "metaphors": [
    {
      "title": "Thermostat with Excitatory & Inhibitory Vents",
      "text": "Hot sunlit window (`+w1`), icy draft (`-w2`), and comfort dial (`bias b`) combine cleanly at the thermostat coil (`z`); once crossing `0`, the furnace relay clicks ON (`1`) or stays OFF (`0`)."
    },
    {
      "title": "Biological Soma Voltage Bucket",
      "text": "Incoming ions trickle into a leaky voltage bucket at rates set by synapse widths `w_i`. Hitting the rim height `-b` triggers a lightning pulse down the axon!"
    }
  ],
  "comparisonTable": {
    "title": "Biological Neuron Components vs. Artificial Neural Components",
    "headers": [
      "Biological Structure",
      "Biological Role",
      "Artificial Counterpart",
      "Mathematical Expression"
    ],
    "rows": [
      [
        "Dendrites",
        "Receive chemical signals from upstream cells",
        "Input features",
        "`x = [x_1, x_2, ..., x_d]`"
      ],
      [
        "Synapses",
        "Amplify or dampen incoming signal strength",
        "Learnable weights",
        "`w = [w_1, w_2, ..., w_d]` (`+/-`)"
      ],
      [
        "Firing Threshold (`-55mV`)",
        "Baseline resistance before depolarization fires",
        "Bias parameter",
        "`b` (`shifts z left/right`)"
      ],
      [
        "Cell Body (Soma)",
        "Integrates net excitatory & inhibitory inputs",
        "Linear dot-product sum",
        "`z = sum(w_i * x_i) + b`"
      ],
      [
        "Axon Hillock & Axon",
        "All-or-nothing spike trigger & propagation",
        "Activation output",
        "`a = φ(z)`"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Soma Integration",
      "definition": "Computing affine pre-activation sum `z = w^T x + b`.",
      "relevance": "First half of every neural node."
    },
    {
      "term": "Excitatory Weight",
      "definition": "Positive connection `w_i > 0` pushing `z` upward when `x_i > 0`.",
      "relevance": "Supports class 1 firing."
    },
    {
      "term": "Inhibitory Weight",
      "definition": "Negative connection `w_i < 0` suppressing `z` downward when `x_i > 0`.",
      "relevance": "Vetoes false positives cleanly."
    },
    {
      "term": "Activation Function (`φ`)",
      "definition": "Element-wise scalar mapping transforming net potential `z` to node output `a`.",
      "relevance": "Enables non-linear composition."
    },
    {
      "term": "McCulloch-Pitts (MCP)",
      "definition": "1943 fixed-threshold boolean neuron (`no learning algorithm`).",
      "relevance": "Precursor to Perceptron."
    },
    {
      "term": "Synaptic Plasticity",
      "definition": "Adjustment of weight strength `w_i` in response to experience/errors.",
      "relevance": "Biological analog of training."
    }
  ],
  "studioMode": "gate",
  "formulas": [
    {
      "name": "General Artificial Neuron Computation",
      "equation": "a = phi( sum_{i=1}^d w_i * x_i + b ) = phi( w^T x + b )",
      "note": "Swap `phi` between Step (`Perceptron`), Sigmoid (`LogReg`), or ReLU (`Deep Nets`) while keeping `w^T x + b` fixed!"
    },
    {
      "name": "Excitatory vs. Inhibitory Sensitivity",
      "equation": "dz / dx_i = w_i   (positive -> pushes output UP; negative -> vetoes output)",
      "note": "Zero weight (`w_i = 0`) makes the neuron completely blind to input `x_i`."
    }
  ],
  "caseStudies": [
    {
      "domain": "Medical Triage Alert Neuron",
      "title": "Combining Fever (+), Low O2 (+), & Healthy Vaccination (-)",
      "detail": "Fever `+1.2` and hypoxia `+2.5` act as excitatory drivers while prior stabilization `-0.8` acts as an inhibitory moderator around baseline bias `-2.0`.",
      "outcome": "Transparent single-neuron risk scoring where weight signs carry direct clinical meaning."
    },
    {
      "domain": "Inhibitory Logic (`x1 AND NOT x2`)",
      "title": "One Veto Input Overrides Active Excitatory Signals",
      "detail": "Setting `w = [+1.0, -2.0], b = -0.5` ensures whenever inhibitory pin `x2 = 1`, `z` drops `-1.5` (`impossible to fire even when x1 = 1!`).",
      "outcome": "Veto weights prevent unsafe firing when critical inhibit flags activate."
    }
  ],
  "pitfalls": [
    "Thinking every artificial neuron MUST use a hard step function (`modern hidden neurons use ReLU/GELU/Tanh`).",
    "Forgetting that `w_i = 0` effectively prunes/disconnects input feature `x_i` completely.",
    "Assuming biological brains learn with literal PyTorch chain-rule backpropagation (`still an open neuroscience question`)."
  ],
  "bestPractices": [
    "Always decompose any complex neural architecture back into `Affine Linear Sum (z = Wx + b)` followed by `Pointwise Non-linearity φ(z)`.",
    "Inspect learned feature weights `w_i` directly in shallow neurons (`positive = pro-class-1, negative = anti-class-1, ~0 = irrelevant`).",
    "Match activation `φ` to your loss and task (`Step -> Perceptron rule`, `Sigmoid -> Cross-Entropy`, `ReLU -> Hidden MLP`)."
  ],
  "hintPrompt": "If input `x2` must act as a strict EMERGENCY STOP (`output MUST be 0 whenever x2 = 1, even if x1 = 1`), what sign and rough magnitude must weight `w2` have?",
  "diagnosticQuestions": [
    {
      "id": "perc1_q1",
      "scenario": "If you stack 5 artificial neural layers WITHOUT any non-linear activation (`φ(z) = z` identity everywhere), what function can the deep 5-layer stack compute?",
      "options": [
        {
          "label": "A",
          "text": "Only a single equivalent linear transformation `W_eff x + b_eff`"
        },
        {
          "label": "B",
          "text": "Arbitrary curved rings and XOR manifolds"
        },
        {
          "label": "C",
          "text": "Strictly binary outputs `{0, 1}`"
        },
        {
          "label": "D",
          "text": "Polynomial degree 5 splines automatically"
        }
      ],
      "correct": "A",
      "explanation": "Products of linear matrices remain a single linear matrix—non-linearity is what gives depth expressive power!"
    },
    {
      "id": "perc1_q2",
      "scenario": "Which biological neuron element maps directly to learnable scalar weight `w_i`?",
      "options": [
        {
          "label": "A",
          "text": "Synaptic strength / gain"
        },
        {
          "label": "B",
          "text": "Nucleus DNA transcription"
        },
        {
          "label": "C",
          "text": "Myelin sheath color"
        },
        {
          "label": "D",
          "text": "Outgoing axon spike speed"
        }
      ],
      "correct": "A",
      "explanation": "Synapses control how strongly each upstream signal excites or inhibits the receiving soma."
    }
  ],
  "labFileName": "artificial_neuron_lab.py",
  "teacherNote": "Keep the two-step blueprint crystal clear in memory: **(1) Linear Weighted Sum `z = w·x + b`** + **(2) Activation `a = φ(z)`**. From 1957 Perceptrons to GPT-scale Transformers, every single neuron executes those exact two steps!"
};

export default function Topic1() {
  return (
    <PerceptronTopicShell
      {...topicData}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
