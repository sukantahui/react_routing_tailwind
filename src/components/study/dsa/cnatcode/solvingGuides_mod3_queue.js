// How-to-Solve Guides — Module 3 Track C (13 Queue, Deque & BFS Problems keyed by slug)
export const GUIDES_MOD3_QUEUE = {
  "number-of-recent-calls": {
    intuition: "Since timestamps always arrive strictly increasing, expired requests (< t - 3000) ALWAYS congregate strictly at the FRONT of a FIFO queue—evict front lazily until front sits >= t - 3000!",
    logicSteps: [
      "Keep FIFO queue q and front pointer head = 0.",
      "For each incoming timestamp t, push t to back of q.",
      "Advance head++ while q[head] < t - 3000 (inclusive boundary t - 3000 stays!).",
      "Push surviving active window size (q.length - head) to results.",
    ],
    whyItWorks: "Every timestamp enters q once and evicts from head at most once -> amortized O(1) per ping!",
    exampleWalkthrough: "[1,100,3001,3002]: 3001 retains 1 (>= 1); 3002 drops 1 (< 2), reporting [1, 2, 3, 3].",
  },
  "moving-average-data-stream": {
    intuition: "Track running sum alongside a size-capped FIFO queue: adding an element beyond capacity evicts ONLY the oldest front value cleanly via sum -= q[head++] in O(1)!",
    logicSteps: [
      "Maintain queue buffer q, front pointer head = 0, and running sum = 0.",
      "Push each incoming stream value and add it to sum.",
      "If active elements (q.length - head) > size, subtract evicted front sum -= q[head++].",
      "Divide sum by current active window count (q.length - head) cleanly.",
    ],
    whyItWorks: "Storing integer sum in O(1) prevents repeated k-element loops and keeps initial warmup lengths (< size) accurate.",
    exampleWalkthrough: "size=2, [1,10,4,6]: [1]->1, [1,10]->5.5, evict 1 -> [10,4]->7, evict 10 -> [4,6]->5.",
  },
  "time-needed-to-buy-tickets": {
    intuition: "Everyone BEFORE/AT index k buys up to tickets[k] rounds; everyone AFTER index k stops 1 round earlier (tickets[k] - 1) the instant person k exits on their final turn!",
    logicSteps: [
      "Save goal = tickets[k] and initialize elapsed counter sec = 0.",
      "Iterate person index i from 0 to tickets.length - 1.",
      "Set turn cap = (i <= k) ? goal : goal - 1.",
      "Add Math.min(tickets[i], cap) seconds directly to sec and return sec.",
    ],
    whyItWorks: "Eliminates full O(n * T) simulation while identically matching round-robin FIFO ticket purchasing.",
    exampleWalkthrough: "tickets=[5,1,1,1], k=0: person 0 takes min(5,5)=5s, persons 1..3 each buy min(1,4)=1s -> 8s total.",
  },
  "number-of-students-unable-lunch": {
    intuition: "Because mismatched front students rotate to the back forever, student order doesn't matter at all—only whether AT LEAST ONE hungry student left matches the top sandwich!",
    logicSteps: [
      "Count total students preferring 0 and 1 in two-slot array cnt = [zeros, ones].",
      "Walk sandwiches top-to-bottom: check if cnt[sw] === 0.",
      "If cnt[sw] === 0, nobody left in queue can ever eat top sandwich sw -> break immediately!",
      "Else decrement cnt[sw]-- and keep going; return remaining cnt[0] + cnt[1].",
    ],
    whyItWorks: "Rotation keeps every remaining preference reachable as long as count > 0, giving strict O(n) / O(1) runtime.",
    exampleWalkthrough: "students=[1,1,1,0,0,1] (2 zeroes, 4 ones), sw=[1,0,0,0,1,1]: feeds 1,0,0 -> zeroes hit 0 -> next sw=0 blocks -> 3 hungry!",
  },
  "reveal-cards-increasing-order": {
    intuition: "Run the exact card-game rule on INDICES [0 .. n-1] inside a queue! Whichever slot index gets revealed first receives the smallest sorted card, next gets 2nd smallest, etc.",
    logicSteps: [
      "Sort a copy of deck ascending: sorted = [...deck].sort((a, b) => a - b).",
      "Seed FIFO index queue q = [0, 1, ..., n - 1] and empty output array res[n].",
      "For each sorted card: assign res[popFrontIndex] = card.",
      "If queue still non-empty, pop next front index and push it to queue back; return res.",
    ],
    whyItWorks: "Mapping game mechanics onto slot indices cleanly inverts permutation simulation in O(n log n).",
    exampleWalkthrough: "[2,3,5,7,11,13,17]: reveals indices 0->2->4->6->3->1->5, producing [2, 13, 3, 11, 5, 17, 7].",
  },
  "find-winner-circular-game": {
    intuition: "Picture adding players one by one backward from size 1 up to n! Each newly shifted circle offsets the winning survivor index by + k modulo current circle size i.",
    logicSteps: [
      "Start with base case 1 player surviving at 0-based index ans = 0.",
      "Loop circle size i from 2 up to n.",
      "Update 0-indexed winner via Josephus step ans = (ans + k) % i.",
      "Return 1-indexed friend label ans + 1.",
    ],
    whyItWorks: "Eliminating the k-th friend shifts origin cleanly by k steps around an (i - 1)-sized circle in O(n) time / O(1) space.",
    exampleWalkthrough: "n=5, k=2: i=2->0, i=3->2, i=4->0, i=5->2 -> +1 gives friend 3!",
  },
  "dota2-senate-radiant-dire": {
    intuition: "Put 'R' indices and 'D' indices in two competing FIFO queues! Compare fronts: smaller index acts FIRST, kicking the opponent out forever and moving to next round via + n!",
    logicSteps: [
      "Seed qR and qD with initial indices where senate[i] === 'R' vs 'D'.",
      "Loop while both qR and qD remain non-empty.",
      "Pop fronts r and d: smaller index wins duel and re-enqueues itself with +n round stamp.",
      "Return 'Radiant' if qR stays non-empty else 'Dire'.",
    ],
    whyItWorks: "Greedy ban ALWAYS targets the earliest upcoming enemy, and +n places winners behind remaining current-round voters.",
    exampleWalkthrough: '"RDD" (n=3): qR=[0], qD=[1,2]. r=0 beats d=1 (qR=[3]), then d=2 beats r=3 (qD=[5]) -> Dire wins!',
  },
  "design-circular-queue": {
    intuition: "Maintain ONLY fixed array buf[k], head, and count! Rear slot is (head + count - 1) % k, next write slot is (head + count) % k, completely avoiding empty/full index ties.",
    logicSteps: [
      "Allocate fixed-capacity buf[k] with head = 0 and active element counter count = 0.",
      "enQueue rejects false if count === k; else writes buf[(head + count) % k] and increments count++.",
      "deQueue rejects false if count === 0; else advances head = (head + 1) % k and decrements count--.",
      "Front checks count === 0 ? -1 : buf[head]; Rear checks buf[(head + count - 1) % k].",
    ],
    whyItWorks: "Storing explicit size count resolves ring wrap collisions cleanly with pure O(1) operations.",
    exampleWalkthrough: "k=3: enqueue 1,2,3 fills count=3; dequeue advances head=1 freeing slot 0 for next enQueue wrap!",
  },
  "design-circular-deque": {
    intuition: "Same clean buf[k] + head + count ring buffer: insertFront walks head backward safely with (head - 1 + k) % k while deleteLast simply drops count--!",
    logicSteps: [
      "Maintain fixed buf[k], head = 0, and count = 0.",
      "insertFront moves head = (head - 1 + k) % k before writing buf[head] and count++ (guarded by count < k).",
      "insertLast writes buf[(head + count) % k] and count++; deleteFront shifts head = (head + 1) % k, count--.",
      "deleteLast simply executes count-- cleanly when count > 0; getters return -1 when empty.",
    ],
    whyItWorks: "Adding + k guarantees modulo stays strictly non-negative across JS, C, and Python without negative index bugs.",
    exampleWalkthrough: "k=3: insertLast 1,2 (slots 0,1), insertFront 3 steps head=(0-1+3)%3=2 -> Front=3, Rear=2!",
  },
  "sliding-window-maximum": {
    intuition: "Keep ONLY candidate maximum indices inside a Monotonic DECREASING Deque! Evict stale front <= i - k, drop any smaller/equal back indices overshadowed by nums[i], and read front max cleanly.",
    logicSteps: [
      "Maintain deque dq storing array indices in strictly descending nums[idx] order.",
      "If dq front index <= i - k (slid out left!), evict front via head++.",
      "While dq back value <= nums[i], pop from back (incoming i is both newer and >= them!).",
      "Push i onto dq; once i >= k - 1, append nums[dqFront] to output.",
    ],
    whyItWorks: "Each element enters and leaves deque at most once, solving all window maxima in true O(n) worst-case time.",
    exampleWalkthrough: "[1,3,-1,-3,5], k=3: 3 pops 1 -> [-1,-3] linger until 5 sweeps dq to [4(5)], reporting [3, 3, 5]!",
  },
  "first-negative-in-window-k": {
    intuition: "Ignore non-negative numbers cleanly—enqueue ONLY indices where nums[i] < 0 into a FIFO queue! Front of that queue IS the leftmost negative still inside [i - k + 1 .. i].",
    logicSteps: [
      "Maintain queue q storing indices of negative integers and pointer head = 0.",
      "Advance i left to right; if nums[i] < 0, enqueue i.",
      "Once window reaches width k (i >= k - 1), evict stale negatives while q[head] <= i - k.",
      "Output nums[q[head]] if queue non-empty, else 0.",
    ],
    whyItWorks: "Filtering to negative indices reduces each window query to O(1) amortized check without scanning k slots.",
    exampleWalkthrough: "[-8,2,3,-6,10], k=2: [-8,2]->-8; [2,3] evicts -8 giving empty->0; [3,-6]->-6; [-6,10]->-6.",
  },
  "shortest-subarray-sum-at-least-k": {
    intuition: "With negative numbers, build Prefix Sums and keep a MONOTONIC INCREASING deque of candidate left indices: pop front hits pref[i] - pref[front] >= k (recording shorter lengths!) and pop worse larger backs pref[back] >= pref[i]!",
    logicSteps: [
      "Build prefix sum array pref[0..n] where pref[i] sums nums[0..i-1].",
      "Keep deque dq of candidate start indices ordered strictly increasing by pref value.",
      "While pref[i] - pref[dqFront] >= k, record best = Math.min(best, i - dqFront) and pop front permanently.",
      "While pref[dqBack] >= pref[i], pop back (larger older prefix can never beat i!), then push i.",
    ],
    whyItWorks: "Monotone deque cleanly overcomes negative dips that break two-pointer sliding windows while staying linear O(n).",
    exampleWalkthrough: "nums=[2,-1,2], k=3 -> pref=[0,2,1,3]: pref=1 pops pref=2 from back, then pref=3 hits 3 - pref[0] = 3 -> len 3!",
  },
  "rotting-oranges-bfs-queue": {
    intuition: "Every minute rots ALL neighbors adjacent to ALL active rotten cells simultaneously! Seed EVERY rotten 2 into a FIFO queue first, then consume exact level waves minute by minute.",
    logicSteps: [
      "Scan grid cloning safely: enqueue every initial cell with value 2 and count total fresh 1s.",
      "If fresh === 0 return 0 immediately (no wait needed!).",
      "Loop while queue non-empty AND fresh > 0: increment minutes++, process current level size items spreading to adjacent 1s -> 2.",
      "Return minutes if fresh reached 0, else -1.",
    ],
    whyItWorks: "Parallel BFS queue expansion ensures minimum unweighted distance wave timing across disconnected rotten clusters.",
    exampleWalkthrough: "3x3 grid with (0,0)=2 ripples minute 1->2->3->4 turning all 6 fresh oranges rotten -> 4.",
  },
};
