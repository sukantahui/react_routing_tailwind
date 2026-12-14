const questions = [
  {
    "id": "km-t17-q1",
    "question": "Why avoid square roots when tracing 2D K-Means by hand?",
    "shortAnswer": "Because `(x-mx)^2 + (y-my)^2` gives exact integer/quarter distance rankings and equals WCSS terms directly!",
    "explanation": "Zero decimal rounding hassle.",
    "hint": "Preserve exact integers.",
    "level": "Basic",
    "codeExample": "# K-Means 2D K=3 Hand Trace"
  },
  {
    "id": "km-t17-q2",
    "question": "What are the initial distances^2 from `F(9,1)` to seeds `A(1,1), C(4,4), E(8,2)`?",
    "shortAnswer": "`64`, `34`, and `2` respectively (`C3` wins easily!).",
    "explanation": "`(9-8)^2 + (1-2)^2 = 1 + 1 = 2`.",
    "hint": "Closest to E.",
    "level": "Basic",
    "codeExample": "# K-Means 2D K=3 Hand Trace"
  },
  {
    "id": "km-t17-q3",
    "question": "Compute the updated centroid `m3` for `{E(8,2), F(9,1)}`.",
    "shortAnswer": "`((8+9)/2, (2+1)/2) = (8.5, 1.5)`.",
    "explanation": "Average x and average y independently.",
    "hint": "Pairwise midpoint.",
    "level": "Basic",
    "codeExample": "# K-Means 2D K=3 Hand Trace"
  },
  {
    "id": "km-t17-q4",
    "question": "After Iter 1 updates to `(1.5,1.5), (4.5,4.5), (8.5,1.5)`, what is `d^2(A, m1)`?",
    "shortAnswer": "`(1 - 1.5)^2 + (1 - 1.5)^2 = 0.25 + 0.25 = 0.5`.",
    "explanation": "Quarter plus quarter equals half.",
    "hint": "`0.5`.",
    "level": "Basic",
    "codeExample": "# K-Means 2D K=3 Hand Trace"
  },
  {
    "id": "km-t17-q5",
    "question": "Why does Iter 2 confirm zero changes on this 6-point trace?",
    "shortAnswer": "Every point sits `0.5` from its own center vs at least `12.5` from any neighbor!",
    "explanation": "Huge separation margin!",
    "hint": "Deeply separated blobs.",
    "level": "Basic",
    "codeExample": "# K-Means 2D K=3 Hand Trace"
  },
  {
    "id": "km-t17-q6",
    "question": "What is total exact WCSS on convergence?",
    "shortAnswer": "`6 × 0.5 = 3.0`.",
    "explanation": "`1.0` per cluster × 3 clusters.",
    "hint": "Sum starred mins.",
    "level": "Basic",
    "codeExample": "# K-Means 2D K=3 Hand Trace"
  },
  {
    "id": "km-t17-q7",
    "question": "Why did it converge in just 2 passes instead of 5 like Worked Ex 4?",
    "shortAnswer": "Well-spread initial seeds `A, C, E` dropped directly into distinct clusters.",
    "explanation": "Demonstrates speed benefit of good initial seeding.",
    "hint": "Good seed placement.",
    "level": "Basic",
    "codeExample": "# K-Means 2D K=3 Hand Trace"
  },
  {
    "id": "km-t17-q8",
    "question": "What happens if initial seeds start poorly at `A(1,1), B(2,2), C(4,4)` instead?",
    "shortAnswer": "Depending on tie/steps, `{C,D,E,F}` fights over `C` while `{A}` and `{B}` split one small pair unnecessarily!",
    "explanation": "Local-minimum risk with clustered seeds.",
    "hint": "Bad clustering seed trap.",
    "level": "Basic",
    "codeExample": "# K-Means 2D K=3 Hand Trace"
  },
  {
    "id": "km-t17-q9",
    "question": "How many pairwise comparisons occur per iteration for `N=6, K=3`?",
    "shortAnswer": "`6 × 3 = 18` distance calculations.",
    "explanation": "General cost is `O(N · K · d)` per pass.",
    "hint": "Rows times columns.",
    "level": "Intermediate",
    "codeExample": "# K-Means 2D K=3 Hand Trace"
  },
  {
    "id": "km-t17-q10",
    "question": "Check `D(5,5)` vs `m1(1.5,1.5)` and `m3(8.5,1.5)` in Iter 2!",
    "shortAnswer": "Equidistant (`24.5` to both!), yet way closer to `m2(4.5,4.5)` at `0.5`!",
    "explanation": "Clear `C2` owner.",
    "hint": "`0.5 << 24.5`.",
    "level": "Intermediate",
    "codeExample": "# K-Means 2D K=3 Hand Trace"
  },
  {
    "id": "km-t17-q11",
    "question": "In Iteration 2, which two points have identical `d^2` to `m2(4.5,4.5)` (`0.5`)?",
    "shortAnswer": "`C(4,4)` and `D(5,5)` symmetrically around the midpoint!",
    "explanation": "Opposite `±0.5` vectors share equal norm.",
    "hint": "Symmetric cluster pair.",
    "level": "Intermediate",
    "codeExample": "# K-Means 2D K=3 Hand Trace"
  },
  {
    "id": "km-t17-q12",
    "question": "If a 7th point `G(10, 10)` arrives, can our converged K=3 model assign it?",
    "shortAnswer": "Yes—computes `d^2` to `m1, m2, m3` -> `m2(4.5,4.5)` (`60.5`) is closest unless outliers trigger K=4.",
    "explanation": "Voronoi partition covers entire `R^2` plane!",
    "hint": "Whole-plane coverage.",
    "level": "Intermediate",
    "codeExample": "# K-Means 2D K=3 Hand Trace"
  },
  {
    "id": "km-t17-q13",
    "question": "Does swapping `(x, y)` coordinates across ALL 6 points change final WCSS?",
    "shortAnswer": "No—Euclidean squared norm is symmetric (`dx^2 + dy^2 = dy^2 + dx^2`).",
    "explanation": "Axis permutation invariance.",
    "hint": "Addition commutes.",
    "level": "Intermediate",
    "codeExample": "# K-Means 2D K=3 Hand Trace"
  },
  {
    "id": "km-t17-q14",
    "question": "If you double all coordinates `(2x, 2y)` uniformly, what happens to final WCSS?",
    "shortAnswer": "WCSS scales by `2^2 = 4×` (`3.0 -> 12.0`) while clusters stay identical!",
    "explanation": "Squared unit sensitivity!",
    "hint": "WCSS grows quadratically.",
    "level": "Intermediate",
    "codeExample": "# K-Means 2D K=3 Hand Trace"
  },
  {
    "id": "km-t17-q15",
    "question": "Can K-Means ever converge if no two points share a cluster (`Empty Cluster` if K=7 on N=6)?",
    "shortAnswer": "Cannot fit `K > N` valid distinct clusters (`sklearn` errors `n_samples >= n_clusters`).",
    "explanation": "Every cluster must be seeded.",
    "hint": "Need at least 1 point per K.",
    "level": "Intermediate",
    "codeExample": "# K-Means 2D K=3 Hand Trace"
  },
  {
    "id": "km-t17-q16",
    "question": "What is the cluster radius covering `A` & `B` from `m1(1.5, 1.5)`?",
    "shortAnswer": "Euclidean distance `sqrt(0.5) ≈ 0.707` units.",
    "explanation": "Square root of `d^2 = 0.5`.",
    "hint": "`sqrt(0.5)`.",
    "level": "Intermediate",
    "codeExample": "# K-Means 2D K=3 Hand Trace"
  },
  {
    "id": "km-t17-q17",
    "question": "How many columns does our 2D matrix `X` have?",
    "shortAnswer": "`2` features (`x` and `y`), `N=6` samples (`shape = (6, 2)`).",
    "explanation": "2D coordinate matrix.",
    "hint": "Rows × features.",
    "level": "Intermediate",
    "codeExample": "# K-Means 2D K=3 Hand Trace"
  },
  {
    "id": "km-t17-q18",
    "question": "When writing `d^2` table in an exam, why include a final 'Assigned Cluster' column?",
    "shortAnswer": "Makes membership transitions between Iteration 1 and 2 crystal clear!",
    "explanation": "Examiners trace table cleanly.",
    "hint": "Visual clarity.",
    "level": "Intermediate",
    "codeExample": "# K-Means 2D K=3 Hand Trace"
  },
  {
    "id": "km-t17-q19",
    "question": "What happens if Manhattan distance replaces Euclidean on `{E(8,2), F(9,1)}` centroid `(8.5, 1.5)`?",
    "shortAnswer": "Here `(8.5, 1.5)` works too, though K-Medians favors coordinate-wise medians on larger skewed sets.",
    "explanation": "Paired symmetric case agrees.",
    "hint": "Symmetric 2-point pair.",
    "level": "Advanced",
    "codeExample": "# K-Means 2D K=3 Hand Trace"
  },
  {
    "id": "km-t17-q20",
    "question": "Is WCSS `3.0` purely Intra-Cluster variation?",
    "shortAnswer": "Yes—WCSS measures ONLY intra-cluster squared distances.",
    "explanation": "Lower = tighter clusters.",
    "hint": "Within-cluster sum.",
    "level": "Advanced",
    "codeExample": "# K-Means 2D K=3 Hand Trace"
  },
  {
    "id": "km-t17-q21",
    "question": "What is Total Sum of Squares (`TSS`) vs `BCSS` here (overall mean `=(4.83, 2.5)`)?",
    "shortAnswer": "`TSS = WCSS + BCSS`: separating clusters leaves `WCSS=3.0` tiny relative to total spread!",
    "explanation": "Very high between-cluster separation.",
    "hint": "ANOVA variance split.",
    "level": "Advanced",
    "codeExample": "# K-Means 2D K=3 Hand Trace"
  },
  {
    "id": "km-t17-q22",
    "question": "Why didn't `C(4,4)` switch to `m1(1.5,1.5)` in Iter 2?",
    "shortAnswer": "`d^2(C, m2) = 0.5 << d^2(C, m1) = 12.5`.",
    "explanation": "25× closer to its own cluster center.",
    "hint": "Strong cohesion.",
    "level": "Advanced",
    "codeExample": "# K-Means 2D K=3 Hand Trace"
  },
  {
    "id": "km-t17-q23",
    "question": "Could `C` and `D` sit inside the same `C1` if `K=2` on these exact 6 points?",
    "shortAnswer": "Yes—at `K=2`, either `{A,B,C,D}` merges (`K=2` left vs `{E,F}`) or `{C,D,E,F}` depending on spacing!",
    "explanation": "`(4.5,4.5)` is slightly closer to `(1.5,1.5)` (`18`) vs `(8.5,1.5)` (`25`) -> merges `{A,B,C,D}`!",
    "hint": "Check `d^2`: `3^2+3^2=18` vs `4^2+3^2=25`.",
    "level": "Advanced",
    "codeExample": "# K-Means 2D K=3 Hand Trace"
  },
  {
    "id": "km-t17-q24",
    "question": "Whoa—check that math (`C2` to `C1` = 18 vs `C2` to `C3` = 25): why is that useful?",
    "shortAnswer": "Predicts hierarchical merge hierarchy accurately!",
    "explanation": "Geometry reveals nearest macro clusters.",
    "hint": "Centroid linkage clue.",
    "level": "Advanced",
    "codeExample": "# K-Means 2D K=3 Hand Trace"
  },
  {
    "id": "km-t17-q25",
    "question": "Final golden habit from Worked Example 5?",
    "shortAnswer": "Tabulate `N × K` squared Euclidean values cleanly -> take `mean` per cluster -> verify zero switch!",
    "explanation": "Zero-error 2D K-Means execution.",
    "hint": "Table + Verify.",
    "level": "Advanced",
    "codeExample": "# K-Means 2D K=3 Hand Trace"
  }
];

export default questions;
