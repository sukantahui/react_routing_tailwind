/**
 * Topic 15: Worked Example 2: EDA of house prices
 * 25 Authentic Graded Assessment Questions
 * Author: Sukanta Hui | Coder & AccoTax | Barrackpore, WB
 */

const questions = [
  {
    "id": 1,
    "question": "Why are house prices (`₹ Lakhs`) almost universally right-skewed in EDA?",
    "shortAnswer": "Prices have a strict floor near zero (`₹15L–₹30L`) while rare luxury villas/penthouses stretch upward without limit (`₹5Cr+`).",
    "explanation": "Long upper tail drags Mean well above Median.",
    "hint": "Floor near 0 + unbounded luxury tail.",
    "level": "Basic",
    "codeExample": "df['price_lakhs'].skew()"
  },
  {
    "id": 2,
    "question": "Why compute `Price / Area` (`₹ per sq.ft.`) during Real Estate EDA?",
    "shortAnswer": "Separates property size effect from neighborhood premium and flags unit mixups (`sq.m` vs `sq.ft`) instantaneously.",
    "explanation": "One 10x abnormal `₹/sqft` exposes unit conversion typos right away.",
    "hint": "Derived rate reveals hidden unit bugs.",
    "level": "Basic",
    "codeExample": "df['rate_sqft'] = df['price_inr'] / df['area_sqft']"
  },
  {
    "id": 3,
    "question": "How does `np.log1p(price)` improve linear regression on House Prices?",
    "shortAnswer": "Reduces extreme upper-tail skewness, stabilizes widening fan variance, and evaluates errors proportionally in percentage terms.",
    "explanation": "An error of ±₹5L matters huge on a ₹30L flat vs tiny on a ₹5Cr villa — log error treats % evenly!",
    "hint": "Stabilizes skew & percentage scale.",
    "level": "Basic",
    "codeExample": "y_log = np.log1p(df['price_l'])"
  },
  {
    "id": 4,
    "question": "Why use `np.log1p(x)` instead of `np.log(x)` in pipelines?",
    "shortAnswer": "`log1p(x) = log(1 + x)` safely returns `0.0` when `x = 0` without raising `-inf` domain errors (e.g., `Age_of_Home = 0` new flats).",
    "explanation": "Always pair with `np.expm1(z)` for inverse transformation.",
    "hint": "Safe for zero inputs.",
    "level": "Basic",
    "codeExample": "np.expm1(np.log1p(45.0)) == 45.0"
  },
  {
    "id": 5,
    "question": "Should luxury villas like a ₹3.95 Crore Ballygunge property be deleted as outliers?",
    "shortAnswer": "No — if they represent real market inventory in scope, either model on `log(price)` or segment luxury vs mainstream sub-markets.",
    "explanation": "Delete only erroneous corruptions, not real luxury homes.",
    "hint": "Valid market segment != noise.",
    "level": "Basic",
    "codeExample": "# Segment or log-transform real luxury"
  },
  {
    "id": 6,
    "question": "How do grouped box plots by Locality expose Simpson/Interaction effects?",
    "shortAnswer": "Suburbs (`₹4,200/sqft`) and Salt Lake (`₹8,500/sqft`) have completely shifted medians and slopes.",
    "explanation": "Locality is a critical conditioning variable before predicting price from Area alone.",
    "hint": "Check median ₹/sqft per locality.",
    "level": "Basic",
    "codeExample": "sns.boxplot(data=df, y='locality', x='rate_sqft')"
  },
  {
    "id": 7,
    "question": "What hidden correlation issue exists between `Area_sqft`, `Num_Rooms`, and `Num_Bathrooms`?",
    "shortAnswer": "Strong multicollinearity (`r > 0.85`): larger flats naturally carry more rooms and bathrooms.",
    "explanation": "Check correlation heatmap before interpreting individual OLS weights.",
    "hint": "Size covariates correlate tightly.",
    "level": "Basic",
    "codeExample": "df[['area', 'bhk', 'baths']].corr()"
  },
  {
    "id": 8,
    "question": "What if some listings enter `Price = 0` or `\"Price on Request\"`?",
    "shortAnswer": "Appears as zero-inflation spike at `₹0` or forces `Price` column to `object` string type!",
    "explanation": "Strip commas/currency symbols and convert placeholders to `NaN` during EDA audit.",
    "hint": "Audit zero prices and string types.",
    "level": "Basic",
    "codeExample": "df = df[df['price_l'] > 0]"
  },
  {
    "id": 9,
    "question": "How does `Target Encoding` handle 40 Kolkata localities cleanly compared to One-Hot?",
    "shortAnswer": "Replaces high-cardinality locality text with training out-of-fold median/mean price (`fit` ONLY on `X_train`!).",
    "explanation": "Avoids 40 sparse dummy columns while capturing neighborhood wealth.",
    "hint": "Out-of-fold train-only target encoding.",
    "level": "Basic",
    "codeExample": "# TargetEncoder(cv=5) from sklearn >= 1.3"
  },
  {
    "id": 10,
    "question": "Why check missingness in `Parking_Spots` or `Balcony_Count` carefully?",
    "shortAnswer": "Empty cells often mean **0 (no parking)** rather than random unknown measurement (MNAR / structural zero)!",
    "explanation": "Ask domain owners before filling nulls with Median `1`.",
    "hint": "Empty amenity often means zero.",
    "level": "Intermediate",
    "codeExample": "df['parking'].fillna(0)"
  },
  {
    "id": 11,
    "question": "What heteroscedasticity signature appears on raw `Area vs Price` scatter?",
    "shortAnswer": "Points hug tight around ₹40L at 900 sq.ft., then spread widely between ₹2Cr and ₹6Cr above 3,000 sq.ft.",
    "explanation": "Noticeable fan/cone expansion disappears after taking `log1p(Price)`.",
    "hint": "Fanning variance stabilized by log.",
    "level": "Intermediate",
    "codeExample": "# Plot Area vs log1p(Price)"
  },
  {
    "id": 12,
    "question": "Why check `Property_Age` max/min extrema for future typos?",
    "shortAnswer": "A flat built in `Year_Built = 2029` or `Year_Built = 180` exposes clerical typos immediately during min/max inspection.",
    "explanation": "Deriving `Age = current_year - Year_Built` catches negative ages cleanly.",
    "hint": "Verify Year_Built <= current year.",
    "level": "Intermediate",
    "codeExample": "assert (df['year_built'] <= 2026).all()"
  },
  {
    "id": 13,
    "question": "How do you stratify Train-Test splits on continuous right-skewed House Prices?",
    "shortAnswer": "Bin `log(price)` temporarily into quartiles (`pd.qcut`) and pass `stratify=price_bins` so test doesn't miss all luxury homes.",
    "explanation": "Guarantees representative price tier distribution across splits.",
    "hint": "Bin target before stratified splitting.",
    "level": "Intermediate",
    "codeExample": "bins = pd.qcut(y, q=4); train_test_split(..., stratify=bins)"
  },
  {
    "id": 14,
    "question": "What could cause a flat priced ₹18L to show `Area = 12000`?",
    "shortAnswer": "Extra zero typo (`12000` instead of `1200`) — `₹150/sqft` flags 10x error instantly!",
    "explanation": "Domain ratio bounds catch extra trailing zeros immediately.",
    "hint": "Check extreme low `rate_sqft` too!",
    "level": "Intermediate",
    "codeExample": "# Flag both super-high and super-low ₹/sqft"
  },
  {
    "id": 15,
    "question": "How does Median Absolute Error (`MAE`) behave compared to `RMSE` on raw house prices?",
    "shortAnswer": "`RMSE` squares large luxury residuals heavily, making luxury outliers dominate evaluation; `MAE` weights typical Rupee errors linearly.",
    "explanation": "Evaluate both RMSE on log-price and MAE in actual ₹.",
    "hint": "L1 MAE resists luxury tail distortion.",
    "level": "Intermediate",
    "codeExample": "mean_absolute_error(y_test, y_pred)"
  },
  {
    "id": 16,
    "question": "Can Distance to Metro Station show a negative correlation with House Price?",
    "shortAnswer": "Yes — flats closer to Metro (`0.2 km`) command higher prices than distant ones (`8 km`), yielding `r < 0`.",
    "explanation": "Watch for inverted distance decay (`1 / (1 + dist)`).",
    "hint": "Closer Metro = Higher ₹ price -> negative r.",
    "level": "Intermediate",
    "codeExample": "df['metro_km'].corr(df['price_l']) < 0"
  },
  {
    "id": 17,
    "question": "What happens if currency formatting mixes `'45 Lakhs'` and `'4500000'`?",
    "shortAnswer": "Mixed 100,000x units create a massive bimodal histogram spike at 45 vs 4,500,000!",
    "explanation": "Normalize every listing into consistent `₹ Lakhs` during cleaning.",
    "hint": "Histogram bimodality exposes unit scale split.",
    "level": "Intermediate",
    "codeExample": "# Standardize unit to ₹ Lakhs"
  },
  {
    "id": 18,
    "question": "Why verify duplicate listing coordinates (`Area, Locality, Floor, Price`)?",
    "shortAnswer": "Real estate aggregators often scrape duplicate ads posted by 3 brokers for the exact same flat.",
    "explanation": "Duplicates crossing train/test leak exact flat values into accuracy evaluation.",
    "hint": "Deduplicate across key attributes.",
    "level": "Intermediate",
    "codeExample": "df.duplicated(subset=['loc','area','bhk','price_l']).sum()"
  },
  {
    "id": 19,
    "question": "How does a Violin Plot reveal sub-markets inside `'Kolkata South'`?",
    "shortAnswer": "May show two distinct peaks — older walk-up flats (~₹60L) vs gated high-rise towers (~₹1.6Cr) hidden inside a single box.",
    "explanation": "Reveals amenity segmentation inside the same pincode.",
    "hint": "Violin exposes dual sub-markets.",
    "level": "Advanced",
    "codeExample": "sns.violinplot(data=df, x='zone', y='price_l')"
  },
  {
    "id": 20,
    "question": "Why plot correlation between `log(Area)` and `log(Price)`?",
    "shortAnswer": "Power-law scaling (`Price ∝ Area^α`) becomes straight linear line `log(Price) = c + α*log(Area)`!",
    "explanation": "Logs on both sides check elasticity cleanly.",
    "hint": "Log-log checks power-law elasticity.",
    "level": "Advanced",
    "codeExample": "# corr(log(area), log(price))"
  },
  {
    "id": 21,
    "question": "When checking `Price` outliers by Tukey `1.5*IQR`, why apply fences AFTER `log1p`?",
    "shortAnswer": "Raw skewed prices wrongly mark 15% valid upper flats as outliers; `log1p` focuses Tukey fences solely on genuine anomalous pricing.",
    "explanation": "Respect natural multiplicative market scaling.",
    "hint": "Transform skewness before IQR fence.",
    "level": "Advanced",
    "codeExample": "# Log first -> Tukey fences"
  },
  {
    "id": 22,
    "question": "What missing-data pattern suggests `Floor_Number = NaN` on Independent Houses?",
    "shortAnswer": "Bungalows/independent villas don't sit on an apartment floor number — structural NaN encodes property type!",
    "explanation": "Create `'is_independent_house'` or encode `-1` / separate flag rather than filling median apartment floor.",
    "hint": "Missingness reflects property type.",
    "level": "Advanced",
    "codeExample": "# Null floor => villa/house indicator"
  },
  {
    "id": 23,
    "question": "Why should you inspect listing timestamp (`Posted_Date`) during Real Estate EDA?",
    "shortAnswer": "2019 pre-pandemic prices vs 2026 prices reflect inflation drift; random splitting leaks future price inflation backward.",
    "explanation": "Check year trends before choosing random vs time-based validation.",
    "hint": "Check price appreciation over years.",
    "level": "Advanced",
    "codeExample": "df.groupby('year')['rate_sqft'].median()"
  },
  {
    "id": 24,
    "question": "How do you check whether `BHK` should be treated as numeric or ordinal categorical?",
    "shortAnswer": "Verify mean/median price steps across 1, 2, 3, 4 BHK via grouped box plot; check non-linear jump from 3BHK to 4BHK luxury duplexes.",
    "explanation": "Inspect jump steps per BHK level.",
    "hint": "Grouped median across BHK steps.",
    "level": "Advanced",
    "codeExample": "df.groupby('bhk')['price_l'].agg(['count','median'])"
  },
  {
    "id": 25,
    "question": "Summarize why House Prices EDA transforms modeling outcomes.",
    "shortAnswer": "Fixing area unit typos, deriving ₹/sqft, conditioning by locality, and transforming `log1p(Price)` cuts RMSE dramatically more than switching algorithms.",
    "explanation": "Good EDA beats complex black-box tuning.",
    "hint": "# Log target + locality rate = huge win",
    "level": "Advanced"
  }
];

export default questions;
