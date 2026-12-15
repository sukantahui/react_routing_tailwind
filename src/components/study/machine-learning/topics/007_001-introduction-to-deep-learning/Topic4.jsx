import React from "react";
import DlIntroTopicShell from "../../dl-intro/DlIntroTopicShell";
import labCode from "./topic4_files/dl_workflow_lifecycle_lab.py?raw";
import noteText from "./topic4_files/topic4_note.txt?raw";
import questions from "./topic4_files/topic4_questions.js";

const topicData = {
  "topicIndex": 4,
  "title": "Deep learning workflow",
  "badgeCategory": "Lifecycle Discipline • Baselines, Sanity Checks, Train Loop & Monitoring",
  "heroSummary": "Successful **Deep Learning Engineering** isn't random layer guessing (`'grad-student descent'`): follow Andrej Karpathy's disciplined **end-to-end iterative workflow**—start with a **fast classical baseline**, verify **zero leakage + single-batch overfitting sanity check**, scale capacity cleanly, regularize, and monitor live drift!",
  "kpis": [
    {
      "label": "Rule #1",
      "value": "Simple Baseline First",
      "sub": "Linear / GBDT before deep GPU rigs"
    },
    {
      "label": "Killer Sanity Check",
      "value": "Overfit 1 Tiny Batch",
      "sub": "Proves loss, shapes & grads work!"
    },
    {
      "label": "Iteration Strategy",
      "value": "Capacity -> Regularize",
      "sub": "Fit train first, THEN close val gap"
    },
    {
      "label": "Training Loop Triad",
      "value": "Forward / Loss / Step",
      "sub": "Don't skip zero_grad & eval mode!"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "The 6-Stage Disciplined Deep Learning Engineering Lifecycle",
      "body": "Shipping reliable neural models requires strict incremental verification rather than launching 10-GPU clusters blind on day 1: **(1) Frame Task & Simple Baseline**, **(2) Leak-Free Splits & Input Audit**, **(3) End-to-End Skeleton + Overfit-1-Batch Test**, **(4) Scale Capacity / Pretrained Backbone**, **(5) Tune LR & Regularize (`Dropout, Weight Decay, Early Stop`)**, **(6) Quantize, Deploy & Monitor Drift**!",
      "bulletPoints": [
        "Always inspect raw samples (`shapes, NaNs, label skew, corrupted images`) manually BEFORE writing `model.fit`.",
        "Log **Train Loss** AND **Validation Loss** every epoch (`never optimize blindly on accuracy alone`).",
        "Separate **Model Checkpointing (`save best val loss`)** from patience stops."
      ]
    },
    {
      "tag": "WHY",
      "heading": "Why 'Overfit One Single Batch' Catches 90% of Silent Bugs in 15 Seconds",
      "body": "Neural networks fail **silently** without raising syntax errors! Mixing up Softmax logits, forgetting `optimizer.zero_grad()`, using a broken data-shuffle pairing wrong `y` labels, or mis-scaling `X` leaves accuracy hovering around coin-flip `50%` cleanly with zero crash! Running **`Overfit 1 Tiny Batch (32 samples)`** verifies immediately whether weights & gradients push loss down toward **`~0.00`** cleanly!",
      "bulletPoints": [
        "Verify exact **Loss on Iteration 0** matches theoretical random entropy **`ln(K)`** (`e.g. ln(10) = 2.3026` for 10 balanced classes!).",
        "Can't drive 32 samples down cleanly to `< 0.01` loss? **STOP (`architecture, label alignment, or LR is broken!`)**.",
        "Only scale to 100,000 rows AFTER the minimal 32-row test hits zero loss effortlessly!"
      ]
    },
    {
      "tag": "HOW",
      "heading": "Correct Sequence: Reduce Bias (`Underfit`) First, Reduce Variance (`Overfit`) Second!",
      "body": "Don't toss Dropout, L2 weight decay, Augmentation, and Label Smoothing all onto an untested architecture at once! Follow Karpathy's **Bias-Before-Variance two-phase discipline**: **(Phase A)** Turn regularization OFF and confirm high enough capacity/LR fits training cleanly; **(Phase B)** Turn Dropout/Weight-Decay/Augmentation ON until Validation Loss matches!",
      "bulletPoints": [
        "Standard training step order: `zero_grad() -> logits = net(x) -> loss = fn(logits, y) -> loss.backward() -> step()`.",
        "Switch cleanly into **`model.eval()` / `torch.no_grad()`** during validation & inference (`disables Dropout & freezes BatchNorm stats!` ).",
        "Track **LR Schedules (`Warmup + Cosine Decay`)** alongside gradient norm clipping (`<= 1.0`)."
      ]
    },
    {
      "tag": "WHEN",
      "heading": "Deployment Readiness, Model Export & Post-Launch Monitoring",
      "body": "Once validation stabilizes cleanly over unseen test sets, audit **slice errors (`worst subgroups`)**, benchmark **quantized inference latency (`ONNX / TensorRT / FP16`)**, pin exact preprocessing scalers beside weights, and alert whenever live production feature distributions drift from training baselines.",
      "bulletPoints": [
        "Never evaluate your final **Test Set** during iterative tuning (`leads to test overfitting! Keep Test locked once!`).",
        "Always serialize preprocessing (`mean/std`, tokenizer vocab) strictly inside the deployed artifact.",
        "Run automated unit tests verifying input shape, NaN rejection, and latency bounds before release."
      ]
    }
  ],
  "metaphors": [
    {
      "title": "Flight Pre-Check (`1-Batch Overfit`) Before Taking Off Across Oceans",
      "text": "Test pilots verify flaps, fuel lines, and gauges on a **short runway (`32 samples`)** BEFORE fueling a 14-hour transoceanic run (`10M samples`). If your tiny 32-sample loop can't lift off cleanly to zero loss, burning $500 of GPUs across millions of images changes nothing!"
    },
    {
      "title": "Fit Engine Power First, Add Braking Controls Second (`Bias -> Variance`)",
      "text": "Adding heavy brakes (`Dropout 0.5 + huge Weight Decay`) onto an unproven scooter before checking whether the engine runs (`Bias check`) masks weak gradient bugs completely! Unleash full engine power briefly first (`Overfit`), THEN apply smart braking (`Regularize`) cleanly!"
    }
  ],
  "comparisonTable": {
    "title": "Disciplined Deep Learning Checklist vs. Broken Ad-Hoc Habits",
    "headers": [
      "Workflow Step",
      "Disciplined ML Engineering Practice",
      "Classic Silent Failure Habit"
    ],
    "rows": [
      [
        "**Step 1 Baseline**",
        "Run `LogReg / LightGBM / Random` baseline + check `Loss_0 ≈ ln(K)`",
        "Jump straight to custom 18-layer Transformer blindly"
      ],
      [
        "**Step 2 Splits**",
        "Group/Time split BEFORE normalizing or augmenting",
        "**Augment/upsample or scale full dataset before splitting (`leakage!`)**"
      ],
      [
        "**Step 3 Sanity Check**",
        "**Overfit 1 tiny batch (`16–32 rows`) to ~0.00 loss first**",
        "Train 100 epochs overnight directly, wondering why loss stalled at 2.3"
      ],
      [
        "**Step 4 Validation Mode**",
        "Toggle **`eval()` mode** (`turns off Dropout, freezes BatchNorm`)",
        "**Leave Dropout active during test predictions (`random noisy outputs!`)**"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Single-Batch Overfit Test",
      "definition": "Sanity check forcing the neural net to memorize 16–32 training samples cleanly near 0.0 loss before full training.",
      "relevance": "Fastest bug detector in Deep Learning pipelines."
    },
    {
      "term": "Init Loss Check (`ln(K)`)",
      "definition": "Verifying untrained balanced `K`-class cross-entropy begins cleanly near theoretical random uniform `-ln(1/K) = ln(K)`.",
      "relevance": "Catches mis-scaled logits or wrong softmax axes immediately."
    },
    {
      "term": "`train()` vs. `eval()` Mode",
      "definition": "Toggling Dropout randomness & BatchNorm running-mean statistics between optimization vs deterministic inference.",
      "relevance": "Forgetting eval() silently corrupts test accuracy!"
    },
    {
      "term": "`zero_grad()` Reset",
      "definition": "Clearing accumulated parameter gradient buffers cleanly before evaluating the next mini-batch step.",
      "relevance": "Prevents exploding chaotic multi-batch gradient sums."
    },
    {
      "term": "Early Stopping + Checkpoint",
      "definition": "Saving weights strictly at peak validation metric (`min_val_loss`) and halting if `patience` epochs fail to improve.",
      "relevance": "Guards against late-epoch overfitting cleanly."
    },
    {
      "term": "Data Augmentation Leak",
      "definition": "Generating synthetic/cropped clones BEFORE splitting train/val so near-duplicate siblings land inside validation!",
      "relevance": "Produces fake 99% accuracy collapsing in production."
    }
  ],
  "studioMode": "workflow",
  "formulas": [
    {
      "name": "Expected Initial Balanced `K`-Class Cross-Entropy Check (`Epoch 0`)",
      "equation": "Loss_init ≈ -log(1 / K) = ln(K)     |     e.g. K=2 -> 0.693,   K=10 -> 2.303,   K=1000 -> 6.908",
      "note": "If Epoch-0 loss begins at `45.0` on `K=2`, your initial weights or logits are wildly unscaled (`check init/scaler!` )."
    },
    {
      "name": "Essential Iterative Loop Structure (`Forward -> Loss -> Zero -> Backward -> Step`)",
      "equation": "for X_b, y_b in loader:   grad=0 -> out=net(X_b) -> L=loss(out, y_b) -> backprop(L) -> W -= lr * opt(grad)",
      "note": "Pair every `epoch` cleanly alongside `eval_mode` validation tracking & `best_checkpoint` saving!"
    }
  ],
  "caseStudies": [
    {
      "domain": "Catching the Famous `Unpaired Shuffle / Bad Label Mapping` Bug",
      "title": "Using `Overfit 1 Batch` & `Loss_0 ≈ ln(K)` to Save 48 GPU Hours",
      "detail": "An engineer preprocessed `X_train` sorted alphabetically while `y_train` stayed sorted by numeric ID—accuracy crawled at `50.2%` forever! Running Karpathy's **32-sample overfit sanity check** failed cleanly to pass `< 0.65` loss in 5 seconds, immediately flagging misaligned `(X, y)` shuffling before launching a 48-hour cluster job!",
      "outcome": "Caught broken pipeline alignment in 5 seconds rather than wasting two days of compute."
    },
    {
      "domain": "Diagnosing Volatile Test Scores From Forgotten `.eval()` Toggle",
      "title": "Why Identical Production Images Returned Different Risks Every Refresh",
      "detail": "REST microservice evaluated `PyTorch` models cleanly on incoming requests yet left `Dropout(p=0.3)` active by omitting `model.eval()`! Refreshing the exact same patient X-ray bounced between `0.38`, `0.71`, and `0.54` randomly!",
      "outcome": "Adding `model.eval()` + `torch.no_grad()` stabilized outputs instantaneously (`100% deterministic`)."
    }
  ],
  "pitfalls": [
    "Training on full `1,000,000`-row dataset **BEFORE proving your code can overfit `32` samples cleanly**!",
    "Forgetting **`model.eval()`** (`Dropout stays randomly dropping 30% of test neurons`!) and **`torch.no_grad()`** during validation/deployment.",
    "Applying **oversampling (`SMOTE`) or image augmentation BEFORE `train_test_split`** (`putting clones of training rows directly inside validation/test!` )."
  ],
  "bestPractices": [
    "Check **Init Loss `≈ ln(K)`** -> **Overfit 1 Tiny Batch (`< 0.01`)** -> **Beat Simple Linear/GBDT Baseline** on EVERY project!",
    "Save best weights **strictly at `min_val_loss`** (`never grab final overfit epoch blindly`!).",
    "Lock a **single untouched Final Test Holdout** evaluated strictly ONCE after selecting model hyperparameters."
  ],
  "hintPrompt": "Your `10`-class image classifier starts Epoch 0 with training Cross-Entropy Loss **`18.4`** (`far above ln(10) = 2.30`) and bounces between `9%` and `11%` even on a **single `16`-image batch**! Name TWO immediate root causes you check BEFORE adjusting network layer counts!",
  "diagnosticQuestions": [
    {
      "id": "dl4_q1",
      "scenario": "Why should you ALWAYS test 'Overfit a single mini-batch of 16-32 samples' before running a massive full-dataset deep learning job?",
      "options": [
        {
          "label": "A",
          "text": "It deploys the final production model directly"
        },
        {
          "label": "B",
          "text": "Quickly proves shapes, gradients, loss sign, learning rate, and label pairings flow cleanly (catching silent bugs in seconds!)"
        },
        {
          "label": "C",
          "text": "It forces Dropout to delete 90% of layers"
        },
        {
          "label": "D",
          "text": "It reduces dataset size permanently"
        }
      ],
      "correct": "B",
      "explanation": "If a net cannot even fit 32 points cleanly, full training is guaranteed broken due to coding or scaling errors."
    },
    {
      "id": "dl4_q2",
      "scenario": "Wait: at Epoch 0 on a balanced K = 10 class classification task (`untrained initialized logits near 0`), what SHOULD initial Cross-Entropy loss roughly equal?",
      "options": [
        {
          "label": "A",
          "text": "ln(10) ~ 2.303"
        },
        {
          "label": "B",
          "text": "0.000"
        },
        {
          "label": "C",
          "text": "10.00"
        },
        {
          "label": "D",
          "text": "100.0"
        }
      ],
      "correct": "A",
      "explanation": "Uniform predicted probability p = 1/K = 0.1 gives exact negative log-likelihood -ln(0.1) = ln(10) ~ 2.3026."
    }
  ],
  "labFileName": "dl_workflow_lifecycle_lab.py",
  "teacherNote": "Teach **Karpathy's Recipe (`A Recipe for Training Neural Networks`)** explicitly! Our **`Topic 4 Lab` (`dl_workflow_lifecycle_lab.py`)** literally implements ALL 4 diagnostic checks cleanly in pure NumPy: `(1) Epoch-0 Init Loss ≈ ln(2) = 0.693`, `(2) 1-Batch Overfit Sanity < 0.01`, `(3) Mini-batch Full Loop + Best Val Checkpoint Restore`!"
};

export default function Topic4() {
  return (
    <DlIntroTopicShell
      {...topicData}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
