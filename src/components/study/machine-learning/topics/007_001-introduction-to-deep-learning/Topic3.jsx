import React from "react";
import DlIntroTopicShell from "../../dl-intro/DlIntroTopicShell";
import labCode from "./topic3_files/representation_linear_probe_lab.py?raw";
import noteText from "./topic3_files/topic3_note.txt?raw";
import questions from "./topic3_files/topic3_questions.js";

const topicData = {
  "topicIndex": 3,
  "title": "Representation learning",
  "badgeCategory": "Core Superpower • Latent Embeddings, Geometry Folding & Depth Hierarchy",
  "heroSummary": "**Representation Learning** (`Bengio, Courville & Vincent 2013`) explains WHY Deep Learning works: instead of forcing classifiers directly over raw pixels or words, neural networks learn **compact, linearly separable latent coordinates (`Embeddings h`)**—composing raw inputs into edges, motifs, and pure concepts layer-by-layer!",
  "kpis": [
    {
      "label": "Goal Transform",
      "value": "x -> z (Disentangled)",
      "sub": "Turns tangled manifolds flat & linear!"
    },
    {
      "label": "Layer Hierarchy",
      "value": "Edges -> Parts -> Concept",
      "sub": "Increasing abstraction & invariance"
    },
    {
      "label": "Dense Embeddings",
      "value": "Semantically Metric",
      "sub": "King - Man + Woman ~ Queen"
    },
    {
      "label": "Final Payoff",
      "value": "Linear Head Suffices!",
      "sub": "Output layer = plain linear hyperplane!"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "Learning Better Coordinate Systems (`Where Straight Planes Suddenly Work!`)",
      "body": "Take ANY raw deep classifier (`ResNet, BERT, MLP`): chop off its final layer `W_out`. Everything below is a **Representation Learner `h = f_rep(x)`** translating messy raw sensory inputs into an intermediate vector (`Embedding h`). Remember our **SVM/Polynomial lesson**? Once `f_rep(x)` bends tangled geometry smoothly (`polar rings -> radius`, `pixels -> semantic traits`), the final output layer ONLY needs a trivial **straight linear hyperplane `W_out h + b`**!",
      "bulletPoints": [
        "**Early layers** preserve local geometric fidelity (`edges, corners, bigrams`).",
        "**Middle layers** build **invariance** (`ignoring lighting/shift noise while composing parts`).",
        "**Penultimate embedding `h_L`** turns wildly tangled classes **linearly separable**!"
      ]
    },
    {
      "tag": "WHY",
      "heading": "Why Manual Feature Engineering Couldn't Scale Across Unstructured Worlds",
      "body": "Writing a Python rule separating 'Golden Retriever' vs 'Wolf' in raw RGB pixels is virtually impossible (`fur color shifts at sunset, ears flop, camera pans!`). Rather than spending human decades crafting brittle rules (`SIFT, Gabor, MFCC`), **Representation Learning** discovers relevant factors of variation directly from gradient feedback—sharing reusable features across thousands of concepts!",
      "bulletPoints": [
        "**Distributed Representations**: `K` binary traits encode **`2^K`** distinct combinations exponentially compactly (`vs 1-hot lookup needing 2^K separate templates!` ).",
        "**Manifold Untangling hypothesis**: natural data lies on curved lower-D sheets wrapped inside high-D pixels; hidden layers unroll those sheets flat.",
        "Reusable across downstream tasks (**Transfer Learning & Fine-Tuning** work solely because learned representations transfer cleanly!)."
      ]
    },
    {
      "tag": "HOW",
      "heading": "Two Paths to Representations: Supervised vs. Self-Supervised (`Embeddings`)",
      "body": "Networks discover rich representations BOTH **(1) Supervised** (`training ResNet on 1000 classes naturally organizes visual shapes cleanly inside penultimate layer`), AND **(2) Unsupervised / Self-Supervised** (`Autoencoders compressing bottlenecks, Word2Vec predicting missing words, CLIP aligning image-text pairs in shared R^512 space`)!",
      "bulletPoints": [
        "**Word / Sentence Embeddings (`Word2Vec, BERT, E5`)**: place synonyms (`happy, joyful`) close via Cosine Similarity inside `R^768`.",
        "**Cosine Vector Arithmetic**: semantic offsets align parallel (`vec('Paris') - vec('France') + vec('Japan') ~ vec('Tokyo')`).",
        "**Bottleneck Compression (`Autoencoders`)**: forces network to strip noise & keep purely essential latent generative codes `z`."
      ]
    },
    {
      "tag": "WHEN",
      "heading": "Probing, Visualizing & Leveraging Learned Representations (`t-SNE / UMAP / Linear Probe`)",
      "body": "Never treat hidden representations as opaque black boxes: run **Linear Probing** (`freeze layer h, fit fast LogisticRegression -> measures linear separability!`) and project penultimate embeddings cleanly with **UMAP / t-SNE** to verify clusters separate sharply before trusting production heads!",
      "bulletPoints": [
        "High accuracy from a **Linear Probe on frozen `h_L`** proves the representation layer successfully untangled the manifold!",
        "Use learned embeddings (`pgvector / FAISS`) directly for **Semantic Search & RAG (`Retrieval-Augmented Generation`)**.",
        "Inspect **Nearest Neighbors in `h`-space** (`not raw pixel distance!`) to find truly similar images/documents."
      ]
    }
  ],
  "metaphors": [
    {
      "title": "Untangling Twisted Blue & Red Shoelaces (`Manifold Unrolling`)",
      "text": "Two twisted shoelaces tangled in 3D space (`impossible flat plane cut`) look hopeless in raw coordinates. **Representation layers** gently pull, stretch, and flatten the laces onto clean separated tracks so one flat paper sheet slices squarely between them!"
    },
    {
      "title": "Distributed Vocabulary vs. Giant Phonebook (`2^K` Combinatorics)",
      "text": "Storing separate pixel templates for `red truck, blue truck, red car, blue car` wastes `N * M` isolated slots (**local representation**). Learning independent trait axes **`[Vehicle_Type, Color]` (`distributed representation`)** represents `10` shapes x `10` colors cleanly inside just `20` traits covering `100` combinations!"
    }
  ],
  "comparisonTable": {
    "title": "Raw Inputs vs. Hand-Crafted Features vs. Deep Learned Representations",
    "headers": [
      "Property",
      "Raw Unstructured Input (`x`)",
      "Hand-Crafted (`TF-IDF / SIFT`)",
      "Deep Representation (`h_L = f(x)`)"
    ],
    "rows": [
      [
        "Metric Distance Meaning",
        "**Useless!** (Shifting photo 1px gives huge L2 diff)",
        "Measures fixed surface clues (`keyword count`)",
        "**True Semantic Closeness!** (`'dog' ~ 'puppy'`)"
      ],
      [
        "Linear Separability",
        "Severely non-linearly tangled",
        "Moderately separable (`fails complex context`)",
        "**Cleanly Linearly Separable (`final Linear layer!`)**"
      ],
      [
        "Cross-Task Reusability",
        "Raw data only",
        "Fixed heuristic tied to single format",
        "**High! Powers Transfer Learning & RAG search**"
      ],
      [
        "Dimensionality Form",
        "Ultra-sparse / massive grid (`1M pixels`)",
        "Huge sparse `50,000`-dim bags",
        "**Compact Dense Vector (`e.g. R^512 / R^1024`)**"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Representation Learning",
      "definition": "Learning coordinate transforms mapping raw complex observations into structured, linearly separable latent features.",
      "relevance": "Core reason Deep Learning defeats flat heuristics."
    },
    {
      "term": "Embedding (`Latent Vector h`)",
      "definition": "Compact dense continuous vector encoding semantic meaning so spatial angle/distance mirrors true similarity.",
      "relevance": "Powers LLMs, RAG search, & recommendations."
    },
    {
      "term": "Linear Probe",
      "definition": "Training strictly one Logistic/Linear classifier atop frozen intermediate hidden layer `h_l` to audit disentanglement.",
      "relevance": "Clean diagnostic confirming representation quality."
    },
    {
      "term": "Distributed Representation",
      "definition": "Encoding concepts across active combinations of multiple shared units (`capturing 2^K states cleanly`).",
      "relevance": "Exponential capacity gain over one-hot buckets."
    },
    {
      "term": "Manifold Hypothesis",
      "definition": "Assumption that real natural data (`faces, speech`) lives along thin curved low-dimensional sheets inside giant raw space.",
      "relevance": "Explains why compact bottleneck codes work!"
    },
    {
      "term": "Disentanglement",
      "definition": "Separating independent underlying generative causes (`pose, lighting, identity`) onto distinct latent axes.",
      "relevance": "Improves zero-shot generalization & editing."
    }
  ],
  "studioMode": "hierarchy",
  "formulas": [
    {
      "name": "Representation + Linear Classifier Decomposition",
      "equation": "P(y | x) = Softmax( W_out * h_L(x) + b_out ),     where   h_L(x) = f_L(... phi(W_1 x + b_1) ...)",
      "note": "Notice EVERY deep classifier literally ends with a **Linear Logistic/Softmax layer** sitting directly atop learned representation `h_L(x)`!"
    },
    {
      "name": "Cosine Semantic Similarity Inside Embedding Space `R^D`",
      "equation": "sim(x_A, x_B) = ( h(x_A)^T h(x_B) ) / ( ||h(x_A)||_2 * ||h(x_B)||_2 )   in [-1, +1]",
      "note": "Used globally inside vector databases (`FAISS, Pinecone, pgvector`) across deep sentence/image embeddings!"
    }
  ],
  "caseStudies": [
    {
      "domain": "Semantic Vector Search vs. Exact Keyword Failure (`RAG Systems`)",
      "title": "Why Dense Deep Text Embeddings Match Meaning Across Different Words",
      "detail": "User queries `'car won't start in freezing winter'` while KB help article is titled `'Cold weather automotive battery troubleshooting'`. Classical TF-IDF scores **ZERO shared words (`0.00` similarity!)**; a `384`-dim Deep Transformer representation maps both into **`0.86` cosine alignment** immediately!",
      "outcome": "Unlocked modern conversational search & zero-overlap semantic retrieval."
    },
    {
      "domain": "Linear Probing Across Layers `0 -> 1 -> 2` (`Verified in Topic 3 Lab!`)",
      "title": "Watching Nested Circles Untangle Progressively Inside Hidden Space",
      "detail": "On two heavily interleaved concentric circles (`impossible linearly at Layer 0 -> ~50% Linear Probe`), training a tiny 2-hidden-layer ReLU net pushes Layer 1 Linear Probe to `~96%` and **Layer 2 Linear Probe cleanly to `100.0%`**—proving visually & numerically that **Depth converts curved manifolds into straight linear half-spaces**!",
      "outcome": "Measured exact linear separability climb `~52% -> 100%` layer by layer!"
    }
  ],
  "pitfalls": [
    "Measuring **raw Euclidean distance directly on pixels** (`cat` shifted 2 pixels right has massive pixel L2 diff against exact same `cat`!) instead of embedding distance.",
    "Thinking hidden layers learn pure **human-named explicit formulas (`x^2`)** reliably (`they learn superposed distributed combos—check Linear Probe or UMAP instead!`).",
    "Using unnormalized **L2 dot products blindly across varying embedding lengths** (`prefer Cosine Normalization when comparing text retrieval lengths`)."
  ],
  "bestPractices": [
    "Run **Linear Probing** (`LogisticRegression` over extracted layer `h_l`) to verify whether layers genuinely improved linear separability!",
    "Normalize dense embeddings (`L2-norm = 1`) cleanly before indexing into RAG semantic search stores.",
    "Inspect **UMAP / t-SNE plots** color-coded by ground truth to spot overlapping outlier classes inside `h_L` cleanly."
  ],
  "hintPrompt": "Suppose an image classifier has **10 layers (`Layers 1..9` -> `Final Layer 10 Linear Softmax`)**. If you freeze **`Layers 1..9`** and test how well a pure **`LogisticRegression`** predicts labels strictly from **`h_0` (raw pixels)** vs **`h_5` (mid-level)** vs **`h_9` (deepest embedding)**, what trend MUST accuracy follow if Representation Learning worked cleanly?",
  "diagnosticQuestions": [
    {
      "id": "dl3_q1",
      "scenario": "Why does the VERY LAST layer of almost every deep classifier (`CNN, ResNet, Transformer`) work successfully using strictly a simple LINEAR Softmax matrix `W_out * h_L`?",
      "options": [
        {
          "label": "A",
          "text": "Preceding hidden layers progressively transformed tangled raw inputs into a linearly separable embedding space `h_L`!"
        },
        {
          "label": "B",
          "text": "Softmax turns linear hyperplanes into infinite-D RBF kernels automatically"
        },
        {
          "label": "C",
          "text": "Final layers drop 99% of inputs randomly"
        },
        {
          "label": "D",
          "text": "Linear Softmax fits concentric rings directly in raw pixels too"
        }
      ],
      "correct": "A",
      "explanation": "Deep representation learning bends/unfolds raw curved manifolds until classes align cleanly across simple flat hyperplanes in final hidden space h_L."
    },
    {
      "id": "dl3_q2",
      "scenario": "What key limitation of classical Bag-of-Words / One-Hot representations do Distributed Dense Embeddings solve cleanly?",
      "options": [
        {
          "label": "A",
          "text": "Dense vectors encode semantic relationships so synonyms sit close together (`e.g. 'physician' ~ 'doctor'`), avoiding zero-overlap keyword blindness"
        },
        {
          "label": "B",
          "text": "Dense vectors store purely discrete binary integers {0, 1}"
        },
        {
          "label": "C",
          "text": "One-hot encodings take vastly less RAM than 300-dim embeddings"
        },
        {
          "label": "D",
          "text": "Distributed representations forbid cosine similarity"
        }
      ],
      "correct": "A",
      "explanation": "One-hot/TF-IDF spaces keep different words strictly orthogonal (0 dot product), whereas dense learned embeddings map shared context into smooth vector proximity."
    }
  ],
  "labFileName": "representation_linear_probe_lab.py",
  "teacherNote": "Our **`Topic 3 Lab` (`representation_linear_probe_lab.py`)** directly runs **Linear Probes at Depth 0 (`Raw ~52%`), Hidden Layer 1, and Hidden Layer 2 (`>= 96%`)** on two concentric circles! Watching a weak linear classifier jump from 50% -> 100% purely by changing WHICH layer representation `h_l` it sees makes Representation Learning crystal clear."
};

export default function Topic3() {
  return (
    <DlIntroTopicShell
      {...topicData}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
