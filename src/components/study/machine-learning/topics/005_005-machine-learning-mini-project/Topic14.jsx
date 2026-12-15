import React from "react";
import MiniProjectTopicShell from "../../miniproject/MiniProjectTopicShell";
import labCode from "./topic14_files/project_presentation_lab.py?raw";
import noteText from "./topic14_files/topic14_note.txt?raw";
import { questions } from "./topic14_files/topic14_questions.js";

const TOPIC_DATA = {
  "topicIndex": 14,
  "title": "Project presentation",
  "badgeCategory": "Stage 15 • 5-Minute Executive & Viva Storyboard, Slide Design & Defense Prep",
  "heroSummary": "A sharp **Project Presentation / Viva Defense** sells impact clearly in **5–7 concise slides**: opening with **Real Problem & Impact**, proving **Leak-Free Integrity**, highlighting **Champion vs Baseline (`with visual Profit/PR chart`)**, and answering tough viva questions candidly!",
  "kpis": [
    {
      "label": "Target Deck",
      "value": "6–8 Clean Slides",
      "sub": "Max ~30 words per slide!"
    },
    {
      "label": "Slide 1 Hook",
      "value": "Problem + Cost",
      "sub": "Never start with imports!"
    },
    {
      "label": "Trust Slide",
      "value": "Split + Leak Proof",
      "sub": "Wins instant panel credibility"
    },
    {
      "label": "Viva Shield",
      "value": "5 Hard Questions",
      "sub": "Prepped ahead of Q&A"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "What 7-Slide Storyboard Commands Any Academic Viva or Industry Review?",
      "body": "Keep decks lean and crisp: **Slide 1**: Problem Framing & Cost Stakes (`no 'What is AI' intro!`); **Slide 2**: Data & Observation Cutoff (`leak audit`); **Slide 3**: Clean Split & Pipeline (`Zero overlap`); **Slide 4**: Leaderboard (`Dummy vs Champion ± SE`); **Slide 5**: Business Impact & Live Visual (`Profit vs tau*` / `MdAPE`); **Slide 6**: Error Analysis & Fairness (`DI >= 0.80`); **Slide 7**: Limitations & Live Ops/Kill-Switch!",
      "bulletPoints": [
        "Every slide carries an **Action Title** stating the slide's key insight cleanly",
        "One large readable visual per slide—never 4 overlapping tiny tables",
        "Back up every live demo cleanly with a pre-recorded backup slide/screenshot!"
      ]
    },
    {
      "tag": "WHY",
      "heading": "Why Dense Code-Wall Slides Lose Audiences Inside 45 Seconds",
      "body": "Putting 35 lines of raw Python `GridSearchCV` code or 8-point correlation grids on a projector makes panels tune out immediately—presenters read text awkwardly while examiners jump straight into tough leakage & cost questions!",
      "bulletPoints": [
        "Panels test depth orally (`'Why tau=0.14 instead of 0.50? What leaked if you scaled first?'`)",
        "Concise high-contrast charts let speakers explain intuition verbally cleanly",
        "Anticipating limitations upfront frames you as an engineering expert"
      ]
    },
    {
      "tag": "HOW",
      "heading": "How the 60-Second Problem-Hook & Live Demo Discipline Work",
      "body": "Open speaking cleanly: *'One missed ₹2L loan default wipes profit from 10 repaid loans—so we built a leak-free, explainable PD* pipeline cutting projected losses 38% while preserving Disparate Impact = 0.89.'* Pause, walk Slides 2–6 smoothly, and open Q&A confidently."
    },
    {
      "tag": "WHEN",
      "heading": "When to Split Presentation Emphasis Between Executives vs Technical Panels",
      "body": "With Executives (`product/finance`), dwell longer on **Cost Profit Curves, Reason Codes, & Fallback Safety**; with Engineering Panels, jump briskly into **Slide 3/4/6 (`Pipeline Isolation, 1-SE Parsimony, Worst-OOF Errors, & DI Parity`)**."
    }
  ],
  "metaphors": [
    {
      "title": "Movie Trailer + Director Commentary, Not Reading the Full Script Aloud",
      "text": "Slides are visual anchors (`1 crisp chart + 3 short numbers`), while *your voice* explains the reasoning cleanly—never turn slides into a teleprompter!"
    },
    {
      "title": "Wearing Armor Inside Viva Q&A Before Questions Strike",
      "text": "Prepping concise 20-second answers for the Top-5 panel traps (`Why not Random Forest? Where did you put StandardScaler? Why not Accuracy? How do you monitor drift?`) turns tough vivas into effortless wins."
    }
  ],
  "comparisonTable": {
    "title": "Amateur Slide Deck vs High-Impact Presentation Deck",
    "headers": [
      "Slide Element",
      "Weak Presentation Habit",
      "Strong Technical Deck"
    ],
    "rows": [
      [
        "Text Density",
        "Paragraphs & pasted 30-line Python blocks",
        "Crisp **<= 30 words**, Action Title, bold key metric"
      ],
      [
        "Opening Slide",
        "'Agenda -> Intro to Machine Learning -> Scikit-Learn'",
        "Specific **Real Stakes + Problem + Solution Headline**"
      ],
      [
        "Metrics Displayed",
        "Single `'94% Accuracy!'` banner",
        "`Dummy vs Champion ± SE` + **Unit Cost / Fair Parity** chart"
      ],
      [
        "Live Demo",
        "Typing un-tested live commands hoping Wi-Fi/laptop works",
        "Live `N=1` JSON payload script + cached PNG screenshot backup!"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Action Title Slide",
      "definition": "Slide header phrasing the concrete takeaway (`'Bayes Threshold tau*=0.12 Cuts Loss 41%'`) rather than generic `'Results'`.",
      "relevance": "Keeps distracted panels aligned instantly."
    },
    {
      "term": "Viva Tough-Question Drill",
      "definition": "Pre-rehearsed 20-second crisp verbal answers covering Leak Proof, Cutoff Math, `1-SE`, & Bias Limits.",
      "relevance": "Wins academic & hiring panels decisively."
    },
    {
      "term": "Demo Insurance Policy",
      "definition": "Embedding clean pre-captured static PNG screenshots directly inside Appendix backup slides if live code stalls.",
      "relevance": "Guarantees stress-free presentations."
    },
    {
      "term": "30-Second Hook",
      "definition": "Opening pitch anchoring domain loss, target behavior, & quantified model impact immediately.",
      "relevance": "Sets authoritative tone in first breath."
    }
  ],
  "studioMode": "communication",
  "formulas": [
    {
      "name": "5-Minute Presentation Pacing Budget",
      "equation": "Hook/Data (60s)  ->  Split/Pipeline Proof (60s)  ->  Results/Profit (90s)  ->  Errors/Ethics (60s)  ->  Limit/Close (30s)",
      "note": "Never spend 4 minutes explaining pandas CSV loading and rush final Evaluation in 20 seconds!"
    },
    {
      "name": "Slide Clarity Density Ceiling",
      "equation": "Max_Words_Per_Slide <= 35  |  Min_Font_Size >= 18pt  |  1 Core Chart Per Slide",
      "note": "If rear-row examiners squint to read axis ticks, rebuild the figure with larger typography!"
    }
  ],
  "caseStudies": [
    {
      "domain": "B.Tech/BCA Capstone Viva",
      "title": "7-Slide Deck + 1-Minute `N=1` Risk/Reason-Code Demo Secured Top Marks",
      "detail": "Student ran one pre-tested CLI script printing live Applicant JSON -> `PD=0.42 FLAGGED -> Top Reason: Utilization 89%`, then calmly discussed Rural DI limits.",
      "outcome": "Panel skipped basic syntax grilling cleanly and engaged directly on deployment engineering."
    },
    {
      "domain": "Placement Technical Showcase",
      "title": "Cutting 24 Bloated Slides Down to 7 Action-Titled Insights",
      "detail": "Replaced raw notebook dumps with clean Dot-and-SE Leaderboard + Cost Cutoff Peak + Worst-Error Taxonomy.",
      "outcome": "Recruiters cited crisp communication clarity as top hiring differentiator."
    }
  ],
  "pitfalls": [
    "Spending 70% of talk time on data loading & EDA, then rushing final results as buzzer rings!",
    "Reading bullet paragraphs aloud facing backward toward the screen instead of speaking to the panel.",
    "Unrehearsed live Jupyter re-runs crashing on missing imports or changed directory paths mid-presentation."
  ],
  "bestPractices": [
    "Follow the strict 7-Slide Storyboard keeping font >= 18pt and <= 35 words per slide.",
    "Rehearse your 30-second Business Hook and Top-5 Viva Q&A answers out loud twice.",
    "Keep pre-saved output screenshots ready cleanly in Backup Slides behind Slide 7."
  ],
  "hintPrompt": "Select `Executive Brief` vs `Academic Viva` in Communication Studio below and run Topic 14's pure-Python Slide Pacing & Top-5 Viva Prep Simulator!",
  "diagnosticQuestions": [
    {
      "id": "mp14_d1",
      "scenario": "In a crisp 5-minute Project Defense, you hit Minute 3:30 while still narrating CSV missing-value histograms! What pacing rule got violated?",
      "options": [
        {
          "label": "A",
          "text": "**Time-Budget Collapse**: overspending early minutes on setup leaves <90 seconds for Evaluation, Profit Impact, Error Analysis, & Fairness (`where 70% of marks/decisions sit!`)."
        },
        {
          "label": "B",
          "text": "Because presentations must omit all Evaluation slides"
        },
        {
          "label": "C",
          "text": "Because histograms require 4 minutes each"
        },
        {
          "label": "D",
          "text": "Because ML presentations prohibit visuals"
        }
      ],
      "correct": "A",
      "explanation": "Spend <= 60s framing problem/data; dedicate core time to Split Integrity, Leaderboard, Impact, & Error/Ethics takeaways!"
    },
    {
      "id": "mp14_d2",
      "scenario": "During Q&A an examiner challenges: `'Your accuracy was 86%, why did you pick Logistic over Random Forest at 87%?'` Strongest defense?",
      "options": [
        {
          "label": "A",
          "text": "State exact `1-SE` Rule parity (`+1% sat inside ±1.4% SE`), Logistic's `100x` lower API latency, AND instant exact Reason Codes!"
        },
        {
          "label": "B",
          "text": "'Random Forest crashed my laptop RAM'"
        },
        {
          "label": "C",
          "text": "'Our teacher told us to avoid trees'"
        },
        {
          "label": "D",
          "text": "'Because 86% is larger numerically'"
        }
      ],
      "correct": "A",
      "explanation": "Quantitative statistical parity (`1-SE`), SLA speed, and explainability demonstrate true senior judgment."
    }
  ],
  "labFileName": "project_presentation_lab.py",
  "teacherNote": "Speak cleanly to the decision, show the math cleanly on charts with >=18pt fonts, spend over half your minutes on Splits/Comparison/Impact/Errors/Ethics, and carry verified backup slides!"
};

export default function Topic14() {
  return (
    <MiniProjectTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
