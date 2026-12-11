import React from "react";
import EdaTopicShell from "../../eda/EdaTopicShell";
import labCode from "./topic7_files/basic_data_visualisation_lab.py?raw";
import noteText from "./topic7_files/topic7_note.txt?raw";
import questions from "./topic7_files/topic7_questions.js";

const TOPIC_DATA = {
  "topicIndex": 7,
  "title": "Basic data visualisation",
  "badgeCategory": "Visual Grammar & Chart Selection",
  "heroSummary": "Data visualization maps quantitative dimensions onto visual channels (position, length, color, area) to reveal distributions, trends, clusters, and errors instantaneously — grounded in Cleveland & McGill's graphical perception hierarchy.",
  "kpis": [
    {
      "label": "Top Channel",
      "value": "Common Scale Position",
      "sub": "Highest human accuracy"
    },
    {
      "label": "Worst Channel",
      "value": "3D Pies & Area Bubbles",
      "sub": "Perceptual distortion"
    },
    {
      "label": "Matplotlib Layers",
      "value": "Figure -> Axes -> Artists",
      "sub": "OO API best practice"
    },
    {
      "label": "Accessibility",
      "value": "Colorblind-Safe + Labels",
      "sub": "Clear units & titles"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Is Data Visualization in EDA?",
      "body": "Translating summary tables and raw arrays into structured visual charts so patterns impossible to spot in spreadsheets jump out visually."
    },
    {
      "heading": "Why Does Choice of Plot Matter?",
      "body": "Human eyes decode aligned bar lengths and scatter coordinates far more accurately than 3D pie angles or rainbow colormaps."
    },
    {
      "heading": "How Do We Select the Right Chart?",
      "body": "Match variable count and type: 1 continuous -> Histogram/Box plot; 1 categorical -> Bar chart; 2 continuous -> Scatter plot; time series -> Line chart."
    },
    {
      "heading": "When Are Axes Dishonest?",
      "body": "Truncated non-zero bar baselines exaggerate trivial 2% changes into deceptive 400% visual spikes; dual Y-axes invite false causation."
    }
  ],
  "metaphors": [
    {
      "icon": "🗺️",
      "title": "Kolkata Metro Transit Map",
      "text": "Instead of memorizing 60 tabular station coordinates, color-coded lines and nodes communicate transfers across Salt Lake and Howrah in 2 seconds."
    },
    {
      "icon": "🔬",
      "title": "Microscope Over Spreadsheet",
      "text": "Anscombe's Quartet proves identical statistics can look totally different; visualization acts as an analytical microscope."
    },
    {
      "icon": "🚫",
      "title": "Truncated Axis Illusion",
      "text": "Starting a revenue bar chart at ₹98 instead of ₹0 makes a ₹101 bar look 3x taller than ₹99."
    }
  ],
  "comparisonTable": {
    "headers": [
      "Analytical Question",
      "Variable Types",
      "Recommended Plot",
      "Avoid Using"
    ],
    "rows": [
      [
        "Shape & spread of 1 numeric metric",
        "1 Continuous",
        "Histogram + KDE / Box plot",
        "Bar chart without binning"
      ],
      [
        "Compare discrete group totals",
        "1 Categorical + 1 Numeric",
        "Sorted Bar chart (zero-based)",
        "3D Pie / Radar charts"
      ],
      [
        "Relationship between 2 metrics",
        "2 Continuous",
        "Scatter plot",
        "Line plot on unsorted X"
      ],
      [
        "Compare spreads across groups",
        "1 Categorical + 1 Continuous",
        "Grouped Box plots / Violin plot",
        "Single-bar Mean without error bars"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Pre-attentive Processing",
      "definition": "Rapid visual detection (~200ms) of position, length, hue contrast, and outlier points before conscious reading.",
      "relevance": "Guides where to apply highlight color and annotations."
    },
    {
      "term": "Data-Ink Ratio (Tufte)",
      "definition": "Proportion of graphic ink dedicated strictly to non-redundant data representation versus decorative gridlines or 3D fluff.",
      "relevance": "Removing heavy chartjunk sharpens insight clarity."
    },
    {
      "term": "Visual Channel Hierarchy",
      "definition": "Ranking accuracy: aligned position > length > angle/slope > area > volume > color saturation.",
      "relevance": "Explains why bar & scatter beat pie & bubble plots."
    },
    {
      "term": "Overplotting",
      "definition": "Dense overlapping scatter points obscuring underlying cluster density.",
      "relevance": "Solved by alpha transparency, hexbin plots, or subsampling."
    }
  ],
  "studioMode": "eda_workflow",
  "formulas": [
    {
      "name": "Data-Ink Ratio (Tufte)",
      "equation": "Data_Ink_Ratio = (Ink used for data values) / (Total ink used in graphic)",
      "notes": "Strive to maximize ratio by stripping 3D bevels, dark heavy gridlines, and redundant legends."
    },
    {
      "name": "Chart Selection Decision Mapping",
      "equation": "(#Num, #Cat) -> (1,0): Hist/Box | (0-1,1): Bar | (2,0): Scatter | (Time): Line",
      "notes": "Never use a line chart unless X has genuine sequential/temporal ordering."
    }
  ],
  "caseStudies": [
    {
      "location": "Kolkata Monthly UPI Dashboard",
      "title": "Fixing a Deceptive Non-Zero Bar Chart",
      "detail": "Baseline at ₹95,000 exaggerated a small 3% dip; resetting bar baseline to ₹0 restored honest visual proportion."
    },
    {
      "location": "Barrackpore Coaching Cohort Comparison",
      "title": "Replacing Pie Chart with Sorted Horizontal Bars",
      "detail": "Comparing 8 localities' enrollments became instant when switched from cluttered pie wedges to sorted horizontal bars."
    }
  ],
  "pitfalls": [
    "Using Pie Charts with >5 slices or tiny <3% wedges that are impossible to visually compare.",
    "Truncating the Y-axis on Bar Charts (must ALWAYS start at 0 because height encodes magnitude).",
    "Plotting unsorted unordered categories with connected Line Plots, implying false sequential continuity."
  ],
  "bestPractices": [
    "Always label axes with explicit units (e.g., `Price (₹ Lakhs)`, `Time (mins)`) and informative titles.",
    "Highlight the key finding color in accent hue (`#38bdf8`) while keeping baseline bars neutral.",
    "Use Matplotlib's object-oriented `fig, ax = plt.subplots()` API instead of global `plt` state for complex subplots."
  ],
  "hintPrompt": "Why must a Bar Chart ALWAYS include zero on its value axis, whereas a Line Chart or Scatter Plot often zooms into `[min, max]` around a trend?",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "You want to compare student attendance counts across 7 West Bengal centres. Which chart ensures highest reading accuracy?",
      "options": [
        {
          "label": "A",
          "text": "7-slice 3D Pie Chart"
        },
        {
          "label": "B",
          "text": "Sorted Horizontal Bar Chart starting at 0"
        }
      ],
      "correct": "B",
      "explanation": "Position/length along a common baseline beats area/angle estimation in Pie charts."
    },
    {
      "id": 2,
      "scenario": "10,000 scatter points form an unreadable solid blue blob in the middle. What EDA visual fix helps most?",
      "options": [
        {
          "label": "A",
          "text": "Increase dot radius to 12px"
        },
        {
          "label": "B",
          "text": "Set low alpha=0.15 transparency or use a 2D hexbin/density plot"
        }
      ],
      "correct": "B",
      "explanation": "Transparency (`alpha`) and hexbin aggregation reveal hidden high-density cores."
    }
  ],
  "labFileName": "basic_data_visualisation_lab.py",
  "teacherNote": "A great EDA plot answers one clear question in 3 seconds without a wall of legend text! Keep your Y-axis at 0 on Bar Charts, put exact units like ₹ or % on every axis, and never ship a 3D pie chart. — Sukanta Hui"
};

export default function Topic7() {
  return (
    <EdaTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
