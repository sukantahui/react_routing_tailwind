const questions = [
  {
    "id": "perc13_faq_1_ep1_r1_tie_mistake",
    "question": "In Worked Example 2 (`Ep 1 Row 1: x=(0,0), y=0, w=[0,0], b=0`), why did `ŷ = 1` trigger error `e = -1`?",
    "answer": "`z = 0.0 >= 0` outputs `ŷ = 1` under closed step threshold, disagreeing with target `y = 0` (`e = 0 - 1 = -1`).",
    "hint": "Boundary `z = 0` starts as `1`."
  },
  {
    "id": "perc13_faq_2_r1_updates_bias_only",
    "question": "Why did Row 1 update ONLY bias `b` (`0 -> -0.5`) leaving weights `w = [0.0, 0.0]` unchanged?",
    "answer": "Because `Δw = 0.5 * (-1) * [0, 0] = [0, 0]`, whereas `Δb = 0.5 * (-1) = -0.5`!",
    "hint": "Zero feature inputs update bias solely."
  },
  {
    "id": "perc13_faq_3_r3_transient_pass",
    "question": "Why didn't Row 3 `(1, 0)` trigger an update in Epoch 1 even though `w_1` was still `0.0`?",
    "answer": "At that exact moment `b = 0.0` (`pushed up by Row 2!`), so `z(1, 0) = 0*1 + 0.5*0 + 0.0 = 0.0 -> ŷ = 1` matched `y = 1` accidentally—until Epoch 2 lowered `b` to `-0.5` and caught `w_1`!",
    "hint": "Subtle transient pass caught on Epoch 2!"
  },
  {
    "id": "perc13_faq_4_ep2_activates_w1",
    "question": "What happened in Epoch 2 Row 3 that finally activated `w_1` from `0.0 -> 0.5`?",
    "answer": "Once Epoch 2 Row 1 pushed `b` back down to `-0.5`, `(1, 0)` scored `-0.5 -> 0` (`wrong vs y=1`), lifting `w_1 = +0.5`!",
    "hint": "Second pass activates `w_1` cleanly."
  },
  {
    "id": "perc13_faq_5_final_4_rows_verify",
    "question": "Verify `z` across ALL 4 rows right at the end of Epoch 3 (`w = [0.5, 0.5], b = -0.5`).",
    "answer": "`(0,0)->-0.5 (0)`, `(0,1)->0.0 (1)`, `(1,0)->0.0 (1)`, `(1,1)->+0.5 (1)` — **4/4 exact match!**",
    "hint": "Clean final state audit."
  },
  {
    "id": "perc13_faq_6_why_ep4_verifies",
    "question": "Why does Epoch 4 STILL have to run after Epoch 3 ended cleanly on `(1,1)`?",
    "answer": "Because `(0,0)` at the TOP of Epoch 3 triggered a `-1` bias update; we don't know if Epoch 3's final weights pass `(0,0)..(1,1)` with `0` mistakes until Epoch 4 checks all rows unchanged!",
    "hint": "Verify full zero-error sweep."
  },
  {
    "id": "perc13_faq_7_eta_1_identical_5_updates",
    "question": "Wait: How many total mistake updates would happen if `η = 1.0` instead of `0.5` (`starting at w=[0,0], b=0`)?",
    "answer": "**Identical `[2, 2, 1, 0] = 5` updates**, landing at **`w = [1.0, 1.0], b = -1.0`** (`exact 2x scaled copy!`).",
    "hint": "Zero-init `η` invariance verified!"
  },
  {
    "id": "perc13_faq_8_reversed_order_diff_steps",
    "question": "What if we changed Row order to `[ (1,1), (1,0), (0,1), (0,0) ]` (`reversed`)? Would it still take 5 updates?",
    "answer": "Maybe fewer or slightly different update count (`e.g. 2-4 updates`), yet GUARANTEED finite convergence on `OR`!",
    "hint": "Order alters trace length, never separability."
  },
  {
    "id": "perc13_faq_9_and_ep1_trace",
    "question": "Check what happens if we run the exact same algorithm (`init 0, eta=0.5`) on **AND** (`y=[0,0,0,1]`) instead of `OR` (`Row 1..4`): trace Epoch 1 first!",
    "answer": "Ep1: `(0,0) e=-1 -> b=-0.5`; `(0,1) z=-0.5 e=0`; `(1,0) z=-0.5 e=0`; `(1,1) z=-0.5 e=+1 -> w=[0.5, 0.5], b=0` (`2` updates).",
    "hint": "`AND` converges slightly differently (`requires pushing b further down to -1.5*scale`)."
  },
  {
    "id": "perc13_faq_10_and_converged_params",
    "question": "Complete that **`AND` (`y=[0,0,0,1]`)** final converged parameters (`w=[0.5, 0.5], b=?`, when `η=0.5`, init `0`) mentally!",
    "answer": "Bias must drop negative enough (`b = -0.5`? Wait: at `(0,1)`: `0.5 - 0.5 = 0 -> fires 1` WRONG!! So `b` drops `-1.0`, wait `(1,1)` gets `w=[1.0, 1.0], b=-1.5`? Wait: `η=0.5` steps in `0.5` increments so `w=[1.0, 0.5], b=-1.5` or `[1.0, 1.0], b=-1.5`!).",
    "hint": "`AND` needs `w1+b < 0` and `w2+b < 0` (`needs extra epoch pushes!`)."
  },
  {
    "id": "perc13_faq_11_quick_delta_drill",
    "question": "If `e = +1` occurs on `(x_1=2, x_2=3)` with `η = 0.1`, compute `Δw` and `Δb`.",
    "answer": "`Δw = [0.2, 0.3]`, `Δb = +0.1`.",
    "hint": "Multiply scalar `η * e` by vector `[x1, x2]`."
  },
  {
    "id": "perc13_faq_12_neg_update_both_convs",
    "question": "Suppose `y = 0` (`Negative class`) and `z = +3.2`, what are `ŷ` and `e` (`in {0,1}` vs `in {-1,+1}`)?",
    "answer": "`{0,1}`: `ŷ = 1, e = 0 - 1 = -1`; `{-1,+1}` (`y=-1`): `ŷ = +1`, update `η * (-1) * x`!",
    "hint": "Check error formula carefully for chosen labels."
  },
  {
    "id": "perc13_faq_13_bias_only_update",
    "question": "Could a Perceptron update leave ALL weights unchanged while changing ONLY bias?",
    "answer": "Yes—exact case of Row 1 `(0, 0)` where `x_1 = 0, x_2 = 0`!",
    "hint": "All-zero feature row updates `b` solely."
  },
  {
    "id": "perc13_faq_14_w1_only_update",
    "question": "Could a Perceptron update change `w_1` WITHOUT touching `w_2`?",
    "answer": "Yes—whenever `x_2 == 0` (`e.g. Row 3 (1, 0)` changed `w_1` by `+0.5` while `Δw_2 = 0.5*1*0 = 0`)!",
    "hint": "Component-wise update stays proportional to `x_j`."
  },
  {
    "id": "perc13_faq_15_sign_double_check",
    "question": "What happens to update accuracy if an exam student writes `w_new = w_old - η*(y - ŷ)*x` by mistake (`minus sign`)?",
    "answer": "Subtracts correction instead of adding (`reversing gradient!`), diverging wildly from the separating boundary!",
    "hint": "Wait—check sign: `MINUS (y_hat - y)` equals `PLUS (y - y_hat)`! Only `- (y - y_hat)` is backwards!"
  },
  {
    "id": "perc13_faq_16_no_partial_update_before_z",
    "question": "In floating-point Python, why is updating `(w + eta * e * x)` cleanly vector-based (`numpy`) safer than modifying elements out of sync?",
    "answer": "Prevents partially updating `w_1` and accidentally using `w_1_new` together with `w_2_old` while computing `z` on that same row!",
    "hint": "Compute `z` cleanly BEFORE mutating `w, b`."
  },
  {
    "id": "perc13_faq_17_atomic_sample_step",
    "question": "Check: Must bias `b` be evaluated inside `z = w·x + b` BEFORE updating `b` on that row?",
    "answer": "**Yes!** Never compute `z` after updating weights partway through a single sample step.",
    "hint": "Atomic sample update."
  },
  {
    "id": "perc13_faq_18_error_curve_audit",
    "question": "Why is plotting `errors_per_epoch = [2, 2, 1, 0]` helpful alongside final weights?",
    "answer": "Proves visually both that convergence occurred (`ended at 0`) and exactly how many iterations were required (`4 epochs`).",
    "hint": "Auditable convergence log."
  },
  {
    "id": "perc13_faq_19_or_flush_margin_0",
    "question": "In Worked Example 2 (`OR`), what is the Euclidean margin `γ` of final converged `w=[0.5, 0.5], b=-0.5`?",
    "answer": "`||w|| = sqrt(0.25+0.25) = 0.7071`; closest points `(0,1),(1,0)` sit at `z = 0.0 -> margin = 0.0`! (Only `(0,0)` & `(1,1)` sit at `±0.707`).",
    "hint": "Zero margin because closed `>= 0` stopped flush on `(0,1)` and `(1,0)`!"
  },
  {
    "id": "perc13_faq_20_shift_b_centers_margin",
    "question": "How would shifting `b` slightly from `-0.5` to `-0.25` affect that `OR` boundary `[0.5, 0.5]`?",
    "answer": "Centers boundary cleanly midway between `(0,0)` (`z=-0.25`) and `(0,1)/(1,0)` (`z=+0.25`), widening safety margin from `0.0 -> +0.354`!",
    "hint": "Centering inside gap maximizes margin!"
  },
  {
    "id": "perc13_faq_21_contradictory_row_cycle",
    "question": "If `X` contained a 5th impossible noisy row `(0, 0) -> y = 1` alongside `(0, 0) -> y = 0`, what would happen at `Ep 1..100`?",
    "answer": "Two opposite labels at identical `(0, 0)` clash eternally—`errs_per_epoch` never hits `0`, halting only when `max_iter` runs out!",
    "hint": "Contradictory duplicate -> infinite cycle."
  },
  {
    "id": "perc13_faq_22_online_vs_batch_ep1",
    "question": "Wait: Compare **Online** update (`Worked Example 2` = `5 updates, 4 epochs`) vs **Batch** update on the same `OR` gate (`sum errors each epoch`). Which changes faster initially?",
    "answer": "Online adapts immediately after each row (`Row 1 lowers b BEFORE Row 2 tests!`); Batch waits for all 4 rows (`Row 1..4 all test on stale [0,0],0 first!`).",
    "hint": "Online adapts within first epoch."
  },
  {
    "id": "perc13_faq_23_batch_ep1_trace",
    "question": "In `Batch Perceptron` on Epoch 1 (`starting w=[0,0], b=0` on `OR`), compute net Epoch 1 batch gradient `sum (y_i - ŷ_i) x_i`!",
    "answer": "All 4 start `z=0 -> ŷ=1`: R1 gives `e=-1` (`x=[0,0]`); R2,R3,R4 give `e=0`! So Batch Epoch 1 updates ONLY `Δb = -0.5` (`identical start!`).",
    "hint": "Shows exact mechanics of Batch sum."
  },
  {
    "id": "perc13_faq_24_golden_delta_rule",
    "question": "State one golden rule to never miscalculate `Δw` during a timed exam.",
    "answer": "**Target Minus Output (`y - ŷ`)**: if true target is **HIGHER** (`1 > 0`), error is **`+` (`ADD η·x`)**; if target is **LOWER** (`0 < 1`), error is **`-` (`SUBTRACT η·x`)**!",
    "hint": "Higher target = Add; Lower target = Subtract."
  },
  {
    "id": "perc13_faq_25_plug_back_final_verify",
    "question": "What final verification check guarantees 100% confidence in any hand-solved weight-update exam solution?",
    "answer": "Plug your final `(w, b)` back into ALL training samples cleanly and confirm every single row evaluates to `ŷ_i == y_i` (`e = 0 everywhere`)!",
    "hint": "Plug back & verify 0 mistakes."
  }
];

export default questions;
