// Detailed "How to Solve" Logic & Walkthroughs — Problems #1 to #13

export const SOLVING_GUIDES_1_13 = {
  1: {
    intuition:
      "Instead of guessing pairs (i, j) via a nested O(n^2) loop, flip the question: when standing at index i with value x = nums[i], there is ONLY ONE exact partner value that can complete target: need = target - x. Asking a Hash Map 'Have I seen need before?' answers in O(1) time!",
    logicSteps: [
      "Create an empty Hash Map seen mapping value -> index.",
      "Loop i from 0 to nums.length - 1. Compute need = target - nums[i].",
      "Check seen.has(need) FIRST (before inserting nums[i]). If found, return [seen.get(need), i] immediately.",
      "Otherwise store seen.set(nums[i], i) so future elements can pair with index i.",
    ],
    whyItWorks:
      "Every valid pair (a, b) with a < b gets discovered cleanly when the scan reaches index b because index a was already inserted earlier. Checking BEFORE insertion also guarantees index i never pairs with itself on inputs like [3, 3], target = 6.",
    exampleWalkthrough:
      "For nums = [2, 7, 11, 15], target = 9: at i=0 (val 2), need = 7 is absent so store 2->0. At i=1 (val 7), need = 2 IS in seen at index 0 -> immediately return [0, 1]. Total checks: 2 steps instead of 6!",
  },
  2: {
    intuition:
      "You cannot sell before you buy. Imagine walking chronologically day by day holding ONE share option: if you sell today at price p, your profit is maximized ONLY if you bought on whichever earlier day had the smallest price (minPrice).",
    logicSteps: [
      "Initialize minPrice = Infinity (cheapest historical buy price seen left of today) and best = 0.",
      "Iterate each daily price p from day 0 to n - 1.",
      "If p < minPrice, update minPrice = p (today becomes the new best future buying point).",
      "Else compute candidate profit p - minPrice and update best = Math.max(best, p - minPrice).",
    ],
    whyItWorks:
      "Because minPrice only considers days 0..i-1 prior to day i, subtracting p - minPrice mathematically enforces buyDay < sellDay while scanning every possible sell day in O(1) space.",
    exampleWalkthrough:
      "For [7, 1, 5, 3, 6, 4]: day 0 sets min=7; day 1 drops min=1; day 2 checks 5-1=4 (best=4); day 3 checks 3-1=2; day 4 checks 6-1=5 (best=5!). Final answer: 5.",
  },
  3: {
    intuition:
      "Suppose someone hands you the best subarray sum cur ending right BEFORE index i. At index i, you only face a binary choice: extend that old subarray (cur + nums[i]) OR abandon it and start fresh at nums[i]. Whenever cur < 0, adding negative weight only drags nums[i] down—so drop the past!",
    logicSteps: [
      "Initialize BOTH cur = nums[0] and best = nums[0] (handles arrays where all numbers are negative).",
      "Loop i from 1 to nums.length - 1.",
      "Update cur = Math.max(nums[i], cur + nums[i]) (equivalently: if cur < 0 reset to 0 before adding nums[i]).",
      "Update global best = Math.max(best, cur) and return best.",
    ],
    whyItWorks:
      "Any optimal subarray ending at i either starts at i or extends an optimal subarray ending at i - 1. Checking all n ending positions guarantees finding the global maximum subarray in O(n).",
    exampleWalkthrough:
      "For [-2, 1, -3, 4, -1, 2, 1]: at index 3 (4), cur + 4 would be -2 + 4 = 2 < 4, so Kadane drops negative [-2, 1, -3] and restarts cleanly at [4], growing to [4, -1, 2, 1] = 6!",
  },
  4: {
    intuition:
      "Division fails whenever zeros appear in nums. Instead, notice that every index i is simply missing two independent halves: (product of everything LEFT of i) * (product of everything RIGHT of i).",
    logicSteps: [
      "Allocate res = Array(n).fill(1) and scalar pref = 1.",
      "Forward pass (0 -> n-1): set res[i] = pref (product strictly left of i), then update pref *= nums[i].",
      "Backward pass (n-1 -> 0) with suf = 1: multiply res[i] *= suf (combining left * right), clean -0 to 0, and update suf *= nums[i].",
      "Return res.",
    ],
    whyItWorks:
      "Reusing res to store left prefix products means the right pass needs only a single running integer variable suf, achieving strict O(n) time and O(1) extra auxiliary space without division.",
    exampleWalkthrough:
      "For [1, 2, 3, 4]: forward writes left products [1, 1, 2, 6]. Backward multiplies by right scalars [24, 12, 4, 1] -> [24, 12, 8, 6].",
  },
  5: {
    intuition:
      "Because negative numbers exist, expanding or shrinking a window changes sum unpredictably. Instead use Prefix Sums: if running sum up to j is pref, and some earlier prefix i - 1 had sum pref - k, then the slice (i..j) strictly sums to k!",
    logicSteps: [
      "Create freq = new Map([[0, 1]]) (critical: sum 0 exists 1 time before index 0!).",
      "Initialize pref = 0 and count = 0.",
      "For each x in nums: add pref += x, then add (freq.get(pref - k) || 0) to count.",
      "Finally increment freq.set(pref, (freq.get(pref) || 0) + 1) and return count.",
    ],
    whyItWorks:
      "Multiple prior prefixes can equal pref - k (e.g. zeros or +a/-a canceling loops). Counting occurrences via Hash Map rather than a Boolean Set counts ALL valid starting points in O(1) per element.",
    exampleWalkthrough:
      "For [1, -1, 0], k = 0: start {0:1}. Read 1 (pref=1): need 1 -> 0 matches; map {0:1, 1:1}. Read -1 (pref=0): need 0 -> +1 match! Map {0:2, 1:1}. Read 0 (pref=0): need 0 -> +2 matches! Total = 3.",
  },
  6: {
    intuition:
      "Start with walls at extreme left L = 0 and right R = n - 1 where container width is widest. As you move pointers inward, width SHRINKS—so the only possible way to achieve a bigger area is finding a taller limiting wall. Keeping the shorter wall can NEVER produce a larger area!",
    logicSteps: [
      "Set l = 0, r = height.length - 1, best = 0.",
      "While l < r, compute h = Math.min(height[l], height[r]) and update best = Math.max(best, (r - l) * h).",
      "Advance whichever pointer is SHORTER: if (height[l] < height[r]) l++; else r--;.",
      "Return best when pointers meet.",
    ],
    whyItWorks:
      "Suppose height[l] <= height[r]. Any pair (l, k) with k < r has strictly smaller width k - l < r - l AND bounded height min(height[l], height[k]) <= height[l], so (l, k) is mathematically guaranteed <= (l, r)!",
    exampleWalkthrough:
      "For [1, 8, 6, 2, 5, 4, 8, 3, 7]: start (0, 8) -> width 8 * min(1, 7) = 8; advance shorter L=0 to L=1 (height 8). Now (1, 8) yields 7 * min(8, 7) = 49!",
  },
  7: {
    intuition:
      "Sorting brings duplicate values side-by-side AND turns finding b + c = -a into classic sorted Two Pointers! Fix one pivot a = nums[i], then sweep l and r inward to match -a without any Hash Set.",
    logicSteps: [
      "Sort nums ascending using (a, b) => a - b.",
      "Loop pivot i from 0 to n - 3: if nums[i] > 0 break early (cannot sum positive triples to 0); skip duplicate pivots (if (i > 0 && nums[i] === nums[i-1]) continue).",
      "Run l = i + 1, r = n - 1: if sum < 0 move l++; if sum > 0 move r--.",
      "When sum === 0: record [nums[i], nums[l], nums[r]], move l++, r--, and skip identical consecutive values of nums[l] and nums[r].",
    ],
    whyItWorks:
      "Sorting guarantees monotonic sum changes as l++ increases sum and r-- decreases sum, while adjacency duplicate skipping eliminates duplicate triplets in O(n^2) total time.",
    exampleWalkthrough:
      "Sorted [-4, -1, -1, 0, 1, 2]: at pivot i=1 (-1), l=2 (-1), r=5 (2) gives 0 -> [-1, -1, 2]. Move inward to l=3 (0), r=4 (1) -> [-1, 0, 1]. Then i=2 (-1) is skipped as duplicate!",
  },
  8: {
    intuition:
      "Keep a valid duplicate-free window [left..right]. As right expands one character at a time, if ch = s[right] already appeared inside the CURRENT window (lastSeen[ch] >= left), jump left directly past that previous occurrence!",
    logicSteps: [
      "Maintain last = new Map() storing each character's most recent index, plus left = 0 and best = 0.",
      "Iterate right = 0..s.length - 1.",
      "If last.has(ch) && last.get(ch) >= left, update left = last.get(ch) + 1 (ignoring stale sightings strictly left of left!).",
      "Update last.set(ch, right) and best = Math.max(best, right - left + 1).",
    ],
    whyItWorks:
      "Checking last.get(ch) >= left guarantees left moves monotonically forward (never jumping backward into earlier duplicates like in 'abba'), keeping every char inside [left..right] unique.",
    exampleWalkthrough:
      'For "abba": r=0 ("a"), r=1 ("ab", best=2). At r=2 (\'b\'), last(\'b\')=1 >= left(0) -> left jumps to 2 ("b"). At r=3 (\'a\'), last(\'a\')=0 < left(2), so ignore stale 0 -> window "ba", len 2!',
  },
  9: {
    intuition:
      "Rotating a sorted ascending array at one pivot cuts it into TWO sorted ascending pieces! When you split anywhere at mid, AT LEAST ONE half ([lo..mid] OR [mid..hi]) is guaranteed 100% sorted in ascending order.",
    logicSteps: [
      "Set lo = 0, hi = nums.length - 1.",
      "Compute mid = lo + Math.floor((hi - lo) / 2). If nums[mid] === target, return mid.",
      "If nums[lo] <= nums[mid], left [lo..mid] is sorted: if nums[lo] <= target && target < nums[mid] move hi = mid - 1, else lo = mid + 1.",
      "Else right [mid..hi] is sorted: if nums[mid] < target && target <= nums[hi] move lo = mid + 1, else hi = mid - 1.",
    ],
    whyItWorks:
      "Because distinct elements guarantee at least one monotonically sorted half without any pivot break inside it, a simple boundary range check accurately discards half the search space every step -> O(log n).",
    exampleWalkthrough:
      "For [4,5,6,7,0,1,2], target=0: mid=3 (7). Left [4..7] is sorted (4<=7), and 0 isn't in [4, 7), so search right -> mid=5 (1), left [0..1] is sorted, 0 in [0, 1) -> returns 4!",
  },
  10: {
    intuition:
      "Rain trapped directly above bar i equals min(tallest bar anywhere LEFT of i, tallest bar anywhere RIGHT of i) - height[i]. With two pointers L and R, if height[L] < height[R], then lMax on the left is ALREADY smaller than height[R]—locking the bottleneck strictly at lMax!",
    logicSteps: [
      "Initialize l = 0, r = n - 1, lMax = 0, rMax = 0, water = 0.",
      "While l < r: compare height[l] and height[r].",
      "If height[l] < height[r]: update lMax = max(lMax, height[l]), add lMax - height[l] to water, and advance l++.",
      "Else update rMax = max(rMax, height[r]), add rMax - height[r] to water, and decrement r--.",
    ],
    whyItWorks:
      "Since we always step inward from the strictly shorter pointer, whichever side gets processed (say l) is guaranteed a taller or equal right boundary rMax >= height[r] > height[l] (or earlier lMax was capped below r). Thus min(lMax, maxRight) cleanly reduces to lMax in O(1) space!",
    exampleWalkthrough:
      "For [4, 2, 0, 3, 2, 5]: L=0(4) < R=5(5) so L advances across 2 (4-2=2), 0 (4-0=4), 3 (4-3=1), 2 (4-2=2) against fixed right wall 5 -> total water = 2+4+1+2 = 9!",
  },
  11: {
    intuition:
      "Brackets MUST close in strict reverse order of opening (Last-In, First-Out). Whenever you see an opener (, [, {, put it (or its expected closer) on top of a stack so the most recently opened unmatched bracket always sits right at the top.",
    logicSteps: [
      "Create an empty stack stk = [] and closer->opener lookup { ')':'(', ']':'[', '}':'{' }.",
      "Scan every character ch: if opener, push onto stk.",
      "If closer: if stk is empty OR stk.pop() !== match[ch], return false immediately.",
      "After finishing the string, return stk.length === 0 (rejecting leftover unclosed openers like '(((').",
    ],
    whyItWorks:
      "LIFO ordering matches inner nested pairs before outer enclosing pairs, naturally catching interleaved invalid strings like ([)] that integer counters miss.",
    exampleWalkthrough:
      'For "([)]": push "(", push "[". Next char ")" checks top "[" != "(" -> immediately returns false without scanning further!',
  },
  12: {
    intuition:
      "Storing only ONE scalar minVal fails the moment minVal is popped—you wouldn't know the second-smallest element without an O(n) scan! The trick: store the historical minimum AT EACH STACK LEVEL.",
    logicSteps: [
      "Maintain TWO synchronized arrays (or pairs): stk storing actual pushed values and mins storing running minimum at that height.",
      "On push(v): push v to stk, and push (mins.length === 0 ? v : Math.min(v, mins[top])) to mins.",
      "On pop(): pop from BOTH stk and mins simultaneously.",
      "On top() return stk[top]; on getMin() return mins[top] — both in O(1)!",
    ],
    whyItWorks:
      "Every element inside mins snapshots the true minimum of all values sitting below or at that stack index, so popping automatically reverts to the prior snapshot instantaneously.",
    exampleWalkthrough:
      "Push -2 -> mins=[-2]. Push 0 -> mins=[-2, -2]. Push -3 -> mins=[-2, -2, -3]. getMin()=-3. Pop -> removes -3 from BOTH -> getMin() immediately returns mins top = -2!",
  },
  13: {
    intuition:
      "Postfix (RPN) places operators right AFTER their two operands, completely removing parentheses precedence rules. Evaluate left-to-right with an operand stack: numbers wait on the stack, operators consume the top two numbers!",
    logicSteps: [
      "Create an empty integer stack stk.",
      "Scan tokens left to right: if numeric, push Number(token).",
      "If operator (+ - * /): pop b = stk.pop() FIRST (right operand), then a = stk.pop() (left operand) — critical for - and /!",
      "Push a op b (using Math.trunc(a / b) for toward-zero integer division), and finally return stk[0].",
    ],
    whyItWorks:
      "Every valid postfix sub-expression leaves exactly 1 evaluated scalar result on top of the stack, serving cleanly as an operand for subsequent outer operators.",
    exampleWalkthrough:
      'For ["4","13","5","/","+"]: push 4, 13, 5. "/" pops b=5, a=13 -> trunc(13/5)=2 -> stack [4, 2]. "+" pops b=2, a=4 -> 6!',
  },
};
