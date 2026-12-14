const questions = [
  {
    "id": "km-t16-q1",
    "question": "In 1D K-Means with K=2, what is the fast assignment shortcut?",
    "shortAnswer": "Compare each `x` directly against midpoint `(m1 + m2) / 2`.",
    "explanation": "Anything `<= midpoint` goes to the smaller centroid.",
    "hint": "Average of two centroids.",
    "level": "Basic",
    "codeExample": "# K-Means 1D K=2 Hand Trace"
  },
  {
    "id": "km-t16-q2",
    "question": "Why does point `3` go to `C1` in Iter 1 (`m1=2, m2=4`)?",
    "shortAnswer": "`|3-2|=1 == |3-4|=1`; smallest cluster index (`C1`) breaks ties.",
    "explanation": "Matches standard `argmin` tie-breaking.",
    "hint": "Lower index wins ties.",
    "level": "Basic",
    "codeExample": "# K-Means 1D K=2 Hand Trace"
  },
  {
    "id": "km-t16-q3",
    "question": "What are the updated means at the end of Iteration 1?",
    "shortAnswer": "`m1 = 2.5` (`{2,3}`), `m2 = 16.0` (`{4,10,11,12,20,25,30}`).",
    "explanation": "`5/2=2.5`, `112/7=16.0`.",
    "hint": "Sum / count.",
    "level": "Basic",
    "codeExample": "# K-Means 1D K=2 Hand Trace"
  },
  {
    "id": "km-t16-q4",
    "question": "Why does `m2` jump from `4` straight up to `16` after Iteration 1?",
    "shortAnswer": "`{10,11,12,20,25,30}` all lie closer to `4` than `2`!",
    "explanation": "Mean of those 7 elements sits way up at `16`.",
    "hint": "Right-tail pull.",
    "level": "Basic",
    "codeExample": "# K-Means 1D K=2 Hand Trace"
  },
  {
    "id": "km-t16-q5",
    "question": "Which elements jump from `C2` into `C1` during Iteration 4?",
    "shortAnswer": "`11` and `12` both fall below midpoint `(4.75+19.6)/2 = 12.175`!",
    "explanation": "Both sit closer to `4.75` than `19.6`.",
    "hint": "Check threshold `12.175`.",
    "level": "Basic",
    "codeExample": "# K-Means 1D K=2 Hand Trace"
  },
  {
    "id": "km-t16-q6",
    "question": "What are the converged centroids at stop?",
    "shortAnswer": "`m1 = 7.0` (`{2,3,4,10,11,12}`) and `m2 = 25.0` (`{20,25,30}`).",
    "explanation": "Midpoint `16.0` splits `12` vs `20` cleanly.",
    "hint": "`7` and `25`.",
    "level": "Basic",
    "codeExample": "# K-Means 1D K=2 Hand Trace"
  },
  {
    "id": "km-t16-q7",
    "question": "What is the exact total WCSS of `{2,3,4,10,11,12}` + `{20,25,30}`?",
    "shortAnswer": "`100.0 + 50.0 = 150.0`.",
    "explanation": "Squared deviations around `7` equal `100`; around `25` equal `50`.",
    "hint": "Sum `(x - mean)^2`.",
    "level": "Basic",
    "codeExample": "# K-Means 1D K=2 Hand Trace"
  },
  {
    "id": "km-t16-q8",
    "question": "How can an exam student double-check `m1 = 7.0` quickly?",
    "shortAnswer": "Sum `(2-7)+(3-7)+(4-7)+(10-7)+(11-7)+(12-7) = -5-4-3+3+4+5 = 0`!",
    "explanation": "Zero deviation sum confirms exact arithmetic mean.",
    "hint": "Signed error check.",
    "level": "Basic",
    "codeExample": "# K-Means 1D K=2 Hand Trace"
  },
  {
    "id": "km-t16-q9",
    "question": "How many total points are conserved at every iteration?",
    "shortAnswer": "`|C1| + |C2| = 9` at every step.",
    "explanation": "Hard partition never gains or loses observations.",
    "hint": "Partition sum stays 9.",
    "level": "Intermediate",
    "codeExample": "# K-Means 1D K=2 Hand Trace"
  },
  {
    "id": "km-t16-q10",
    "question": "What happens if initial seeds start spread (`m1=2, m2=30`) instead of (`2, 4`)?",
    "shortAnswer": "Iter 1 midpoint `16` already splits `{2..12}` and `{20,25,30}`—converges in half the iterations!",
    "explanation": "Fewer steps, same global optimum on this dataset.",
    "hint": "Spread seeds cut iterations.",
    "level": "Intermediate",
    "codeExample": "# K-Means 1D K=2 Hand Trace"
  },
  {
    "id": "km-t16-q11",
    "question": "Wait—what if `2` and `30` still needed an extra confirm pass?",
    "shortAnswer": "Yes: Update -> Confirm zero switch = 2 passes total vs 5 passes from `(2,4)`.",
    "explanation": "Big speedup!",
    "hint": "2 vs 5 loops.",
    "level": "Intermediate",
    "codeExample": "# K-Means 1D K=2 Hand Trace"
  },
  {
    "id": "km-t16-q12",
    "question": "Why didn't `(2, 4)` get permanently stuck in a terrible local minimum here?",
    "shortAnswer": "Because `{4}` was pulled rightward smoothly by `{10..30}` in Iter 1.",
    "explanation": "1D clusters had clear separation at `12 vs 20`.",
    "hint": "Strong rightward mass.",
    "level": "Intermediate",
    "codeExample": "# K-Means 1D K=2 Hand Trace"
  },
  {
    "id": "km-t16-q13",
    "question": "Is there any dataset where seeds `(2, 4)` COULD trap K=2 forever?",
    "shortAnswer": "Yes—if an extreme gap had left cluster empty or symmetric traps between 3+ clusters.",
    "explanation": "Multiple restarts (`n_init`) always guard safety.",
    "hint": "Use k-means++.",
    "level": "Intermediate",
    "codeExample": "# K-Means 1D K=2 Hand Trace"
  },
  {
    "id": "km-t16-q14",
    "question": "At convergence (`m1=7, m2=25`), what is the midpoint separating clusters?",
    "shortAnswer": "`(7 + 25) / 2 = 16.0`.",
    "explanation": "`12 <= 16` stays C1; `20 > 16` stays C2.",
    "hint": "Clean wide margin!",
    "level": "Intermediate",
    "codeExample": "# K-Means 1D K=2 Hand Trace"
  },
  {
    "id": "km-t16-q15",
    "question": "Which cluster owns `12` at Iter 2 (`m1=2.5, m2=16`)?",
    "shortAnswer": "`C2` (`|12-2.5|=9.5` vs `|12-16|=4.0`).",
    "explanation": "`12` doesn't switch to `C1` until Iter 4!",
    "hint": "Check Iter 2 midpoint `9.25`.",
    "level": "Intermediate",
    "codeExample": "# K-Means 1D K=2 Hand Trace"
  },
  {
    "id": "km-t16-q16",
    "question": "Why does checking `|x - m|` vs `(x - m)^2` yield the exact same partition?",
    "shortAnswer": "Squaring strictly preserves ordering of non-negative numbers.",
    "explanation": "Simpler mental math by hand.",
    "hint": "Monotonic function.",
    "level": "Intermediate",
    "codeExample": "# K-Means 1D K=2 Hand Trace"
  },
  {
    "id": "km-t16-q17",
    "question": "If you compute WCSS at Iter 1 (`m1=2, m2=4`) BEFORE updating means vs AFTER updating means (`2.5, 16`), which is smaller?",
    "shortAnswer": "After updating means! Every update strictly reduces WCSS.",
    "explanation": "Monotonic descent theorem.",
    "hint": "Update lowers WCSS.",
    "level": "Intermediate",
    "codeExample": "# K-Means 1D K=2 Hand Trace"
  },
  {
    "id": "km-t16-q18",
    "question": "What would K=3 return on this exact 1D dataset `{2,3,4, 10,11,12, 20,25,30}`?",
    "shortAnswer": "`C1={2,3,4}` (`3`), `C2={10,11,12}` (`11`), `C3={20,25,30}` (`25`)!",
    "explanation": "Even tighter clusters (`WCSS = 2+2+50 = 54`)!",
    "hint": "Natural 3-band structure!",
    "level": "Intermediate",
    "codeExample": "# K-Means 1D K=2 Hand Trace"
  },
  {
    "id": "km-t16-q19",
    "question": "Notice that! Why does `{2,3,4,10,11,12,20,25,30}` have MUCH lower WCSS at K=3 (`54`) vs K=2 (`150`)?",
    "shortAnswer": "Because `{2,3,4}` and `{10,11,12}` actually sit in two distinct mini-clumps inside `C1`!",
    "explanation": "Textbook Elbow-method inflection at `K=3`.",
    "hint": "Sub-groups revealed.",
    "level": "Advanced",
    "codeExample": "# K-Means 1D K=2 Hand Trace"
  },
  {
    "id": "km-t16-q20",
    "question": "Does `WCSS = 150` change if you reorder input array `[2,4,10...]` differently?",
    "shortAnswer": "Same final clusters if initial seeds `(2,4)` match; Python array row order doesn't alter converged WCSS.",
    "explanation": "Order invariant given fixed seeds.",
    "hint": "Set invariance.",
    "level": "Advanced",
    "codeExample": "# K-Means 1D K=2 Hand Trace"
  },
  {
    "id": "km-t16-q21",
    "question": "Should `StandardScaler` change which numbers end up together in 1D K=2?",
    "shortAnswer": "NO! Scaling a single 1D axis shifts & stretches uniformly—nearest-neighbor order stays identical!",
    "explanation": "1D linear scaling leaves cluster memberships untouched!",
    "hint": "Uniform axis stretch.",
    "level": "Advanced",
    "codeExample": "# K-Means 1D K=2 Hand Trace"
  },
  {
    "id": "km-t16-q22",
    "question": "What would `m1` equal if `{2,3,4,10,11,12}` gained an outlier `100` in C2?",
    "shortAnswer": "`C1` stays `{2..12}` (`7.0`) while `C2` jumps mean from `25` up toward `{20,25,30,100}` = `43.75`!",
    "explanation": "Mean sensitivity pulls `m2` right toward `100`.",
    "hint": "Extreme outlier sensitivity.",
    "level": "Advanced",
    "codeExample": "# K-Means 1D K=2 Hand Trace"
  },
  {
    "id": "km-t16-q23",
    "question": "What is the cluster cardinality ratio at convergence (`m1=7, m2=25`)?",
    "shortAnswer": "6 points in `C1` (`66.7%`) vs 3 points in `C2` (`33.3%`).",
    "explanation": "Unequal sizes handled naturally when cluster variance matches.",
    "hint": "Sizes don't have to tie.",
    "level": "Advanced",
    "codeExample": "# K-Means 1D K=2 Hand Trace"
  },
  {
    "id": "km-t16-q24",
    "question": "Does sklearn's `KMeans(n_clusters=2)` stop right when `shift == 0`?",
    "shortAnswer": "Yes (`tol=1e-4` default checks Frobenius norm shift squared).",
    "explanation": "Instant stop on discrete shifts reaching zero.",
    "hint": "Zero-shift halt.",
    "level": "Advanced",
    "codeExample": "# K-Means 1D K=2 Hand Trace"
  },
  {
    "id": "km-t16-q25",
    "question": "Key lesson from Worked Example 4?",
    "shortAnswer": "Follow exact midpoint thresholds `(m1+m2)/2`, track membership shifts carefully, and verify zero changes at stop.",
    "explanation": "Mastery of K-Means hand traces.",
    "hint": "Clean iteration hygiene.",
    "level": "Advanced",
    "codeExample": "# K-Means 1D K=2 Hand Trace"
  }
];

export default questions;
