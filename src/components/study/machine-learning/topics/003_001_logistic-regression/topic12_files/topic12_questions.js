/**
 * Topic 12: Worked Example 3: Customer churn prediction
 * 25 Graded Assessment Questions (Basic to Advanced)
 * Author: Sukanta Hui | Coder & AccoTax | Barrackpore, WB
 */

const questions = [
  {
    "id": "logreg-t12-q1",
    "question": "Calculate exact logit and churn probability for Swadeep (0 tickets, 5% hike).",
    "shortAnswer": "z = -2.90 -> P(Churn) = σ(-2.90) ≈ 5.2%.",
    "explanation": "Loyal low-friction subscriber.",
    "hint": "0 + 0.30 - 3.20 = -2.90.",
    "level": "Basic",
    "codeExample": "z = 0.72*0 + 0.06*5 - 3.20"
  },
  {
    "id": "logreg-t12-q2",
    "question": "Calculate exact logit and probability for Susmita (3 tickets, 10% hike).",
    "shortAnswer": "z = 2.16 + 0.60 - 3.20 = -0.44 -> P(Churn) ≈ 39.2%.",
    "explanation": "Caught cleanly by τ = 0.35; missed silently by default τ = 0.50!",
    "hint": "Key demonstration of Recall threshold tuning.",
    "level": "Basic",
    "codeExample": "1.0 / (1.0 + math.exp(0.44))"
  },
  {
    "id": "logreg-t12-q3",
    "question": "Why is Churn=1 almost always imbalanced (e.g., 5%–15% monthly)?",
    "shortAnswer": "Most subscribers renew quietly month-to-month; only a small fraction churn each cycle.",
    "explanation": "Causes majority Accuracy traps if models ignore Recall.",
    "hint": "Check monthly churn base rate cleanly.",
    "level": "Basic",
    "codeExample": "# 90% retained, 10% churned -> 90% ZeroR accuracy trap"
  },
  {
    "id": "logreg-t12-q4",
    "question": "Why is setting threshold τ = 0.35 smarter than 0.50 for retention calls?",
    "shortAnswer": "Saving a ₹3,600 CLV subscriber easily outweighs sending a ₹200 retention offer to someone who wasn't going to leave.",
    "explanation": "Low FP cost vs huge FN CLV loss.",
    "hint": "Minimize business cost, not symmetric error count!",
    "level": "Intermediate",
    "codeExample": "retain_offer = p_churn >= 0.35"
  },
  {
    "id": "logreg-t12-q5",
    "question": "Interpret weight `w_hike = +0.06` per 1% price hike.",
    "shortAnswer": "Each +1% bill hike multiplies churn odds by e^0.06 ≈ 1.062×; a +20% jump raises odds e^1.20 ≈ 3.32×!",
    "explanation": "Quantifies exact price elasticity risk of sudden tariff increases.",
    "hint": "Small percentage unit compounds strongly over +20% hikes!",
    "level": "Intermediate",
    "codeExample": "round(math.exp(0.06 * 20), 2)  # 3.32x odds"
  },
  {
    "id": "logreg-t12-q6",
    "question": "What does `0.72 / 0.06 = 12.0` say about Ticket vs Hike tradeoff?",
    "shortAnswer": "1 unresolved support ticket damages retention just as severely as a +12% price hike!",
    "explanation": "Powerful executive KPI equating customer service quality to pricing!",
    "hint": "Slope comparison ratio w1 / w2.",
    "level": "Intermediate",
    "codeExample": "# 1 complaint == +12% bill shock in churn risk"
  },
  {
    "id": "logreg-t12-q7",
    "question": "How do you spot Target Leakage in a churn dataset?",
    "shortAnswer": "Any feature recorded after cancellation intent (closure ticket, sim deactivation, final settlement refund) yields suspiciously huge weights & 99% AUC.",
    "explanation": "Enforce strict cutoff timestamp `T - 30 days` on all features.",
    "hint": "Audit timeline order of every column!",
    "level": "Intermediate",
    "codeExample": "# Snapshot X strictly before cancellation window"
  },
  {
    "id": "logreg-t12-q8",
    "question": "Compare offering retention discounts at `P = 0.99` vs `P = 0.45`.",
    "shortAnswer": "At 0.99 many customers already switched SIMs/providers ('lost cause'); 0.40–0.75 often represents the most persuadable retention sweet spot!",
    "explanation": "Marketing lift modeling separates persuadables from already-gone customers.",
    "hint": "Persuadable band yields best net ROI!",
    "level": "Advanced",
    "codeExample": "# Target persuadable tier [0.35, 0.80] with proactive care"
  },
  {
    "id": "logreg-t12-q9",
    "question": "What if seasonal college vacations drop campus usage briefly — can static features misread seasonal drop as churn?",
    "shortAnswer": "Yes — include YoY or 90-day moving baselines instead of raw 1-week dips.",
    "explanation": "Prevents seasonal false alarms in Salt Lake student hostels.",
    "hint": "Compare against prior-quarter baseline.",
    "level": "Intermediate",
    "codeExample": "# Feature: usage_vs_3mo_avg instead of raw weekly drop"
  },
  {
    "id": "logreg-t12-q10",
    "question": "Verify Debangshu (5 tickets, 25% hike) probability & Odds.",
    "shortAnswer": "z = 3.60 + 1.50 - 3.20 = +1.90 -> Odds = e^1.90 ≈ 6.69 -> P ≈ 87.0%.",
    "explanation": "Highest priority emergency retention intervention.",
    "hint": "6.69 / 7.69 = 0.870.",
    "level": "Basic",
    "codeExample": "p = 1.0 / (1.0 + math.exp(-1.90))"
  },
  {
    "id": "logreg-t12-q11",
    "question": "Why evaluate a Churn classifier using Recall@Top10% or Lift Chart?",
    "shortAnswer": "Call centers have finite capacity (say top 10% riskiest subscribers weekly); Lift measures how much churn sits in the top-ranked decile!",
    "explanation": "Aligns ML evaluation directly with call-center operational staffing.",
    "hint": "Operational capacity constrains how many positives you can contact.",
    "level": "Advanced",
    "codeExample": "# Evaluate capture rate inside top 10% highest-prob cohort"
  },
  {
    "id": "logreg-t12-q12",
    "question": "If training features include `Tenure_Months` with weight `w_tenure = -0.15`, what does its sign mean?",
    "shortAnswer": "Longer-tenured loyal subscribers exhibit LOWER churn odds (exp(-0.15) = 0.86× per month stayed).",
    "explanation": "Negative weight on protective loyalty feature makes complete domain sense.",
    "hint": "Sanity check negative weight direction.",
    "level": "Basic",
    "codeExample": "# Negative weight = protective loyalty effect"
  },
  {
    "id": "logreg-t12-q13",
    "question": "Can `class_weight='balanced'` improve Logistic Regression training on 6% churn?",
    "shortAnswer": "Yes — scales each churn miss ~15× louder in Log Loss so boundary shifts naturally toward minority risk patterns.",
    "explanation": "Remember it lifts raw `.predict_proba()` higher too — recalibrate or threshold cleanly on untouched Validation data.",
    "hint": "Up-weights rare positive class cleanly.",
    "level": "Intermediate",
    "codeExample": "LogisticRegression(class_weight='balanced')"
  },
  {
    "id": "logreg-t12-q14",
    "question": "Check: At 0% bill hike, how many support tickets bring churn risk strictly to 50%?",
    "shortAnswer": "0.72·Tickets - 3.20 = 0 -> Tickets = 3.20 / 0.72 = 4.44 tickets.",
    "explanation": "Reaching 5 tickets cleanly crosses >50% probability even with zero price hike!",
    "hint": "Linear cutoff check.",
    "level": "Basic",
    "codeExample": "3.20 / 0.72"
  },
  {
    "id": "logreg-t12-q15",
    "question": "Why check Precision alongside Recall even when prioritizing Recall?",
    "shortAnswer": "Too low precision floods customer care with wasted discount giveaways on happy subscribers ('cannibalization cost').",
    "explanation": "Ensure net saved CLV minus offer cost stays strongly positive.",
    "hint": "Precision guards discount margin waste.",
    "level": "Intermediate",
    "codeExample": "# Net ROI = TP*(CLV - Offer) - FP*(Offer)"
  },
  {
    "id": "logreg-t12-q16",
    "question": "Simulate net Rupee profit formula for a retention threshold τ.",
    "shortAnswer": "Net_Gain = TP × (Saved_CLV - Offer_Cost) - FP × Offer_Cost.",
    "explanation": "Sweeping τ picks the exact cutoff maximizing net financial return in Rupees!",
    "hint": "Direct Rupee optimization beats generic F1!",
    "level": "Advanced",
    "codeExample": "net_rs = tp * (3600 - 200) - fp * 200"
  },
  {
    "id": "logreg-t12-q17",
    "question": "What if a subscriber generates 0 tickets simply because their broadband went completely dead and they switched instantly?",
    "shortAnswer": "Silent churners require network drop telemetry (`packet_loss`, `days_since_last_login`) in addition to support tickets!",
    "explanation": "Don't rely solely on reactive support logs.",
    "hint": "Combine passive usage drops + active complaints.",
    "level": "Intermediate",
    "codeExample": "# Add days_since_active alongside ticket_count"
  },
  {
    "id": "logreg-t12-q18",
    "question": "Verify Odds identity for Tuhina (z = -0.86, P = 29.7%).",
    "shortAnswer": "Odds = e^-0.86 = 0.423; check 0.297 / 0.703 = 0.422.",
    "explanation": "Logit-odds-probability consistency holds strictly.",
    "hint": "Exact algebraic alignment.",
    "level": "Basic",
    "codeExample": "assert abs(math.exp(-0.86) - 0.297/0.703) < 0.002"
  },
  {
    "id": "logreg-t12-q19",
    "question": "Can Logistic Regression track probability changes weekly over a subscriber's lifecycle?",
    "shortAnswer": "Yes — scoring weekly snapshots generates a smooth Churn Risk Trajectory curve alerting managers when slope jumps sharply.",
    "explanation": "Slope of risk over time catches abrupt frustration early.",
    "hint": "Delta p_week = p_t - p_{t-1}.",
    "level": "Intermediate",
    "codeExample": "# Alert whenever weekly churn jump delta_p >= +0.15"
  },
  {
    "id": "logreg-t12-q20",
    "question": "What if two competitors launch a sudden half-price fiber plan in Barrackpore?",
    "shortAnswer": "External market shock causes Concept Drift; existing intercept `-3.20` under-predicts churn across all users until retrained on recent months!",
    "explanation": "Monitor live monthly actual-vs-predicted calibration continuously.",
    "hint": "Concept drift shifts underlying churn priors!",
    "level": "Advanced",
    "codeExample": "# Retrain when predicted avg churn drifts > 2pp from actual"
  },
  {
    "id": "logreg-t12-q21",
    "question": "If you multiply every weight AND bias by 0.5, what happens to decision threshold at z=0?",
    "shortAnswer": "50% boundary stays untouched, yet extreme probabilities look less sharp (closer to 0.50).",
    "explanation": "Notice τ=0.35 shifts relative location slightly when temperature scales logits!",
    "hint": "Scaling z alters probabilities at non-0.5 thresholds!",
    "level": "Advanced",
    "codeExample": "# z/2 leaves 0.5 boundary fixed, shifts tau=0.35 cutoff"
  },
  {
    "id": "logreg-t12-q22",
    "question": "Why exclude VIP Corporate Accounts from the retail consumer churn model?",
    "shortAnswer": "Enterprise contracts follow completely different renewal drivers and SLA terms — separate segment models perform far cleaner.",
    "explanation": "Don't mix homogeneous retail households with B2B accounts.",
    "hint": "Cohort segmentation stabilizes linear weights.",
    "level": "Basic",
    "codeExample": "# Separate Retail vs Enterprise churn pipelines"
  },
  {
    "id": "logreg-t12-q23",
    "question": "Verify Log Loss on Susmita if she actually churned (y=1, p=0.392).",
    "shortAnswer": "-ln(0.392) = 0.936.",
    "explanation": "Higher loss signals threshold or missing telemetry prevented clear high-confidence warning.",
    "hint": "Compute -ln(p) when actual=1.",
    "level": "Basic",
    "codeExample": "round(-math.log(0.392), 4)"
  },
  {
    "id": "logreg-t12-q24",
    "question": "Check: If a retention email costs ₹5 (FP) instead of ₹200 and CLV is ₹3,600 (FN), how low does optimal Bayes threshold drop?",
    "shortAnswer": "5 / (5 + 3600) ≈ 0.0014 — practically email everyone with even minor friction!",
    "explanation": "Tiny outreach cost shifts optimal threshold sharply downward.",
    "hint": "Real cost asymmetry rules decisions.",
    "level": "Intermediate",
    "codeExample": "5.0 / 3605.0"
  },
  {
    "id": "logreg-t12-q25",
    "question": "Summarize the core lesson of Worked Example 3.",
    "shortAnswer": "Logistic weights quantify actionable risk multipliers (2.05× per ticket) while low Recall thresholds (τ=0.35) + ROI math capture hidden churners profitably.",
    "explanation": "Pairs weight explainability with threshold economics cleanly.",
    "hint": "Explain drivers + optimize Rupee ROI.",
    "level": "Basic",
    "codeExample": "# Combines Odds Ratios + Cost Thresholding"
  }
];

export default questions;
