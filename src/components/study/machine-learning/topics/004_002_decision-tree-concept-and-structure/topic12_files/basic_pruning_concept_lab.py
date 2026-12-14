import numpy as np

# Step-by-step Cost-Complexity Weakest-Link Alpha Calculation & Post-Pruning Demo
def alpha_effective(R_parent, R_subtree_sum, n_leaves_subtree):
    return (R_parent - R_subtree_sum) / (n_leaves_subtree - 1)

if __name__ == "__main__":
    print("=" * 82)
    print("TOPIC 12 LAB: COST-COMPLEXITY POST-PRUNING (WEAKEST-LINK CCP_ALPHA)")
    print("=" * 82)
    # Two candidate Internal Nodes in a grown unpruned tree (total weighted dataset N=100):
    # Subtree A (deep noisy outlier tail): R(t_A)=0.04, 3 leaves totaling R(T_A)=0.01
    # Subtree B (strong primary branch):   R(t_B)=0.24, 2 leaves totaling R(T_B)=0.02
    a_A = alpha_effective(R_parent=0.04, R_subtree_sum=0.01, n_leaves_subtree=3)
    a_B = alpha_effective(R_parent=0.24, R_subtree_sum=0.02, n_leaves_subtree=2)

    print(f"Subtree A (Noisy Tail, 3 leaves): R(t)=0.04 -> R(T)=0.01  | alpha_eff = {a_A:.4f}")
    print(f"Subtree B (Core Signal, 2 leaves): R(t)=0.24 -> R(T)=0.02 | alpha_eff = {a_B:.4f}")

    print("\nSweeping Cost-Complexity Penalty alpha:")
    for alpha in [0.005, 0.020, 0.250]:
        act_A = "PRUNE -> Leaf" if alpha >= a_A else "KEEP Subtree"
        act_B = "PRUNE -> Leaf" if alpha >= a_B else "KEEP Subtree"
        print(f"  alpha={alpha:.3f} => Subtree A: [{act_A:13s}] | Subtree B: [{act_B:13s}]")
    print("=" * 82)

