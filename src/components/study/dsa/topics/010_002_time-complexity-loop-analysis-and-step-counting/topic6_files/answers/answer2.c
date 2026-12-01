#include <stdio.h>

void profile_matrix_traversal(int rows, int cols) {
    long long step_count = 0;
    for (int i = 0; i < rows; i++) {
        for (int j = 0; j < cols; j++) {
            step_count++;
        }
    }
    printf("Rows = %-4d | Cols = %-4d | Steps = %-6lld | Predicted (R*C) = %d\n",
           rows, cols, step_count, rows * cols);
}

int main(void) {
    printf("============================================================\n");
    printf("   PROJECT LOOP_002: INDEPENDENT 2D NESTED LOOPS COUNTER\n");
    printf("============================================================\n");
    
    profile_matrix_traversal(5, 10);
    profile_matrix_traversal(10, 20);
    profile_matrix_traversal(25, 40);
    profile_matrix_traversal(50, 50);
    
    printf("\nConclusion: Total iterations = R * C -> Theta(N^2) for square grids.\n");
    return 0;
}