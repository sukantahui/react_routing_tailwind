const questions = [
  {
    "id": "dt-t4-q1",
    "question": "What is a Branch inside a Decision Tree?",
    "shortAnswer": "A directional edge connecting a parent node to a child node matching a specific split condition outcome.",
    "explanation": "Represents `True` / `False` or categorical value arrows.",
    "hint": "Conditional arrow.",
    "level": "Basic",
    "codeExample": "# Decision Tree Branch"
  },
  {
    "id": "dt-t4-q2",
    "question": "How many Branches originate from EVERY Internal Split Node in scikit-learn (`CART`)?",
    "shortAnswer": "Strictly `2` binary branches (`<= threshold` Left vs `> threshold` Right).",
    "explanation": "CART is always binary.",
    "hint": "Left and Right.",
    "level": "Basic",
    "codeExample": "# Decision Tree Branch"
  },
  {
    "id": "dt-t4-q3",
    "question": "State the Total Branch / Edge theorem for ANY tree of `V` nodes.",
    "shortAnswer": "`Total Branches E = V - 1`.",
    "explanation": "Root has 0 incoming edges; every other node has exactly 1.",
    "hint": "Nodes minus 1.",
    "level": "Basic",
    "codeExample": "# Decision Tree Branch"
  },
  {
    "id": "dt-t4-q4",
    "question": "What happens if an observation evaluates `False` on `<= t`?",
    "shortAnswer": "It strictly evaluates `True` on `> t` and routes down the Right branch.",
    "explanation": "Mutually exclusive & exhaustive partitioning.",
    "hint": "Zero gaps.",
    "level": "Basic",
    "codeExample": "# Decision Tree Branch"
  },
  {
    "id": "dt-t4-q5",
    "question": "Why avoid pairing `x < 50` and `x > 50` on manual branches?",
    "shortAnswer": "Drops `x == 50` into a dead zone! Always pair `<=` with `>` or `<` with `>=`.",
    "explanation": "Boundary safety.",
    "hint": "Must cover exact equality.",
    "level": "Basic",
    "codeExample": "# Decision Tree Branch"
  },
  {
    "id": "dt-t4-q6",
    "question": "Does Sample Count stay conserved across all outgoing branches of a parent node?",
    "shortAnswer": "Yes (`n_parent == sum(n_children)` always in standard trees).",
    "explanation": "Points are routed, never cloned or lost.",
    "hint": "Partition conservation.",
    "level": "Basic",
    "codeExample": "# Decision Tree Branch"
  },
  {
    "id": "dt-t4-q7",
    "question": "Compare binary branching (`CART`) vs multi-way branching (`ID3`) on a feature with 50 cities.",
    "shortAnswer": "ID3 spawns 50 parallel branches instantly (`data starvation!`), whereas CART groups binary cuts cleanly.",
    "explanation": "Avoids ultra-thin sample starvation.",
    "hint": "2 vs 50 branches.",
    "level": "Basic",
    "codeExample": "# Decision Tree Branch"
  },
  {
    "id": "dt-t4-q8",
    "question": "What does 'Pruning a Branch' mean visually?",
    "shortAnswer": "Removing the sub-tree hanging beneath an Internal Node and replacing that node directly with a Leaf.",
    "explanation": "Trims noisy complexity.",
    "hint": "Cut off downward sub-branches.",
    "level": "Basic",
    "codeExample": "# Decision Tree Branch"
  },
  {
    "id": "dt-t4-q9",
    "question": "If a single path from Root to Leaf walks across `4` branches, what is that Leaf's depth?",
    "shortAnswer": "`Depth = 4`.",
    "explanation": "Edge count along the path equals depth.",
    "hint": "Count steps.",
    "level": "Intermediate",
    "codeExample": "# Decision Tree Branch"
  },
  {
    "id": "dt-t4-q10",
    "question": "Can two branches from DIFFERENT parts of the tree re-join downward at the same child node?",
    "shortAnswer": "Never in a Tree! Re-joining forms a DAG (`Decision Diagram`), NOT a Decision Tree.",
    "explanation": "Strict tree constraint: 1 parent per child.",
    "hint": "Trees never merge back.",
    "level": "Intermediate",
    "codeExample": "# Decision Tree Branch"
  },
  {
    "id": "dt-t4-q11",
    "question": "What warns you visually when inspecting branches on `plot_tree` showing `[n_left = 998, n_right = 2]`?",
    "shortAnswer": "Extreme outlier-chasing branch splitting off 2 isolated points—prune or raise `min_samples_leaf`!",
    "explanation": "Imbalanced split smell.",
    "hint": "2-sample tail branch.",
    "level": "Intermediate",
    "codeExample": "# Decision Tree Branch"
  },
  {
    "id": "dt-t4-q12",
    "question": "In Python `tree_`, which child branch receives values `x <= threshold`?",
    "shortAnswer": "`children_left[node_id]` (`True` left by sklearn convention!).",
    "explanation": "Consistent orientation in visualizations.",
    "hint": "Left = True (<=).",
    "level": "Intermediate",
    "codeExample": "# Decision Tree Branch"
  },
  {
    "id": "dt-t4-q13",
    "question": "Does a Leaf Node have any outgoing branches?",
    "shortAnswer": "Zero—a Leaf terminates its branch path completely.",
    "explanation": "Terminal end of line.",
    "hint": "0 outgoing arrows.",
    "level": "Intermediate",
    "codeExample": "# Decision Tree Branch"
  },
  {
    "id": "dt-t4-q14",
    "question": "Can an `if / elif / else` cascade turn into equivalent binary branches?",
    "shortAnswer": "Yes—any finite multi-way branch sequence converts cleanly into equivalent nested binary branches.",
    "explanation": "Universal expressiveness of CART.",
    "hint": "Binary expresses any finite split.",
    "level": "Intermediate",
    "codeExample": "# Decision Tree Branch"
  },
  {
    "id": "dt-t4-q15",
    "question": "What happens on `sklearn >=1.3` when an unseen observation contains `NaN` at a branch node?",
    "shortAnswer": "Routes automatically down whichever branch (`left` or `right`) minimized training impurity best with NaNs!",
    "explanation": "Missing-value aware branching.",
    "hint": "Learned default edge.",
    "level": "Intermediate",
    "codeExample": "# Decision Tree Branch"
  },
  {
    "id": "dt-t4-q16",
    "question": "Why does each downward branch reduce remaining feature variance/ambiguity?",
    "shortAnswer": "Filters data closer toward homogeneous targets (`shrinks uncertainty step by step`).",
    "explanation": "Divide-and-conquer progression.",
    "hint": "Smaller purer pockets.",
    "level": "Intermediate",
    "codeExample": "# Decision Tree Branch"
  },
  {
    "id": "dt-t4-q17",
    "question": "If you trace a branch path of `3` steps, how many `AND` clauses appear in the leaf's Decision Rule?",
    "shortAnswer": "Exact `3` `AND` conditions (`1` per traversed branch!).",
    "explanation": "1-to-1 rule correspondence.",
    "hint": "1 edge = 1 clause.",
    "level": "Intermediate",
    "codeExample": "# Decision Tree Branch"
  },
  {
    "id": "dt-t4-q18",
    "question": "Wait: if you flip ALL `<=` to `>` signs and swap left/right pointers cleanly, does anything break?",
    "shortAnswer": "Identical predictions—tree symmetry merely flips horizontally.",
    "explanation": "Orientation invariant.",
    "hint": "Mirror tree identical.",
    "level": "Intermediate",
    "codeExample": "# Decision Tree Branch"
  },
  {
    "id": "dt-t4-q19",
    "question": "Why are horizontal/vertical branch splits inefficient for tilted correlations (`Height` vs `Weight`)?",
    "shortAnswer": "Needs many zig-zag alternating branches on `Height` then `Weight` to step along a diagonal line.",
    "explanation": "Staircase artifact.",
    "hint": "Orthogonal axis cuts.",
    "level": "Advanced",
    "codeExample": "# Decision Tree Branch"
  },
  {
    "id": "dt-t4-q20",
    "question": "What does branch thickness visually symbolize in `dtreeviz` / custom SVGs?",
    "shortAnswer": "Proportional sample count (`n`) flowing down that edge—thick high-traffic paths vs thin niche tails!",
    "explanation": "Instant diagnostic readability.",
    "hint": "Edge weight = traffic.",
    "level": "Advanced",
    "codeExample": "# Decision Tree Branch"
  },
  {
    "id": "dt-t4-q21",
    "question": "Can a branch condition evaluate an equality test (`Feature == 1`) directly?",
    "shortAnswer": "On `0/1` encoded flags, `Feature <= 0.5` (`False -> 1`) is mathematically identical to `Feature == 0` vs `== 1`!",
    "explanation": "Binary cutoff handles booleans cleanly.",
    "hint": "Threshold 0.5 separates 0/1.",
    "level": "Advanced",
    "codeExample": "# Decision Tree Branch"
  },
  {
    "id": "dt-t4-q22",
    "question": "How many Branches does a single-split Decision Stump contain?",
    "shortAnswer": "`2` branches (`1 Root -> 2 Leaves`, `V=3 -> E=2`).",
    "explanation": "Simplest branched tree.",
    "hint": "Left + Right.",
    "level": "Advanced",
    "codeExample": "# Decision Tree Branch"
  },
  {
    "id": "dt-t4-q23",
    "question": "Does evaluating an unused branch waste inference CPU time on a single observation?",
    "shortAnswer": "No—inference evaluates strictly ONE branch direction per node visited.",
    "explanation": "Single-branch routing.",
    "hint": "Follow 1 edge only.",
    "level": "Advanced",
    "codeExample": "# Decision Tree Branch"
  },
  {
    "id": "dt-t4-q24",
    "question": "Verify quickly: Tree with 21 Nodes has how many Branches?",
    "shortAnswer": "`20` Branches (`V - 1`).",
    "explanation": "Applies to binary and multi-way trees identically!",
    "hint": "Always `V - 1`.",
    "level": "Advanced",
    "codeExample": "# Decision Tree Branch"
  },
  {
    "id": "dt-t4-q25",
    "question": "Takeaway summary of Decision Tree Branches?",
    "shortAnswer": "Mutually exclusive directional edges conserving data flow downward until terminal leaves.",
    "explanation": "Connective tissue of rules.",
    "hint": "Zero-gap routing edges.",
    "level": "Advanced",
    "codeExample": "# Decision Tree Branch"
  }
];

export default questions;
