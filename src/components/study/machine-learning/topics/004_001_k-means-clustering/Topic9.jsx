import React from "react";
import KmeansTopicShell from "../../kmeans/KmeansTopicShell";
import labCode from "./topic9_files/iteration_and_convergence_lab.py?raw";
import noteText from "./topic9_files/topic9_note.txt?raw";
import questions from "./topic9_files/topic9_questions.js";

const TOPIC_DATA = {
  "topicIndex": 9,
  "title": "Iteration and convergence",
  "badgeCategory": "Dynamics • Monotonic WCSS Descent, Local Optima & Stopping Criteria",
  "heroSummary": "K-Means converges remarkably quickly—often settling within 5 to 25 iterations because both the Assignment step and Update step drive WCSS strictly downhill across finitely many partitions, stopping cleanly once cluster assignments stabilize or centroid shift falls below `tol`.",
  "kpis": [
    {
      "label": "Typical Iterations",
      "value": "5 – 25 Loops",
      "sub": "Rarely hits max_iter=300"
    },
    {
      "label": "Descent Proof",
      "value": "WCSS_{t+1} ≤ WCSS_t",
      "sub": "Strictly non-increasing"
    },
    {
      "label": "Optimum Reached",
      "value": "Local Stationary Min",
      "sub": "Depends on initial seeds"
    },
    {
      "label": "Stop Triggers",
      "value": "ΔLabels==0 OR Δμ<tol",
      "sub": "Or safety cap max_iter"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Happens Across Iterations Until Convergence?",
      "body": "Starting from initial centroids (`Iter 0`), each full iteration executes Assign -> Update, progressively untangling mixed borders, sliding centroids into natural high-density peaks, and shrinking WCSS rapidly at first (`-60%`, `-20%`, `-2%`, `0%`) until assignments stop flipping."
    },
    {
      "heading": "Why Is K-Means Guaranteed to Terminate Rather Than Cycling Forever?",
      "body": "With `N` finite points and `K` clusters, only finitely many distinct partitions exist (`< K^N`). Whenever a step changes assignments or updates means, total WCSS drops strictly (`WCSS_new < WCSS_old`), making revisiting any earlier partition mathematically impossible—so K-Means MUST terminate!"
    },
    {
      "heading": "How Do Sklearn's Stopping Rules Work (`tol` vs `max_iter`)?",
      "body": "Sklearn terminates cleanly when EITHER the Frobenius squared movement of centroids falls below `tol` (`default 1e-4`, variance-scaled) OR total loops reach `max_iter` (`default 300`). Inspect `model.n_iter_` afterward!"
    },
    {
      "heading": "When Can K-Means Still Get Stuck Despite Converging Fast?",
      "body": "Fast convergence (`n_iter_ = 4`) does NOT prove global perfection! Poor seeds frequently converge super fast into a **sub-optimal local minimum** (`WCSS = 48` instead of `18`), which `init='k-means++'` + `n_init=10` resolves cleanly!"
    }
  ],
  "metaphors": [
    {
      "icon": "🏔️",
      "title": "Rolling Marble Settling Inside Closest Basin",
      "text": "Drop a marble on bumpy hills (`random seed`): it rolls smoothly downhill (`WCSS drops every step!`) and stops fast (`converges!`), landing at the bottom of *a* basin—though maybe not the deepest valley globally without `n_init=10` drops!"
    },
    {
      "icon": "🛑",
      "title": "Three Red Lights Stopping the Loop",
      "text": "Stop immediately when: (1) zero points switched teams, (2) centroid drift `< tol` (`microscopic`), OR (3) `max_iter` safety cap reached!"
    },
    {
      "icon": "📉",
      "title": "Steep Drop Early, Flat Plateau at End",
      "text": "80–90% of WCSS improvement happens inside Iterations 1–3; final iterations tidy up 1 or 2 boundary border points."
    }
  ],
  "comparisonTable": {
    "headers": [
      "Stopping Event",
      "Exact Trigger Condition",
      "What Happened Physically",
      "Good or Warning?"
    ],
    "rows": [
      [
        "Zero Assignment Flips",
        "`labels_new == labels_old`",
        "Centroids sit at exact Voronoi fixed points",
        "Clean Exact Equilibrium!"
      ],
      [
        "Below Tolerance (`tol`)",
        "`Σ ||μ_new − μ_old||² < tol`",
        "Microscopic sub-1e-4 jitter remains",
        "Clean Practical Convergence!"
      ],
      [
        "Hit `max_iter` Cap (`300`)",
        "`n_iter_ == max_iter`",
        "Oscillating or ultra-flat noisy overlap",
        "Check scaling / K / raise `max_iter`!"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Monotonic Descent",
      "definition": "`WCSS(t+1) <= WCSS(t)` at every single step without exception.",
      "relevance": "Guarantees finite termination and lets you spot buggy code instantly if WCSS rises!"
    },
    {
      "term": "Local Minimum Trap",
      "definition": "Equilibrium partition where no single assign/update step helps locally, yet better global partitions exist.",
      "relevance": "Solved cleanly via `K-Means++` + `n_init=10`."
    },
    {
      "term": "Tolerance (`tol=1e-4`)",
      "definition": "Relative convergence threshold halting iterations when centroid shifts become negligible.",
      "relevance": "Speeds large continuous datasets cleanly."
    },
    {
      "term": "`n_iter_` Diagnostic",
      "definition": "Post-fit integer attribute counting how many loops ran before stopping.",
      "relevance": "Instant convergence audit."
    }
  ],
  "studioMode": "stepper",
  "formulas": [
    {
      "name": "Exact Energy Chain",
      "equation": "J_0  ≥  J_{1, assign}  ≥  J_{1, update}  ≥  ...  ≥  J_{final}",
      "notes": "If WCSS EVER increases between any two stages in custom code, there is a bug!"
    },
    {
      "name": "Upper Bound Partition Count",
      "equation": "Possible Hard Partitions ≤ K^N / K!   (Finite!)",
      "notes": "Combined with strict decrease whenever assignment changes, proves zero infinite cycles!"
    },
    {
      "name": "Sklearn Scaled Tolerance Floor",
      "equation": "Effective Tol = tol × mean( var(X, axis=0) )",
      "notes": "Automatically adjusts stopping sensitivity relative to feature dataset variance."
    },
    {
      "name": "Multi-Restart Selection Law",
      "equation": "Final Model = argmin_{r=1..n_init}  Inertia(Run_r)",
      "notes": "Runs independent local descents and retains lowest-energy solution."
    }
  ],
  "caseStudies": [
    {
      "location": "Barrackpore 3-Cluster Demo",
      "title": "Good Init Converges in 2 Loops (`WCSS=18.4`) vs Bad Init Stuck at `45.2`",
      "detail": "Seeing both runs print `'Converged!'` with totally different final WCSS proved visually that fast convergence alone guarantees local, not global, optimality!"
    },
    {
      "location": "Kolkata 50,000-Row Telemetry",
      "title": "92% of Inertia Drop Inside First 4 Iterations",
      "detail": "WCSS fell `[182k -> 61k -> 44k -> 41.2k -> 40.9k -> converged]` in just 5 passes (`<0.15s` runtime!)."
    },
    {
      "location": "Jadavpur Debugging Case",
      "title": "`n_iter_ == 300` Warning From Tiny Tolerance & Unscaled Overlap",
      "detail": "Scaling features properly dropped `n_iter_` immediately from `300` down to `11`!"
    },
    {
      "location": "Ichapur Multi-Seed Audit (`n_init=10`)",
      "title": "Reproducible Best Inertia Selection",
      "detail": "Testing 10 independent restarts logged `[18.4, 18.4, 41.0, 18.4, ...]` and automatically returned `18.4`."
    }
  ],
  "pitfalls": [
    "Assuming `'K-Means converged!'` guarantees finding the globally best clustering possible.",
    "Setting `max_iter=1` or `2` artificially, cutting off K-Means mid-descent before centroids reach natural centers.",
    "Thinking K-Means oscillates endlessly unless `tol > 0` (batch K-Means actually hits zero flips cleanly on finite sets unless deterministic tie-breaks vary!).",
    "Ignoring `n_iter_ == max_iter` warnings after training."
  ],
  "bestPractices": [
    "Always inspect `km.n_iter_` (`verify n_iter_ < km.max_iter`) after fitting.",
    "Monitor monotonic WCSS progression during custom lab scripts (`assert new_wcss <= old_wcss + 1e-9`).",
    "Pair `init='k-means++'` with `n_init >= 10` so multi-start local minima checks protect final quality.",
    "Standardize inputs cleanly so ill-conditioned elongated axes don't drag out slow zigzag iterations."
  ],
  "hintPrompt": "In Python debugging, why is `assert new_wcss <= prev_wcss + 1e-9` the single best 1-line unit test to prove your from-scratch K-Means implementation has zero bugs?",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "Why is K-Means guaranteed to terminate in finite steps mathematically instead of oscillating forever?",
      "options": [
        {
          "label": "A",
          "text": "Only finitely many partitions exist, and each non-trivial Assign/Update step strictly lowers WCSS—preventing any cycle back to an old state!"
        },
        {
          "label": "B",
          "text": "Because learning rate `η` always decays to zero"
        },
        {
          "label": "C",
          "text": "Because K-Means uses `Gradient Descent` with convex global loss"
        },
        {
          "label": "D",
          "text": "Because `max_iter=300` cuts it cleanly"
        }
      ],
      "correct": "A",
      "explanation": "Strict descent over a finite state space cannot form closed loops."
    },
    {
      "id": 2,
      "scenario": "You run `KMeans(K=3, n_init=1, init='random')` and converge smoothly in 4 iterations (`WCSS=74`). Then with seed 9, it converges in 5 iterations (`WCSS=19`). Why did BOTH stop cleanly at different energies?",
      "options": [
        {
          "label": "A",
          "text": "K-Means guarantees local, NOT global, convergence—seed 1 settled inside a poor local minimum trap (`74`)!"
        },
        {
          "label": "B",
          "text": "WCSS increased during Run 1"
        },
        {
          "label": "C",
          "text": "Data points moved"
        },
        {
          "label": "D",
          "text": "Seed 9 changed K automatically"
        }
      ],
      "correct": "A",
      "explanation": "Always keep `n_init >= 10` and `k-means++` to select the lowest-inertia valley."
    }
  ],
  "labFileName": "iteration_and_convergence_lab.py",
  "teacherNote": "Highlight this crisp contrast between **Logistic Regression** and **K-Means**: LogReg optimizes a **convex** bowl (`1 global bottom regardless of initial weights w`), whereas K-Means optimizes a **non-convex** landscape (`multiple local valleys -> always use k-means++ & n_init>=10`)!"
};

const Topic9 = () => (
  <KmeansTopicShell
    {...TOPIC_DATA}
    labCode={labCode}
    noteText={noteText}
    questions={questions}
  />
);

export default Topic9;
