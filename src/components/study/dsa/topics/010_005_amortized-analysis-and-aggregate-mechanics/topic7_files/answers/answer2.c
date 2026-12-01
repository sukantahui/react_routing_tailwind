#include <stdio.h>

int main(void) {
    printf("============================================================\n");
    printf("   PROJECT AMORT_002: MULTI-POP STACK ACCOUNTING METHOD\n");
    printf("============================================================\n");
    int credit_balance = 0;
    int stack_size = 0;
    for (int i = 1; i <= 10; i++) {
        stack_size++;
        credit_balance += 1; // Pushed item gets $1 credit
    }
    printf("After 10 Pushes: Stack Size = %d | Banked Credit Pool = $%d\n", stack_size, credit_balance);
    int pop_count = 10;
    stack_size -= pop_count;
    credit_balance -= pop_count; // Paid by credit
    printf("After MultiPop(%d): Stack Size = %d | Banked Credit Pool = $%d\n", 
           pop_count, stack_size, credit_balance);
    printf("Notice: Credit balance never went below $0 -> O(1) amortized!\n");
    return 0;
}