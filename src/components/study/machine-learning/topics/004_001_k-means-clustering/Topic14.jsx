import React from "react";
import KmeansTopicShell from "../../kmeans/KmeansTopicShell";
import labCode from "./topic14_files/worked_example_2_student_grouping_lab.py?raw";
import noteText from "./topic14_files/topic14_note.txt?raw";
import questions from "./topic14_files/topic14_questions.js";

const TOPIC_DATA = {
  "topicIndex": 14,
  "title": "Worked Example 2: Student grouping",
  "badgeCategory": "Worked Case Study 2 • Academic Cohort Discovery",
  "heroSummary": "Grouping Barrackpore coding institute learners (Sachin, Mahima, Susmita, Abhronila, Debangshu, Swadeep, Tuhina & peers) using Mock Score (%) and Weekly Lab Practice Hours to tailor mentorship pacing fairly.",
  "kpis": [
    {
      "label": "Features Used",
      "value": "MockScore%, PracticeHrs",
      "sub": "Assessment + effort axes"
    },
    {
      "label": "Cohorts Discovered",
      "value": "K = 3 Learning Tracks",
      "sub": "Top, Steady, Foundation"
    },
    {
      "label": "Diagnostic Insight",
      "value": "Effort vs Mastery Gap",
      "sub": "Identifies hidden blockers"
    },
    {
      "label": "Scaling Needed?",
      "value": "YES (100 vs 8 hrs)",
      "sub": "Score range > Practice hrs"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Is Unsupervised Student Cohort Grouping?",
      "body": "Clustering pairs exam outcomes (`0–100%`) with effort (`weekly practice hours`) to discover homogenous study tracks without rigid cutoffs like arbitrary '>75%'. "
    },
    {
      "heading": "Why Cluster Effort + Score Instead of Single Mark Cutoffs?",
      "body": "Two learners both scoring `68%` need different help if one practices `8 hrs/wk` (conceptual bottleneck!) vs `1.5 hrs/wk` (low engagement!)."
    },
    {
      "heading": "How Does Sukanta Hui Profile the Resulting Centroids?",
      "body": "Scale features -> fit `K=3` -> map centroids: Top Performers (`~86%, 7.5 hrs`) -> Advanced Capstone; Steady Learners (`~68%, 4.2 hrs`) -> Revision Drills; Foundation Group (`~44%, 1.5 hrs`) -> Guided Bootcamps."
    },
    {
      "heading": "When Should Learning Tracks Update?",
      "body": "Monthly after unit tests so learners promoted by extra practice seamlessly graduate up tracks!"
    }
  ],
  "metaphors": [
    {
      "icon": "🎓",
      "title": "Adaptive Coaching Batches",
      "text": "Instead of boring fast learners or leaving beginners behind, cohesive peer groups let mentors pitch exact challenge level!"
    },
    {
      "icon": "⏱️",
      "title": "Score Without Effort vs Effort Without Score",
      "text": "2D clustering exposes learners working hard with low return vs learners cruising effortlessly."
    },
    {
      "icon": "🚦",
      "title": "Three Supportive Study Lanes",
      "text": "Express Lane (86%, 7.5h), Steady Cruise (68%, 4.2h), Guided Support (44%, 1.5h)."
    }
  ],
  "comparisonTable": {
    "headers": [
      "Discovered Group",
      "Avg Mock Score",
      "Avg Practice Hrs/Wk",
      "Recommended Intervention"
    ],
    "rows": [
      [
        "Top Performers (C0)",
        "~86%",
        "~7.5 hrs/wk",
        "Competitive GATE/Board synthesis projects"
      ],
      [
        "Steady Learners (C1)",
        "~68%",
        "~4.2 hrs/wk",
        "Structured error-log reviews & timed drills"
      ],
      [
        "Foundation Support (C2)",
        "~44%",
        "~1.5 hrs/wk",
        "1-on-1 fundamentals lab + daily check-ins"
      ],
      [
        "Outlier Watchlist",
        "High Hours + Low Score",
        "e.g. 8 hrs & 45%",
        "Urgent study-method coaching (high motivation, wrong approach!)"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Cohort Discovery",
      "definition": "Finding natural peer learning groups across continuous engagement & test scores.",
      "relevance": "Powers differentiated instruction."
    },
    {
      "term": "Feature Equalization",
      "definition": "Scaling percentage (`0..100`) alongside weekly hours (`0..10`) via `StandardScaler`.",
      "relevance": "Gives practice effort full clustering voice."
    },
    {
      "term": "Cohort Boundary Review",
      "definition": "Manually inspecting students near Voronoi midpoints between two groups.",
      "relevance": "Supports empathetic educator judgement."
    },
    {
      "term": "Non-Punitive Clustering",
      "definition": "Using clusters strictly for personalized support rather than permanent labels.",
      "relevance": "Ethical EdTech standard!"
    }
  ],
  "studioMode": "worked",
  "formulas": [
    {
      "name": "Standardized Effort-Score Space",
      "equation": "z_Score = (Score − μ_S) / σ_S,   z_Hrs = (Hrs − μ_H) / σ_H",
      "notes": "Brings `[0..100]` and `[1..8]` to equal footing."
    },
    {
      "name": "Student Assignment Rule",
      "equation": "track(i) = argmin_k [ (z_Score,i − μ_S,k)² + (z_Hrs,i − μ_H,k)² ]",
      "notes": "Nearest centroid picks study batch."
    },
    {
      "name": "Cohort Mean Update",
      "equation": "μ_k = (1 / |C_k|) Σ_{i ∈ C_k} x_i",
      "notes": "Exact arithmetic balance point of each track."
    },
    {
      "name": "Silhouette Quality Verification",
      "equation": "mean(s_i) > 0.50 confirms distinct learner tracks",
      "notes": "Check whether students actually separate vs forming one continuous diagonal."
    }
  ],
  "caseStudies": [
    {
      "location": "Barrackpore Coder & AccoTax",
      "title": "Matching Doubt-Clearing Sessions to 3 Clusters",
      "detail": "Separating Foundation learners saved 40% class friction while Top Performers tackled live full-stack challenges."
    },
    {
      "location": "Naihati Coding Bootcamp",
      "title": "Catching High-Effort Low-Score Learners Early",
      "detail": "Cluster distances spotted learners studying 7+ hours with flawed debugging habits."
    },
    {
      "location": "Kolkata University Prep Cell",
      "title": "Weekly Migration Tracking",
      "detail": "Measured how many Foundation members climbed into Steady Learners within 4 weeks of guided practice."
    },
    {
      "location": "Online MOOC Forum",
      "title": "Team Pairing Within Same Cluster",
      "detail": "Matched similarly paced peers for hackathon teams, preventing free-riding mismatches."
    }
  ],
  "pitfalls": [
    "Forgetting `StandardScaler` so `Score (0-100)` completely overpowers `Practice Hours (1-8)` by 150x variance!",
    "Treating continuous student talent as permanent immutable boxes instead of dynamic monthly states.",
    "Feeding sensitive unscaled demographic IDs into distance clustering.",
    "Using raw arbitrary Cluster 0/1/2 IDs on certificates instead of meaningful descriptive tracks."
  ],
  "bestPractices": [
    "Always standardize numeric student metrics (`Score, Hours, Attendance`) cleanly.",
    "Inspect borderline students (lowest personal Silhouette score `s_i`) individually before placing.",
    "Re-cluster after major mock exams so improving learners advance effortlessly.",
    "Share actionable next habits (`+2 hrs structured lab`) alongside group insights."
  ],
  "hintPrompt": "Watch how scaling `Practice Hours (1..8)` beside `Mock Score (40..95)` changes assignments for borderline students!",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "If you run K-Means WITHOUT scaling `[MockScore (40..95), PracticeHours (1..8)]`, which feature dictates clustering almost exclusively?",
      "options": [
        {
          "label": "A",
          "text": "`MockScore` (range 55 -> variance 3025x scale gap over small hour integers!)"
        },
        {
          "label": "B",
          "text": "`PracticeHours`"
        },
        {
          "label": "C",
          "text": "Both equally"
        },
        {
          "label": "D",
          "text": "Neither—KMeans randomizes weights"
        }
      ],
      "correct": "A",
      "explanation": "Raw squared differences on `0..100` dwarf differences on `1..8`."
    },
    {
      "id": 2,
      "scenario": "A student gets `s(i) = 0.04` in Silhouette checks after student grouping. What does this tell mentor Sukanta Hui?",
      "options": [
        {
          "label": "A",
          "text": "The student sits right on the boundary between two neighboring tracks and could fit either cohort!"
        },
        {
          "label": "B",
          "text": "Their data contains NaN"
        },
        {
          "label": "C",
          "text": "They scored 100% on the exam"
        },
        {
          "label": "D",
          "text": "Clustering failed completely for everyone"
        }
      ],
      "correct": "A",
      "explanation": "Near-zero Silhouette `a(i) ≈ b(i)` flags an ambiguous borderline member."
    }
  ],
  "labFileName": "worked_example_2_student_grouping_lab.py",
  "teacherNote": "Focus carefully on the core intuition of Worked Example 2: Student grouping (Worked Case Study 2 • Academic Cohort Discovery). Whenever applying Euclidean distance in real Barrackpore/Kolkata tabular work, inspect feature scales first, verify monotonic WCSS drops across iterations, and run the attached Python lab line by line before moving on."
};

const Topic14 = () => (
  <KmeansTopicShell
    {...TOPIC_DATA}
    labCode={labCode}
    noteText={noteText}
    questions={questions}
  />
);

export default Topic14;
