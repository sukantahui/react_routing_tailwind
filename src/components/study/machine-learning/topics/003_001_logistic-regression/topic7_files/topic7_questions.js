/**
 * Topic 7: Decision boundary
 * 25 Graded Assessment Questions (Basic to Advanced)
 * Author: Sukanta Hui | Coder & AccoTax | Barrackpore, WB
 */

const questions = [
  {
    "id": "logreg-t7-q1",
    "question": "Define a Decision Boundary cleanly.",
    "shortAnswer": "The geometric surface where predicted class probability ties the classification cutoff (p = τ).",
    "explanation": "Points strictly on one side get Class 1; points on the opposite side get Class 0.",
    "hint": "Threshold indifference frontier in feature space.",
    "level": "Basic",
    "codeExample": "# At tau=0.5: w1*x1 + w2*x2 + b = 0"
  },
  {
    "id": "logreg-t7-q2",
    "question": "How many dimensions does a linear decision boundary occupy inside d-dimensional feature space?",
    "shortAnswer": "d - 1 dimensions (point in 1D, line in 2D, plane in 3D).",
    "explanation": "Adding 1 weight constraint removes 1 degree of freedom.",
    "hint": "Slice reduces dimension by 1.",
    "level": "Basic",
    "codeExample": "# 2D features -> 1D line boundary"
  },
  {
    "id": "logreg-t7-q3",
    "question": "Express the 2D boundary line w₁x₁ + w₂x₂ + b = 0 in slope-intercept form.",
    "shortAnswer": "x₂ = -(w₁ / w₂) x₁ - (b / w₂).",
    "explanation": "Clearly holds whenever w₂ != 0; if w₂ == 0, boundary is a vertical line x₁ = -b/w₁.",
    "hint": "Solve linearly for vertical axis x₂.",
    "level": "Basic",
    "codeExample": "x2_line = -(w1 * x1 + b) / w2"
  },
  {
    "id": "logreg-t7-q4",
    "question": "What direction does weight vector w = [w₁, w₂] point relative to the boundary?",
    "shortAnswer": "Strictly perpendicular (normal) to the boundary pointing into the Positive Class (Y=1) half-space.",
    "explanation": "Moving in direction +w raises logit z maximally.",
    "hint": "90-degree normal direction toward Class 1.",
    "level": "Intermediate",
    "codeExample": "# Dot product with boundary tangent vector equals 0"
  },
  {
    "id": "logreg-t7-q5",
    "question": "How does changing bias b move a 2D boundary line geometrically?",
    "shortAnswer": "Shifts (translates) the line parallelly without changing its slope or tilt angle.",
    "explanation": "Slope -(w₁/w₂) depends strictly on weights, never on bias b.",
    "hint": "Intercept mover only.",
    "level": "Basic",
    "codeExample": "# Changing b slides boundary along normal vector w"
  },
  {
    "id": "logreg-t7-q6",
    "question": "How does changing threshold τ from 0.50 to 0.80 move the decision boundary?",
    "shortAnswer": "Translates the boundary parallelly further into the Positive Class half-space (since w·x + b = +1.386).",
    "explanation": "Demands larger z margin before labeling Class 1.",
    "hint": "Threshold shift behaves identically to shifting b!",
    "level": "Intermediate",
    "codeExample": "rhs = math.log(tau / (1.0 - tau))  # w.x + b = rhs"
  },
  {
    "id": "logreg-t7-q7",
    "question": "Write the signed perpendicular distance from point x to boundary w·x + b = 0.",
    "shortAnswer": "(w·x + b) / ||w||₂.",
    "explanation": "Positive on Class-1 side, negative on Class-0 side, exact 0 on boundary.",
    "hint": "Standard plane-point distance from analytic geometry.",
    "level": "Intermediate",
    "codeExample": "norm_w = math.hypot(w1, w2); dist = (w1*x1 + w2*x2 + b) / norm_w"
  },
  {
    "id": "logreg-t7-q8",
    "question": "What happens if all weights AND bias are doubled (`2w, 2b`) simultaneously?",
    "shortAnswer": "The decision boundary line stays in the EXACT same location, while probability gradients sharpen steeper across it!",
    "explanation": "Setting 2w·x + 2b = 0 divides by 2 back to w·x + b = 0!",
    "hint": "Same geometry; steeper confidence transition!",
    "level": "Advanced",
    "codeExample": "# 2*(w*x + b) = 0 <=> w*x + b = 0, yet z doubles -> sharper p!"
  },
  {
    "id": "logreg-t7-q9",
    "question": "Why can't pure linear Logistic Regression solve the 2D XOR pattern?",
    "shortAnswer": "Opposite diagonals belong to the same class, making no single straight line separate all 4 corners cleanly.",
    "explanation": "Maximum achievable accuracy with 1 straight line on clean XOR is 75% (3/4).",
    "hint": "Try slicing diagonally — opposite corners always block one straight cut.",
    "level": "Intermediate",
    "codeExample": "# XOR corners: (0,0)->0, (1,1)->0, (0,1)->1, (1,0)->1"
  },
  {
    "id": "logreg-t7-q10",
    "question": "How do you solve XOR or circular regions while still using Logistic Regression?",
    "shortAnswer": "Add polynomial/interaction features such as x₁·x₂ (for XOR) or x₁² + x₂² (for circles).",
    "explanation": "Linearly separating expanded features maps back to curved boundaries in original (x₁, x₂) space.",
    "hint": "Basis expansion bends flat planes cleanly!",
    "level": "Intermediate",
    "codeExample": "z_circle = -(x1**2 + x2**2) + R**2"
  },
  {
    "id": "logreg-t7-q11",
    "question": "What happens to weights in unregularized Logistic Regression on a strictly linearly separable dataset?",
    "shortAnswer": "Weights diverge toward infinity (`||w|| -> ∞`) trying to push probabilities infinitely close to 0 and 1.",
    "explanation": "L2 regularization stops weight magnitude explosion cleanly while preserving clean margin.",
    "hint": "Maximum likelihood lacks finite bounds on separable data!",
    "level": "Advanced",
    "codeExample": "# Use L2 C=1.0 so separable boundary weights converge finitely"
  },
  {
    "id": "logreg-t7-q12",
    "question": "Compare Logistic Regression's boundary with Decision Trees' boundaries.",
    "shortAnswer": "Logistic Regression uses one tilted hyperplane; Decision Trees use axis-aligned orthogonal staircase cuts (x_j < c).",
    "explanation": "If true boundary runs diagonally (e.g. x₁ + x₂ = 10), Logistic Regression splits cleanly in 1 line while trees need dozens of staircase steps!",
    "hint": "Diagonal line vs staircase boxes.",
    "level": "Intermediate",
    "codeExample": "# Diagonal boundary x1 + x2 >= 10 fits Logistic Regression effortlessly!"
  },
  {
    "id": "logreg-t7-q13",
    "question": "Compare Logistic Regression's boundary with K-Nearest Neighbors (KNN).",
    "shortAnswer": "Logistic Regression draws one global smooth hyperplane; KNN produces jagged local Voronoi cells.",
    "explanation": "Logistic Regression is smooth & low-variance; KNN can bend wildly around local noise for small K.",
    "hint": "Global parametric line vs local piecewise pockets.",
    "level": "Basic",
    "codeExample": "# Global hyperplane vs local K-neighborhood patches"
  },
  {
    "id": "logreg-t7-q14",
    "question": "What does a vertical boundary x₁ = 5 imply about weight w₂ in 2D?",
    "shortAnswer": "w₂ = 0 (vertical feature x₂ plays zero role in separating the classes).",
    "explanation": "Setting w₂ = 0 leaves w₁x₁ + b = 0 -> x₁ = -b/w₁.",
    "hint": "Vertical line depends solely on x₁.",
    "level": "Intermediate",
    "codeExample": "# Vertical split x1 = -b/w1 when w2 == 0"
  },
  {
    "id": "logreg-t7-q15",
    "question": "How can a model classify 3 classes cleanly using linear boundaries?",
    "shortAnswer": "Pairwise differences (w_i - w_j)·x + (b_i - b_j) = 0 slice space into convex polygonal regions.",
    "explanation": "Each class owns one convex cell in Softmax.",
    "hint": "Convex Voronoi-like partition of space.",
    "level": "Advanced",
    "codeExample": "# Tie boundary between class A & B: z_A == z_B"
  },
  {
    "id": "logreg-t7-q16",
    "question": "Does feature scaling change the final geometric boundary line visually (when unregularized)?",
    "shortAnswer": "Once adjusted back to raw units, an unregularized global optimum produces the same geometric line; WITH L2 regularization, scaling DOES change where the optimal boundary lands!",
    "explanation": "Standardizing ensures penalty affects all coordinates fairly.",
    "hint": "Regularization depends heavily on feature units!",
    "level": "Advanced",
    "codeExample": "# With L2 penalty, standardize before fitting boundary"
  },
  {
    "id": "logreg-t7-q17",
    "question": "Compute the 50% boundary value for 1D model z = -2.0·x + 10.0.",
    "shortAnswer": "x* = -10.0 / (-2.0) = 5.0.",
    "explanation": "Check: -2(5) + 10 = 0 -> σ(0) = 0.50.",
    "hint": "Notice negative slope flips Class 1 to x < 5.0!",
    "level": "Basic",
    "codeExample": "# For w < 0, x < 5 yields z > 0 => Class 1!"
  },
  {
    "id": "logreg-t7-q18",
    "question": "Why do samples near the decision boundary have highest uncertainty?",
    "shortAnswer": "Because z ≈ 0 places probability right around p ≈ 0.50 and gradient σ(1-σ) near peak 0.25.",
    "explanation": "Active learning often queries human labels specifically on samples closest to the boundary!",
    "hint": "Close to boundary = maximal ambiguity.",
    "level": "Intermediate",
    "codeExample": "uncertain_idx = min(range(len(z_vals)), key=lambda i: abs(z_vals[i]))"
  },
  {
    "id": "logreg-t7-q19",
    "question": "How do you draw a 2D boundary programmatically in Python without hardcoding?",
    "shortAnswer": "Evaluate x₂ = -(w₁·x₁ + b) / w₂ over two edge points x₁_min and x₁_max and connect cleanly.",
    "explanation": "Two endpoints suffice completely for any straight line!",
    "hint": "Line needs only start and end coordinates.",
    "level": "Basic",
    "codeExample": "y_ends = [-(w1*x + b)/w2 for x in (x_min, x_max)]"
  },
  {
    "id": "logreg-t7-q20",
    "question": "What if two classes heavily overlap in feature space with no clear gap?",
    "shortAnswer": "Linear boundary minimizes total Log-Loss cleanly right through the maximum overlap saddle while outputting honest ~0.50 probabilities there.",
    "explanation": "Logistic Regression never crashes on non-separable overlapping clusters — in fact overlap prevents infinite weights!",
    "hint": "Overlap naturally regularizes MLE likelihood!",
    "level": "Intermediate",
    "codeExample": "# Overlap acts naturally against parameter explosion"
  },
  {
    "id": "logreg-t7-q21",
    "question": "In Ichapur store data: if weight on Bill_Amount is 0.002 and Age is 0.15, is Age really stronger?",
    "shortAnswer": "Not necessarily! ₹1,000 change × 0.002 = +2.0 logit, beating +1 year × 0.15!",
    "explanation": "Raw weights depend on units; only standardized weights reveal boundary orientation fairly.",
    "hint": "Always compare standardized `w * std(x)`!",
    "level": "Intermediate",
    "codeExample": "# Standardized importance = abs(w_j * std_j)"
  },
  {
    "id": "logreg-t7-q22",
    "question": "What happens to the boundary margin if L2 penalty shrinks weights ||w|| toward 0?",
    "shortAnswer": "Geometric line stays roughly placed, while probability contour bands (e.g. p=0.25 to p=0.75) widen apart smoothly.",
    "explanation": "Softens overconfident predictions near noisy points.",
    "hint": "Smaller ||w|| = wider uncertainty corridor.",
    "level": "Advanced",
    "codeExample": "# Width between p=0.27 & p=0.73 is 2.0 / ||w||"
  },
  {
    "id": "logreg-t7-q23",
    "question": "Check geometry: Point A has z = +3.5, Point B has z = -3.5. Which sits closer to the boundary?",
    "shortAnswer": "Equidistant! Both sit exactly |3.5| / ||w|| units away on opposite sides.",
    "explanation": "Symmetry of signed hyperplane distance.",
    "hint": "Magnitudes match at exact distance.",
    "level": "Basic",
    "codeExample": "# |+3.5| / ||w|| == |-3.5| / ||w||"
  },
  {
    "id": "logreg-t7-q24",
    "question": "Can removing bias b (`fit_intercept=False`) break real classification data?",
    "shortAnswer": "Yes! Forces separating line straight through origin (0, 0), ruining accuracy unless data is centered at zero.",
    "explanation": "Keep `fit_intercept=True` in nearly all practical pipelines.",
    "hint": "Don't trap boundary at (0,0)!",
    "level": "Basic",
    "codeExample": "LogisticRegression(fit_intercept=True)"
  },
  {
    "id": "logreg-t7-q25",
    "question": "Summary: Write the exact condition determining which side of `3x₁ - 2x₂ - 6 = 0` point `(4, 1)` sits on.",
    "shortAnswer": "z = 3(4) - 2(1) - 6 = +4 > 0 -> Positive Class 1 side (p = σ(4) ≈ 98.2%)!",
    "explanation": "Evaluate linear expression sign directly.",
    "hint": "Positive sign => Class 1; Negative sign => Class 0.",
    "level": "Basic",
    "codeExample": "z = 3*4 - 2*1 - 6  # +4 -> Class 1"
  }
];

export default questions;
