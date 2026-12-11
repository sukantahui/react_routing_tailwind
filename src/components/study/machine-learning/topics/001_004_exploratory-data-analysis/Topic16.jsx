import React from "react";
import EdaTopicShell from "../../eda/EdaTopicShell";
import labCode from "./topic16_files/worked_example_3_detecting_an_outlier_using_a_box_plot_lab.py?raw";
import noteText from "./topic16_files/topic16_note.txt?raw";
import questions from "./topic16_files/topic16_questions.js";

const TOPIC_DATA = {
  "topicIndex": 16,
  "title": "Worked Example 3: Detecting an outlier using a box plot",
  "badgeCategory": "Step-by-Step Numerical Proof",
  "heroSummary": "Master the exact step-by-step arithmetic of finding Q1, Median (Q2), Q3, IQR, Tukey Inner Fences (1.5×IQR), Tukey Outer Fences (3.0×IQR), Whisker Endpoints, and Outlier flags from raw sorted data — verified against Matplotlib/NumPy conventions.",
  "kpis": [
    {
      "label": "Step 1",
      "value": "Sort Ascending",
      "sub": "Never skip sorting"
    },
    {
      "label": "Step 2",
      "value": "Q1, Q2, Q3 & IQR",
      "sub": "IQR = Q3 - Q1"
    },
    {
      "label": "Step 3",
      "value": "Q1-1.5·IQR .. Q3+1.5·IQR",
      "sub": "Compute Exact Fences"
    },
    {
      "label": "Step 4",
      "value": "Pin Whiskers & Dots",
      "sub": "Max/Min inlier endpoints"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Does This Worked Example Demonstrate?",
      "body": "Hand-by-hand step-by-step computation of every box-plot milestone and outlier flag on concrete datasets, matching Python exact arithmetic."
    },
    {
      "heading": "Why Walk Through Exact Quartile Arithmetic?",
      "body": "Students frequently lose exam marks by setting whisker limits directly to `Q3 + 1.5*IQR` instead of the largest observed value inside the fence!"
    },
    {
      "heading": "How Are Odd vs Even Partition Quartiles Handled?",
      "body": "Linear interpolation `(N-1)*q` (NumPy/Pandas default) vs Tukey lower/upper half splitting — knowing both prevents rounding surprises on small N."
    },
    {
      "heading": "When Is a Flagged Dot Mild vs Extreme?",
      "body": "Between `1.5×IQR` and `3.0×IQR` lies a mild outlier; beyond `3.0×IQR` sits an extreme anomaly demanding root-cause investigation."
    }
  ],
  "metaphors": [
    {
      "icon": "📐",
      "title": "Step-by-Step Blueprint Audit",
      "text": "Sort -> Split Median -> Find Q1/Q3 -> Measure Box Width (IQR) -> Build 1.5x Fence -> Stop Whiskers on Real Points."
    },
    {
      "icon": "🔎",
      "title": "Mild Warning vs Red Siren",
      "text": "`1.5 × IQR` flashes an amber inspection light; `3.0 × IQR` triggers the red emergency siren."
    },
    {
      "icon": "📊",
      "title": "Live Visual Cross-Check",
      "text": "Always trace hand-calculated Q1/Q3/Fences against the SVG Box Plot slider directly above!"
    }
  ],
  "comparisonTable": {
    "headers": [
      "Worked Step",
      "Example Array: [12, 15, 16, 18, 19, 21, 22, 24, 25, 28, 62]",
      "Computed Value"
    ],
    "rows": [
      [
        "1. Sort Ascending (N = 11)",
        "Already sorted indices 0..10",
        "N = 11 elements"
      ],
      [
        "2. Median (Q2 at idx 5)",
        "Middle element index (11-1)/2 = 5",
        "21"
      ],
      [
        "3. Q1 & Q3 (lower/upper halves)",
        "Lower half [12,15,16,18,19] -> Q1=16; Upper [22,24,25,28,62] -> Q3=25 (or linear interp 17 & 24.5)",
        "IQR = 9 (25 - 16)"
      ],
      [
        "4. Fences [Q1-1.5·IQR, Q3+1.5·IQR]",
        "[16 - 13.5, 25 + 13.5] = [2.5, 38.5]",
        "Whiskers: [12, 28]; Outlier: [62]!"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Tukey Hinge / Half-Split Method",
      "definition": "Computing Q1 as the median of values strictly below (or up to) Median, and Q3 as median of upper half.",
      "relevance": "Fastest manual exam technique on odd/even lists."
    },
    {
      "term": "Linear Percentile Interpolation",
      "definition": "NumPy/Pandas default `pos = (N-1)*q`, interpolating linearly between adjacent indices.",
      "relevance": "Used internally by `matplotlib.pyplot.boxplot` and `df.quantile()`."
    },
    {
      "term": "Whisker Endpoint Inlier",
      "definition": "Exact minimum/maximum actual observation inside `[Fence_Low, Fence_High]`.",
      "relevance": "Whiskers NEVER float out into empty space past real points!"
    },
    {
      "term": "Root-Cause Decision",
      "definition": "Verifying whether flagged value `62` is valid rare peak or measurement typo before editing.",
      "relevance": "Separates sound engineering from blind deletion."
    }
  ],
  "studioMode": "boxplot_outliers",
  "formulas": [
    {
      "name": "Tukey 4-Step Boxplot Recipe",
      "equation": "IQR = Q3 - Q1  =>  Low = Q1 - 1.5*IQR, High = Q3 + 1.5*IQR",
      "notes": "Upper Whisker = max(x <= High); Lower Whisker = min(x >= Low); Outliers = {x < Low or x > High}."
    },
    {
      "name": "Extreme Anomaly Boundary (3.0x)",
      "equation": "Extreme_High = Q3 + 3.0 * IQR   |   Extreme_Low = Q1 - 3.0 * IQR",
      "notes": "For Q1=16, Q3=25, IQR=9: Extreme_High = 25 + 27 = 52 -> 62 (> 52) is an EXTREME outlier!"
    }
  ],
  "caseStudies": [
    {
      "location": "Barrackpore Tuition Response Latency",
      "title": "Isolating 62-Minute Server Hang via 4-Step Proof",
      "detail": "Nine API calls resolved in 12–28 ms while one cold timeout spiked to 62 ms (`> 3.0×IQR = 52`), isolated cleanly by Box Plot trace."
    },
    {
      "location": "Kolkata Monthly Electricity Bill Audit",
      "title": "Distinguishing Mild vs Extreme Summer Bill",
      "detail": "Checking 1.5x vs 3.0x fences kept mild AC summer bills inliers while catching a 3-month cumulative billing meter spike (`₹18,400`)."
    }
  ],
  "pitfalls": [
    "Drawing upper whisker all the way to `Q3 + 1.5*IQR = 38.5` when the actual largest inlier in data is `28`!",
    "Computing Q1 and Q3 before sorting the dataset ascending.",
    "Dropping `62` automatically before checking whether it was an authentic delay event."
  ],
  "bestPractices": [
    "Always write out sorted indices explicitly when computing quartiles by hand.",
    "Verify whisker endpoints match actual array elements inside the fences.",
    "Report BOTH mild (`1.5×IQR`) and extreme (`3.0×IQR`) thresholds in anomaly reports."
  ],
  "hintPrompt": "In `[12, 15, 16, 18, 19, 21, 22, 24, 25, 28, 62]`, why does the upper whisker stop at `28` instead of `38.5`?",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "Given sorted data with Q1 = 20, Q3 = 32, and values `[8, 18, ..., 44, 65]`. Where does Upper Whisker stop (`k=1.5`)?",
      "options": [
        {
          "label": "A",
          "text": "At 44 (largest observation <= Upper Fence 50)"
        },
        {
          "label": "B",
          "text": "At 50 (exact fence number)"
        }
      ],
      "correct": "A",
      "explanation": "IQR = 12, Upper Fence = 32 + 18 = 50. Largest point <= 50 is 44; 65 is plotted as an outlier dot."
    },
    {
      "id": 2,
      "scenario": "In that same problem (`Q1=20, Q3=32, IQR=12`), is `65` a Mild outlier or an Extreme (`3.0*IQR`) outlier?",
      "options": [
        {
          "label": "A",
          "text": "Mild only (< 3.0*IQR)"
        },
        {
          "label": "B",
          "text": "Moderate/Mild? Wait: Extreme Fence = 32 + 36 = 68, so 65 <= 68 is Mild (> 50 and <= 68)!"
        }
      ],
      "correct": "B",
      "explanation": "50 < 65 <= 68 places 65 strictly in the Mild (`1.5x–3.0x`) outlier band!"
    }
  ],
  "labFileName": "worked_example_3_detecting_an_outlier_using_a_box_plot_lab.py",
  "teacherNote": "Write the 4 steps every single time on exams and in interviews: Sort -> Q1/Med/Q3 -> IQR -> Fences (`Q1-1.5*IQR .. Q3+1.5*IQR`) -> Stop whiskers on real values inside fences! Never draw whiskers blindly to the fence number itself. — Sukanta Hui"
};

export default function Topic16() {
  return (
    <EdaTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
