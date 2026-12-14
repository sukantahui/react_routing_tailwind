import React from "react";
import EntropyTopicShell from "../../entropy/EntropyTopicShell";
import labCode from "./topic10_files/worked_example_3_selecting_the_root_node_lab.py?raw";
import noteText from "./topic10_files/topic10_note.txt?raw";
import questions from "./topic10_files/topic10_questions.js";

const TOPIC_DATA = {
  "topicIndex": 10,
  "title": "Worked Example 3: Selecting the root node",
  "badgeCategory": "Worked Case Study 3 • Classic 14-Row Root Node Tournament",
  "heroSummary": "Full verified walk-through of Tom Mitchell / Ross Quinlan's iconic **14-row Play Tennis benchmark** (`[9 Yes, 5 No] -> H = 0.9403 bits`): computing conditional entropies & exact Information Gains across ALL 4 attributes (`Outlook, Humidity, Windy, Temperature`) to elect `Outlook` strictly at Depth 0 Root, then expanding Depth 1 cleanly!",
  "kpis": [
    {
      "label": "Root Dataset",
      "value": "N=14 [9Y, 5N]",
      "sub": "H(S) = 0.9403 bits"
    },
    {
      "label": "#1 Outlook IG",
      "value": "+0.2467 bits",
      "sub": "ROOT WINNER (Overcast pure!)"
    },
    {
      "label": "#2 Humidity IG",
      "value": "+0.1518 bits",
      "sub": "Runner-up (Sunny subtree winner)"
    },
    {
      "label": "#3/#4 Windy/Temp",
      "value": "+0.0481 / +0.0292",
      "sub": "Weakest global predictors"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "Why Is the 14-Row Play Tennis Table Every ML Course's Gold Standard?",
      "body": "Tiny enough to verify every fraction by hand (`N=14`), yet rich enough to showcase multi-way branching (`Outlook`), a 100% pure Depth-1 Leaf (`Overcast`), a 50/50 trap (`Windy Strong`), and full subtree recursion (`Humidity` under `Sunny`, `Windy` under `Rain`)!"
    },
    {
      "heading": "Step-by-Step Verification: Why Does `Outlook` Beat `Humidity` at Root?",
      "body": "`Outlook` routes `4/14` records cleanly into pure **`Overcast [4 Yes, 0 No]` (`0.000` bits!)** giving Weighted `H = (10/14)*0.9710 = 0.6935` -> **`IG = +0.2467 bits`**, comfortably topping `Humidity (+0.1518)`, `Windy (+0.0481)`, and `Temperature (+0.0292)`!"
    },
    {
      "heading": "What Happens Recursively Right Below Elected Root `Outlook`?",
      "body": "`Overcast` terminates immediately as Leaf `YES`; `Sunny [2Y, 3N]` (`n=5`) runs a fresh Gain competition and elects **`Humidity`** (`High->No [0,3], Normal->Yes [2,0]` -> `IG = +0.9710`!!); `Rain [3Y, 2N]` (`n=5`) elects **`Windy`** (`Weak->Yes [3,0], Strong->No [0,2]` -> `IG = +0.9710`!!)!"
    },
    {
      "heading": "When Have You Completely Finished Constructing the Classic Play Tennis Tree?",
      "body": "Notice that in JUST **Depth 2** (`Root Outlook` + `Internal Humidity` + `Internal Windy`), **Temperature never even gets used** because ALL 5 leaves hit `100%` pure classification!"
    }
  ],
  "metaphors": [
    {
      "icon": "🎾",
      "title": "Four Meteorologists Voting on Game Day",
      "text": "Checking `Outlook` first lets `Overcast` immediately cancel all further checks (`4/14` solved instantly!); `Sunny` only checks `Humidity`; `Rain` only checks `Wind`!"
    },
    {
      "icon": "🚫",
      "title": "Unused Attribute (`Temperature` Dropped!)",
      "text": "Even though `Temperature` carried nonzero initial `IG (+0.0292)`, once `Outlook -> Humidity / Windy` resolved everything in 2 moves, `Temperature` exited untouched!"
    },
    {
      "icon": "👑",
      "title": "Root Election Scoreboard",
      "text": "`Outlook (+0.247) > Humidity (+0.152) > Windy (+0.048) > Temperature (+0.029)` — exact deterministic scoreboard."
    }
  ],
  "comparisonTable": {
    "headers": [
      "Rank & Feature",
      "Branch Breakdown `[Yes, No]`",
      "Weighted Child Entropy",
      "Exact Information Gain",
      "Role in Final Tree"
    ],
    "rows": [
      [
        "**#1 Outlook**",
        "Sunny `[2,3]`, Overcast **`[4,0]`**, Rain `[3,2]`",
        "`0.6935 bits`",
        "**`+0.2467 bits`**",
        "**ROOT NODE (Depth 0)**"
      ],
      [
        "**#2 Humidity**",
        "High `[3,4]` (`0.9852`), Normal `[6,1]` (`0.5917`)",
        "`0.7885 bits`",
        "`+0.1518 bits`",
        "Internal Node under **`Sunny`**"
      ],
      [
        "**#3 Windy**",
        "Weak `[6,2]` (`0.8113`), Strong `[3,3]` (`1.0000`)",
        "`0.8922 bits`",
        "`+0.0481 bits`",
        "Internal Node under **`Rain`**"
      ],
      [
        "**#4 Temperature**",
        "Hot `[2,2]`, Mild `[4,2]`, Cool `[3,1]`",
        "`0.9111 bits`",
        "`+0.0292 bits`",
        "**Unused!** Subtrees pure before needing it!"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Full Subtree Induction (`ID3`)",
      "definition": "Repeating Root selection cleanly inside every impure branch (`Sunny` & `Rain`) until all paths hit `0.000` pure leaves.",
      "relevance": "Builds the complete canonical Play Tennis tree!"
    },
    {
      "term": "Depth-1 Pure Shortcut (`Overcast`)",
      "definition": "`Outlook = Overcast` yields `[4 Yes, 0 No]` (`0.000` bits) immediately—zero extra questions needed under Overcast!",
      "relevance": "Demonstrates asymmetric leaf termination cleanly."
    },
    {
      "term": "Unused Feature Elimination",
      "definition": "Attribute `Temperature` carries tiny `0.0292` gain globally and `0.000` necessity once `Humidity` & `Windy` resolve leaves at Depth 2.",
      "relevance": "Natural implicit feature selection inside Decision Trees!"
    },
    {
      "term": "Play Tennis Root Leaderboard",
      "definition": "Canonical exam values: `0.9403` parent; gains `0.2467, 0.1518, 0.0481, 0.0292`.",
      "relevance": "Immediate diagnostic verification table!"
    }
  ],
  "studioMode": "worked",
  "formulas": [
    {
      "name": "Root Play Tennis Baseline `[9Y, 5N]`",
      "equation": "H(S) = −(9/14)log₂(9/14) − (5/14)log₂(5/14) = 0.9403 bits",
      "notes": "Unconditional Root chaos."
    },
    {
      "name": "Outlook Gain Proof",
      "equation": "IG(S, Outlook) = 0.9403 − [ (5/14)(0.9710) + (4/14)(0) + (5/14)(0.9710) ] = +0.2467 bits",
      "notes": "Dominant #1 Root election winner!"
    },
    {
      "name": "Subtree Sunny (`n=5 [2Y, 3N]`, H=0.9710) -> Humidity Wins!",
      "equation": "Humidity under Sunny splits High [0Y, 3N] (H=0) & Normal [2Y, 0N] (H=0)  ⇒  IG = +0.9710 bits (100% pure!)",
      "notes": "Solves entire Sunny branch cleanly in 1 split!"
    },
    {
      "name": "Subtree Rain (`n=5 [3Y, 2N]`, H=0.9710) -> Windy Wins!",
      "equation": "Windy under Rain splits Weak [3Y, 0N] (H=0) & Strong [0Y, 2N] (H=0)  ⇒  IG = +0.9710 bits (100% pure!)",
      "notes": "Solves entire Rain branch cleanly in 1 split!"
    }
  ],
  "caseStudies": [
    {
      "location": "Quinlan's Play Tennis (1986)",
      "title": "Verifying Complete 14-Row Tree Down to ALL 5 Pure Leaves!",
      "detail": "Our Topic 10 Python lab builds this EXACT 14-row matrix from raw strings, runs real ID3 Entropy recursion, elects `Outlook` -> `Humidity/Windy`, and hits `100%` match (`zero Temperature splits needed!`)!"
    },
    {
      "location": "Notice Gain Ratio Check on Play Tennis!",
      "title": "Does `Humidity` (2-way) Beat `Outlook` (3-way) Under C4.5 **Gain Ratio**?!",
      "detail": "`SplitInfo(Outlook [5,4,5]) = 1.577 -> GR = 0.2467 / 1.577 = 0.1564`; `SplitInfo(Humidity [7,7]) = 1.000 -> GR = 0.1518 / 1.000 = 0.1518`!! `Outlook` STILL narrowly wins BOTH IG AND Gain Ratio (`0.1564 > 0.1518`)!!"
    },
    {
      "location": "Barrackpore Tuition Demo",
      "title": "Explaining Why Global Rank #3 (`Windy`) Beat #2 (`Humidity`) Inside `Rain`!",
      "detail": "Under `Rain [3Y, 2N]`, `Humidity` actually stays weak (`High [1Y,1N], Normal [2Y,1N]`), whereas `Windy` splits cleanly `3/3 Weak & 0/2 Strong`—proof that conditional subgroup gain can invert global rankings!"
    },
    {
      "location": "Implicit Feature Pruning",
      "title": "`Temperature` Completely Unused Without Setting Any Drop List",
      "detail": "Natural greedy depth-2 resolution automatically filtered out weaker Temperature automatically."
    }
  ],
  "pitfalls": [
    "Thinking `Windy` can't win under `Rain` just because `Humidity` beat `Windy` at Depth 0 Root (`always recompute conditional Gain fresh inside EVERY branch subset!`).",
    "Forgetting `Overcast` stays a Leaf (`cannot expand further once [4, 0] reaches 0.000 bits!`).",
    "Assuming `Temperature` wasn't tested at all (`it WAS tested at Root AND inside Sunny/Rain—and lost to pure splits at every step!`).",
    "Forgetting `Humidity` on `Sunny` has `0.9710` conditional Gain even though `Humidity` only had `0.1518` global Gain at Root!"
  ],
  "bestPractices": [
    "Always build the full `N=14` Root comparison table (`Outlook, Humidity, Windy, Temp`) clearly first.",
    "Once Root branches split data, filter strictly to the matching subset (`5 Sunny rows` or `5 Rain rows`) before recalculating `Gain` inside Depth 1!",
    "Double check `C4.5 Gain Ratio` (`0.1564 vs 0.1518`) too when comparing 3-way vs 2-way features.",
    "Trace unseen forecast `(Sunny, Cool, High, Strong)` cleanly straight down the built tree -> `NO`!"
  ],
  "hintPrompt": "Wait—check that cool C4.5 detail inside Case Studies! Under raw `IG`, `Outlook (+0.2467)` beats `Humidity (+0.1518)` widely; under `Gain Ratio` (`dividing Outlook by SplitInfo 1.577`), **`Outlook (0.1564)` STILL beats `Humidity (0.1518)`**—though way tighter!!",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "In the classic 14-row Play Tennis dataset (`Outlook +0.2467`, `Humidity +0.1518`, `Windy +0.0481`, `Temp +0.0292`), which node becomes Root AND which child becomes an immediate Depth-1 pure Leaf?",
      "options": [
        {
          "label": "A",
          "text": "**`Outlook`** wins Root (`+0.2467`), and its **`Overcast [4 Yes, 0 No]`** branch becomes an immediate pure `YES` Leaf!"
        },
        {
          "label": "B",
          "text": "`Humidity` wins Root, and `Normal` is pure `[6, 0]`"
        },
        {
          "label": "C",
          "text": "`Windy` wins Root, and `Weak` is pure"
        },
        {
          "label": "D",
          "text": "`Outlook` wins Root, and `Sunny` is pure `[5, 0]`"
        }
      ],
      "correct": "A",
      "explanation": "All 4 Overcast days played Tennis cleanly, terminating that branch at Depth 1!"
    },
    {
      "id": 2,
      "scenario": "After electing `Outlook` at Root, we inspect the `5` **`Rain`** rows (`[3 Yes, 2 No]`). Why does **`Windy`** win the `Rain` internal node instead of `Humidity`?",
      "options": [
        {
          "label": "A",
          "text": "Inside the `5` Rain rows, `Windy` splits cleanly `Weak [3Y, 0N]` & `Strong [0Y, 2N]` (`Gain = +0.9710 bits 100% pure!`), beating Humidity locally!"
        },
        {
          "label": "B",
          "text": "Because `Humidity` is banned after losing Root"
        },
        {
          "label": "C",
          "text": "Because Rain + Windy can't take logarithms"
        },
        {
          "label": "D",
          "text": "Random tie break selected Windy"
        }
      ],
      "correct": "A",
      "explanation": "Conditional gain inside subgroup `Rain` makes `Windy` 100% decisive locally!"
    }
  ],
  "labFileName": "worked_example_3_selecting_the_root_node_lab.py",
  "teacherNote": "Master Worked Example 3: Selecting the root node (Worked Case Study 3 • Classic 14-Row Root Node Tournament) step by step: always filter non-zero proportions cleanly before applying log2, verify population weights (N_v / N) in weighted entropy sums, double-check that removed Information Gain + remaining Child Entropy equals Parent Entropy, and execute the attached Python lab cleanly."
};

const Topic10 = () => (
  <EntropyTopicShell
    {...TOPIC_DATA}
    labCode={labCode}
    noteText={noteText}
    questions={questions}
  />
);

export default Topic10;
