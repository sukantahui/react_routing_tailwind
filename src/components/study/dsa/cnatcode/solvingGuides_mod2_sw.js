// How-to-Solve Guides — Module 2 Track B (16 Sliding Window Problems keyed by slug)
export const GUIDES_MOD2_SW = {
  "max-average-subarray-k": {
    intuition: "Since every candidate window has identical fixed length k, maximizing the average is mathematically identical to maximizing the sum—no floating-point division inside the loop needed!",
    logicSteps: [
      "Sum the initial window indices 0 through k - 1.",
      "Initialize best = sum (crucial so negative-only arrays work cleanly).",
      "For i from k to n - 1, update sum += nums[i] - nums[i - k] in O(1).",
      "Track best = Math.max(best, sum) and return best / k at the end.",
    ],
    whyItWorks: "Each shift reuses k - 1 overlapping sums, reducing O(n * k) work down to a strict O(n) pass in O(1) memory.",
    exampleWalkthrough: "On [1,12,-5,-6,50,3], k=4: sum starts at 2, shifts to 2+50-1=51 (new best!), shifts to 51+3-12=42 -> return 51/4 = 12.75.",
  },
  "subarrays-size-k-avg-threshold": {
    intuition: "Turn the average inequality (sum / k >= threshold) into pure integer multiplication (sum >= k * threshold) so you never wrestle with floats!",
    logicSteps: [
      "Precompute targetSum = k * threshold.",
      "Accumulate arr[i] into running sum win.",
      "Once i >= k, subtract arr[i - k] leaving the left side of the window.",
      "Whenever i >= k - 1 and win >= targetSum, increment count.",
    ],
    whyItWorks: "Window size is fixed at k, so tracking the integer sum cleanly counts qualifying windows in one linear sweep.",
    exampleWalkthrough: "With k=3, threshold=4 -> targetSum=12: [2,5,5] hits 12 (+1), [5,5,5] hits 15 (+1), [5,5,8] hits 18 (+1) -> total 3.",
  },
  "min-difference-highest-lowest-k": {
    intuition: "Subsets ignore original order. Once sorted ascending, the tightest cluster of k numbers MUST sit side by side cleanly as a contiguous block of width k!",
    logicSteps: [
      "Handle k <= 1 immediately returning 0.",
      "Copy and sort scores ascending: s = [...nums].sort((a, b) => a - b).",
      "Slide a size-k window checking spread = s[i + k - 1] - s[i].",
      "Return the minimum spread found across i = 0..n - k.",
    ],
    whyItWorks: "Any non-contiguous pick of k scores strictly includes a wider span between extremes than an adjacent window inside them.",
    exampleWalkthrough: "[9,4,1,7] sorts to [1,4,7,9]. Pairs of k=2 have diffs: 4-1=3, 7-4=3, 9-7=2 -> minimum 2.",
  },
  "minimum-recolors-black-blocks": {
    intuition: "Any substring of k blocks becomes completely black by painting ONLY the white 'W' blocks inside it—so we just hunt for the size-k window holding the fewest 'W's!",
    logicSteps: [
      "Track count whites of 'W' characters in the current window.",
      "For each index i, increment whites if blocks[i] === 'W'.",
      "When i >= k, decrement whites if outgoing blocks[i - k] === 'W'.",
      "Once i >= k - 1, update best = Math.min(best, whites).",
    ],
    whyItWorks: "Fixed window slides in O(n) examining every possible placement of k consecutive 'B's using constant extra memory.",
    exampleWalkthrough: 'On "WBBWWBBWBW", k=7: the first 7 chars "WBBWWBB" contain 3 white blocks, which is minimal -> return 3.',
  },
  "minimum-size-subarray-sum": {
    intuition: "Grow the right end until you hit or exceed target, then eagerly trim from the left as far as possible because every positive element dropped only shrinks length cleanly toward minimum!",
    logicSteps: [
      "Initialize left l = 0, running sum = 0, best = Infinity.",
      "Advance r from 0 to n - 1 adding nums[r] into sum.",
      "While sum >= target, update best = Math.min(best, r - l + 1) and shrink sum -= nums[l++].",
      "Return 0 if best stayed Infinity, else best.",
    ],
    whyItWorks: "Positive numbers guarantee sum shrinks strictly whenever l moves right, so neither l nor r ever moves backward.",
    exampleWalkthrough: "target=7 on [2,3,1,2,4,3]: grows to 8 at [2,3,1,2] (len 4), later shrinks around [4,3] to len 2!",
  },
  "longest-ones-flip-k": {
    intuition: "Never modify the array! Treat k as a budget for zeros inside your active window: keep expanding right, and whenever zero count exceeds budget k, shrink left past one zero.",
    logicSteps: [
      "Maintain l = 0, zeros = 0, best = 0.",
      "Expand r rightwards; if nums[r] === 0 increment zeros.",
      "While zeros > k, shrink l++ and decrement zeros if nums[l] was 0.",
      "Record longest valid window r - l + 1 at every step.",
    ],
    whyItWorks: "Any subarray with at most k zeros can be turned into 100% ones with at most k flips.",
    exampleWalkthrough: "With [1,1,1,0,0,0,1,1,1,1,0], k=2: when the third 0 enters at index 5, l advances past the first 0 at index 3, freeing indices 4..10 (length 6+).",
  },
  "longest-repeating-character-replacement": {
    intuition: "To unify a substring into ONE repeating letter with minimum edits, keep its single most frequent letter unchanged and replace every other letter—so edits needed = windowLength - maxFreq!",
    logicSteps: [
      "Keep a 26-letter frequency array plus historical highest frequency maxFreq.",
      "Add s[r] and update maxFreq = Math.max(maxFreq, freq[c]).",
      "While (r - l + 1) - maxFreq > k, decrement left char freq[s[l++]].",
      "Update best = Math.max(best, r - l + 1).",
    ],
    whyItWorks: "Best window size can only grow when maxFreq reaches a new high, so you never need to scan the 26-bucket array to lower maxFreq.",
    exampleWalkthrough: '"AABABBA", k=1: [0..3] "AABA" has length 4 and maxFreq=3 -> 4-3=1 <= 1 -> returns 4.',
  },
  "fruit-into-baskets": {
    intuition: "Disguised beneath fruit trees is a pure sliding window rule: find the longest contiguous subarray containing AT MOST 2 distinct values!",
    logicSteps: [
      "Use a HashMap tracking frequency of each fruit inside window [l..r].",
      "Expand r adding fruits[r].",
      "While map.size > 2, decrement fruits[l], delete the key if frequency hits 0, and advance l++.",
      "Track best = Math.max(best, r - l + 1).",
    ],
    whyItWorks: "Since map size never exceeds 3, Map lookups run O(1) amortized across n iterations.",
    exampleWalkthrough: "On [1,2,3,2,2]: adding 3 forces dropping 1, leaving valid basket [3,2,2] extending to [2,3,2,2] (length 4).",
  },
  "permutation-in-string": {
    intuition: "Order inside a permutation is irrelevant—two strings are permutations iff they have exact equal 26-letter counts over the same length m = s1.length!",
    logicSteps: [
      "If s1.length > s2.length return false immediately.",
      "Build 26-int arrays need (from s1) and win (first m chars of s2).",
      "Check array equality initially, then slide i from m to n - 1 updating incoming s2[i] and outgoing s2[i - m].",
      "Return true the moment all 26 frequencies match.",
    ],
    whyItWorks: "Checking 26 constant array entries per step preserves strict O(n) worst-case runtime.",
    exampleWalkthrough: 's1="ab" in s2="eidbaooo": window length 2 slides from "ei" -> "id" -> "db" -> "ba", where frequency {a:1, b:1} matches -> true!',
  },
  "find-all-anagrams-in-string": {
    intuition: "This generalizes Permutation in String: rather than returning true at the first match, record every start index i - m + 1 where the fixed length-m frequency window matches p!",
    logicSteps: [
      "Guard m > n -> return [].",
      "Initialize 26-slot frequency arrays need and win over the first m chars; push 0 if matched.",
      "Slide r from m to n - 1 adding s[r] and removing s[r - m].",
      "Whenever all 26 counts match, push r - m + 1 to results.",
    ],
    whyItWorks: "Avoids O(m log m) sorting per position; sweeps once in O(n) total operations.",
    exampleWalkthrough: 's="cbaebabacd", p="abc": matches at [0] ("cba") and [6] ("bac") -> [0, 6].',
  },
  "subarray-product-less-than-k": {
    intuition: "Guard k <= 1 early (positive products are >= 1). After shrinking left so prod < k, EVERY suffix ending at r inside [l..r] is guaranteed < k, contributing (r - l + 1) slices instantly!",
    logicSteps: [
      "Return 0 immediately if k <= 1.",
      "Multiply prod *= nums[r] as r steps from 0 to n - 1.",
      "While prod >= k, divide prod /= nums[l++].",
      "Add count += r - l + 1 for all newly valid subarrays ending at r.",
    ],
    whyItWorks: "Removing positive elements from the left can never increase product, validating all (r - l + 1) suffixes at once.",
    exampleWalkthrough: "[10,5,2,6], k=100 adds: 1 ([10]), +2 ([5],[10,5]), +2 ([2],[5,2]), +3 ([6],[2,6],[5,2,6]) = 8.",
  },
  "maximum-points-from-cards": {
    intuition: "Flip the perspective! Choosing k cards from the two ends always leaves an unbroken contiguous block of (n - k) cards in the middle—minimize that middle block to maximize your cards!",
    logicSteps: [
      "Sum all cards into total; if k === n return total.",
      "Compute m = n - k (size of untaken middle window).",
      "Slide a fixed window of size m across cardPoints tracking its minimum sum minWin.",
      "Return total - minWin.",
    ],
    whyItWorks: "Avoids exploring prefix/suffix split combinations via direct O(n) complement optimization.",
    exampleWalkthrough: "[1,2,3,4,5,6,1], total=22, k=3 -> m=4. Middle sums [1,2,3,4]=10 is minimum -> 22 - 10 = 12.",
  },
  "grumpy-bookstore-owner": {
    intuition: "Minutes when grumpy[i] === 0 are ALWAYS satisfied regardless of where you use your ability! Slide the width-minutes window exclusively to capture maximum grumpy[i] === 1 losses.",
    logicSteps: [
      "Keep base (sum of grumpy[i] === 0) and extra (sum of grumpy[i] === 1 inside current window).",
      "For each minute i, route customers[i] to base if calm else to extra.",
      "If i >= minutes and grumpy[i - minutes] === 1, subtract customers[i - minutes] from extra.",
      "Track max bestExtra and return base + bestExtra.",
    ],
    whyItWorks: "Decomposing constant baseline from movable bonus prevents double-counting and runs in one clean pass.",
    exampleWalkthrough: "Baseline happy=10; sliding window width 3 recovers maximum 6 extra customers at indices 5..7 -> 16.",
  },
  "binary-subarrays-sum-goal": {
    intuition: "Sliding windows struggle on exact sums when zeros sit at boundaries. Solve instead via a classic identity: Exact(goal) = AtMost(goal) - AtMost(goal - 1)!",
    logicSteps: [
      "Write helper atMost(k): return 0 immediately whenever k < 0.",
      "Expand r adding nums[r] into running sum inside atMost(k).",
      "While sum > k, subtract nums[l++] and accumulate cnt += r - l + 1 suffixes ending at r.",
      "Return atMost(goal) - atMost(goal - 1) in O(n) time and O(1) extra space.",
    ],
    whyItWorks: "At-most sums over non-negative arrays are strictly monotonic, needing O(1) memory unlike HashMap prefix sums.",
    exampleWalkthrough: "For [1,0,1,0,1], goal=2: atMost(2)=14 slices minus atMost(1)=10 slices gives exactly 4 slices!",
  },
  "count-number-of-nice-subarrays": {
    intuition: "Ignore exact numbers and see only parity (odd = 1, even = 0)! Counting subarrays with exact k odds reduces straight to Binary Subarrays With Sum = k.",
    logicSteps: [
      "Write helper atMost(limit) returning 0 if limit < 0.",
      "Advance r incrementing odds += nums[r] & 1 for every odd integer encountered.",
      "While odds > limit, decrement odds -= nums[l++] & 1 and add r - l + 1 valid suffixes.",
      "Compute Exact(k) directly as atMost(k) - atMost(k - 1).",
    ],
    whyItWorks: "Zero-weight evens inside a window would confuse exact-k boundary pointers, whereas AtMost handles evens effortlessly in O(1) space.",
    exampleWalkthrough: "[1,1,2,1,1], k=3 becomes atMostOdds(3) minus atMostOdds(2) = 13 - 11 = 2.",
  },
  "minimum-window-substring": {
    intuition: "Count required characters from t into an ASCII table and track total remaining count req. Expand right to drive req to 0 (valid window!), then pinch left inward until req breaks above 0!",
    logicSteps: [
      "Populate ASCII need[128] with character counts of t; set req = t.length.",
      "Expand r: if need[s[r]] > 0 decrement req; always decrement need[s[r]].",
      "While req === 0: record smaller length, increment need[s[l]], and increment req if need[s[l]] > 0, advancing l++.",
      "Return empty string if bestLen stayed Infinity, else s.slice(bestStart, bestStart + bestLen).",
    ],
    whyItWorks: "Surplus duplicates inside the window dip need[ch] negative, keeping req at 0 until the last mandatory copy leaves at l.",
    exampleWalkthrough: 'On s="ADOBECODEBANC", t="ABC": covers at "ADOBEC" (len 6), later shrinks left edge past surplus chars down to "BANC" (len 4).',
  },
};
