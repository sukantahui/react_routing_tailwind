const topic5Questions = [
  {
    "id": "ac5_faq_1_def",
    "question": "What is the mathematical formula and purpose of Softmax?",
    "answer": "softmax(z)_k = exp(z_k) / sum_j exp(z_j), normalizing K unbounded class logits into a valid categorical probability distribution summing to 1.0.",
    "hint": "Simplex normalization."
  },
  {
    "id": "ac5_faq_2_props",
    "question": "What are the two mathematical constraints guaranteed by Softmax outputs?",
    "answer": "Every p_k sits strictly inside (0, 1) and the sum across all K classes equals exact 1.0.",
    "hint": "Positive unit sum."
  },
  {
    "id": "ac5_faq_3_name",
    "question": "Why is it named 'Softmax' instead of 'Hardmax'?",
    "answer": "Exponentiating amplifies highest logits smoothly toward 1.0 while remaining continuous and differentiable unlike discontinuous argmax.",
    "hint": "Differentiable argmax."
  },
  {
    "id": "ac5_faq_4_shift",
    "question": "What is Softmax Shift Invariance and why does it matter numerically?",
    "answer": "Subtracting max(z) leaves outputs mathematically identical while capping the largest exponent at exp(0) = 1.0 to avoid NaN overflow.",
    "hint": "Overflow shield."
  },
  {
    "id": "ac5_faq_5_k2_sig",
    "question": "How does 2-class Softmax relate mathematically to Binary Sigmoid?",
    "answer": "softmax([z_1, z_2])_0 reduces identically to Sigmoid(z_1 - z_2).",
    "hint": "Binary equivalence."
  },
  {
    "id": "ac5_faq_6_ce_grad",
    "question": "What does Categorical Cross-Entropy combined with Softmax simplify its derivative down to?",
    "answer": "Exact simple error difference dL / dz = p - y (predicted probability minus one-hot true target).",
    "hint": "Clean vector gradient."
  },
  {
    "id": "ac5_faq_7_jac",
    "question": "What is the full analytical formula for the Softmax K x K Jacobian?",
    "answer": "J_{ij} = p_i * (delta_{ij} - p_j): positive p_i(1-p_i) on diagonal, negative -p_i p_j off-diagonal.",
    "hint": "Coupled suppression."
  },
  {
    "id": "ac5_faq_8_couple",
    "question": "Why does increasing logit z_1 decrease probability p_2 even though z_2 never moved?",
    "answer": "Because sum p_k stays strictly 1.0 (`off-diagonal Jacobian -p_1 p_2 < 0` couples all classes competitively).",
    "hint": "Zero-sum coupling."
  },
  {
    "id": "ac5_faq_9_low_t",
    "question": "What effect does lowering Temperature T < 1 (`z / T`) have on Softmax outputs?",
    "answer": "Magnifies logit gaps, concentrating probability aggressively toward the highest logit (`approaching hard argmax`).",
    "hint": "Sharpening confidence."
  },
  {
    "id": "ac5_faq_10_high_t",
    "question": "What effect does raising Temperature T > 1 have on Softmax?",
    "answer": "Compresses logit gaps, softening peaked confidence gently toward uniform 1/K without altering argmax winner.",
    "hint": "Knowledge distillation / calibration."
  },
  {
    "id": "ac5_faq_11_double_sm",
    "question": "What is the Double Softmax bug in PyTorch/Keras?",
    "answer": "Applying Softmax manually in forward() then feeding those probabilities into CrossEntropyLoss (`which computes LogSoftmax again internally!`).",
    "hint": "Silent gradient flaw."
  },
  {
    "id": "ac5_faq_12_multilabel",
    "question": "Why must you use Independent Sigmoids rather than Softmax for multi-label image tagging?",
    "answer": "Multiple true objects (car + tree) should independently approach 0.99 simultaneously rather than fighting over a 1.0 total sum.",
    "hint": "Non-exclusive tags."
  },
  {
    "id": "ac5_faq_13_attn",
    "question": "How do Transformers use Softmax internally outside the final classification layer?",
    "answer": "Self-Attention applies Softmax row-wise over scaled dot products Q K^T / sqrt(d_k) to blend context Value vectors cleanly.",
    "hint": "Attention weights."
  },
  {
    "id": "ac5_faq_14_dk_scale",
    "question": "Why normalize Q K^T by 1 / sqrt(d_k) BEFORE applying Softmax in Attention?",
    "answer": "Prevents dot-product variance from blowing up large logits into saturated one-hot spikes (`where Jacobian -> 0!`).",
    "hint": "Pre-softmax scaling."
  },
  {
    "id": "ac5_faq_15_no_ratio",
    "question": "Why shouldn't you use raw ratio z_k / sum z_j instead of Softmax?",
    "answer": "Negative logits flip signs wildly (`breaks monotonicity`), division by zero occurs when sum = 0, and raw ratios lack shift invariance.",
    "hint": "Why exp wins."
  },
  {
    "id": "ac5_faq_16_gt0",
    "question": "Can any Softmax output ever equal exact 0.0 mathematically?",
    "answer": "No—exp(z) stays strictly positive for all finite z (only float64 underflow on extreme z_j << max gives 0.0 numerically).",
    "hint": "Positive support."
  },
  {
    "id": "ac5_faq_17_gauge",
    "question": "What happens when adding constant +50 to ALL logits (`z + 50`)?",
    "answer": "Softmax output stays 100.0% invariant (`softmax(z + 50) == softmax(z)`), exposing why logits carry gauge freedom!",
    "hint": "Gauge invariance."
  },
  {
    "id": "ac5_faq_18_lsm",
    "question": "What is LogSoftmax and why prefer it with NLLLoss?",
    "answer": "Computing (z - c) - ln(sum exp(z - c)) directly in log-space avoids small-probability log(0) underflow precision loss!",
    "hint": "Log-space loss."
  },
  {
    "id": "ac5_faq_19_vocab_k",
    "question": "In Hierarchical Softmax / Sampled Softmax, why approximate standard Softmax at vocab K = 100,000?",
    "answer": "Evaluating exp and summing across 100k+ vocabulary classes dominates linear bottleneck speed unless structured into trees or subsets.",
    "hint": "Large-K compute."
  },
  {
    "id": "ac5_faq_20_smooth",
    "question": "What is Label Smoothing (`0.9` / `0.05` / `0.05`) paired with Softmax?",
    "answer": "Replaces crisp 1.0 one-hot target with 1 - eps so logits don't diverge toward +-infinity chasing exact 1.000.",
    "hint": "Logit regularization."
  },
  {
    "id": "ac5_faq_21_row_sum",
    "question": "Why are row sums of the Softmax Jacobian strictly equal to 0.0?",
    "answer": "Because total sum_i p_i = 1 stays constant under any perturbation dz_j (`so sum_i dp_i/dz_j = 0`).",
    "hint": "Conservation law."
  },
  {
    "id": "ac5_faq_22_uniform",
    "question": "At logits [0, 0, 0], what does Softmax output cleanly?",
    "answer": "Exact uniform distribution [1/3, 1/3, 1/3], matching initial Epoch-0 entropy check ln(3) = 1.0986!",
    "hint": "Zero-logit baseline."
  },
  {
    "id": "ac5_faq_23_post_relu",
    "question": "Can you place ReLU directly AFTER Softmax?",
    "answer": "Totally redundant—all Softmax outputs already sit strictly above 0.0 in (0, 1)!",
    "hint": "Useless ReLU after SM."
  },
  {
    "id": "ac5_faq_24_post_sig",
    "question": "Can you place Sigmoid directly AFTER Softmax?",
    "answer": "Harmful—compresses calibrated [0, 1] probabilities awkwardly into tiny [0.50, 0.73] range!",
    "hint": "Harmful Sigmoid."
  },
  {
    "id": "ac5_faq_25_t6_prev",
    "question": "Topic 6 next examines Function Ranges systematically—why does knowing output range predict compatibility instantly?",
    "answer": "Range dictates whether activations work as probabilities, hidden signals, unbounded regression, or symmetric controls!",
    "hint": "Ranges preview."
  }
];

export default topic5Questions;
