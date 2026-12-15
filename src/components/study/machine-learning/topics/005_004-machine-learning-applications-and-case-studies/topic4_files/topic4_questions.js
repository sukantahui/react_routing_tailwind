/**
 * Topic 4: ML applications in marketing
 * 25 Domain Viva, Exam & Interview Questions
 * Author: Sukanta Hui | Coder & AccoTax | Barrackpore
 */

export const questions = [
  {
    "id": 1,
    "question": "What is the #1 flaw of Propensity-only targeting?",
    "shortAnswer": "Pays coupons to Sure Things who would purchase at full price organically.",
    "explanation": "Pays coupons to Sure Things who would purchase at full price organically.",
    "hint": "Use Uplift modeling instead.",
    "level": "Basic",
    "codeExample": "# Topic 4: ML applications in marketing\n# Key Takeaway Check\nrule_check = \"P_T - P_C\""
  },
  {
    "id": 2,
    "question": "Define 'Sleeping Dogs' in campaign uplift.",
    "shortAnswer": "Users who respond negatively to contact (higher churn/unsubscribe if messaged).",
    "explanation": "Users who respond negatively to contact (higher churn/unsubscribe if messaged).",
    "hint": "Suppress completely from blasts.",
    "level": "Basic",
    "codeExample": "# Topic 4: ML applications in marketing\n# Key Takeaway Check\nrule_check = \"uplift < 0\""
  },
  {
    "id": 3,
    "question": "Why is a Control holdout group mandatory?",
    "shortAnswer": "Separates genuine ad incrementality from natural seasonal demand.",
    "explanation": "Separates genuine ad incrementality from natural seasonal demand.",
    "hint": "Keep 10% randomized control.",
    "level": "Basic",
    "codeExample": "# Topic 4: ML applications in marketing\n# Key Takeaway Check\nrule_check = \"lift = T - C\""
  },
  {
    "id": 4,
    "question": "How does Two-Model T-Learner estimate uplift?",
    "shortAnswer": "Trains model_T on treated cohort and model_C on control cohort, subtracting `p_T(x) - p_C(x)`.",
    "explanation": "Trains model_T on treated cohort and model_C on control cohort, subtracting `p_T(x) - p_C(x)`.",
    "hint": "Baseline causal estimator.",
    "level": "Basic",
    "codeExample": "# Topic 4: ML applications in marketing\n# Key Takeaway Check\nrule_check = \"m_T(x) - m_C(x)\""
  },
  {
    "id": 5,
    "question": "What is Qini Coefficient / AUUC?",
    "shortAnswer": "Area under cumulative incremental gain curve ranking customers from highest uplift downward.",
    "explanation": "Area under cumulative incremental gain curve ranking customers from highest uplift downward.",
    "hint": "Benchmark ranking metric for uplift.",
    "level": "Basic",
    "codeExample": "# Topic 4: ML applications in marketing\n# Key Takeaway Check\nrule_check = \"auuc\""
  },
  {
    "id": 6,
    "question": "How should Customer Lifetime Value (`CLV`) guide ad bidding?",
    "shortAnswer": "Never pay Customer Acquisition Cost (`CAC`) higher than risk-adjusted CLV (`CLV >= 3*CAC`).",
    "explanation": "Never pay Customer Acquisition Cost (`CAC`) higher than risk-adjusted CLV (`CLV >= 3*CAC`).",
    "hint": "Connect CLV regression to bid caps.",
    "level": "Basic",
    "codeExample": "# Topic 4: ML applications in marketing\n# Key Takeaway Check\nrule_check = \"CAC <= CLV/3\""
  },
  {
    "id": 7,
    "question": "Why does Last-Touch Attribution mislead budgets?",
    "shortAnswer": "Credits solely the final branded Google search click while ignoring awareness video touchpoints.",
    "explanation": "Credits solely the final branded Google search click while ignoring awareness video touchpoints.",
    "hint": "Compare fractional multi-touch attribution.",
    "level": "Basic",
    "codeExample": "# Topic 4: ML applications in marketing\n# Key Takeaway Check\nrule_check = \"incremental_test\""
  },
  {
    "id": 8,
    "question": "What is Marketing Mix Modeling (`MMM`)?",
    "shortAnswer": "Aggregate time-series regression measuring channel ROI across TV, digital, & promos without cookies.",
    "explanation": "Aggregate time-series regression measuring channel ROI across TV, digital, & promos without cookies.",
    "hint": "Privacy-resilient spend allocation.",
    "level": "Basic",
    "codeExample": "# Topic 4: ML applications in marketing\n# Key Takeaway Check\nrule_check = \"sales ~ f(tv, search, promo)\""
  },
  {
    "id": 9,
    "question": "Why test frequency capping cleanly?",
    "shortAnswer": "Sending 5 emails daily flips Persuadables straight into Sleeping Dogs.",
    "explanation": "Sending 5 emails daily flips Persuadables straight into Sleeping Dogs.",
    "hint": "Enforce weekly contact limit.",
    "level": "Intermediate",
    "codeExample": "# Topic 4: ML applications in marketing\n# Key Takeaway Check\nrule_check = \"max_msgs_week = 2\""
  },
  {
    "id": 10,
    "question": "How do RFM clusters support marketing teams without A/B logs?",
    "shortAnswer": "Groups buyers cleanly into Champions, At-Risk VIPs, & Hibernating via Recency-Frequency-Monetary.",
    "explanation": "Groups buyers cleanly into Champions, At-Risk VIPs, & Hibernating via Recency-Frequency-Monetary.",
    "hint": "Actionable interpretable personas.",
    "level": "Intermediate",
    "codeExample": "# Topic 4: ML applications in marketing\n# Key Takeaway Check\nrule_check = \"kmeans_rfm\""
  },
  {
    "id": 11,
    "question": "What leakage invalidates e-commerce conversion classifiers?",
    "shortAnswer": "Using checkout-page load time or payment method inside pre-visit click predictors.",
    "explanation": "Using checkout-page load time or payment method inside pre-visit click predictors.",
    "hint": "Snap strictly at landing moment.",
    "level": "Intermediate",
    "codeExample": "# Topic 4: ML applications in marketing\n# Key Takeaway Check\nrule_check = \"pre_cart_features\""
  },
  {
    "id": 12,
    "question": "Why prefer WAPE over MAPE for SKU promo demand?",
    "shortAnswer": "Avoids infinite division explosion on zero-sale days.",
    "explanation": "Avoids infinite division explosion on zero-sale days.",
    "hint": "Sum error divided by total sales.",
    "level": "Intermediate",
    "codeExample": "# Topic 4: ML applications in marketing\n# Key Takeaway Check\nrule_check = \"sum|e|/sum(y)\""
  },
  {
    "id": 13,
    "question": "How does Lookalike Modeling work?",
    "shortAnswer": "Trains classifier distinguishing seed high-LTV buyers from random population backgrounds.",
    "explanation": "Trains classifier distinguishing seed high-LTV buyers from random population backgrounds.",
    "hint": "Scales paid prospecting.",
    "level": "Intermediate",
    "codeExample": "# Topic 4: ML applications in marketing\n# Key Takeaway Check\nrule_check = \"seed_vs_background\""
  },
  {
    "id": 14,
    "question": "Why track post-campaign 30-day Net Margin instead of Click-Through Rate?",
    "shortAnswer": "High CTR clickbait rarely converts to profitable non-returned orders (`vanity metric trap`).",
    "explanation": "High CTR clickbait rarely converts to profitable non-returned orders (`vanity metric trap`).",
    "hint": "Optimize downstream gross profit.",
    "level": "Intermediate",
    "codeExample": "# Topic 4: ML applications in marketing\n# Key Takeaway Check\nrule_check = \"net_profit_30d\""
  },
  {
    "id": 15,
    "question": "Why normalize CLV targets or model Churn + Spend separately?",
    "shortAnswer": "Zero-inflated heavy-tailed spend fits cleaner using hurdle (`P(repeat) * E[Spend|repeat]`).",
    "explanation": "Zero-inflated heavy-tailed spend fits cleaner using hurdle (`P(repeat) * E[Spend|repeat]`).",
    "hint": "Two-stage BG/NBD + Gamma.",
    "level": "Intermediate",
    "codeExample": "# Topic 4: ML applications in marketing\n# Key Takeaway Check\nrule_check = \"P_alive * E_spend\""
  },
  {
    "id": 16,
    "question": "How do recommender systems fail via popularity bias?",
    "shortAnswer": "Recommending only top-10 bestsellers creates feedback loops starving long-tail catalog discovery.",
    "explanation": "Recommending only top-10 bestsellers creates feedback loops starving long-tail catalog discovery.",
    "hint": "Add diversity / exploration bonus.",
    "level": "Intermediate",
    "codeExample": "# Topic 4: ML applications in marketing\n# Key Takeaway Check\nrule_check = \"diversity_rerank\""
  },
  {
    "id": 17,
    "question": "What breaks digital attribution during festival sales?",
    "shortAnswer": "Seasonal shopping spikes occur independently of ad impression frequency (`confounding`).",
    "explanation": "Seasonal shopping spikes occur independently of ad impression frequency (`confounding`).",
    "hint": "Verify via geo/holdout experiments.",
    "level": "Intermediate",
    "codeExample": "# Topic 4: ML applications in marketing\n# Key Takeaway Check\nrule_check = \"geo_lift_test\""
  },
  {
    "id": 18,
    "question": "Why audit gender/age ad targeting algorithms?",
    "shortAnswer": "Automated click optimizers can steer job or housing ads discriminatorily across groups.",
    "explanation": "Automated click optimizers can steer job or housing ads discriminatorily across groups.",
    "hint": "Enforce fairness parity constraints.",
    "level": "Advanced",
    "codeExample": "# Topic 4: ML applications in marketing\n# Key Takeaway Check\nrule_check = \"equal_reach_policy\""
  },
  {
    "id": 19,
    "question": "How does Dynamic Pricing trigger customer backlash?",
    "shortAnswer": "Frequent abrupt personalized price hikes erode brand trust.",
    "explanation": "Frequent abrupt personalized price hikes erode brand trust.",
    "hint": "Use transparent loyalty tiers + guardrails.",
    "level": "Advanced",
    "codeExample": "# Topic 4: ML applications in marketing\n# Key Takeaway Check\nrule_check = \"price_corridor\""
  },
  {
    "id": 20,
    "question": "What is Churn-Uplift Synergy?",
    "shortAnswer": "Only spend costly retention offers on customers with BOTH high churn risk AND positive retention uplift.",
    "explanation": "Only spend costly retention offers on customers with BOTH high churn risk AND positive retention uplift.",
    "hint": "Avoids bribing churning lost causes.",
    "level": "Advanced",
    "codeExample": "# Topic 4: ML applications in marketing\n# Key Takeaway Check\nrule_check = \"high_churn & pos_uplift\""
  },
  {
    "id": 21,
    "question": "Why validate promotional lift on untouched weeks?",
    "shortAnswer": "Sequential weeks share inventory and promo carry-over effects.",
    "explanation": "Sequential weeks share inventory and promo carry-over effects.",
    "hint": "Use temporal split + geo clusters.",
    "level": "Advanced",
    "codeExample": "# Topic 4: ML applications in marketing\n# Key Takeaway Check\nrule_check = \"time_geo_split\""
  },
  {
    "id": 22,
    "question": "What KPI proves recommender model upgrade?",
    "shortAnswer": "A/B add-to-cart / net margin per session over incumbent baseline.",
    "explanation": "A/B add-to-cart / net margin per session over incumbent baseline.",
    "hint": "Offline NDCG must prove live profit.",
    "level": "Advanced",
    "codeExample": "# Topic 4: ML applications in marketing\n# Key Takeaway Check\nrule_check = \"ab_margin_per_user\""
  },
  {
    "id": 23,
    "question": "Why cap discount budgets inside optimization?",
    "shortAnswer": "Real campaigns operate under fixed finance caps (`knapsack selection across top net-gain users`).",
    "explanation": "Real campaigns operate under fixed finance caps (`knapsack selection across top net-gain users`).",
    "hint": "Rank by marginal ROI per rupee.",
    "level": "Advanced",
    "codeExample": "# Topic 4: ML applications in marketing\n# Key Takeaway Check\nrule_check = \"roi_per_rupee\""
  },
  {
    "id": 24,
    "question": "How do cold-start new shoppers get recommendations?",
    "shortAnswer": "Fallback seamlessly to category popular items & session-level clicks until history grows.",
    "explanation": "Fallback seamlessly to category popular items & session-level clicks until history grows.",
    "hint": "Hybrid session + content rules.",
    "level": "Advanced",
    "codeExample": "# Topic 4: ML applications in marketing\n# Key Takeaway Check\nrule_check = \"cold_start_fallback\""
  },
  {
    "id": 25,
    "question": "Summarize Profitable Marketing ML:",
    "shortAnswer": "Randomized Controls + Causal Uplift (`Persuadables only`) + Net Margin evaluation.",
    "explanation": "Randomized Controls + Causal Uplift (`Persuadables only`) + Net Margin evaluation.",
    "hint": "Measure causal profit, not clicks.",
    "level": "Advanced",
    "codeExample": "# Topic 4: ML applications in marketing\n# Key Takeaway Check\nrule_check = \"uplift * margin - cost\""
  }
];

export default questions;
