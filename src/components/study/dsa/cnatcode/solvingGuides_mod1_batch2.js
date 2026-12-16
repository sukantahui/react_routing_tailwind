// Detailed "How to Solve" Logic & Walkthroughs — Module 1 Batch 2 & 3 (#36 to #55)

export const SOLVING_GUIDES_MOD1_BATCH2 = {
  36: {
    intuition:
      "You only care about the CLOSEST earlier occurrence of each number, because if the most recent copy is already farther than k steps away, every older copy is even farther! Overwriting each number's index in a Hash Map turns distance queries into O(1).",
    logicSteps: [
      "Create an empty Hash Map last mapping value -> most recent index.",
      "Loop index i from 0 to nums.length - 1.",
      "If last.has(nums[i]) AND i - last.get(nums[i]) <= k, return true immediately.",
      "Otherwise store/overwrite last.set(nums[i], i) and return false if the loop finishes cleanly.",
    ],
    whyItWorks:
      "Updating last.set(x, i) ensures any third or fourth duplicate checks directly against its tightest left neighbor, while handling k == 0 safely since check runs before overwrite.",
    exampleWalkthrough:
      "For [1, 0, 1, 1], k = 1: index 2 sees index 0 (dist 2 > 1 -> update 1->2). Index 3 sees index 2 (dist 1 <= 1 -> returns true!).",
  },
  37: {
    intuition:
      "XOR compares pairs bit-by-bit symmetrically: identical bits yield 0 (a ^ a = 0), and 0 leaves any bit unchanged (a ^ 0 = a). Because XOR is commutative and associative, folding the whole array cancels every pair automatically in O(1) extra memory!",
    logicSteps: [
      "Initialize integer accumulator ans = 0.",
      "Loop through every element x in nums and update ans ^= x.",
      "Return ans directly — every number appearing twice cancels out cleanly to 0.",
      "No Hash Set or sorting needed.",
    ],
    whyItWorks:
      "Reordering XOR operands mathematically groups every duplicate pair together into (v ^ v) = 0, reducing the accumulation directly to 0 ^ singleVal = singleVal.",
    exampleWalkthrough:
      "For [4, 1, 2, 1, 2]: (1 ^ 1) = 0 and (2 ^ 2) = 0, so ans = 4 ^ 0 ^ 0 = 4.",
  },
  38: {
    intuition:
      "Finding unique common values across two unsorted lists only requires fast O(1) membership lookup PLUS preventing already-found elements from emitting twice.",
    logicSteps: [
      "Swap references so nums1 is the shorter array (saves Hash Set RAM to O(min(n, m))).",
      "Insert all values of nums1 into Hash Set s.",
      "Iterate elements x in nums2: whenever s.has(x) is true, append x to result AND call s.delete(x).",
      "Return result containing each common item exactly once.",
    ],
    whyItWorks:
      "Deleting x from Set s on its very first match guarantees subsequent duplicate occurrences of x in nums2 fail s.has(x), eliminating need for a second output Set!",
    exampleWalkthrough:
      "For [1,2,2,1] and [2,2]: s={1,2}. First 2 matches -> emits 2 and deletes 2 -> s={1}. Second 2 misses -> returns [2] cleanly.",
  },
  39: {
    intuition:
      "Computing total array sum ONCE gives you an instant O(1) window into the remaining right side at EVERY index i: rightSum = totalSum - leftSum - nums[i].",
    logicSteps: [
      "Compute totalSum of all numbers in nums.",
      "Initialize running scalar leftSum = 0.",
      "Loop index i from 0 to n - 1: check if (leftSum === totalSum - leftSum - nums[i]) return i BEFORE modifying leftSum.",
      "Add nums[i] into leftSum; return -1 if no equilibrium index matched.",
    ],
    whyItWorks:
      "Scanning left-to-right guarantees discovering the LEFTMOST pivot index first, including edge pivots at index 0 (left empty = 0) and index n-1 (right empty = 0), regardless of negative numbers.",
    exampleWalkthrough:
      "For [1, 7, 3, 6, 5, 6] (total=28): at i=3 (val 6), leftSum = 1+7+3 = 11 and rightSum = 28 - 11 - 6 = 11 -> returns 3!",
  },
  40: {
    intuition:
      "Think of magazine as a coin bank supplying 26 letter types, and ransomNote as a shopping list spending them! Fill your 26-slot bank from magazine first, then check whether any character runs negative while spending letters for ransomNote.",
    logicSteps: [
      "Reject immediately if ransomNote.length > magazine.length (impossible by Pigeonhole Principle).",
      "Allocate fixed 26-slot array cnt filled with 0; add +1 for every letter in magazine.",
      "Loop over every character in ransomNote and decrement --cnt[idx].",
      "If any bucket drops below 0, return false immediately; otherwise return true.",
    ],
    whyItWorks:
      "Exact frequency accounting enforces that each magazine letter copy is consumed strictly once in O(m + n) time and O(1) space.",
    exampleWalkthrough:
      'note="aa", mag="ab": supply cnt={a:1, b:1}. Note spends first a -> 0, second a -> -1 (< 0!) -> immediately returns false.',
  },
  41: {
    intuition:
      "Isomorphism requires a strict 1-to-1 bijection (one character cannot split into two, AND two distinct source characters cannot collide onto one target character!). Checking BOTH directions catches both errors.",
    logicSteps: [
      "Verify s.length === t.length.",
      "Keep two Hash Maps s2t and t2s (or two 256-slot lastSeen index arrays).",
      "For each pair (a, b) = (s[i], t[i]): if a already maps to something != b OR b already maps to something != a, return false.",
      "Record both s2t.set(a, b) and t2s.set(b, a); return true if the whole string passes.",
    ],
    whyItWorks:
      "Bidirectional consistency rejects one-to-many ('foo' vs 'bar') via s2t AND many-to-one ('badc' vs 'baba') via t2s in a single linear pass.",
    exampleWalkthrough:
      'For s="badc", t="baba": (b->b), (a->a), then at i=2 ("d", "b"), t2s already binds b -> b != d, immediately catching the conflict!',
  },
  42: {
    intuition:
      "Word Pattern is structurally identical to Isomorphic Strings, except pattern maps single characters onto space-delimited WORDS — meaning a two-way bijection (char <-> word) solves it cleanly, provided you use JS Map to dodge Object.prototype key collisions like 'constructor'!",
    logicSteps: [
      "Split s into words = s.split(' ') and check words.length === pattern.length immediately.",
      "Create TWO ES6 Maps: c2w (char -> word) and w2c (word -> char).",
      "Loop i = 0..n-1: verify neither c2w nor w2c contradicts the current (c, w) pair.",
      "Record both mappings; return true if loop completes cleanly.",
    ],
    whyItWorks:
      "Dual Maps verify exact 1-to-1 correspondence while preventing prototype chain pollution on JS built-in property names (constructor, toString, valueOf).",
    exampleWalkthrough:
      'For pattern="abba", s="dog cat cat fish": i=3 tries to map a -> "fish", conflicting with c2w.get("a") == "dog" -> returns false.',
  },
  43: {
    intuition:
      "Because all numbers live strictly in [1..n], EVERY valid number x maps directly to home seat x - 1 inside the array itself! Use the NEGATIVE SIGN BIT of nums[x - 1] as a 'visited' flag so you keep the original magnitude |nums[i]| intact!",
    logicSteps: [
      "Loop index i = 0..n-1.",
      "Compute target index idx = Math.abs(nums[i]) - 1 (MUST take absolute value in case index i itself was already negated!).",
      "If nums[idx] > 0, flip it negative (nums[idx] = -nums[idx]) — ignore if already negative so duplicates stay negative!",
      "Second scan: every index i where nums[i] > 0 reveals missing value i + 1!",
    ],
    whyItWorks:
      "Negating once idempotently encodes Boolean presence inside the sign bit without destroying numeric magnitudes needed for upcoming slots, hitting O(n) time and O(1) extra space!",
    exampleWalkthrough:
      "For [2, 2, 1]: index 0 marks idx 1 negative -> [2, -2, 1]; index 1 reads |-2|-1=1 (already negative); index 2 marks idx 0 negative -> [-2, -2, 1]. Index 2 stayed positive -> missing [3]!",
  },
  44: {
    intuition:
      "Each row r of Pascal's Triangle starts and ends with 1, and every inner number j simply adds the two parents sitting above-left (r-1, j-1) and directly-above (r-1, j)!",
    logicSteps: [
      "Initialize outer triangle array res = [].",
      "Loop row index r from 0 to numRows - 1: create row = new Array(r + 1).fill(1) (automatically sets both outer 1 edges!).",
      "For inner column j = 1 up to r - 1: set row[j] = res[r - 1][j - 1] + res[r - 1][j].",
      "Push row onto res and return res.",
    ],
    whyItWorks:
      "Recurrence C(r, j) = C(r-1, j-1) + C(r-1, j) constructs every coefficient smoothly via exact integer addition without overflowing 25! factorials.",
    exampleWalkthrough:
      "Row 2 is [1, 2, 1]. Row 3 initializes [1, 1, 1, 1], then fills j=1 -> 1+2=3 and j=2 -> 2+1=3 => [1, 3, 3, 1].",
  },
  45: {
    intuition:
      "Adding +1 to a huge decimal array works just like grade-school addition starting from the ones digit at the RIGHT end: as soon as you hit any digit < 9, adding +1 stops the carry ripple completely!",
    logicSteps: [
      "Loop i backward from digits.length - 1 down to 0.",
      "If digits[i] < 9, increment digits[i]++ and IMMEDIATELY return digits (carry absorbed!).",
      "Otherwise digits[i] was 9 -> set digits[i] = 0 and let carry ripple leftward.",
      "If the loop exits (every single digit was 9!), prepend 1 returning [1, ...digits].",
    ],
    whyItWorks:
      "Operating per digit completely bypasses 32-bit/64-bit/53-bit integer limits while finishing best-case in O(1) whenever the last digit isn't 9.",
    exampleWalkthrough:
      "For [1, 2, 9]: i=2 sees 9 -> 0; i=1 sees 2 < 9 -> becomes 3 and immediately returns [1, 3, 0]!",
  },
  46: {
    intuition:
      "Interpret nums[i] as a directed next pointer from node i to node nums[i]! Since there are n+1 nodes pointing into strictly 1..n (index 0 has zero incoming edges!), Pigeonhole forces a cycle entered at the EXACT duplicate value!",
    logicSteps: [
      "Phase 1 (Detect cycle intersection): start slow = nums[0] and fast = nums[nums[0]]. Loop while (slow !== fast) advancing slow 1 step (nums[slow]) and fast 2 steps (nums[nums[fast]]).",
      "Phase 2 (Locate cycle entry): set a fresh pointer ptr = 0 at index 0.",
      "Advance BOTH ptr = nums[ptr] and slow = nums[slow] strictly 1 step per iteration until ptr === slow.",
      "Return ptr cleanly without touching nums!",
    ],
    whyItWorks:
      "Floyd's distance identity guarantees distance from start 0 to cycle entrance equals k*(cycleLen) - meetingOffset, forcing 1-step pointers starting from 0 and meeting point to collide identically at the duplicate entrance in O(n) time, O(1) space!",
    exampleWalkthrough:
      "For [1, 3, 4, 2, 2]: paths trace 0->1->3->2->4->2... Slow & fast meet at node 2 (or 4), then ptr=0 -> 1 -> 3 -> 2 meets slow right at 2!",
  },
  47: {
    intuition:
      "A contiguous slice (i..j) is divisible by k if and only if prefix[j] and prefix[i-1] leave the EXACT SAME REMAINDER when divided by k ((prefJ - prefI) % k == 0)!",
    logicSteps: [
      "Create frequency table remCnt = new Array(k).fill(0) and seed remCnt[0] = 1 (empty prefix sum 0 has remainder 0).",
      "Track running pref = 0 and total ans = 0.",
      "At each number x: add pref += x, then normalize signed remainder onto [0..k-1] via rem = ((pref % k) + k) % k.",
      "Add remCnt[rem] to ans, then increment remCnt[rem]++.",
    ],
    whyItWorks:
      "Normalizing negative modulo ((-1 % 5 + 5) % 5 = 4) maps congruent remainders cleanly into the same bucket, counting every valid divisible slice ending at j in O(1) per step!",
    exampleWalkthrough:
      "For [-1, 2, 9], k=2: init remCnt=[1, 0]. Read -1 -> rem=1 (ans=0, cnt=[1,1]). Read 2 -> pref=1, rem=1 (ans+=1, cnt=[1,2]). Read 9 -> pref=10, rem=0 (ans+=1 -> 2!).",
  },
  48: {
    intuition:
      "Counting two variables (#0 == #1) reduces immediately to ONE variable trick: pretend every 0 is -1! Then an equal number of 0s and 1s inside any subarray means its sum adds up strictly to 0 — meaning our running balance hits a previously seen height!",
    logicSteps: [
      "Create Map first = new Map([[0, -1]]) storing the EARLIEST index where each running balance appeared.",
      "Loop i = 0..n-1: add +1 for 1 and -1 for 0 to bal.",
      "If first.has(bal), update best = Math.max(best, i - first.get(bal)) (DO NOT overwrite first!)",
      "Otherwise store first.set(bal, i) and return best.",
    ],
    whyItWorks:
      "Whenever balance repeats at index j after first appearing at i, subarray (i+1 .. j) had net delta 0 (equal +1s and -1s!). Preserving ONLY the earliest sighting maximizes slice length j - i.",
    exampleWalkthrough:
      "For [0, 1, 0]: init {0: -1}. i=0 gives bal=-1 (store -1:0). i=1 gives bal=0 -> already at -1 -> len = 1 - (-1) = 2!",
  },
  49: {
    intuition:
      "Unlike addition, multiplication with NEGATIVE numbers flips smallest negative products into huge positives (-6 * -4 = +24), while 0 resets chains completely! Therefore we carry TWO running candidates at each step: best max AND most negative min!",
    logicSteps: [
      "Initialize curMax = curMin = best = nums[0].",
      "Loop i = 1..n-1, setting x = nums[i].",
      "Compute BOTH candidates using OLD extremes BEFORE overwriting either: p1 = curMax * x, p2 = curMin * x.",
      "Update curMax = max(x, p1, p2), curMin = min(x, p1, p2) (cleaning -0 to 0), and best = max(best, curMax).",
    ],
    whyItWorks:
      "Storing both extremes ensures every negative dip stays ready to catapult to a positive peak upon encountering a second negative number in O(n) time, O(1) space.",
    exampleWalkthrough:
      "For [-2, 3, -4]: step 1 sets curMax=3, curMin=-6. Step 2 multiplies -4 against curMin (-6) yielding +24 -> beats all!",
  },
  50: {
    intuition:
      "Because intervals arrives ALREADY sorted ascending without overlap, newInterval splits the list into 3 clean consecutive segments: intervals strictly LEFT of newInterval, contiguous intervals TOUCHING/OVERLAPPING newInterval, and intervals strictly RIGHT of newInterval.",
    logicSteps: [
      "Phase 1: While intervals[i][1] < newStart, push intervals[i++] directly (completely before newInterval).",
      "Phase 2: While intervals[i][0] <= newEnd, absorb into growing [newStart, newEnd] via min starts and max ends (i++). Then push [newStart, newEnd] ONCE.",
      "Phase 3: Push all leftover intervals intervals[i++] cleanly.",
      "Return result array.",
    ],
    whyItWorks:
      "Strictly avoiding .sort() walks each element strictly once in linear O(n) time and naturally handles empty arrays or inserting before/after every range.",
    exampleWalkthrough:
      "For [[1,3],[6,9]] + [2,5]: [1,3] overlaps [2,5] (1 <= 5), expanding new=[1,5]. Next [6,9] has 6 > 5, so push [1,5] then [6,9] -> [[1,5],[6,9]].",
  },
  51: {
    intuition:
      "Imagine peeling layers off a rectangular onion clockwise using 4 tightening walls: top, right, bottom, left. Guarding the backward sweeps catches single remaining 1xK rows or Kx1 columns cleanly!",
    logicSteps: [
      "Set top = 0, bot = R - 1, left = 0, right = C - 1.",
      "While top <= bot && left <= right: sweep top row left..right (top++), then right col top..bot (right--).",
      "Check if (top <= bot) before sweeping bottom row right..left (bot--).",
      "Check if (left <= right) before sweeping left col bot..top (left++).",
    ],
    whyItWorks:
      "Shrinking walls strictly by 1 after each side ensures each cell is visited once in exact clockwise spiral order without requiring an O(R*C) visited boolean table.",
    exampleWalkthrough:
      "On 3x3 [[1,2,3],[4,5,6],[7,8,9]]: Step 1 peels Top [1,2,3] (top=1). Step 2 peels Right [6,9] (right=1). Step 3 (top 1 <= bot 2) peels Bottom [8,7] (bot=1). Step 4 (left 0 <= right 1) peels Left [4] (left=1). Step 5 reads remaining center [5] then stops! On non-square 1x3 [[1,2,3]], Step 1 sets top=1 > bot=0 so Step 3 safely skips!",
  },
  52: {
    intuition:
      "Rotating an n x n matrix 90° clockwise maps (row, col) -> (col, n - 1 - row). Notice how composing two super simple reflections hits that exact formula in O(1) space: Transpose flips (r, c) -> (c, r), then Reversing each row flips (c, r) -> (c, n - 1 - r)!",
    logicSteps: [
      "Read matrix size n = matrix.length (square n x n grid).",
      "Step 1 (Transpose across main diagonal): loop i = 0..n-1 and strictly upper triangle j = i + 1 .. n - 1, swapping matrix[i][j] <-> matrix[j][i].",
      "Step 2 (Horizontal mirror): for each row i = 0..n-1, reverse row matrix[i] in-place using two pointers l = 0, r = n - 1.",
      "Return the mutated matrix in O(n^2) time and O(1) space.",
    ],
    whyItWorks:
      "Starting inner loop at j = i + 1 guarantees every off-diagonal symmetric pair is swapped ONCE, avoiding buggy 4-corner ring rotation arithmetic!",
    exampleWalkthrough:
      "On [[1,2],[3,4]]: transpose swaps 2<->3 -> [[1,3],[2,4]]; reverse rows -> [[3,1],[4,2]] (exact 90° clockwise rotation!).",
  },
  53: {
    intuition:
      "We need to know WHICH rows and columns contain zeroes BEFORE wiping any cells — otherwise newly written zeroes trigger false chain-reaction wipes! Store row flags in Column 0 and col flags in Row 0, using ONE boolean rowZero solely to break the (0, 0) corner tie!",
    logicSteps: [
      "Scan whole matrix: whenever matrix[r][c] === 0, set column marker matrix[0][c] = 0; if r > 0 set row marker matrix[r][0] = 0, else set rowZero = true.",
      "Sweep strictly INTERIOR cells r = 1..R-1, c = 1..C-1: set matrix[r][c] = 0 if matrix[0][c] === 0 || matrix[r][0] === 0.",
      "Check if (matrix[0][0] === 0) to zero out Column 0 (r = 0..R-1).",
      "Check if (rowZero) last to zero out Row 0 (c = 0..C-1) — preserving border markers until borders themselves finish!",
    ],
    whyItWorks:
      "Updating interior first keeps header markers in Row 0 and Col 0 intact, and ordering Col 0 before Row 0 preserves matrix[0][0] cleanly, guaranteeing strict O(1) space for all 32-bit integers!",
    exampleWalkthrough:
      "For [[1,0,3],[4,5,6]]: cell (0,1)==0 sets matrix[0][1]=0 and rowZero=true (keeping matrix[0][0]=1!). Interior (1,1) zeroes via matrix[0][1]==0; Col 0 stays untouched; Row 0 wipes last -> [[0,0,0],[4,0,6]].",
  },
  54: {
    intuition:
      "To produce the VERY NEXT dictionary permutation larger than nums, change numbers as FAR TO THE RIGHT as possible! A suffix sorted strictly descending (e.g. [5, 4, 2]) cannot grow any larger internally — so look right BEFORE it to find pivot i, bump nums[i] up minimally, and make the suffix as small ascending as possible!",
    logicSteps: [
      "Step 1 (Find pivot): scan right-to-left for largest i with nums[i] < nums[i + 1] (skip equal or falling pairs).",
      "Step 2 (Swap smallest larger tail): if i >= 0, scan right-to-left for rightmost j with nums[j] > nums[i] and swap nums[i] <-> nums[j].",
      "Step 3 (Minimize suffix): reverse subarray nums[i + 1 .. n - 1] in-place (if i == -1, reverses whole descending array cleanly to smallest ascending!).",
      "Return nums.",
    ],
    whyItWorks:
      "Swapping nums[i] with the smallest greater element on its right leaves the suffix still non-increasing; reversing converts that maximal descending suffix directly into its minimal ascending permutation in O(n)!",
    exampleWalkthrough:
      "For [1, 3, 5, 4, 2]: dip hits i=1 (3 < 5). Rightmost element > 3 is 4 (j=3). Swap -> [1, 4, 5, 3, 2]. Reverse suffix [5,3,2] -> [1, 4, 2, 3, 5]!",
  },
  55: {
    intuition:
      "Every higher-rated child only needs to beat their LEFT neighbor OR RIGHT neighbor independently, taking whichever constraint demands MORE candies (max(leftNeed, rightNeed)). Splitting left-neighbor checks and right-neighbor checks into two opposing 1D passes eliminates peak/valley headaches!",
    logicSteps: [
      "Give every child baseline minimum: candies = new Array(n).fill(1).",
      "Pass 1 (Left -> Right, i = 1..n-1): whenever ratings[i] > ratings[i - 1], bump candies[i] = candies[i - 1] + 1.",
      "Pass 2 (Right -> Left, i = n-2..0): whenever ratings[i] > ratings[i + 1], enforce candies[i] = Math.max(candies[i], candies[i + 1] + 1).",
      "Return sum of candies.",
    ],
    whyItWorks:
      "Taking Math.max in Pass 2 satisfies BOTH left rising slopes AND right descending slopes with minimum necessary lift per child (equal ratings leave neighbors safely at baseline 1).",
    exampleWalkthrough:
      "For [1, 3, 2, 2, 1]: Pass 1 raises idx 1 -> [1, 2, 1, 1, 1]. Pass 2 raises idx 3 (> idx 4) -> max(1, 2)=2 and checks idx 1 (> idx 2) -> max(2, 2)=2 => [1, 2, 1, 2, 1] sum 7!",
  },
};
