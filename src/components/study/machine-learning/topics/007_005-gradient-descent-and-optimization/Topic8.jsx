import React from "react";
import GradOptTopicShell from "../../gradient-descent/GradOptTopicShell";
import labCode from "./topic8_files/stochastic_gd_unbiased_decay_shuffle_lab.py?raw";
import noteText from "./topic8_files/topic8_notes.txt?raw";
import questions from "./topic8_files/topic8_faqs.json";

const TOPIC_DATA = {
  "topicIndex": 8,
  "title": "Stochastic gradient descent",
  "badgeCategory": "Single-Sample Online Learning • Fast Immediate Steps, High Variance & LR Decay",
  "heroSummary": "**Stochastic Gradient Descent (`SGD`, `B = 1`)** turns waiting upside down: instead of scanning 1,000,000 examples first, it picks **1 single shuffled example `(x^(i), y^(i))`**, computes an **unbiased noisy gradient estimate `E[g_i] = grad J(w)`**, and **updates weights IMMEDIATELY—executing `N` parameter updates inside EVERY epoch!**",
  "kpis": [
    {
      "label": "Sample Batch Size",
      "value": "B = 1 Example",
      "sub": "O(P) constant memory & time per step!"
    },
    {
      "label": "Expected Direction",
      "value": "E[g_i] = grad J(w)",
      "sub": "Noisy individually, UNBIASED in expectation!"
    },
    {
      "label": "Updates per Epoch",
      "value": "N Full Updates!",
      "sub": "Blazing early convergence on massive datasets"
    },
    {
      "label": "Limiting Behavior",
      "value": "Hovers in Noise Ball",
      "sub": "Needs LR decay eta_t -> 0 to hit exact w*"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "Updating Parameters Immediately After Inspecting Just One Random Data Point",
      "body": "True **Stochastic Gradient Descent (`B = 1`)** draws one training example `(x^(i), y^(i))` (`via random per-epoch shuffle!`), evaluates **single-sample gradient `g_i = grad L(w; x^(i), y^(i))`**, and executes `w <- w - eta * g_i` RIGHT AWAY! Although any single point gradient `g_i` swings wildly around true slope (`high variance`), averaging uniformly over `i in {1..N}` proves **mathematically unbiased: `E_i[g_i] == grad J(w)`**!",
      "bulletPoints": [
        "Requires **`O(P)` memory (`holds 1 row at a time!`)**—trainable seamlessly on infinite real-time web streams!",
        "Noise acts like thermal vibration (**escapes sharp local pockets & saddle plateaus effortlessly!**)."
      ]
    },
    {
      "tag": "WHY",
      "heading": "Why Random Per-Epoch Shuffling Is Strictly Mandatory in SGD",
      "body": "Suppose your classification dataset sits **sorted (`first 500 rows Class 0, next 500 rows Class 1`)**! Running `B = 1` SGD without shuffling pushes `w` monotonically toward pure Class 0 for 500 consecutive updates, then violently rips `w` backward across rows 501–1000 (`catastrophic forgetting!`). **Shuffling rows randomly at the start of every Epoch** preserves unbiased stochastic expectation!",
      "bulletPoints": [
        "**Variance Floor (`Noise Ball`)**: with constant `eta`, SGD NEVER stops at exact `w*`—even at `w*`, individual points have nonzero gradient `g_i != 0`, making `w` jitter inside radius `O(eta * sigma)`!",
        "**Robbins-Monro Decay (`sum eta_t = inf, sum eta_t^2 < inf`, e.g., `eta_t = c / sqrt(t)` or `c / (t + t0)`)** crushes noise ball to **exact zero**!"
      ]
    },
    {
      "tag": "HOW",
      "heading": "Why `B = 1` Hurts Modern GPU Speed (`Low Vectorization`) Compared to `B = 64`",
      "body": "Mathematically, `B = 1` takes `N` updates per epoch—why do deep learning engineers almost always prefer Mini-Batch (`B = 32..256`) over literal `B = 1`? Because **GPUs / AVX CPU matrix multipliers sit 98% idle processing single vectors `(1, D)`**, burning Python/kernel launch overhead per row instead of pipelining `(B, D)` GEMM matrix multiplications!",
      "bulletPoints": [
        "`B = 1` shines inside **single-row online edge loops (`click-through prediction, streaming finance`)** in compiled C++/Cython.",
        "With **Momentum (`v <- 0.9*v + g_i`)**, adjacent single-sample spikes partially average out over time!"
      ]
    },
    {
      "tag": "WHEN",
      "heading": "Choosing True `B = 1` SGD vs. Mini-Batch vs. Robbins-Monro Decay",
      "body": "Deploy pure `B = 1` online SGD (`often Vowpal Wabbit / sklearn SGDClassifier partial_fit`) when **rows arrive live one-by-one (`online learning, click streams`)** or **N >> RAM** on CPU sparse text data (`TF-IDF`). Always combine constant-rate SGD exploration with **Step / Cosine / `1/t` Learning Rate Decay** toward the end of training!",
      "bulletPoints": [
        "Do NOT expect SGD's training loss to decrease on every single step—track **Epoch-averaged moving loss** instead!",
        "Notice that noisy `SGD` updates inherently act like implicit regularizers favoring **wide flat generalizing minima**."
      ]
    }
  ],
  "metaphors": [
    {
      "title": "Asking 1 Random Passerby for Directions Every Step (`High Jitter, Fast Progress!`)",
      "text": "Each pedestrian might point `20 deg` left or right (`variance`), yet overall consensus (`E[g_i] = grad J`) walks you straight downhill toward town square **1,000x faster** than polling a million citizens before taking step 1!"
    },
    {
      "title": "Buzzing Fly Hovering Around a Honey Jar (`Noise Ball Under Constant eta`)",
      "text": "Even sitting right inside the honey jar (`exact w*`), single outliers still kick weights by `eta * g_i`—shrinking step size `eta_t -> 0` calmly quiets buzzing onto exact center!"
    }
  ],
  "comparisonTable": {
    "title": "Pure Stochastic Gradient Descent (`B = 1`) Profile",
    "headers": [
      "Property",
      "True `B = 1` SGD Behavior",
      "Practical Consequence"
    ],
    "rows": [
      [
        "**Gradient Estimator**",
        "`g_i` on single sample `i`",
        "`E[g_i] = grad J` (Unbiased), High Variance"
      ],
      [
        "**Updates per Epoch**",
        "`N` updates (`1` per sample!)",
        "Immediate massive loss drop within Epoch 1!"
      ],
      [
        "**Hardware Vectorization**",
        "Poor (`matrix-vector`, kernel overhead)",
        "Often slower wall-clock than Mini-Batch `B=64` on GPU"
      ],
      [
        "**Shuffling Requirement**",
        "**Mandatory every epoch!**",
        "Sorted labels cause violent oscillation cycles"
      ],
      [
        "**Convergence w/ Fixed `eta`**",
        "Hovers in `O(eta)` ball around `w*`",
        "Pair with **LR Decay `eta_t -> 0`** for exact fit!"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Stochastic Gradient Descent (SGD)",
      "definition": "Optimization updating parameters after computing gradient on a single randomly drawn example (B = 1).",
      "relevance": "Delivers N updates per epoch and O(P) memory."
    },
    {
      "term": "Unbiased Estimator",
      "definition": "Random gradient g_i whose expected value across uniform sample selection equals true exact batch gradient E[g_i] = grad J.",
      "relevance": "Guarantees average motion moves downhill despite single-step noise."
    },
    {
      "term": "Noise Ball / Variance Floor",
      "definition": "Persistent steady-state oscillation radius around w* when running noisy SGD with constant step size eta.",
      "relevance": "Shrinks only when learning rate eta decays toward 0."
    },
    {
      "term": "Robbins-Monro Conditions",
      "definition": "Schedule requirements sum(eta_t) = infinity and sum(eta_t^2) < infinity ensuring SGD reaches exact w*.",
      "relevance": "Theoretical foundation behind decaying schedules like eta_t = eta_0 / (1 + k*t)."
    }
  ],
  "studioMode": "batches",
  "formulas": [
    {
      "name": "Unbiased Single-Sample Gradient & Robbins-Monro Decay",
      "equation": "w^(t+1) = w^(t) - eta_t * grad_w L(w^(t); x^(i_t), y^(i_t))     where     E_{i_t}[g_{i_t}] == grad_w J(w^(t))",
      "note": "Classic convergent schedule: `eta_t = eta_0 / (1 + alpha * t)` satisfies `sum eta_t = inf` & `sum eta_t^2 < inf`!"
    }
  ],
  "caseStudies": [
    {
      "domain": "Comparing Constant `eta` Variance Ball vs. Robbins-Monro Decaying `eta_t` on Noisy Linear Data",
      "title": "Watching Fixed-`eta` SGD Bounce Around `w*` While Decaying `eta_t` Locks In Smoothly!",
      "detail": "Even initialized near true solution on noisy `(x, y)` data (`sigma_eps = 0.5`), **constant `eta = 0.08` SGD** leaves final `||w - w_ols|| ~ 0.12` forever because single noisy outliers push weights away every step! Decaying `eta_t = 0.15 / (1 + 0.01*t)` shrinks variance ball cleanly by **`5x+`**!",
      "outcome": "Proves why SGD requires LR Decay schedules to settle cleanly onto optima."
    }
  ],
  "pitfalls": [
    "Forgetting to **randomly shuffle samples** before sequential SGD epochs (`catastrophic oscillations on ordered classes!`).",
    "Evaluating **single-step SGD loss** (`noisy spikes are completely normal—monitor moving averages or Epoch summaries!`).",
    "Leaving **`eta` constant forever** and wondering why training loss stops shrinking below its variance floor."
  ],
  "bestPractices": [
    "Shuffle dataset indices cleanly (`rng.permutation(N)`) at the start of EVERY SGD epoch.",
    "Schedule Learning Rate Decay (`Step / Cosine / 1/(1+kt)`) so weights settle accurately inside `w*`.",
    "Use `SGDClassifier` / `partial_fit` cleanly for massive sparse text streaming, switching to Mini-Batch on GPUs."
  ],
  "hintPrompt": "Even when weights stand **EXACTLY at global minimum `w = w*`** on noisy data `(y = 2x + noise)`, why does a single-sample `B = 1` SGD step STILL kick `w` away from `w*` if `eta` remains fixed > 0?",
  "diagnosticQuestions": [
    {
      "id": "gd8_q1",
      "scenario": "With constant learning rate eta = 0.05 on noisy data, why does B = 1 SGD continue bouncing around optimal w* even after many epochs?",
      "options": [
        {
          "label": "A",
          "text": "Because individual sample gradients g_i at w* are non-zero due to sample noise, so -eta * g_i pushes w away every single step until eta decays toward 0!"
        },
        {
          "label": "B",
          "text": "Because SGD gradients are mathematically biased away from true grad J"
        },
        {
          "label": "C",
          "text": "Because NumPy lacks double precision"
        },
        {
          "label": "D",
          "text": "Because shuffling breaks convexity"
        }
      ],
      "correct": "A",
      "explanation": "Expectation E[g_i(w*)] = 0, but individual g_i(w*) != 0! Fixed eta causes random wandering inside variance radius O(eta * sigma)."
    },
    {
      "id": "gd8_q2",
      "scenario": "Which single-word bug ruins B = 1 SGD when all Class-0 rows come first and all Class-1 rows come second?",
      "options": [
        {
          "label": "A",
          "text": "Standardizing features"
        },
        {
          "label": "B",
          "text": "Omitting random shuffling at the start of each epoch"
        },
        {
          "label": "C",
          "text": "Using bias parameter b"
        },
        {
          "label": "D",
          "text": "Using Cross-Entropy instead of Hinge"
        }
      ],
      "correct": "B",
      "explanation": "Unshuffled sorted classes violate i.i.d. uniform sampling expectation and swing predictions wildly back and forth."
    }
  ],
  "teacherNote": "Prove THREE SGD properties numerically in `Topic 8 Lab`: **(1) Exact Unbiased Expectation `mean(g_i) == grad J`**, **(2) Constant-`eta` Variance Ball Hover vs Decaying `eta_t` Settling**, and **(3) Sorted-Data Shuffle Cure**!"
};

export default function Topic8() {
  return (
    <GradOptTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      labFileName="stochastic_gd_unbiased_decay_shuffle_lab.py"
      noteText={noteText}
      questions={questions}
    />
  );
}
