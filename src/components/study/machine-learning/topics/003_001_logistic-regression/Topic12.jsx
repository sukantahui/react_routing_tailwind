import React from "react";
import LogRegTopicShell from "../../logreg/LogRegTopicShell";
import labCode from "./topic12_files/worked_example_3_customer_churn_prediction_lab.py?raw";
import noteText from "./topic12_files/topic12_note.txt?raw";
import questions from "./topic12_files/topic12_questions.js";

const TOPIC_DATA = {
  "topicIndex": 12,
  "title": "Worked Example 3: Customer churn prediction",
  "badgeCategory": "Worked Example • Telecom & SaaS Retention",
  "heroSummary": "Build and analyze a Customer Churn Risk Classifier for a Kolkata telecom & broadband network using Support Tickets (X₁) and Recent Bill Hike % (X₂). Explore multiplicative Odds Ratios, Recall-oriented retention threshold τ = 0.35, and retention campaign ROI math in Rupees.",
  "kpis": [
    {
      "label": "Churn Logit",
      "value": "0.72X₁ + 0.06X₂ - 3.2",
      "sub": "Tickets + Bill Hike drive churn"
    },
    {
      "label": "Ticket Odds Boost",
      "value": "e^0.72 ≈ 2.05×",
      "sub": "Each complaint DOUBLES churn odds"
    },
    {
      "label": "Retention Cutoff",
      "value": "τ = 0.35 (Proactive)",
      "sub": "Catches silent churners early"
    },
    {
      "label": "ROI Goal",
      "value": "₹200 Offer vs ₹3,600 CLV",
      "sub": "Retention offer pays off massively"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Is Customer Churn Prediction?",
      "body": "Churn prediction estimates P(Customer Leaves Next Month = 1 | Usage & Friction Signals) using recent Customer Support Tickets (X₁) and Monthly Tariff/Bill Hike % (X₂), modeled cleanly by z = 0.72·X₁ + 0.06·X₂ - 3.20."
    },
    {
      "heading": "Why Encode `Churned = 1` and Tune Threshold Down to τ = 0.35?",
      "body": "Acquiring a new broadband subscriber costs ~₹3,600 in installation and marketing, whereas retaining an unhappy user via a ₹200 loyalty credit costs almost nothing! Catching more silent churners demands lower threshold τ = 0.35."
    },
    {
      "heading": "How Do We Rank Retention Budgets via Probability Output?",
      "body": "Even above τ = 0.35, sorting users by P(Churn) directs expensive VIP care calls first to p > 0.75 complaints while automating ₹100 SMS vouchers for 0.35–0.65 users."
    },
    {
      "heading": "When Should Logistic Weights Guide Root-Cause Product Fixes?",
      "body": "Inspecting `exp(0.72) = 2.05×` highlights immediately to product managers that reducing repeat unresolved support tickets cuts churn far faster than small price tweaks!"
    }
  ],
  "metaphors": [
    {
      "icon": "🔥",
      "title": "Complaint Spark Multiplier (2.05×)",
      "text": "Every unresolved support ticket acts like doubling dry wood on customer frustration (×2.05 odds) — fixing ticket 2 before ticket 3 prevents walkouts."
    },
    {
      "icon": "🎁",
      "title": "Cheap Umbrella Before the Storm (τ = 0.35)",
      "text": "Offering a ₹200 retention discount at just 35% churn risk protects a ₹3,600 lifetime subscriber value effortlessly."
    },
    {
      "icon": "📉",
      "title": "Leaky Bucket Patching",
      "text": "Marketing pours new customers into the top of the bucket; Logistic Churn scoring patches holes along the bottom cleanly."
    }
  ],
  "comparisonTable": {
    "headers": [
      "Subscriber",
      "Support Tickets X₁",
      "Bill Hike X₂%",
      "Logit z",
      "P(Churn)",
      "Retention Action (τ=0.35)"
    ],
    "rows": [
      [
        "Swadeep (Barrackpore)",
        "0 tickets",
        "5%",
        "0 + 0.30 - 3.20 = -2.90",
        "5.2%",
        "Safe — Standard Service"
      ],
      [
        "Tuhina (Shyamnagar)",
        "2 tickets",
        "15%",
        "1.44 + 0.90 - 3.20 = -0.86",
        "29.7%",
        "Monitor (< 0.35 cutoff)"
      ],
      [
        "Susmita (Ichapur)",
        "3 tickets",
        "10%",
        "2.16 + 0.60 - 3.20 = -0.44",
        "39.2%",
        "SEND RETENTION OFFER! (Hidden by 0.50!)"
      ],
      [
        "Debangshu (Salt Lake)",
        "5 tickets",
        "25%",
        "3.60 + 1.50 - 3.20 = +1.90",
        "87.0%",
        "URGENT VIP CARE CALL + WAIVER"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Customer Lifetime Value (CLV)",
      "definition": "Net present profit expected from retaining a subscriber over their future relationship (here ₹3,600).",
      "relevance": "Sets Cost(FN) cleanly for optimal retention threshold."
    },
    {
      "term": "Actionable Feature Weight",
      "definition": "Weight tied directly to an operational lever (e.g., Support Tickets) that engineering/ops can actively reduce.",
      "relevance": "Converts prediction into preventive business strategy."
    },
    {
      "term": "Recall-Priority Retention",
      "definition": "Lowering threshold below 0.50 so borderline dissatisfied subscribers receive preventive care before porting out.",
      "relevance": "Protects recurring revenue."
    },
    {
      "term": "Target Leakage in Churn",
      "definition": "Accidentally including 'Router_Returned_Date' or 'Account_Closed_Flag' as features predicting churn!",
      "relevance": "Always snapshot features strictly 30 days PRIOR to churn event."
    }
  ],
  "studioMode": "worked_examples_practice",
  "formulas": [
    {
      "name": "Telecom Churn Logit & Probability",
      "equation": "z = 0.72·Tickets + 0.06·HikePct - 3.20   |   P(Churn) = σ(z)",
      "notes": "Notice Susmita (3 tickets, 10% hike) scores 39.2%: missed by default τ=0.50, cleanly caught by τ=0.35!"
    },
    {
      "name": "Retention Offer Campaign ROI Threshold",
      "equation": "Break-Even Risk:  p_churn · Saved_Value ≥ Offer_Cost   =>   τ* ≈ ₹200 / ₹3600 ≈ 0.056 (or 0.25–0.35 practical)",
      "notes": "Even modest 35% churn probability justifies low-cost goodwill retention vouchers."
    }
  ],
  "caseStudies": [
    {
      "location": "Kolkata Fiber Broadband Operations",
      "title": "Why τ = 0.50 Missed Half of Churning Households",
      "detail": "Like Susmita (p=39.2%), frustrated subscribers rarely hit 3+ unresolved tickets silently without checking competitors. Dropping outreach cutoff to τ = 0.35 saved 140 monthly subscribers."
    },
    {
      "location": "Jadavpur SaaS Subscription Audit",
      "title": "Catching `Cancellation_Ticket_Subject` Target Leakage",
      "detail": "Abhronila caught a naive model scoring 99.8% AUC because it trained on tickets titled 'Cancel my plan'! Removing post-decision tickets yielded an authentic 0.87 AUC early warning model."
    }
  ],
  "pitfalls": [
    "Using default τ = 0.50 on imbalanced 8%–15% churn cohorts — misses most early walkouts!",
    "Training on future leakage columns generated AFTER the subscriber already triggered cancellation.",
    "Spamming 95% likely churners blindly when a broken network outage caused all tickets (fix outage first!)."
  ],
  "bestPractices": [
    "Freeze feature observation snapshots strictly 14–30 days BEFORE churn prediction horizon.",
    "Translate top weights into Odds Ratios so Support Leadership sees concrete ticket reduction targets.",
    "Measure retention campaign lift using A/B Control vs Treated subgroups among high-risk predictions."
  ],
  "hintPrompt": "Look at Susmita (3 tickets, 10% bill hike): her logit is z = -0.44 and P(Churn) = 39.2%. What happens if a telecom company leaves scikit-learn's default `model.predict()` (τ = 0.50) running vs lowering outreach threshold to τ = 0.35?",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "Using z = 0.72·Tickets + 0.06·HikePct - 3.20, what is Odds Ratio of Churn for +1 extra unresolved support ticket?",
      "options": [
        {
          "label": "A",
          "text": "e^0.72 ≈ 2.05× (more than DOUBLES churn odds per ticket!)"
        },
        {
          "label": "B",
          "text": "+72% probability jump"
        },
        {
          "label": "C",
          "text": "0.72× reduction in churn"
        },
        {
          "label": "D",
          "text": "1.06×"
        }
      ],
      "correct": "A",
      "explanation": "Adding +1 to Tickets adds +0.72 to log-odds, multiplying Odds cleanly by exp(0.72) ≈ 2.054."
    },
    {
      "id": 2,
      "scenario": "A subscriber has 4 tickets and 0% bill hike. Compute logit z and check whether τ = 0.35 flags them.",
      "options": [
        {
          "label": "A",
          "text": "z = -0.32, P = 42.1% -> FLAGGED at τ = 0.35 (though missed at 0.50!)"
        },
        {
          "label": "B",
          "text": "z = +2.88, P = 94.7%"
        },
        {
          "label": "C",
          "text": "z = -2.88, P = 5.3%"
        },
        {
          "label": "D",
          "text": "z = 0.00, P = 50.0%"
        }
      ],
      "correct": "A",
      "explanation": "z = 0.72(4) + 0 - 3.20 = -0.32 -> σ(-0.32) ≈ 0.4207 >= 0.35."
    }
  ],
  "labFileName": "worked_example_3_customer_churn_prediction_lab.py",
  "teacherNote": "Always tie churn probabilities directly to Rupees saved (`CLV - Offer_Cost`): that one step transforms any academic logistic formula into an immediate executive business case!"
};

export default function Topic12() {
  return (
    <LogRegTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
