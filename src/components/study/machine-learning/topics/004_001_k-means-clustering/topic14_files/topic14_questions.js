const questions = [
  {
    "id": "km-t14-q1",
    "question": "What makes MockScore + PracticeHours suitable for 2D student clustering?",
    "shortAnswer": "Captures both outcome performance and study effort simultaneously.",
    "explanation": "Rich 2D portrait of learner state.",
    "hint": "Result + habit.",
    "level": "Basic",
    "codeExample": "# Student Grouping"
  },
  {
    "id": "km-t14-q2",
    "question": "Why standardize Practice Hours beside Mock Score (%)?",
    "shortAnswer": "`40..95` spreads far wider than `1.4..7.8`, biasing unscaled distance toward Score alone.",
    "explanation": "Scaling restores 50/50 weight.",
    "hint": "Units differ strongly.",
    "level": "Basic",
    "codeExample": "# Student Grouping"
  },
  {
    "id": "km-t14-q3",
    "question": "How does `silhouette_samples()` help individual student placement?",
    "shortAnswer": "Pinpoints borderline students whose score `s(i)` is close to 0.",
    "explanation": "Lets mentors decide placement empathetically.",
    "hint": "Individual diagnostic score.",
    "level": "Basic",
    "codeExample": "# Student Grouping"
  },
  {
    "id": "km-t14-q4",
    "question": "Should student cluster labels ever be treated as permanent IQ ratings?",
    "shortAnswer": "Never—they reflect current habit + topic mastery snapshot only.",
    "explanation": "Re-cluster regularly to capture growth.",
    "hint": "Dynamic progress state.",
    "level": "Basic",
    "codeExample": "# Student Grouping"
  },
  {
    "id": "km-t14-q5",
    "question": "What could a 'High Practice Hrs + Low Mock Score' point look like visually?",
    "shortAnswer": "An off-diagonal point sitting away from the main diagonal trend.",
    "explanation": "Signals study inefficiency needing qualitative coaching.",
    "hint": "High effort, blocked outcome.",
    "level": "Basic",
    "codeExample": "# Student Grouping"
  },
  {
    "id": "km-t14-q6",
    "question": "Why prefer `n_init=20` on small 9–30 student classroom datasets?",
    "shortAnswer": "Fast computation and guarantees exact global-best cluster centroids.",
    "explanation": "Small N eliminates runtime worries.",
    "hint": "Cheap certainty.",
    "level": "Basic",
    "codeExample": "# Student Grouping"
  },
  {
    "id": "km-t14-q7",
    "question": "What happens if K=2 is used on our 3-track student dataset?",
    "shortAnswer": "Two tracks merge (e.g., Foundation + Steady), inflating WCSS and hiding support gaps.",
    "explanation": "K=3 matches the actual 3 natural groups cleanly.",
    "hint": "Check Silhouette peak.",
    "level": "Basic",
    "codeExample": "# Student Grouping"
  },
  {
    "id": "km-t14-q8",
    "question": "How can an institute use student clusters cleanly for peer pairing?",
    "shortAnswer": "Pair Steady Learners together on slightly challenging labs where neither overwhelms the other.",
    "explanation": "Builds confidence across equal pacing.",
    "hint": "Peer zone of proximal development.",
    "level": "Basic",
    "codeExample": "# Student Grouping"
  },
  {
    "id": "km-t14-q9",
    "question": "If a student skips 3 mock exams (`NaN`), can K-Means place them?",
    "shortAnswer": "Not until missing values are imputed or assigned an alternate onboarding track.",
    "explanation": "Euclidean distance rejects NaNs.",
    "hint": "Handle missing marks explicitly.",
    "level": "Intermediate",
    "codeExample": "# Student Grouping"
  },
  {
    "id": "km-t14-q10",
    "question": "Why sort student clusters by `mean(Score)` before displaying labels?",
    "shortAnswer": "Prevents Cluster `0` randomly meaning Top Performers today and Foundation tomorrow.",
    "explanation": "Consistent UI/report naming across runs.",
    "hint": "Order-by-metric mapping.",
    "level": "Intermediate",
    "codeExample": "# Student Grouping"
  },
  {
    "id": "km-t14-q11",
    "question": "Can attendance percentage be added as a 3rd clustering axis?",
    "shortAnswer": "Yes—scale all 3 features together and check if 3D Silhouette stays high.",
    "explanation": "Adds regularity signal cleanly.",
    "hint": "Multi-axis cohorting.",
    "level": "Intermediate",
    "codeExample": "# Student Grouping"
  },
  {
    "id": "km-t14-q12",
    "question": "Why is K-Means better than hardcoded `score < 50` rules here?",
    "shortAnswer": "Captures multivariate density automatically rather than fragile manual thresholds.",
    "explanation": "Adapts naturally if an exam was unusually hard!",
    "hint": "Relative distribution adaptation.",
    "level": "Intermediate",
    "codeExample": "# Student Grouping"
  },
  {
    "id": "km-t14-q13",
    "question": "WAIT—if an entire class found an exam super hard (avg drops 15%), how does K-Means behave?",
    "shortAnswer": "Re-centers cleanly on relative cohort spread (`StandardScaler` zero-centers cohort mean).",
    "explanation": "Avoids misclassifying everyone as Foundation automatically.",
    "hint": "Relative peer comparison.",
    "level": "Intermediate",
    "codeExample": "# Student Grouping"
  },
  {
    "id": "km-t14-q14",
    "question": "What does negative `s(i)` for one learner indicate?",
    "shortAnswer": "Closer to a neighboring cluster's centroid—likely poorly placed by convex shape or outlier!",
    "explanation": "Warrants manual mentor check.",
    "hint": "Wrong-side boundary flag.",
    "level": "Intermediate",
    "codeExample": "# Student Grouping"
  },
  {
    "id": "km-t14-q15",
    "question": "Is K-Means here Supervised or Unsupervised?",
    "shortAnswer": "Unsupervised—no pre-assigned historical track labels `y` were used.",
    "explanation": "Tracks emerged purely from feature distance.",
    "hint": "Zero y column.",
    "level": "Intermediate",
    "codeExample": "# Student Grouping"
  },
  {
    "id": "km-t14-q16",
    "question": "How do we assign a newly enrolled learner after Month 1 Quiz?",
    "shortAnswer": "Scale using saved training mean/SD and call `km.predict()`.",
    "explanation": "No full batch re-fit required mid-month.",
    "hint": "Fast batch placement.",
    "level": "Intermediate",
    "codeExample": "# Student Grouping"
  },
  {
    "id": "km-t14-q17",
    "question": "Does adding student Roll Number improve clustering?",
    "shortAnswer": "No—Roll Number injects pure noise into Euclidean distance.",
    "explanation": "Drop administrative identifiers strictly.",
    "hint": "Never include IDs.",
    "level": "Intermediate",
    "codeExample": "# Student Grouping"
  },
  {
    "id": "km-t14-q18",
    "question": "Could DBSCAN fail slightly if Top, Steady, and Foundation sit in closely spaced bands?",
    "shortAnswer": "Single eps might merge bands; K-Means cleanly creates 3 target cohort tiers!",
    "explanation": "Operational fixed-K grouping is K-Means' sweet spot.",
    "hint": "Need K exact tiers.",
    "level": "Intermediate",
    "codeExample": "# Student Grouping"
  },
  {
    "id": "km-t14-q19",
    "question": "What is the main risk of K-Means with too small K (`K=1`)?",
    "shortAnswer": "Everyone sits in one mixed classroom (`highest WCSS`), zero personalization!",
    "explanation": "Zero segmentation gain.",
    "hint": "One size fits nobody.",
    "level": "Advanced",
    "codeExample": "# Student Grouping"
  },
  {
    "id": "km-t14-q20",
    "question": "What is the risk of K too large (`K=10` for 30 learners)?",
    "shortAnswer": "Over-fragmented tiny 2-3 person groups impossible to schedule separately.",
    "explanation": "Balance granularity with teacher capacity.",
    "hint": "Practical K constraint.",
    "level": "Advanced",
    "codeExample": "# Student Grouping"
  },
  {
    "id": "km-t14-q21",
    "question": "How do we verify 3 student cohorts visually in dashboards?",
    "shortAnswer": "Scatter plot `MockScore` vs `PracticeHours` colored by track with star centroids.",
    "explanation": "Zero ambiguity for teachers & parents.",
    "hint": "Clear 2D cohort map.",
    "level": "Advanced",
    "codeExample": "# Student Grouping"
  },
  {
    "id": "km-t14-q22",
    "question": "Can K-Means reveal hidden drop-out risk?",
    "shortAnswer": "Members sliding toward low Hours + low Score centroids provide early alert!",
    "explanation": "Early supportive outreach improves retention.",
    "hint": "Trajectory watch.",
    "level": "Advanced",
    "codeExample": "# Student Grouping"
  },
  {
    "id": "km-t14-q23",
    "question": "Does student K-Means depend on feature column order (`[Score, Hrs]` vs `[Hrs, Score]`)?",
    "shortAnswer": "No—Euclidean distance sums across dimensions symmetrically (`a² + b² = b² + a²`).",
    "explanation": "Feature order invariant cleanly.",
    "hint": "Symmetric squared sum.",
    "level": "Advanced",
    "codeExample": "# Student Grouping"
  },
  {
    "id": "km-t14-q24",
    "question": "Why examine `mean` AND `min/max` inside each student cluster?",
    "shortAnswer": "Confirms actual score boundaries so syllabus pacing stays aligned.",
    "explanation": "Descriptive cluster profiling.",
    "hint": "Inspect cluster stats.",
    "level": "Advanced",
    "codeExample": "# Student Grouping"
  },
  {
    "id": "km-t14-q25",
    "question": "Core lesson of Worked Example 2?",
    "shortAnswer": "Standardize effort + scores, cluster into actionable support tiers, and check per-student silhouettes!",
    "explanation": "Empathetic data-driven coaching.",
    "hint": "Scale + cluster + verify.",
    "level": "Advanced",
    "codeExample": "# Student Grouping"
  }
];

export default questions;
