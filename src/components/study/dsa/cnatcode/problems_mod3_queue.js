// CnatCode Module 3 Track C — 13 Queue, Deque & BFS Simulation Problems (011_003)
const MOD3 = "011_003_cnatcode-stacks-queues-and-monotonic-patterns";

export const PROBLEMS_MOD3_QUEUE = [
  {
    slug: "number-of-recent-calls",
    moduleSlug: MOD3,
    title: "Number of Recent Calls (Time-Window FIFO Queue)",
    trackTag: "CNAT Code · Sliding Window Queue",
    difficulty: "Easy",
    pattern: "FIFO Eviction Queue [t - 3000, t]",
    companies: ["Google", "Meta", "Amazon"],
    acceptance: "76%",
    fnName: "evalRecentCounter",
    compareMode: "exact",
    statement: "Given a strictly increasing integer array pings representing millisecond request timestamps, return an array where res[i] counts how many total requests happened inside the inclusive window [pings[i] - 3000, pings[i]] using an amortized O(1) FIFO queue.",
    examples: [
      { input: "pings = [1, 100, 3001, 3002]", output: "[1, 2, 3, 3]", explanation: "At 3002, ping 1 expires because 1 < 3002 - 3000 = 2, leaving [100, 3001, 3002]." },
      { input: "pings = [10, 5000]", output: "[1, 1]", explanation: "10 expires cleanly once 5000 arrives." },
    ],
    constraints: ["1 <= pings.length <= 10^4", "Strictly increasing timestamps."],
    hints: [
      "Because timestamps arrive strictly increasing, expired timestamps ALWAYS sit strictly at the FRONT of a FIFO queue!",
      "Push each t, shift/advance head pointer while queue[head] < t - 3000, and record queue.length - head!",
    ],
    approaches: {
      brute: { name: "Binary Search Prior Pings", time: "O(n log n)", space: "O(n)", summary: "Keeps old pings forever." },
      optimal: { name: "FIFO Eviction Queue", time: "O(n) amortized O(1)/op", space: "O(W)", summary: "Expired pings leave cleanly from front once." },
      pitfall: "Evicting queue[head] <= t - 3000 instead of < fails inclusive boundary t - 3000 (3001 - 3000 = 1 STILL counts!)!",
    },
    dryRun: {
      title: "pings = [1, 100, 3001, 3002]",
      columns: ["Ping t", "Cutoff t - 3000", "Queue State"],
      steps: [
        ["1, 100", "< 0", "[1, 100] -> 1, 2"],
        ["3001", "1", "[1, 100, 3001] -> 3"],
        ["3002", "2 (drop 1!)", "[100, 3001, 3002] -> 3"],
      ],
    },
    starter: {
      javascript: `function evalRecentCounter(pings) {\n  \n}`,
      c: `#include <stdlib.h>\nint* evalRecentCounter(int* pings, int n, int* rs) { *rs = n; return NULL; }`,
      python: `def eval_recent_counter(pings: list[int]) -> list[int]:\n    return []`,
    },
    solution: {
      javascript: `function evalRecentCounter(pings) {
  const q = [];
  let head = 0;
  const res = [];
  for (const t of pings) {
    q.push(t);
    while (q[head] < t - 3000) head++;
    res.push(q.length - head);
  }
  return res;
}`,
      c: `#include <stdlib.h>
int* evalRecentCounter(int* pings, int n, int* rs) {
    int* res = (int*)malloc(sizeof(int) * n);
    int head = 0;
    for (int i = 0; i < n; i++) {
        while (pings[head] < pings[i] - 3000) head++;
        res[i] = i - head + 1;
    }
    *rs = n;
    return res;
}`,
      python: `from collections import deque
def eval_recent_counter(pings: list[int]) -> list[int]:
    q = deque()
    res = []
    for t in pings:
        q.append(t)
        while q[0] < t - 3000:
            q.popleft()
        res.append(len(q))
    return res`,
    },
    testCases: [
      { label: "Sample 1", args: [[1, 100, 3001, 3002]], expected: [1, 2, 3, 3], inputDisplay: "pings=[1,100,3001,3002]" },
      { label: "Sample 2", args: [[10, 5000]], expected: [1, 1], inputDisplay: "pings=[10,5000]" },
      { label: "Exact 3000 Boundary", args: [[0, 3000, 3001]], expected: [1, 2, 2], inputDisplay: "pings=[0,3000,3001]" },
      { label: "All Far Apart", args: [[1, 4000, 8000, 12000]], expected: [1, 1, 1, 1], inputDisplay: "pings=[1,4000,8000,12000]", hidden: true },
      { label: "Burst At Once", args: [[10, 20, 30, 40, 50]], expected: [1, 2, 3, 4, 5], inputDisplay: "pings=[10..50]", hidden: true },
      { label: "Single Ping", args: [[42]], expected: [1], inputDisplay: "pings=[42]", hidden: true },
    ],
    mcq: {
      question: "Why does ping t = 1 survive at ping t = 3001?",
      options: [
        "Window [t - 3000, t] is inclusive at [1, 3001], so only pings STRICTLY < t - 3000 expire",
        "Queue must hold at least 3 elements",
        "100 kept 1 alive",
        "Cutoff resets every 2 pings",
      ],
      answer: "Window [t - 3000, t] is inclusive at [1, 3001], so only pings STRICTLY < t - 3000 expire",
      explanation: "Strict < t - 3000 retains exact boundary pings at difference 3000!",
    },
  },
  {
    slug: "moving-average-data-stream",
    moduleSlug: MOD3,
    title: "Moving Average from Data Stream",
    trackTag: "CNAT Code · Bounded FIFO Running Sum",
    difficulty: "Easy",
    pattern: "Size-Capped Queue with Running Sum",
    companies: ["Meta", "Google", "Amazon"],
    acceptance: "77%",
    fnName: "evalMovingAverage",
    compareMode: "exact",
    statement: "Given integer window capacity size and array stream, compute the moving average of the last at-most size integers after reading each element in stream, returning the array of moving averages.",
    examples: [
      { input: "size = 2, stream = [1, 10, 4, 6]", output: "[1, 5.5, 7, 5]", explanation: "1/1=1, (1+10)/2=5.5, (10+4)/2=7, (4+6)/2=5." },
      { input: "size = 4, stream = [2, 4, 6, 8, 10]", output: "[2, 3, 4, 5, 7]", explanation: "Window caps at 4 elements, evicting 2 when 10 enters." },
    ],
    constraints: ["1 <= size <= 1000", "1 <= stream.length <= 10^4"],
    hints: [
      "Keep a FIFO queue holding at most size items plus a running integer sum!",
      "Whenever pushing a new value lifts active queue size past size, subtract the shifted front element from sum in O(1)!",
    ],
    approaches: {
      brute: { name: "Slice & Sum Last k Items Each Call", time: "O(n * size)", space: "O(n)", summary: "Recomputes sum repeatedly." },
      optimal: { name: "Circular/Index Queue + Delta Sum", time: "O(n)", space: "O(size)", summary: "O(1) time per element without division drift inside sum." },
      pitfall: "Dividing sum by fixed 'size' instead of current queue count during initial warmup (< size items)!",
    },
    dryRun: {
      title: "size = 2, stream = [1, 10, 4, 6]",
      columns: ["Incoming", "Window Queue", "Sum / Count"],
      steps: [
        ["1", "[1]", "1 / 1 = 1"],
        ["10", "[1, 10]", "11 / 2 = 5.5"],
        ["4", "evict 1 -> [10, 4]", "14 / 2 = 7"],
        ["6", "evict 10 -> [4, 6]", "10 / 2 = 5"],
      ],
    },
    starter: {
      javascript: `function evalMovingAverage(size, stream) {\n  \n}`,
      c: `#include <stdlib.h>\ndouble* evalMovingAverage(int size, int* stream, int n, int* rs) { *rs = n; return NULL; }`,
      python: `def eval_moving_average(size: int, stream: list[int]) -> list[float]:\n    return []`,
    },
    solution: {
      javascript: `function evalMovingAverage(size, stream) {
  const q = [];
  let head = 0, sum = 0;
  const res = [];
  for (const val of stream) {
    q.push(val);
    sum += val;
    if (q.length - head > size) {
      sum -= q[head++];
    }
    res.push(sum / (q.length - head));
  }
  return res;
}`,
      c: `#include <stdlib.h>
double* evalMovingAverage(int size, int* stream, int n, int* rs) {
    double* res = (double*)malloc(sizeof(double) * n);
    int* q = (int*)malloc(sizeof(int) * size);
    int idx = 0, count = 0;
    long long sum = 0;
    for (int i = 0; i < n; i++) {
        if (count == size) sum -= q[idx];
        else count++;
        q[idx] = stream[i];
        sum += stream[i];
        idx = (idx + 1) % size;
        res[i] = (double)sum / count;
    }
    free(q);
    *rs = n;
    return res;
}`,
      python: `from collections import deque
def eval_moving_average(size: int, stream: list[int]) -> list[float]:
    q = deque()
    total = 0
    res = []
    for val in stream:
        q.append(val)
        total += val
        if len(q) > size:
            total -= q.popleft()
        res.append(total / len(q))
    return res`,
    },
    testCases: [
      { label: "Sample 1", args: [2, [1, 10, 4, 6]], expected: [1, 5.5, 7, 5], inputDisplay: "size=2, stream=[1,10,4,6]" },
      { label: "Sample 2", args: [4, [2, 4, 6, 8, 10]], expected: [2, 3, 4, 5, 7], inputDisplay: "size=4, stream=[2,4,6,8,10]" },
      { label: "Size 1 Identity", args: [1, [5, -2, 8]], expected: [5, -2, 8], inputDisplay: "size=1, stream=[5,-2,8]" },
      { label: "Quarter Step", args: [4, [4, 2, 0, 1, 2]], expected: [4, 3, 2, 1.75, 1.25], inputDisplay: "size=4, stream=[4,2,0,1,2]", hidden: true },
      { label: "All Zeros", args: [2, [0, 0, 0]], expected: [0, 0, 0], inputDisplay: "size=2, stream=[0,0,0]", hidden: true },
      { label: "Larger Cap Than Stream", args: [5, [10, 20]], expected: [10, 15], inputDisplay: "size=5, stream=[10,20]", hidden: true },
    ],
    mcq: {
      question: "Using a fixed circular ring buffer q[size] in C gives what space complexity even for infinite streams?",
      options: ["O(size) bounded memory", "O(n) growing linearly", "O(n log n)", "O(1) regardless of size"],
      answer: "O(size) bounded memory",
      explanation: "Overwriting index idx = (idx + 1) % size reuses fixed size array memory forever!",
    },
  },
  {
    slug: "time-needed-to-buy-tickets",
    moduleSlug: MOD3,
    title: "Time Needed to Buy Tickets",
    trackTag: "CNAT Code · Fair Round-Robin Queue",
    difficulty: "Easy",
    pattern: "One-Pass Min(tickets[i], tickets[k] - delta) Math",
    companies: ["Amazon", "Google", "DoorDash"],
    acceptance: "70%",
    fnName: "timeRequiredToBuy",
    compareMode: "exact",
    statement: "There are n people standing in a ticket line where person 0 sits at the front and person i wants tickets[i] tickets. Buying 1 ticket takes 1 second; afterward if they want more they walk to the BACK of the queue. Return seconds elapsed for person at index k to finish buying all tickets[k] tickets.",
    examples: [
      { input: "tickets = [2, 3, 2], k = 2", output: "6", explanation: "Round 1 takes 3s (drops [1,2,1]); Round 2 takes 3s until k=2 finishes at second 6." },
      { input: "tickets = [5, 1, 1, 1], k = 0", output: "8", explanation: "Person 0 gets 5 turns while others only wait 1 round -> 5 + 1 + 1 + 1 = 8s." },
    ],
    constraints: ["1 <= tickets.length <= 100", "1 <= tickets[i] <= 100"],
    hints: [
      "You can simulate a queue directly OR jump straight to O(n) exact formula!",
      "People BEFORE/AT k (i <= k) can buy AT MOST tickets[k] times before k finishes; people AFTER k (i > k) get one FEWER turn (tickets[k] - 1) because k exits immediately without letting them go again in the final round!",
    ],
    approaches: {
      brute: { name: "Simulate Circular FIFO Queue", time: "O(n * tickets[k])", space: "O(n)", summary: "Loops round-by-round." },
      optimal: { name: "Direct Round-Cap Summation", time: "O(n)", space: "O(1)", summary: "Sum min(tickets[i], i <= k ? tickets[k] : tickets[k] - 1)." },
      pitfall: "Letting i > k buy full tickets[k] tickets misses that simulation stops the instant person k takes their final ticket!",
    },
    dryRun: {
      title: "tickets = [5, 1, 1, 1], k = 0",
      columns: ["Person i", "Cap Allowed", "Adds min(t[i], cap)"],
      steps: [
        ["0 (i<=0)", "5", "min(5, 5) = 5"],
        ["1, 2, 3 (i>0)", "5 - 1 = 4", "1 + 1 + 1 = 3"],
        ["Total", "5 + 3", "8 seconds!"],
      ],
    },
    starter: {
      javascript: `function timeRequiredToBuy(tickets, k) {\n  \n}`,
      c: `int timeRequiredToBuy(int* tickets, int n, int k) { return 0; }`,
      python: `def time_required_to_buy(tickets: list[int], k: int) -> int:\n    return 0`,
    },
    solution: {
      javascript: `function timeRequiredToBuy(tickets, k) {
  const goal = tickets[k];
  let sec = 0;
  for (let i = 0; i < tickets.length; i++) {
    sec += Math.min(tickets[i], i <= k ? goal : goal - 1);
  }
  return sec;
}`,
      c: `int timeRequiredToBuy(int* tickets, int n, int k) {
    int goal = tickets[k], sec = 0;
    for (int i = 0; i < n; i++) {
        int cap = (i <= k) ? goal : (goal - 1);
        sec += (tickets[i] < cap) ? tickets[i] : cap;
    }
    return sec;
}`,
      python: `def time_required_to_buy(tickets: list[int], k: int) -> int:
    goal = tickets[k]
    return sum(min(t, goal if i <= k else goal - 1) for i, t in enumerate(tickets))`,
    },
    testCases: [
      { label: "Sample 1", args: [[2, 3, 2], 2], expected: 6, inputDisplay: "tickets=[2,3,2], k=2" },
      { label: "Sample 2", args: [[5, 1, 1, 1], 0], expected: 8, inputDisplay: "tickets=[5,1,1,1], k=0" },
      { label: "Single Ticket All", args: [[1, 1, 1], 1], expected: 2, inputDisplay: "tickets=[1,1,1], k=1" },
      { label: "High Behind Low k", args: [[1, 99, 99], 0], expected: 1, inputDisplay: "tickets=[1,99,99], k=0", hidden: true },
      { label: "Last Person", args: [[4, 4, 4], 2], expected: 12, inputDisplay: "tickets=[4,4,4], k=2", hidden: true },
      { label: "Middle Bottleneck", args: [[8, 3, 5], 1], expected: 8, inputDisplay: "tickets=[8,3,5], k=1", hidden: true },
    ],
    mcq: {
      question: "Why can someone behind k (i > k) buy at most tickets[k] - 1 tickets before stopping?",
      options: [
        "On round tickets[k], person k buys their final ticket and ends the queue BEFORE people behind k reach the counter again",
        "Behind people get half speed",
        "Person k cuts the line",
        "They drop out early",
      ],
      answer: "On round tickets[k], person k buys their final ticket and ends the queue BEFORE people behind k reach the counter again",
      explanation: "Stop condition hits right when person k reaches 0, cutting off the tail of that final round!",
    },
  },
  {
    slug: "number-of-students-unable-lunch",
    moduleSlug: MOD3,
    title: "Number of Students Unable to Eat Lunch",
    trackTag: "CNAT Code · Queue Rotation Deadlock",
    difficulty: "Easy",
    pattern: "Preference Counter + Stack Top Block",
    companies: ["Amazon", "Google", "Apple"],
    acceptance: "78%",
    fnName: "countStudentsUnableEat",
    compareMode: "exact",
    statement: "Cafeteria serves sandwiches (0 = circular, 1 = square) stacked with sandwiches[0] on top. Students wait in a FIFO queue preferring 0 or 1. If the front student wants the top sandwich, they take it and leave; otherwise they rotate to the back. Stop when NOBODY left in the queue wants sandwiches[top]. Return remaining hungry students.",
    examples: [
      { input: "students = [1, 1, 0, 0], sandwiches = [0, 1, 0, 1]", output: "0", explanation: "Rotations align preferences so all 4 students eat." },
      { input: "students = [1, 1, 1, 0, 0, 1], sandwiches = [1, 0, 0, 0, 1, 1]", output: "3", explanation: "After serving 3 sandwiches, sandwich 0 sits atop while only [1,1,1] students remain." },
    ],
    constraints: ["1 <= students.length == sandwiches.length <= 100", "Values are 0 or 1."],
    hints: [
      "Student queue order rotates freely forever until blocked—so ONLY the remaining counts of hungry 0-lovers and 1-lovers matter!",
      "Step across sandwiches top-down: if count[sw] === 0, nobody remaining wants sw -> STOP and return total remaining students!",
    ],
    approaches: {
      brute: { name: "Rotate Queue Until Full Loop Failure", time: "O(n^2)", space: "O(n)", summary: "Direct rotation simulation." },
      optimal: { name: "Count[0]/Count[1] vs Top Sandwich", time: "O(n)", space: "O(1)", summary: "Walk sandwiches[0..n-1]; stop immediately when desired count hits 0." },
      pitfall: "Thinking student order prevents serving—if EVEN ONE hungry student anywhere in the queue likes sw, they will rotate to front cleanly!",
    },
    dryRun: {
      title: "students=[1,1,1,0,0,1] (zeros=2, ones=4), sandwiches=[1,0,0,0,1,1]",
      columns: ["Sandwich sw", "Counts [zeros, ones]", "Stop?"],
      steps: [
        ["1", "[2, 3]", "Serve"],
        ["0, 0", "[0, 3]", "Serve both zeros"],
        ["0", "zeros == 0!", "Deadlock! Remaining = 0 + 3 = 3"],
      ],
    },
    starter: {
      javascript: `function countStudentsUnableEat(students, sandwiches) {\n  \n}`,
      c: `int countStudentsUnableEat(int* students, int n, int* sandwiches, int m) { return 0; }`,
      python: `def count_students_unable_eat(students: list[int], sandwiches: list[int]) -> int:\n    return 0`,
    },
    solution: {
      javascript: `function countStudentsUnableEat(students, sandwiches) {
  const cnt = [0, 0];
  for (const s of students) cnt[s]++;
  for (const sw of sandwiches) {
    if (cnt[sw] === 0) break;
    cnt[sw]--;
  }
  return cnt[0] + cnt[1];
}`,
      c: `int countStudentsUnableEat(int* students, int n, int* sandwiches, int m) {
    int cnt[2] = {0, 0};
    for (int i = 0; i < n; i++) cnt[students[i]]++;
    for (int i = 0; i < m; i++) {
        if (cnt[sandwiches[i]] == 0) break;
        cnt[sandwiches[i]]--;
    }
    return cnt[0] + cnt[1];
}`,
      python: `def count_students_unable_eat(students: list[int], sandwiches: list[int]) -> int:
    cnt = [students.count(0), students.count(1)]
    for sw in sandwiches:
        if cnt[sw] == 0:
            break
        cnt[sw] -= 1
    return cnt[0] + cnt[1]`,
    },
    testCases: [
      { label: "Sample 1", args: [[1, 1, 0, 0], [0, 1, 0, 1]], expected: 0, inputDisplay: "stud=[1,1,0,0], sw=[0,1,0,1]" },
      { label: "Sample 2", args: [[1, 1, 1, 0, 0, 1], [1, 0, 0, 0, 1, 1]], expected: 3, inputDisplay: "stud=[1,1,1,0,0,1], sw=[1..1]" },
      { label: "All Blocked Top", args: [[1, 1, 1], [0, 1, 1]], expected: 3, inputDisplay: "stud=[1,1,1], sw=[0,1,1]" },
      { label: "Single Eat", args: [[0], [0]], expected: 0, inputDisplay: "stud=[0], sw=[0]", hidden: true },
      { label: "Single Hungry", args: [[0], [1]], expected: 1, inputDisplay: "stud=[0], sw=[1]", hidden: true },
      { label: "Perfect Match", args: [[0, 1, 0], [0, 1, 0]], expected: 0, inputDisplay: "stud=[0,1,0], sw=[0,1,0]", hidden: true },
    ],
    mcq: {
      question: "Why does student queue order NOT affect who gets served before a deadlock?",
      options: [
        "Every rotation pushes mismatched students to back without discarding anyone, so ANY remaining match eventually reaches front",
        "Sandwiches reorder dynamically",
        "Queue flips into a stack",
        "Equal numbers cancel out",
      ],
      answer: "Every rotation pushes mismatched students to back without discarding anyone, so ANY remaining match eventually reaches front",
      explanation: "Cycle invariance guarantees top sandwich[i] gets eaten iff at least 1 hungry student prefers sandwich[i]!",
    },
  },
  {
    slug: "reveal-cards-increasing-order",
    moduleSlug: MOD3,
    title: "Reveal Cards In Increasing Order",
    trackTag: "CNAT Code · Index-Queue Inverse Simulation",
    difficulty: "Medium",
    pattern: "Simulate Index Queue Placement",
    companies: ["Meta", "Google", "Bloomberg"],
    acceptance: "83%",
    fnName: "deckRevealedIncreasing",
    compareMode: "exact",
    statement: "You have an integer array deck of unique card values. Arrange deck so repeating: (1) take top card and reveal it, (2) if deck still has cards, move NEXT top card to BOTTOM of deck — reveals ALL cards in strictly ascending order! Return that starting deck ordering.",
    examples: [
      { input: "deck = [17, 13, 11, 2, 3, 5, 7]", output: "[2, 13, 3, 11, 5, 17, 7]", explanation: "Simulating the reveal/bury rule reveals 2, 3, 5, 7, 11, 13, 17." },
      { input: "deck = [1, 1000]", output: "[1, 1000]", explanation: "1 reveals, 1000 moves bottom and reveals second." },
    ],
    constraints: ["1 <= deck.length <= 1000", "All values in deck are unique."],
    hints: [
      "Sort deck ascending first! Now place sorted cards one by one into the exact slots revealed if you simulate the card game on slot INDICES [0, 1, ..., n-1]!",
      "Pop front index idx -> place sorted[k] into res[idx]; if queue still non-empty, pop next index and push it to back!",
    ],
    approaches: {
      brute: { name: "Try Permutations", time: "O(n!)", space: "O(n)", summary: "Infeasible." },
      optimal: { name: "Index Queue Replay", time: "O(n log n)", space: "O(n)", summary: "Simulate reveal/bury steps directly on slot queue [0..n-1] assigning sorted values." },
      pitfall: "Sorting deck without cloning (deck.sort() lexicographically without (a, b) => a - b breaks numbers like 11 < 2!).",
    },
    dryRun: {
      title: "deck sorted = [2, 3, 5, 7, 11, 13, 17], idxQ = [0,1,2,3,4,5,6]",
      columns: ["Card", "Popped Slot -> Move Next Back", "Placed Slots"],
      steps: [
        ["2", "slot 0; move 1 back -> [2,3,4,5,6,1]", "res[0]=2"],
        ["3, 5, 7", "slots 2, 4, 6", "res[2]=3, res[4]=5, res[6]=7"],
        ["11, 13, 17", "slots 3, 1, 5", "[2, 13, 3, 11, 5, 17, 7]"],
      ],
    },
    starter: {
      javascript: `function deckRevealedIncreasing(deck) {\n  \n}`,
      c: `#include <stdlib.h>\nint* deckRevealedIncreasing(int* deck, int n, int* rs) { *rs = n; return NULL; }`,
      python: `def deck_revealed_increasing(deck: list[int]) -> list[int]:\n    return []`,
    },
    solution: {
      javascript: `function deckRevealedIncreasing(deck) {
  const sorted = [...deck].sort((a, b) => a - b);
  const n = sorted.length;
  const q = Array.from({ length: n }, (_, i) => i);
  const res = new Array(n);
  let head = 0;
  for (const card of sorted) {
    res[q[head++]] = card;
    if (head < q.length) q.push(q[head++]);
  }
  return res;
}`,
      c: `#include <stdlib.h>
static int cmpDeck(const void* a, const void* b) {
    return (*(const int*)a > *(const int*)b) - (*(const int*)a < *(const int*)b);
}
int* deckRevealedIncreasing(int* deck, int n, int* rs) {
    qsort(deck, n, sizeof(int), cmpDeck);
    int* q = (int*)malloc(sizeof(int) * (2 * n + 2));
    int* res = (int*)malloc(sizeof(int) * n);
    int head = 0, tail = n;
    for (int i = 0; i < n; i++) q[i] = i;
    for (int i = 0; i < n; i++) {
        res[q[head++]] = deck[i];
        if (head < tail) q[tail++] = q[head++];
    }
    free(q);
    *rs = n;
    return res;
}`,
      python: `from collections import deque
def deck_revealed_increasing(deck: list[int]) -> list[int]:
    q = deque(range(len(deck)))
    res = [0] * len(deck)
    for card in sorted(deck):
        res[q.popleft()] = card
        if q:
            q.append(q.popleft())
    return res`,
    },
    testCases: [
      { label: "Sample 1", args: [[17, 13, 11, 2, 3, 5, 7]], expected: [2, 13, 3, 11, 5, 17, 7], inputDisplay: "deck=[17,13,11,2,3,5,7]" },
      { label: "Sample 2", args: [[1, 1000]], expected: [1, 1000], inputDisplay: "deck=[1,1000]" },
      { label: "Single Card", args: [[9]], expected: [9], inputDisplay: "deck=[9]" },
      { label: "Three Cards", args: [[3, 1, 2]], expected: [1, 3, 2], inputDisplay: "deck=[3,1,2]", hidden: true },
      { label: "Four Cards", args: [[4, 3, 2, 1]], expected: [1, 3, 2, 4], inputDisplay: "deck=[4,3,2,1]", hidden: true },
      { label: "Five Reverse", args: [[50, 40, 30, 20, 10]], expected: [10, 50, 20, 40, 30], inputDisplay: "deck=[50..10]", hidden: true },
    ],
    mcq: {
      question: "How many total pushes happen on the index queue across n cards?",
      options: ["At most 2n - 1 (exact n initial + n - 1 bury rotations)", "O(n^2)", "n log n", "Exact n"],
      answer: "At most 2n - 1 (exact n initial + n - 1 bury rotations)",
      explanation: "Each revealed card causes at most 1 bury rotation, bounding queue size cleanly at < 2n!",
    },
  },
  {
    slug: "find-winner-circular-game",
    moduleSlug: MOD3,
    title: "Find the Winner of the Circular Game (Josephus Queue)",
    trackTag: "CNAT Code · Circular Queue Elimination",
    difficulty: "Medium",
    pattern: "Josephus Recurrence / Circular Rotation Queue",
    companies: ["Google", "Amazon", "Bloomberg"],
    acceptance: "82%",
    fnName: "findCircularGameWinner",
    compareMode: "exact",
    statement: "n friends numbered 1 to n sit in a circle. Starting at friend 1, count k friends clockwise (wrapping around) and eliminate the k-th friend; continue counting from the friend immediately clockwise until ONLY 1 friend remains. Return the 1-based winner number.",
    examples: [
      { input: "n = 5, k = 2", output: "3", explanation: "Drops 2 -> 4 -> 1 -> 5 -> leaving winner 3." },
      { input: "n = 6, k = 5", output: "1", explanation: "Elimination steps leave friend 1." },
    ],
    constraints: ["1 <= k <= n <= 500"],
    hints: [
      "Queue intuition: hold [1..n], rotate k - 1 items from front -> back, then permanently discard the k-th front!",
      "Even better in O(n) time & O(1) space: iterative Josephus DP shifts 0-indexed winner by k each step: winner = (winner + k) % size for size = 2..n, then add 1!",
    ],
    approaches: {
      brute: { name: "Circular FIFO Queue Rotation", time: "O(n * k)", space: "O(n)", summary: "Great simulation." },
      optimal: { name: "Bottom-Up Josephus Recurrence", time: "O(n)", space: "O(1)", summary: "Track survivor index shifting mod group size from 1..n." },
      pitfall: "Forgetting 1-based offset (+ 1) at the end returns 0-indexed position instead of friend label!",
    },
    dryRun: {
      title: "n = 5, k = 2 (Queue Rotation View)",
      columns: ["Remaining Circle", "Rotate 1, Drop 2nd"],
      steps: [
        ["[1, 2, 3, 4, 5]", "drop 2 -> [3, 4, 5, 1]"],
        ["[3, 4, 5, 1]", "drop 4 -> [5, 1, 3]"],
        ["[5, 1, 3] -> [3, 5]", "drop 1 -> drop 5 -> Winner 3!"],
      ],
    },
    starter: {
      javascript: `function findCircularGameWinner(n, k) {\n  \n}`,
      c: `int findCircularGameWinner(int n, int k) { return 1; }`,
      python: `def find_circular_game_winner(n: int, k: int) -> int:\n    return 1`,
    },
    solution: {
      javascript: `function findCircularGameWinner(n, k) {
  let ans = 0;
  for (let i = 2; i <= n; i++) {
    ans = (ans + k) % i;
  }
  return ans + 1;
}`,
      c: `int findCircularGameWinner(int n, int k) {
    int ans = 0;
    for (int i = 2; i <= n; i++) {
        ans = (ans + k) % i;
    }
    return ans + 1;
}`,
      python: `def find_circular_game_winner(n: int, k: int) -> int:
    ans = 0
    for i in range(2, n + 1):
        ans = (ans + k) % i
    return ans + 1`,
    },
    testCases: [
      { label: "Sample 1", args: [5, 2], expected: 3, inputDisplay: "n=5, k=2" },
      { label: "Sample 2", args: [6, 5], expected: 1, inputDisplay: "n=6, k=5" },
      { label: "k = 1 Sequential", args: [7, 1], expected: 7, inputDisplay: "n=7, k=1" },
      { label: "n = 1 Solo", args: [1, 1], expected: 1, inputDisplay: "n=1, k=1", hidden: true },
      { label: "Large k Wrap", args: [5, 10], expected: 4, inputDisplay: "n=5, k=10", hidden: true },
      { label: "Classic 41-3", args: [41, 3], expected: 31, inputDisplay: "n=41, k=3", hidden: true },
    ],
    mcq: {
      question: "Why does rotating k - 1 times in a queue and dequeuing front mirror ans = (ans + k) % i?",
      options: [
        "Removing 1 player shifts every surviving player backward by k modulo remaining circle size i",
        "Each step removes k players",
        "Friends always sit sorted",
        "Modulo turns even numbers odd",
      ],
      answer: "Removing 1 player shifts every surviving player backward by k modulo remaining circle size i",
      explanation: "Subproblem of size i-1 starts k seats ahead of size i, so unwinding bottom-up adds k mod i!",
    },
  },
  {
    slug: "dota2-senate-radiant-dire",
    moduleSlug: MOD3,
    title: "Dota2 Senate (Twin Turn-Index Queues)",
    trackTag: "CNAT Code · Two Competitive Queues",
    difficulty: "Medium",
    pattern: "Two-Queue Greedy Index Duel",
    companies: ["Google", "Amazon", "Meta"],
    acceptance: "48%",
    fnName: "predictSenateVictory",
    compareMode: "exact",
    statement: "Senators from two parties ('R' Radiant and 'D' Dire) sit in order given by string senate. Going round-robin left to right, each active senator greedily bans the NEXT opposing senator from voting ever again, then rejoins next round. Return \"Radiant\" or \"Dire\" depending on which party wins.",
    examples: [
      { input: 'senate = "RD"', output: '"Radiant"', explanation: "R at index 0 bans D at index 1 immediately." },
      { input: 'senate = "RDD"', output: '"Dire"', explanation: "R bans first D(1), then remaining D(2) bans R(0) -> Dire wins." },
    ],
    constraints: ["1 <= senate.length <= 10^4", "Characters are strictly 'R' or 'D'."],
    hints: [
      "Keep TWO FIFO queues: qR holding indices of active Radiant senators, and qD holding active Dire senators!",
      "Pop both fronts rIdx and dIdx: whoever has SMALLER index acts FIRST, banning the loser permanently while re-enqueueing winner for next round at winnerIdx + n!",
    ],
    approaches: {
      brute: { name: "Linear Search Next Enemy in String", time: "O(n^2)", space: "O(n)", summary: "Finds enemy per step." },
      optimal: { name: "Twin Index Queues (+n Next Round)", time: "O(n)", space: "O(n)", summary: "Minimum front index bans opponent and returns to back with +n round stamp." },
      pitfall: "Re-pushing winner WITHOUT + n lets next-round winner act out-of-order BEFORE current-round senators!",
    },
    dryRun: {
      title: 'senate = "RDD" (n = 3)',
      columns: ["Round Pop", "Compare Indices", "Survivor Re-queues +3"],
      steps: [
        ["r=0 vs d=1", "0 < 1 -> R wins", "qR=[3], qD=[2]"],
        ["r=3 vs d=2", "2 < 3 -> D wins", "qR=[], qD=[5]"],
        ["qR empty!", "-", 'Return "Dire"!'],
      ],
    },
    starter: {
      javascript: `function predictSenateVictory(senate) {\n  \n}`,
      c: `char* predictSenateVictory(char* senate) { return "Radiant"; }`,
      python: `def predict_senate_victory(senate: str) -> str:\n    return "Radiant"`,
    },
    solution: {
      javascript: `function predictSenateVictory(senate) {
  const n = senate.length;
  const qR = [], qD = [];
  for (let i = 0; i < n; i++) {
    if (senate[i] === "R") qR.push(i);
    else qD.push(i);
  }
  let hR = 0, hD = 0;
  while (hR < qR.length && hD < qD.length) {
    const r = qR[hR++], d = qD[hD++];
    if (r < d) qR.push(r + n);
    else qD.push(d + n);
  }
  return hR < qR.length ? "Radiant" : "Dire";
}`,
      c: `#include <stdlib.h>
#include <string.h>
char* predictSenateVictory(char* senate) {
    int n = strlen(senate);
    int* qR = (int*)malloc(sizeof(int) * (2 * n + 5));
    int* qD = (int*)malloc(sizeof(int) * (2 * n + 5));
    int hR = 0, tR = 0, hD = 0, tD = 0;
    for (int i = 0; i < n; i++) {
        if (senate[i] == 'R') qR[tR++] = i;
        else qD[tD++] = i;
    }
    while (hR < tR && hD < tD) {
        int r = qR[hR++], d = qD[hD++];
        if (r < d) qR[tR++] = r + n;
        else qD[tD++] = d + n;
    }
    int rWon = hR < tR;
    free(qR); free(qD);
    return rWon ? "Radiant" : "Dire";
}`,
      python: `from collections import deque
def predict_senate_victory(senate: str) -> str:
    n = len(senate)
    qR = deque(i for i, c in enumerate(senate) if c == "R")
    qD = deque(i for i, c in enumerate(senate) if c == "D")
    while qR and qD:
        r, d = qR.popleft(), qD.popleft()
        if r < d:
            qR.append(r + n)
        else:
            qD.append(d + n)
    return "Radiant" if qR else "Dire"`,
    },
    testCases: [
      { label: "Sample 1", args: ["RD"], expected: "Radiant", inputDisplay: 'senate="RD"' },
      { label: "Sample 2", args: ["RDD"], expected: "Dire", inputDisplay: 'senate="RDD"' },
      { label: "All Radiant", args: ["RRRR"], expected: "Radiant", inputDisplay: 'senate="RRRR"' },
      { label: "DRR Duel", args: ["DRR"], expected: "Radiant", inputDisplay: 'senate="DRR"', hidden: true },
      { label: "DRRDR", args: ["DRRDR"], expected: "Radiant", inputDisplay: 'senate="DRRDR"', hidden: true },
      { label: "DDDRR", args: ["DDDRR"], expected: "Dire", inputDisplay: 'senate="DDDRR"', hidden: true },
    ],
    mcq: {
      question: "Why does adding + n cleanly schedule the winning senator for the next round?",
      options: [
        "All n positions [0..n-1] represent Round 1 while [n..2n-1] represent Round 2, preserving strict turn order inside the queue",
        "Each senator lives at most 2 rounds",
        "It prevents equal indices",
        "To reverse direction next round",
      ],
      answer: "All n positions [0..n-1] represent Round 1 while [n..2n-1] represent Round 2, preserving strict turn order inside the queue",
      explanation: "Turn ordering by index + round*n preserves fair FIFO cycling cleanly in O(n) total pops!",
    },
  },
  {
    slug: "design-circular-queue",
    moduleSlug: MOD3,
    title: "Design Circular Queue (Ring Buffer Simulation)",
    trackTag: "CNAT Code · Fixed Ring Buffer",
    difficulty: "Medium",
    pattern: "Modulo Head/Count Fixed Capacity Queue",
    companies: ["Meta", "Amazon", "Apple"],
    acceptance: "52%",
    fnName: "simulateCircularQueue",
    compareMode: "exact",
    statement: "Design and simulate a fixed-capacity Circular Queue with capacity k using command arrays ops and vals: \"enQueue\" inserts vals[i] at rear returning true/false if full; \"deQueue\" deletes front returning true/false if empty; \"Front\" returns front int or -1; \"Rear\" returns rear int or -1; \"isEmpty\" and \"isFull\" return booleans.",
    examples: [
      { input: 'k=3, ops=["enQueue","enQueue","enQueue","enQueue","Rear","isFull","deQueue","enQueue","Rear"], vals=[1,2,3,4,0,0,0,4,0]', output: "[true, true, true, false, 3, true, true, true, 4]", explanation: "4 fails when full (3 items), then succeeds wrapping into freed slot 0!" },
      { input: 'k=2, ops=["isEmpty","Front","enQueue","Front"], vals=[0,0,7,0]', output: "[true, -1, true, 7]", explanation: "Empty queue queries return true and -1 cleanly." },
    ],
    constraints: ["1 <= k <= 1000", "At most 3000 commands."],
    hints: [
      "Track head, count, and fixed array buf[k]! Knowing head and count removes ambiguity between empty and full!",
      "Rear index is always exact (head + count - 1) % k, and next insert slot is (head + count) % k!",
    ],
    approaches: {
      brute: { name: "Unbounded Array + Slice Shift", time: "O(n) per dequeue", space: "O(ops)", summary: "Violates ring buffer goal." },
      optimal: { name: "Head + Count Fixed Modulo Buffer", time: "O(1) per op", space: "O(k)", summary: "Zero wasted sentinel slot; instant Front/Rear modulo arithmetic." },
      pitfall: "Computing tail - 1 when tail === 0 gives negative index -1 in JS/C unless writing (tail - 1 + k) % k (or tracking count)!",
    },
    dryRun: {
      title: "k = 3 Ring Buffer",
      columns: ["Op", "head, count", "buf", "Return"],
      steps: [
        ["enQueue 1,2,3", "0, 3", "[1, 2, 3]", "true, true, true"],
        ["enQueue 4", "count==3 (full)", "[1, 2, 3]", "false"],
        ["deQueue -> enQueue 4", "head=1, count=3", "[4, 2, 3] (wrap!)", "true, Rear=4"],
      ],
    },
    starter: {
      javascript: `function simulateCircularQueue(k, ops, vals) {\n  \n}`,
      c: `// Fixed ring buffer struct:\ntypedef struct { int* buf; int head; int count; int cap; } MyCircQ;`,
      python: `def simulate_circular_queue(k: int, ops: list[str], vals: list[int]):\n    return []`,
    },
    solution: {
      javascript: `function simulateCircularQueue(k, ops, vals) {
  const buf = new Array(k);
  let head = 0, count = 0;
  const res = [];
  for (let i = 0; i < ops.length; i++) {
    const op = ops[i];
    if (op === "enQueue") {
      if (count === k) res.push(false);
      else {
        buf[(head + count) % k] = vals[i];
        count++;
        res.push(true);
      }
    } else if (op === "deQueue") {
      if (count === 0) res.push(false);
      else {
        head = (head + 1) % k;
        count--;
        res.push(true);
      }
    } else if (op === "Front") {
      res.push(count === 0 ? -1 : buf[head]);
    } else if (op === "Rear") {
      res.push(count === 0 ? -1 : buf[(head + count - 1) % k]);
    } else if (op === "isEmpty") {
      res.push(count === 0);
    } else {
      res.push(count === k);
    }
  }
  return res;
}`,
      c: `#include <stdbool.h>
#include <stdlib.h>
typedef struct { int* buf; int head; int count; int k; } CircQ;
bool circQEn(CircQ* q, int v) {
    if (q->count == q->k) return false;
    q->buf[(q->head + q->count) % q->k] = v;
    q->count++;
    return true;
}
bool circQDe(CircQ* q) {
    if (q->count == 0) return false;
    q->head = (q->head + 1) % q->k;
    q->count--;
    return true;
}`,
      python: `def simulate_circular_queue(k: int, ops: list[str], vals: list[int]):
    buf = [0] * k
    head = count = 0
    res = []
    for op, v in zip(ops, vals):
        if op == "enQueue":
            if count == k: res.append(False)
            else:
                buf[(head + count) % k] = v
                count += 1
                res.append(True)
        elif op == "deQueue":
            if count == 0: res.append(False)
            else:
                head = (head + 1) % k
                count -= 1
                res.append(True)
        elif op == "Front": res.append(-1 if count == 0 else buf[head])
        elif op == "Rear": res.append(-1 if count == 0 else buf[(head + count - 1) % k])
        elif op == "isEmpty": res.append(count == 0)
        else: res.append(count == k)
    return res`,
    },
    testCases: [
      { label: "Sample 1", args: [3, ["enQueue", "enQueue", "enQueue", "enQueue", "Rear", "isFull", "deQueue", "enQueue", "Rear"], [1, 2, 3, 4, 0, 0, 0, 4, 0]], expected: [true, true, true, false, 3, true, true, true, 4], inputDisplay: "k=3 wrap full-cycle" },
      { label: "Sample 2", args: [2, ["isEmpty", "Front", "enQueue", "Front"], [0, 0, 7, 0]], expected: [true, -1, true, 7], inputDisplay: "k=2 empty checks + enQueue 7" },
      { label: "Empty Dequeue Fail", args: [2, ["deQueue", "Rear"], [0, 0]], expected: [false, -1], inputDisplay: "empty deQueue -> false" },
      { label: "Wrap Around Rear", args: [2, ["enQueue", "enQueue", "deQueue", "enQueue", "Front", "Rear"], [10, 20, 0, 30, 0, 0]], expected: [true, true, true, true, 20, 30], inputDisplay: "k=2 wrap front/rear check", hidden: true },
      { label: "Cap 1 Edge", args: [1, ["enQueue", "enQueue", "isFull", "deQueue", "isEmpty"], [5, 6, 0, 0, 0]], expected: [true, false, true, true, true], inputDisplay: "k=1 full & empty toggle", hidden: true },
      { label: "Drain Full", args: [2, ["enQueue", "deQueue", "deQueue", "Front"], [9, 0, 0, 0]], expected: [true, true, false, -1], inputDisplay: "k=2 push then pop twice", hidden: true },
    ],
    mcq: {
      question: "Why does maintaining count alongside head cleanly eliminate the empty-vs-full collision in ring buffers?",
      options: [
        "When head === tail, count === 0 means empty while count === k means full—no sentinel dummy slot needed!",
        "It prevents integer modulo",
        "It doubles ring capacity",
        "Rear stays at index 0 forever",
      ],
      answer: "When head === tail, count === 0 means empty while count === k means full—no sentinel dummy slot needed!",
      explanation: "Tracking size count explicitly makes empty/full O(1) and bug-free without negative modulo headaches!",
    },
  },
  {
    slug: "design-circular-deque",
    moduleSlug: MOD3,
    title: "Design Circular Deque (Double-Ended Ring Buffer)",
    trackTag: "CNAT Code · Bidirectional Ring Deque",
    difficulty: "Medium",
    pattern: "Circular Deque (+/- Index Modulo)",
    companies: ["Amazon", "Google", "Meta"],
    acceptance: "59%",
    fnName: "simulateCircularDeque",
    compareMode: "exact",
    statement: "Simulate a capacity-k Circular Double-Ended Queue (Deque) supporting O(1) commands: \"insertFront\", \"insertLast\", \"deleteFront\", \"deleteLast\" (all return boolean success), plus \"getFront\", \"getRear\" (int or -1 if empty), \"isEmpty\", and \"isFull\".",
    examples: [
      { input: 'k=3, ops=["insertLast","insertLast","insertFront","insertFront","getRear","isFull","deleteLast","insertFront","getFront"], vals=[1,2,3,4,0,0,0,4,0]', output: "[true, true, true, false, 2, true, true, true, 4]", explanation: "3 wraps backward to slot 2 as front while 1,2 sit in 0,1." },
      { input: 'k=2, ops=["insertFront","deleteFront","getFront","isEmpty"], vals=[9,0,0,0]', output: "[true, true, -1, true]", explanation: "Deque empties cleanly back to -1 / true." },
    ],
    constraints: ["1 <= k <= 1000"],
    hints: [
      "Moving head BACKWARD for insertFront requires positive modulo: head = (head - 1 + k) % k!",
      "Keep head and count: insertLast writes (head + count) % k, deleteLast simply decrements count--, and deleteFront advances head = (head + 1) % k; count--!",
    ],
    approaches: {
      brute: { name: "Linked List or Shift Array", time: "O(n) or pointer allocs", space: "O(k)", summary: "Dynamic allocation overhead." },
      optimal: { name: "Single Fixed Array + Head + Count", time: "O(1) per op", space: "O(k)", summary: "Only insertFront shifts head backward (head - 1 + k) % k; deleteLast just drops count!" },
      pitfall: "In JS/C, -1 % k equals -1 (negative index undefined!)—ALWAYS add + k before % k when stepping backward!",
    },
    dryRun: {
      title: "k = 3 Circular Deque",
      columns: ["Op", "head, count", "Slot / Return"],
      steps: [
        ["insertLast 1, 2", "0, 2", "slots 0,1=[1,2]"],
        ["insertFront 3", "head=(0-1+3)%3 = 2, cnt=3", "slot 2=[3] -> getRear=2"],
        ["deleteLast, insertFront 4", "cnt=2 -> head=1, cnt=3", "getFront=4!"],
      ],
    },
    starter: {
      javascript: `function simulateCircularDeque(k, ops, vals) {\n  \n}`,
      c: `// Deque backward wrap helper: head = (head - 1 + k) % k`,
      python: `def simulate_circular_deque(k: int, ops: list[str], vals: list[int]):\n    return []`,
    },
    solution: {
      javascript: `function simulateCircularDeque(k, ops, vals) {
  const buf = new Array(k);
  let head = 0, count = 0;
  const res = [];
  for (let i = 0; i < ops.length; i++) {
    const op = ops[i];
    if (op === "insertFront") {
      if (count === k) res.push(false);
      else {
        head = (head - 1 + k) % k;
        buf[head] = vals[i];
        count++;
        res.push(true);
      }
    } else if (op === "insertLast") {
      if (count === k) res.push(false);
      else {
        buf[(head + count) % k] = vals[i];
        count++;
        res.push(true);
      }
    } else if (op === "deleteFront") {
      if (count === 0) res.push(false);
      else {
        head = (head + 1) % k;
        count--;
        res.push(true);
      }
    } else if (op === "deleteLast") {
      if (count === 0) res.push(false);
      else {
        count--;
        res.push(true);
      }
    } else if (op === "getFront") {
      res.push(count === 0 ? -1 : buf[head]);
    } else if (op === "getRear") {
      res.push(count === 0 ? -1 : buf[(head + count - 1) % k]);
    } else if (op === "isEmpty") {
      res.push(count === 0);
    } else {
      res.push(count === k);
    }
  }
  return res;
}`,
      c: `#include <stdbool.h>
typedef struct { int* buf; int head; int count; int k; } CircDeque;
bool dqInsertFront(CircDeque* d, int val) {
    if (d->count == d->k) return false;
    d->head = (d->head - 1 + d->k) % d->k;
    d->buf[d->head] = val;
    d->count++;
    return true;
}`,
      python: `def simulate_circular_deque(k: int, ops: list[str], vals: list[int]):
    buf = [0] * k
    head = count = 0
    res = []
    for op, v in zip(ops, vals):
        if op == "insertFront":
            if count == k: res.append(False)
            else:
                head = (head - 1 + k) % k
                buf[head] = v
                count += 1
                res.append(True)
        elif op == "insertLast":
            if count == k: res.append(False)
            else:
                buf[(head + count) % k] = v
                count += 1
                res.append(True)
        elif op == "deleteFront":
            if count == 0: res.append(False)
            else:
                head = (head + 1) % k
                count -= 1
                res.append(True)
        elif op == "deleteLast":
            if count == 0: res.append(False)
            else:
                count -= 1
                res.append(True)
        elif op == "getFront": res.append(-1 if count == 0 else buf[head])
        elif op == "getRear": res.append(-1 if count == 0 else buf[(head + count - 1) % k])
        elif op == "isEmpty": res.append(count == 0)
        else: res.append(count == k)
    return res`,
    },
    testCases: [
      { label: "Sample 1", args: [3, ["insertLast", "insertLast", "insertFront", "insertFront", "getRear", "isFull", "deleteLast", "insertFront", "getFront"], [1, 2, 3, 4, 0, 0, 0, 4, 0]], expected: [true, true, true, false, 2, true, true, true, 4], inputDisplay: "k=3 bidirectional wrap" },
      { label: "Sample 2", args: [2, ["insertFront", "deleteFront", "getFront", "isEmpty"], [9, 0, 0, 0]], expected: [true, true, -1, true], inputDisplay: "k=2 front add/remove" },
      { label: "Delete Rear Wrap", args: [2, ["insertFront", "getRear", "deleteLast", "getRear"], [8, 0, 0, 0]], expected: [true, 8, true, -1], inputDisplay: "front push then rear delete" },
      { label: "Both Ends Fail Empty", args: [2, ["deleteFront", "deleteLast", "isFull"], [0, 0, 0]], expected: [false, false, false], inputDisplay: "empty deletes return false", hidden: true },
      { label: "Double Front Push", args: [3, ["insertFront", "insertFront", "getFront", "getRear"], [5, 6, 0, 0]], expected: [true, true, 6, 5], inputDisplay: "insertFront 5 then 6", hidden: true },
      { label: "Cap 1 Deque", args: [1, ["insertLast", "insertFront", "deleteLast", "insertFront", "getRear"], [1, 2, 0, 3, 0]], expected: [true, false, true, true, 3], inputDisplay: "k=1 swap ends", hidden: true },
    ],
    mcq: {
      question: "What bug occurs in JS/C/Java if insertFront computes (head - 1) % k directly when head === 0?",
      options: [
        "Negative remainder (-1 % k === -1) indexes out of bounds! Always write (head - 1 + k) % k",
        "It skips index 0",
        "Count overflows",
        "Division throws exception",
      ],
      answer: "Negative remainder (-1 % k === -1) indexes out of bounds! Always write (head - 1 + k) % k",
      explanation: "C-family remainder keeps sign of dividend, whereas + k shifts cleanly into [0 .. k - 1]!",
    },
  },
  {
    slug: "sliding-window-maximum",
    moduleSlug: MOD3,
    title: "Sliding Window Maximum (Hard Monotonic Deque)",
    trackTag: "CNAT Code · Monotone Decreasing Deque",
    difficulty: "Hard",
    pattern: "Monotonic Deque of Indices [O(n)]",
    companies: ["Google", "Meta", "Amazon"],
    acceptance: "47%",
    fnName: "maxSlidingWindowDeque",
    compareMode: "exact",
    statement: "Given an integer array nums and sliding window width k moving from index 0 to the end, return an array containing the MAXIMUM value inside each size-k window in O(n) total time.",
    examples: [
      { input: "nums = [1, 3, -1, -3, 5, 3, 6, 7], k = 3", output: "[3, 3, 5, 5, 6, 7]", explanation: "Window maxima track right across [3, 3, 5, 5, 6, 7]." },
      { input: "nums = [1], k = 1", output: "[1]", explanation: "Single window equals [1]." },
    ],
    constraints: ["1 <= k <= nums.length <= 10^5", "-10^4 <= nums[i] <= 10^4"],
    hints: [
      "Store INDICES in a double-ended queue (Deque) ordered STRICTLY decreasing by nums[idx]!",
      "At each i: (1) evict expired front if dq[front] <= i - k; (2) pop smaller-or-equal indices from BACK (nums[dqBack] <= nums[i]) because incoming i is newer AND >= them; (3) record nums[dq[front]] once i >= k - 1!",
    ],
    approaches: {
      brute: { name: "Max Heap or Linear k Scan", time: "O(n log n) or O(nk)", space: "O(n)", summary: "Heap carries log overhead; linear fails TLE." },
      optimal: { name: "Monotonic Decreasing Deque", time: "O(n)", space: "O(k)", summary: "Front is ALWAYS window maximum; every index enters and exits deque at most once." },
      pitfall: "Storing values instead of INDICES makes checking expired <= i - k impossible on duplicates!",
    },
    dryRun: {
      title: "nums = [1, 3, -1, -3, 5, 3, 6, 7], k = 3",
      columns: ["i (val)", "Deque Indices (Vals)", "Front Max (i>=2)"],
      steps: [
        ["0(1), 1(3), 2(-1)", "3 pops 1 -> [1(3), 2(-1)]", "3"],
        ["3(-3), 4(5)", "5 pops all <= 5 -> [4(5)]", "3, 5"],
        ["5(3), 6(6), 7(7)", "6 pops back -> 7 pops back", "5, 6, 7"],
      ],
    },
    starter: {
      javascript: `function maxSlidingWindowDeque(nums, k) {\n  \n}`,
      c: `#include <stdlib.h>\nint* maxSlidingWindowDeque(int* nums, int n, int k, int* rs) { *rs = n - k + 1; return NULL; }`,
      python: `def max_sliding_window_deque(nums: list[int], k: int) -> list[int]:\n    return []`,
    },
    solution: {
      javascript: `function maxSlidingWindowDeque(nums, k) {
  const dq = [];
  let head = 0;
  const res = [];
  for (let i = 0; i < nums.length; i++) {
    if (head < dq.length && dq[head] <= i - k) head++;
    while (dq.length > head && nums[dq[dq.length - 1]] <= nums[i]) {
      dq.pop();
    }
    dq.push(i);
    if (i >= k - 1) res.push(nums[dq[head]]);
  }
  return res;
}`,
      c: `#include <stdlib.h>
int* maxSlidingWindowDeque(int* nums, int n, int k, int* rs) {
    int* res = (int*)malloc(sizeof(int) * (n - k + 1));
    int* dq = (int*)malloc(sizeof(int) * (n + 1));
    int head = 0, tail = 0, w = 0;
    for (int i = 0; i < n; i++) {
        if (head < tail && dq[head] <= i - k) head++;
        while (head < tail && nums[dq[tail - 1]] <= nums[i]) tail--;
        dq[tail++] = i;
        if (i >= k - 1) res[w++] = nums[dq[head]];
    }
    free(dq);
    *rs = w;
    return res;
}`,
      python: `from collections import deque
def max_sliding_window_deque(nums: list[int], k: int) -> list[int]:
    dq = deque()
    res = []
    for i, val in enumerate(nums):
        if dq and dq[0] <= i - k:
            dq.popleft()
        while dq and nums[dq[-1]] <= val:
            dq.pop()
        dq.append(i)
        if i >= k - 1:
            res.append(nums[dq[0]])
    return res`,
    },
    testCases: [
      { label: "Sample 1", args: [[1, 3, -1, -3, 5, 3, 6, 7], 3], expected: [3, 3, 5, 5, 6, 7], inputDisplay: "nums=[1,3,-1,-3,5,3,6,7], k=3" },
      { label: "Sample 2", args: [[1], 1], expected: [1], inputDisplay: "nums=[1], k=1" },
      { label: "Strictly Decreasing", args: [[9, 7, 5, 3, 1], 3], expected: [9, 7, 5], inputDisplay: "nums=[9,7,5,3,1], k=3" },
      { label: "Duplicates Evict", args: [[7, 7, 2, 1], 2], expected: [7, 7, 2], inputDisplay: "nums=[7,7,2,1], k=2", hidden: true },
      { label: "Negatives Only", args: [[-4, -2, -9, -1], 2], expected: [-2, -2, -1], inputDisplay: "nums=[-4,-2,-9,-1], k=2", hidden: true },
      { label: "k = n Whole", args: [[4, 9, 2], 3], expected: [9], inputDisplay: "nums=[4,9,2], k=3", hidden: true },
    ],
    mcq: {
      question: "Why can indices at the BACK with nums[dqBack] <= nums[i] be deleted forever?",
      options: [
        "Incoming index i is BOTH larger/equal AND stays in upcoming windows LONGER, so older smaller elements can never become a window max again",
        "Deque size is fixed at 2",
        "Smaller values turn negative later",
        "To sort the entire array",
      ],
      answer: "Incoming index i is BOTH larger/equal AND stays in upcoming windows LONGER, so older smaller elements can never become a window max again",
      explanation: "Dominance + fresher expiry guarantees popped items have zero chance of winning any future window!",
    },
  },
  {
    slug: "first-negative-in-window-k",
    moduleSlug: MOD3,
    title: "First Negative Integer in Every Window of Size K",
    trackTag: "CNAT Code · Negative Index FIFO Queue",
    difficulty: "Medium",
    pattern: "FIFO Filtered Index Queue",
    companies: ["Amazon", "Flipkart", "Microsoft"],
    acceptance: "71%",
    fnName: "firstNegativeWindowK",
    compareMode: "exact",
    statement: "Given an integer array nums and window width k, return an array of length (n - k + 1) containing the FIRST negative integer appearing inside each contiguous subarray of length k, or 0 if that window has no negative numbers.",
    examples: [
      { input: "nums = [-8, 2, 3, -6, 10], k = 2", output: "[-8, 0, -6, -6]", explanation: "[-8,2]->-8, [2,3]->0, [3,-6]->-6, [-6,10]->-6." },
      { input: "nums = [12, -1, -7, 8, -15, 30, 16, 28], k = 3", output: "[-1, -1, -7, -15, -15, 0]", explanation: "Front negative stays valid until outside window." },
    ],
    constraints: ["1 <= k <= nums.length <= 10^5", "Classic OA interview queue pattern."],
    hints: [
      "Store ONLY the indices of NEGATIVE numbers inside a FIFO queue!",
      "For each window ending at i >= k - 1: first drop front index while q[head] <= i - k; then answer is qEmpty ? 0 : nums[q[head]]!",
    ],
    approaches: {
      brute: { name: "Scan k Items per Window", time: "O(n * k)", space: "O(1)", summary: "Quadratic worst-case." },
      optimal: { name: "Negative-Index FIFO Queue", time: "O(n)", space: "O(n)", summary: "Enqueue negative indices; evict expired front; read head in O(1)." },
      pitfall: "Storing positive values inside the queue OR forgetting to return 0 when queue empties misses all-positive windows!",
    },
    dryRun: {
      title: "nums = [-8, 2, 3, -6, 10], k = 2",
      columns: ["Window [l..r]", "Neg Queue", "First Negative"],
      steps: [
        ["[-8, 2]", "[0(-8)]", "-8"],
        ["[2, 3]", "evict 0 -> []", "0"],
        ["[3, -6], [-6, 10]", "[3(-6)]", "-6, -6"],
      ],
    },
    starter: {
      javascript: `function firstNegativeWindowK(nums, k) {\n  \n}`,
      c: `#include <stdlib.h>\nint* firstNegativeWindowK(int* nums, int n, int k, int* rs) { *rs = n - k + 1; return NULL; }`,
      python: `def first_negative_window_k(nums: list[int], k: int) -> list[int]:\n    return []`,
    },
    solution: {
      javascript: `function firstNegativeWindowK(nums, k) {
  const q = [];
  let head = 0;
  const res = [];
  for (let i = 0; i < nums.length; i++) {
    if (nums[i] < 0) q.push(i);
    if (i >= k - 1) {
      while (head < q.length && q[head] <= i - k) head++;
      res.push(head < q.length ? nums[q[head]] : 0);
    }
  }
  return res;
}`,
      c: `#include <stdlib.h>
int* firstNegativeWindowK(int* nums, int n, int k, int* rs) {
    int* res = (int*)malloc(sizeof(int) * (n - k + 1));
    int* q = (int*)malloc(sizeof(int) * n);
    int head = 0, tail = 0, w = 0;
    for (int i = 0; i < n; i++) {
        if (nums[i] < 0) q[tail++] = i;
        if (i >= k - 1) {
            while (head < tail && q[head] <= i - k) head++;
            res[w++] = (head < tail) ? nums[q[head]] : 0;
        }
    }
    free(q);
    *rs = w;
    return res;
}`,
      python: `from collections import deque
def first_negative_window_k(nums: list[int], k: int) -> list[int]:
    q = deque()
    res = []
    for i, val in enumerate(nums):
        if val < 0:
            q.append(i)
        if i >= k - 1:
            while q and q[0] <= i - k:
                q.popleft()
            res.append(nums[q[0]] if q else 0)
    return res`,
    },
    testCases: [
      { label: "Sample 1", args: [[-8, 2, 3, -6, 10], 2], expected: [-8, 0, -6, -6], inputDisplay: "nums=[-8,2,3,-6,10], k=2" },
      { label: "Sample 2", args: [[12, -1, -7, 8, -15, 30, 16, 28], 3], expected: [-1, -1, -7, -15, -15, 0], inputDisplay: "nums=[12..28], k=3" },
      { label: "All Positive", args: [[1, 2, 3, 4], 2], expected: [0, 0, 0], inputDisplay: "nums=[1,2,3,4], k=2" },
      { label: "All Negative", args: [[-5, -2, -9], 2], expected: [-5, -2], inputDisplay: "nums=[-5,-2,-9], k=2", hidden: true },
      { label: "Window Size 1", args: [[5, -3, 0, -1], 1], expected: [0, -3, 0, -1], inputDisplay: "nums=[5,-3,0,-1], k=1", hidden: true },
      { label: "Whole Array", args: [[10, 20, -4], 3], expected: [-4], inputDisplay: "nums=[10,20,-4], k=3", hidden: true },
    ],
    mcq: {
      question: "Zero (0) is neither positive nor negative—does index of 0 enter the negative queue?",
      options: [
        "No! Only strict nums[i] < 0 enters; 0 serves as sentinel return when queue holds zero active negatives",
        "Yes, zero counts as negative",
        "Zero resets the queue",
        "Zero pops front",
      ],
      answer: "No! Only strict nums[i] < 0 enters; 0 serves as sentinel return when queue holds zero active negatives",
      explanation: "Strict < 0 filters out both zero and positive values!",
    },
  },
  {
    slug: "shortest-subarray-sum-at-least-k",
    moduleSlug: MOD3,
    title: "Shortest Subarray with Sum at Least K (Monotonic Deque + Prefix)",
    trackTag: "CNAT Code · Hard Prefix Monotone Deque",
    difficulty: "Hard",
    pattern: "Prefix Sums + Increasing Monotone Deque",
    companies: ["Google", "Meta", "Goldman Sachs"],
    acceptance: "32%",
    fnName: "shortestSubarrayAtLeastK",
    compareMode: "exact",
    statement: "Given an integer array nums (INCLUDING NEGATIVE NUMBERS!) and integer k, return the length of the SHORTEST non-empty contiguous subarray with sum >= k, or -1 if none exists.",
    examples: [
      { input: "nums = [2, -1, 2], k = 3", output: "3", explanation: "With -1 inside, standard sliding window fails—whole [2, -1, 2] sums to 3!" },
      { input: "nums = [1, 2], k = 4", output: "-1", explanation: "Maximum sum is 3 < 4." },
    ],
    constraints: ["1 <= nums.length <= 10^5", "-10^5 <= nums[i] <= 10^5", "1 <= k <= 10^9"],
    hints: [
      "Compute prefix sums pref[0..n] where sum(j..i-1) = pref[i] - pref[j]!",
      "Keep candidate left prefix indices in a MONOTONICALLY INCREASING deque: (1) pop front while pref[i] - pref[dqFront] >= k updating minLen = min(minLen, i - dqFront) (no future i needs a popped front because current i already gave a SHORTER length!); (2) pop back while pref[dqBack] >= pref[i] (higher/older starts give strictly worse sums AND longer lengths!)",
    ],
    approaches: {
      brute: { name: "Prefix Sums Dual Loop", time: "O(n^2)", space: "O(n)", summary: "TLE on 10^5." },
      optimal: { name: "Prefix Array + Monotonic Increasing Deque", time: "O(n)", space: "O(n)", summary: "Solves sliding window WITH negative integers in exact O(n)!" },
      pitfall: "Trying standard positive-only sliding window breaks immediately on negatives like [84, -37, 32, 40, 95], k=167!",
    },
    dryRun: {
      title: "nums = [2, -1, 2], k = 3 -> pref = [0, 2, 1, 3]",
      columns: ["i (pref[i])", "Deque Prefix Indices", "Action"],
      steps: [
        ["0 (0), 1 (2)", "[0, 1]", "2 - 0 = 2 < 3"],
        ["2 (1)", "pop back 1(2)>=1 -> [0, 2]", "Drop idx 1 permanently!"],
        ["3 (3)", "3 - pref[0]=3 >= 3 -> pop 0!", "best = 3 - 0 = 3!"],
      ],
    },
    starter: {
      javascript: `function shortestSubarrayAtLeastK(nums, k) {\n  \n}`,
      c: `int shortestSubarrayAtLeastK(int* nums, int n, int k) { return -1; }`,
      python: `def shortest_subarray_at_least_k(nums: list[int], k: int) -> int:\n    return -1`,
    },
    solution: {
      javascript: `function shortestSubarrayAtLeastK(nums, k) {
  const n = nums.length;
  const pref = new Array(n + 1).fill(0);
  for (let i = 0; i < n; i++) pref[i + 1] = pref[i] + nums[i];
  const dq = [];
  let head = 0, best = Infinity;
  for (let i = 0; i <= n; i++) {
    while (head < dq.length && pref[i] - pref[dq[head]] >= k) {
      best = Math.min(best, i - dq[head++]);
    }
    while (dq.length > head && pref[dq[dq.length - 1]] >= pref[i]) {
      dq.pop();
    }
    dq.push(i);
  }
  return best === Infinity ? -1 : best;
}`,
      c: `#include <stdlib.h>
int shortestSubarrayAtLeastK(int* nums, int n, int k) {
    long long* pref = (long long*)calloc(n + 1, sizeof(long long));
    for (int i = 0; i < n; i++) pref[i + 1] = pref[i] + nums[i];
    int* dq = (int*)malloc(sizeof(int) * (n + 2));
    int head = 0, tail = 0, best = n + 1;
    for (int i = 0; i <= n; i++) {
        while (head < tail && pref[i] - pref[dq[head]] >= k) {
            int len = i - dq[head++];
            if (len < best) best = len;
        }
        while (head < tail && pref[dq[tail - 1]] >= pref[i]) tail--;
        dq[tail++] = i;
    }
    free(pref); free(dq);
    return (best > n) ? -1 : best;
}`,
      python: `from collections import deque
def shortest_subarray_at_least_k(nums: list[int], k: int) -> int:
    n = len(nums)
    pref = [0] * (n + 1)
    for i, x in enumerate(nums):
        pref[i + 1] = pref[i] + x
    dq = deque()
    best = n + 1
    for i in range(n + 1):
        while dq and pref[i] - pref[dq[0]] >= k:
            best = min(best, i - dq.popleft())
        while dq and pref[dq[-1]] >= pref[i]:
            dq.pop()
        dq.append(i)
    return -1 if best > n else best`,
    },
    testCases: [
      { label: "Sample 1 Negative", args: [[2, -1, 2], 3], expected: 3, inputDisplay: "nums=[2,-1,2], k=3" },
      { label: "Sample 2 Impossible", args: [[1, 2], 4], expected: -1, inputDisplay: "nums=[1,2], k=4" },
      { label: "Negative Trap", args: [[84, -37, 32, 40, 95], 167], expected: 3, inputDisplay: "nums=[84,-37,32,40,95], k=167" },
      { label: "Single Item Pass", args: [[10], 5], expected: 1, inputDisplay: "nums=[10], k=5", hidden: true },
      { label: "Negative Dip Recovery", args: [[17, 85, 93, -45, -21], 150], expected: 2, inputDisplay: "nums=[17,85,93,-45,-21], k=150", hidden: true },
      { label: "Trailing Hit", args: [[-10, -5, 6], 5], expected: 1, inputDisplay: "nums=[-10,-5,6], k=5", hidden: true },
    ],
    mcq: {
      question: "Why can popped front indices (pref[i] - pref[dqFront] >= k) be permanently discarded from the deque?",
      options: [
        "Any later endpoint j > i paired with dqFront would form a STRICTLY LONGER subarray (j - dqFront > i - dqFront), which can never improve minimum length",
        "Prefix sums never decrease",
        "Negatives zero out deque entries",
        "Front index always equals 0",
      ],
      answer: "Any later endpoint j > i paired with dqFront would form a STRICTLY LONGER subarray (j - dqFront > i - dqFront), which can never improve minimum length",
      explanation: "Because shortest length already recorded i - dqFront, no future right endpoint can ever beat i using that same dqFront!",
    },
  },
  {
    slug: "rotting-oranges-bfs-queue",
    moduleSlug: MOD3,
    title: "Rotting Oranges (Multi-Source BFS Level Queue)",
    trackTag: "CNAT Code · Level-Order Grid BFS",
    difficulty: "Medium",
    pattern: "Multi-Source FIFO Queue Wave",
    companies: ["Amazon", "Meta", "Google"],
    acceptance: "55%",
    fnName: "orangesRottingMinutes",
    compareMode: "exact",
    statement: "Given an m x n grid where 0 = empty cell, 1 = fresh orange, and 2 = rotten orange: every minute, every fresh orange 4-directionally adjacent to a rotten orange becomes rotten. Return the minimum minutes until NO fresh orange remains, or -1 if impossible.",
    examples: [
      { input: "grid = [[2,1,1],[1,1,0],[0,1,1]]", output: "4", explanation: "Rot ripples outward 1 layer per minute reaching bottom-right on minute 4." },
      { input: "grid = [[2,1,1],[0,1,1],[1,0,1]]", output: "-1", explanation: "Bottom-left orange at (2,0) is completely isolated." },
    ],
    constraints: ["1 <= m, n <= 10", "Cells are 0, 1, or 2."],
    hints: [
      "Clone/avoid mutating caller input if needed! Enqueue EVERY initial rotten cell (r, c) simultaneously before Minute 1 starts, and count total fresh oranges!",
      "Process the BFS FIFO queue strictly level by level (size = tail - head): each infected neighbor decrements fresh--, converts to 2, and enters queue; stop when queue empties or fresh === 0!",
    ],
    approaches: {
      brute: { name: "Repeatedly Clone Grid Minute-by-Minute", time: "O((MN)^2)", space: "O(MN)", summary: "Rescans entire grid per minute." },
      optimal: { name: "Multi-Source FIFO Queue Wavefront", time: "O(M * N)", space: "O(M * N)", summary: "Seeds all 2s into queue simultaneously; BFS waves count exact minimum elapsed minutes." },
      pitfall: "Forgetting fresh === 0 initial check (grid = [[0, 2]]) returns -1 or 1 instead of 0! Also copy grid so shared test objects stay pristine!",
    },
    dryRun: {
      title: "grid = [[2,1,1],[1,1,0],[0,1,1]] (fresh = 6)",
      columns: ["Minute", "Queue Wave Size", "Fresh Remaining"],
      steps: [
        ["Start", "[(0,0)]", "6"],
        ["Min 1, 2", "(0,1),(1,0) -> (0,2),(1,1)", "2 remaining"],
        ["Min 3, 4", "(2,1) -> (2,2)", "0 fresh! Return 4"],
      ],
    },
    starter: {
      javascript: `function orangesRottingMinutes(grid) {\n  \n}`,
      c: `int orangesRottingMinutes(int** grid, int m, int* cols) { return 0; }`,
      python: `def oranges_rotting_minutes(grid: list[list[int]]) -> int:\n    return 0`,
    },
    solution: {
      javascript: `function orangesRottingMinutes(grid) {
  const R = grid.length, C = grid[0].length;
  const g = grid.map((row) => [...row]);
  const q = [];
  let fresh = 0;
  for (let r = 0; r < R; r++) {
    for (let c = 0; c < C; c++) {
      if (g[r][c] === 2) q.push([r, c]);
      else if (g[r][c] === 1) fresh++;
    }
  }
  if (fresh === 0) return 0;
  let head = 0, mins = 0;
  const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];
  while (head < q.length && fresh > 0) {
    const end = q.length;
    mins++;
    while (head < end) {
      const [r, c] = q[head++];
      for (const [dr, dc] of dirs) {
        const nr = r + dr, nc = c + dc;
        if (nr >= 0 && nr < R && nc >= 0 && nc < C && g[nr][nc] === 1) {
          g[nr][nc] = 2;
          fresh--;
          q.push([nr, nc]);
        }
      }
    }
  }
  return fresh === 0 ? mins : -1;
}`,
      c: `int orangesRottingMinutes(int** grid, int m, int* cols) {
    int n = cols[0], qr[105], qc[105], head = 0, tail = 0, fresh = 0;
    for (int r = 0; r < m; r++) {
        for (int c = 0; c < n; c++) {
            if (grid[r][c] == 2) { qr[tail] = r; qc[tail] = c; tail++; }
            else if (grid[r][c] == 1) fresh++;
        }
    }
    if (fresh == 0) return 0;
    int mins = 0, dr[4] = {1, -1, 0, 0}, dc[4] = {0, 0, 1, -1};
    while (head < tail && fresh > 0) {
        int end = tail;
        mins++;
        while (head < end) {
            int r = qr[head], c = qc[head];
            head++;
            for (int d = 0; d < 4; d++) {
                int nr = r + dr[d], nc = c + dc[d];
                if (nr >= 0 && nr < m && nc >= 0 && nc < n && grid[nr][nc] == 1) {
                    grid[nr][nc] = 2;
                    fresh--;
                    qr[tail] = nr; qc[tail] = nc; tail++;
                }
            }
        }
    }
    return (fresh == 0) ? mins : -1;
}`,
      python: `from collections import deque
def oranges_rotting_minutes(grid: list[list[int]]) -> int:
    R, C = len(grid), len(grid[0])
    g = [row[:] for row in grid]
    q = deque()
    fresh = 0
    for r in range(R):
        for c in range(C):
            if g[r][c] == 2: q.append((r, c))
            elif g[r][c] == 1: fresh += 1
    if fresh == 0:
        return 0
    mins = 0
    while q and fresh > 0:
        mins += 1
        for _ in range(len(q)):
            r, c = q.popleft()
            for dr, dc in ((1,0), (-1,0), (0,1), (0,-1)):
                nr, nc = r + dr, c + dc
                if 0 <= nr < R and 0 <= nc < C and g[nr][nc] == 1:
                    g[nr][nc] = 2
                    fresh -= 1
                    q.append((nr, nc))
    return mins if fresh == 0 else -1`,
    },
    testCases: [
      { label: "Sample 1", args: [[[2, 1, 1], [1, 1, 0], [0, 1, 1]]], expected: 4, inputDisplay: "3x3 grid -> 4 mins" },
      { label: "Sample 2", args: [[[2, 1, 1], [0, 1, 1], [1, 0, 1]]], expected: -1, inputDisplay: "isolated fresh -> -1" },
      { label: "Zero Fresh", args: [[[0, 2]]], expected: 0, inputDisplay: "grid=[[0,2]]" },
      { label: "Two Sources Sync", args: [[[2, 1, 1, 2]]], expected: 1, inputDisplay: "[[2,1,1,2]] -> 1 min", hidden: true },
      { label: "Fresh Only Fails", args: [[[1, 1]]], expected: -1, inputDisplay: "[[1,1]] -> -1", hidden: true },
      { label: "Empty Grid", args: [[[0]]], expected: 0, inputDisplay: "[[0]] -> 0", hidden: true },
    ],
    mcq: {
      question: "Why enqueue ALL initial rotten cells at minute 0 instead of running DFS from one rotten orange at a time?",
      options: [
        "Simultaneous FIFO level-order expansion guarantees every fresh cell receives rot at its MINIMUM simultaneous wave distance",
        "Queue sorts oranges by coordinates",
        "DFS cannot walk up or left",
        "Only 1 rotten source can exist per grid",
      ],
      answer: "Simultaneous FIFO level-order expansion guarantees every fresh cell receives rot at its MINIMUM simultaneous wave distance",
      explanation: "Multi-source BFS models parallel breadth propagation cleanly in a single O(M * N) grid pass!",
    },
  },
];
