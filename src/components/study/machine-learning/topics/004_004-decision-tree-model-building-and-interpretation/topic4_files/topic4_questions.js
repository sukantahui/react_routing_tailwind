export const questions = [
  {
    "id": "dtp-t4-q1",
    "question": "What five diagnostic items appear inside each `plot_tree` node box?",
    "shortAnswer": "Split predicate (`feat <= t`), Impurity (`gini/entropy`), `samples` count, `value = [class_counts]`, and majority `class` label.",
    "explanation": "Complete node diagnostic snapshot.",
    "hint": "Rule + impurity + counts + vote.",
    "level": "Basic",
    "codeExample": "# Tree Visualisation"
  },
  {
    "id": "dtp-t4-q2",
    "question": "Which child branch ALWAYS represents `True` (`x_j <= threshold`) in scikit-learn visualizations?",
    "shortAnswer": "The **Left** child branch (`and Right is ALWAYS False > threshold`).",
    "explanation": "Consistent top-to-bottom reading convention.",
    "hint": "Left = True.",
    "level": "Basic",
    "codeExample": "# Tree Visualisation"
  },
  {
    "id": "dtp-t4-q3",
    "question": "What do dark blue/orange shading vs pale white shading mean under `plot_tree(..., filled=True)`?",
    "shortAnswer": "Dark saturation means low impurity / confident dominance; pale white means high impurity (`near 50/50 split`).",
    "explanation": "Instant visual purity scan.",
    "hint": "Opacity = confidence.",
    "level": "Basic",
    "codeExample": "# Tree Visualisation"
  },
  {
    "id": "dtp-t4-q4",
    "question": "Why pass BOTH `feature_names` AND `class_names` explicitly into `plot_tree`?",
    "shortAnswer": "Replaces cryptic indices (`X[2] <= 5.5` and `y[1]`) with readable business labels (`LabsDone <= 5.5` and `PASS`).",
    "explanation": "Essential for human interpretation.",
    "hint": "Avoid cryptic `X[i]` tags.",
    "level": "Basic",
    "codeExample": "# Tree Visualisation"
  },
  {
    "id": "dtp-t4-q5",
    "question": "Why prefer `export_text(dt, feature_names=cols)` when debugging a Depth-7 tree cleanly?",
    "shortAnswer": "Matplotlib node boxes shrink tiny and overlap past Depth 4–5, whereas indented text stays scrollable and crisp cleanly!",
    "explanation": "Scales to arbitrary branch widths.",
    "hint": "Readable text at high depth.",
    "level": "Basic",
    "codeExample": "# Tree Visualisation"
  },
  {
    "id": "dtp-t4-q6",
    "question": "Does setting `max_depth=3` inside `plot_tree(dt, max_depth=3)` alter `dt` predictions?",
    "shortAnswer": "No—strictly truncates visual display preview while keeping original `dt` untouched (`shows '...' stub nodes below`).",
    "explanation": "Read-only preview cutoff.",
    "hint": "Display only, zero model change.",
    "level": "Basic",
    "codeExample": "# Tree Visualisation"
  },
  {
    "id": "dtp-t4-q7",
    "question": "What does `proportion=True` inside `plot_tree` change?",
    "shortAnswer": "Displays fractional `[0.17, 0.83]` proportions inside `value` instead of integer counts `[5, 24]`.",
    "explanation": "Quick percentage read—pair with `samples` count check!",
    "hint": "Fractions instead of counts.",
    "level": "Basic",
    "codeExample": "# Tree Visualisation"
  },
  {
    "id": "dtp-t4-q8",
    "question": "What instant data-leakage smell jumps straight off `plot_tree` within 2 seconds?",
    "shortAnswer": "Depth 1 splitting with `gini = 0.000` across `samples = 1,000` on an unexpected ID/status column!",
    "explanation": "Visual bug spotlight.",
    "hint": "Instant 100% pure root alarm.",
    "level": "Basic",
    "codeExample": "# Tree Visualisation"
  },
  {
    "id": "dtp-t4-q9",
    "question": "Verify visual node arithmetic: if Root shows `value = [16, 24]` and Left child shows `value = [11, 0]`, what MUST Right show?",
    "shortAnswer": "`value = [5, 24]` (`16 - 11 = 5` and `24 - 0 = 24`).",
    "explanation": "Exact count conservation down branches.",
    "hint": "Left + Right == Parent.",
    "level": "Intermediate",
    "codeExample": "# Tree Visualisation"
  },
  {
    "id": "dtp-t4-q10",
    "question": "How do Regression trees differ inside `plot_tree` node boxes?",
    "shortAnswer": "Shows `squared_error = ...`, `samples = ...`, and **`value = [predicted_mean]`** (`1 single scalar average instead of class vector, zero class line!`).",
    "explanation": "Visual contrast Class vs Regression.",
    "hint": "Scalar mean instead of class counts.",
    "level": "Intermediate",
    "codeExample": "# Tree Visualisation"
  },
  {
    "id": "dtp-t4-q11",
    "question": "Why can `plot_tree` print `class_names` inverted wrongly if someone passes `['PASS', 'FAIL']` manually when `dt.classes_` is `['FAIL', 'PASS']`?",
    "shortAnswer": "`plot_tree` labels `value[0]` using `class_names[0]`! Always order `class_names` strictly matching `dt.classes_` (`e.g. [str(c) for c in dt.classes_]`)!",
    "explanation": "Critical mismatch safeguard.",
    "hint": "Match `dt.classes_` order.",
    "level": "Intermediate",
    "codeExample": "# Tree Visualisation"
  },
  {
    "id": "dtp-t4-q12",
    "question": "What causes tiny blurry PNGs in Matplotlib `plot_tree`?",
    "shortAnswer": "Using default `figsize=(6.4, 4.8)` for trees wider than 4 leaves—expand to `figsize=(16, 9)` and `dpi=150` + `fontsize=10`!",
    "explanation": "Give wide trees room to breathe.",
    "hint": "Larger canvas + explicit fontsize.",
    "level": "Intermediate",
    "codeExample": "# Tree Visualisation"
  },
  {
    "id": "dtp-t4-q13",
    "question": "Can `sklearn.tree.plot_tree` run inside headless Linux/Windows servers cleanly without installing Graphviz C binaries?",
    "shortAnswer": "Yes—100% pure Python/Matplotlib (`unlike export_graphviz needing external dot executable`).",
    "explanation": "Zero OS dependency hassle.",
    "hint": "Native Matplotlib rendering.",
    "level": "Intermediate",
    "codeExample": "# Tree Visualisation"
  },
  {
    "id": "dtp-t4-q14",
    "question": "What extra enrichment does the third-party `dtreeviz` library add over standard `plot_tree`?",
    "shortAnswer": "Draws miniature stacked histograms inside EVERY node showing exact threshold positions right over feature densities!",
    "explanation": "Gold-standard educational tree plot.",
    "hint": "Inline feature histograms.",
    "level": "Intermediate",
    "codeExample": "# Tree Visualisation"
  },
  {
    "id": "dtp-t4-q15",
    "question": "Why omit `impurity=False` vs keeping `impurity=True` (default) in executive slides?",
    "shortAnswer": "Setting `impurity=False` hides `gini = 0.486` decimals so non-technical business executives focus cleanly on `samples` and `value` counts!",
    "explanation": "Declutter non-ML stakeholder slides.",
    "hint": "`impurity=False` hides math clutter.",
    "level": "Intermediate",
    "codeExample": "# Tree Visualisation"
  },
  {
    "id": "dtp-t4-q16",
    "question": "What visual clue shows a Leaf Node has been regularized via `min_samples_leaf = 10`?",
    "shortAnswer": "Every terminal colored leaf box across the bottom displays `samples >= 10` cleanly!",
    "explanation": "Visual proof stopping criterion enforced.",
    "hint": "Check bottom `samples`.",
    "level": "Intermediate",
    "codeExample": "# Tree Visualisation"
  },
  {
    "id": "dtp-t4-q17",
    "question": "How many `Root-to-Leaf` colored terminal leaf boxes appear in a balanced Depth-3 visual tree?",
    "shortAnswer": "`8` colored bottom leaf boxes (`2^3`).",
    "explanation": "Visual capacity count.",
    "hint": "Powers of 2.",
    "level": "Intermediate",
    "codeExample": "# Tree Visualisation"
  },
  {
    "id": "dtp-t4-q18",
    "question": "When `rounded=True` is set in `plot_tree`, why do practitioners also often set `filled=True`?",
    "shortAnswer": "Rounded colored pills distinguish classes by hue (`blue vs orange`) at a glance without reading every `class = ...` line!",
    "explanation": "Color + shape visual encoding.",
    "hint": "Hue identifies predicted vote.",
    "level": "Intermediate",
    "codeExample": "# Tree Visualisation"
  },
  {
    "id": "dtp-t4-q19",
    "question": "Wait: inside `plot_tree`, why do BOTH sibling leaves below an Internal Node sometimes share the **SAME hue** (`both blue`)?",
    "shortAnswer": "Both subgroups share identical majority vote (`e.g. [18, 2]` & `[6, 4]` both `PASS`), though one sits darker (`90%`) and one lighter (`60%`)!",
    "explanation": "Shows confidence calibration sharpening!",
    "hint": "Same majority, different purity shade.",
    "level": "Advanced",
    "codeExample": "# Tree Visualisation"
  },
  {
    "id": "dtp-t4-q20",
    "question": "How do you export a visualized Decision Tree crisp cleanly to disk for reports?",
    "shortAnswer": "`plt.savefig('loan_tree.png', bbox_inches='tight', dpi=200)` (`or .svg for infinite zoom!`).",
    "explanation": "Vector SVG keeps crisp text at any projector zoom.",
    "hint": "`bbox_inches='tight'` prevents clipped edges.",
    "level": "Advanced",
    "codeExample": "# Tree Visualisation"
  },
  {
    "id": "dtp-t4-q21",
    "question": "Look at `export_text(..., show_weights=True)`: what extra info appends to each leaf rule?",
    "shortAnswer": "Prints exact `[class_weights]` counts beside every leaf verdict (`matching plot_tree value=[...]`)!",
    "explanation": "Adds sample support audit right into text rules.",
    "hint": "Audit counts inside `export_text`.",
    "level": "Advanced",
    "codeExample": "# Tree Visualisation"
  },
  {
    "id": "dtp-t4-q22",
    "question": "Can you visualize an entire 100-tree `RandomForestClassifier` cleanly inside one figure?",
    "shortAnswer": "No—must inspect individual estimator slices cleanly like `plot_tree(rf.estimators_[0], ...)` (`trees in a forest are separate estimators`).",
    "explanation": "Plot 1 constituent tree at a time.",
    "hint": "Index `rf.estimators_[k]`.",
    "level": "Advanced",
    "codeExample": "# Tree Visualisation"
  },
  {
    "id": "dtp-t4-q23",
    "question": "When inspecting a visualized tree, what does `node_ids=True` show inside each box?",
    "shortAnswer": "Prints exact internal integer `node #0, #1, #2...` matching indices inside `dt.tree_` & `dt.apply()`!",
    "explanation": "Links visuals directly to array diagnostics.",
    "hint": "Matches `.apply()` IDs.",
    "level": "Advanced",
    "codeExample": "# Tree Visualisation"
  },
  {
    "id": "dtp-t4-q24",
    "question": "Why check Leaf `value` counts beside `samples` visually even if overall Test Accuracy looks great?",
    "shortAnswer": "Uncovers hidden unstable tiny pockets (`n=1` leaves) before production shifts break them.",
    "explanation": "Structural sanity audit.",
    "hint": "Verify healthy leaf sizes.",
    "level": "Advanced",
    "codeExample": "# Tree Visualisation"
  },
  {
    "id": "dtp-t4-q25",
    "question": "Summary of Decision Tree Visualisation?",
    "shortAnswer": "Use `plot_tree(filled=True, feature_names=..., class_names=...)` (`or export_text`) to visually verify split logic, spot leaks immediately, and audit leaf sample health!",
    "explanation": "Turns models into transparent flowcharts.",
    "hint": "Name + Fill + Inspect counts.",
    "level": "Advanced",
    "codeExample": "# Tree Visualisation"
  }
];
