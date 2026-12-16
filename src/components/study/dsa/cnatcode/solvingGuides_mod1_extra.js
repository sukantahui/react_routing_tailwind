// Detailed "How to Solve" Logic & Walkthroughs — Module 1 Extra Problems (#26 to #35)

export const SOLVING_GUIDES_MOD1_EXTRA = {
  26: {
    intuition:
      "You only need to answer a YES/NO question: has any number appeared before? Instead of scanning backwards through everything left of index i (O(n^2)), carry a Hash Set pocket holding every value seen so far and check membership in O(1).",
    logicSteps: [
      "Create an empty Set seen.",
      "Iterate each integer x in nums from left to right.",
      "Before adding x, check if seen.has(x) is already true. If yes, return true immediately (duplicate found!).",
      "Otherwise add x to seen. If the whole loop finishes cleanly without collision, return false.",
    ],
    whyItWorks:
      "Every duplicate value must appear a first time (when it gets inserted) and a second time later (when seen.has(x) fires). Checking before insertion guarantees fast O(n) worst-case detection.",
    exampleWalkthrough:
      "For [1, 2, 3, 1]: seen collects {1}, {1, 2}, {1, 2, 3}. At index 3 (val 1), seen.has(1) is true -> stops immediately and returns true.",
  },
  27: {
    intuition:
      "Two strings are anagrams if and only if they contain the exact same frequency of every letter. Rather than sorting both strings in O(n log n), use a fixed 26-slot scoreboard where string s adds +1 and string t subtracts -1 — balanced strings cancel to zero!",
    logicSteps: [
      "Verify s.length === t.length immediately; unequal lengths cannot be anagrams -> return false.",
      "Allocate a fixed 26-integer array cnt filled with 0 (representing letters 'a' through 'z').",
      "Walk index i from 0 to s.length - 1: increment cnt[s.charCodeAt(i) - 97]++ and decrement cnt[t.charCodeAt(i) - 97]--.",
      "Scan all 26 entries of cnt: return true only if every bucket equals 0.",
    ],
    whyItWorks:
      "Adding +1 per letter in s and subtracting -1 per letter in t computes freq(s) - freq(t). All differences equal zero if and only if both words share identical letter multisets, using O(1) constant space.",
    exampleWalkthrough:
      'For s="anagram", t="nagaram": net balance on every index 0..25 lands cleanly back at 0 -> returns true in 1 linear pass.',
  },
  28: {
    intuition:
      "Imagine pairs of voters holding different party badges walking out of the room together: whenever two opposing votes cancel out, the TRUE (> 50%) majority party ALWAYS has at least one uncancelled voter left standing at the end! Boyer-Moore simulates this cancellation using just two integers.",
    logicSteps: [
      "Initialize candidate cand = 0 and vote balance count = 0.",
      "For each element x in nums: if count === 0, adopt cand = x as the new surviving candidate.",
      "If x === cand, increment count++; otherwise decrement count-- (canceling one opposing vote!).",
      "Return cand cleanly after one sweep.",
    ],
    whyItWorks:
      "Every segment where count drops back to 0 contains at most half copies of cand and equally many non-cand votes. Dropping balanced prefixes leaves the global > n/2 majority invariant untouched until the final segment elects the true winner.",
    exampleWalkthrough:
      "For [2, 2, 1, 1, 1, 2, 2]: two 2s cancel two 1s (count reaches 0), middle 1 temporarily takes cand=1 then gets canceled by 2 (count=0), and final 2 wins cleanly!",
  },
  29: {
    intuition:
      "XOR has a magic self-inverse identity: any number XORed with itself disappears cleanly (x ^ x = 0), while XORing with 0 keeps x untouched! Pair every array index 0..n together with every value in nums — all present values pair up and vanish to 0, leaving ONLY the lone unpaired missing integer!",
    logicSteps: [
      "Seed ans = nums.length (because indices only run 0..n-1, so n itself also joins the pool!).",
      "Loop i from 0 to n - 1.",
      "Fold both index i and value nums[i] into ans: ans ^= i ^ nums[i].",
      "Return ans (alternatively subtract actualSum from n*(n+1)/2 in JS Number).",
    ],
    whyItWorks:
      "XOR is commutative and associative. Rearranging terms cleanly pairs every present k as (k ^ k) = 0, leaving strictly missingNum ^ 0 = missingNum without any overflow or sorting.",
    exampleWalkthrough:
      "For [3, 0, 1] (n = 3): ans starts at 3, then XORs with (0^3), (1^0), (2^1) -> paired 3, 0, 1 all cancel to zero leaving 2!",
  },
  30: {
    intuition:
      "All words that are anagrams of each other transform into the EXACT SAME canonical signature! If we map each word to its delimited 26-letter frequency signature string (e.g., 1#0#0#...#1#1), every anagram group lands automatically inside the same Hash Map bucket.",
    logicSteps: [
      "Create an empty Hash Map buckets.",
      "For each string s in strs, count its 26 lowercase frequencies in an array cnt[0..25].",
      "Join cnt using '#' delimiter (cnt.join('#')) to produce an unambiguous O(1)-key signature.",
      "Append s into map.get(key) and finally return Array.from(map.values()).",
    ],
    whyItWorks:
      "Counting 26 letters avoids per-word O(k log k) sorting while '#' separators prevent digit concatenation collisions between counts like 1 & 10 versus 11 & 0.",
    exampleWalkthrough:
      'Words "eat", "tea", "ate" all produce identical signature for a:1, e:1, t:1 -> landing inside one array ["eat","tea","ate"] while "tan"/"nat" share another.',
  },
  31: {
    intuition:
      "Heap solutions take O(n log k), and sorting counts takes O(n log n). Notice a bounded property: NO number in an array of size n can appear more than n times! Turning frequency counts directly into indices of a buckets[0..n] array sorts frequencies in pure O(n) linear time!",
    logicSteps: [
      "Pass 1: build frequency Hash Map val -> count in O(n).",
      "Create buckets array of n + 1 empty lists (buckets[count] stores all values appearing exact count times).",
      "Pass 2: push each [val, count] from freq map into buckets[count].",
      "Pass 3: scan c downward from n to 1 appending items into result until res.length === k.",
    ],
    whyItWorks:
      "Because every frequency fits cleanly within 1..nums.length, bucket indexing gives instant descending frequency order with zero comparisons and linear O(n) total work.",
    exampleWalkthrough:
      "For [1,1,1,2,2,3], k=2: counts are 1->3, 2->2, 3->1. Buckets: b[1]=[3], b[2]=[2], b[3]=[1]. Scanning downward hits b[3] (1) and b[2] (2) -> returns [1, 2]!",
  },
  32: {
    intuition:
      "Putting every element in a Hash Set makes x + 1 checks O(1), yet blindly walking upward from EVERY element drops speed to O(n^2) on long reversed lists. Key trick: ONLY begin walking upward if x - 1 is ABSENT — meaning x is the TRUE start of its consecutive streak!",
    logicSteps: [
      "Load all integers into const set = new Set(nums) (deduplicating duplicates automatically in O(n)).",
      "Initialize best = 0.",
      "Loop for (const x of set): ONLY if !set.has(x - 1), trace cur = x while set.has(cur + 1) to measure streak length.",
      "Update best = Math.max(best, streak) and return best.",
    ],
    whyItWorks:
      "Interior members (4, 3, 2 when 1 exists) are skipped in O(1). Thus the outer loop does O(1) checks per member and the inner while-loop increments cur at most once per unique value across the entire run -> strict O(n)!",
    exampleWalkthrough:
      "For Set {100, 4, 200, 1, 3, 2}: 4, 3, and 2 immediately skip (since 3, 2, 1 exist). Only 1 starts walking 1->2->3->4 -> length 4!",
  },
  33: {
    intuition:
      "Rotating right by k simply splits the array into [Prefix | Suffix of length k] and swaps those two chunks to [Suffix | Prefix]! A three-step pointer reversal pulls off this block swap completely in-place in O(1) memory.",
    logicSteps: [
      "Normalize k = k % nums.length immediately (rotating by full length N restores original array!). If k === 0 return.",
      "Step 1: Reverse the ENTIRE array [0 .. n - 1] (moves last k items to front, upside-down).",
      "Step 2: Reverse the FIRST k elements [0 .. k - 1] (restores their original relative order!).",
      "Step 3: Reverse the REMAINING elements [k .. n - 1] (restores prefix relative order!).",
    ],
    whyItWorks:
      "Reversing an array reverses block positions AND flips internal order inside each block. Reversing each sub-block a second time cancels the internal flip while keeping the swapped positions intact!",
    exampleWalkthrough:
      "For [1,2,3,4,5,6,7], k=3: reverse all -> [7,6,5, 4,3,2,1]; reverse [0..2] -> [5,6,7, 4,3,2,1]; reverse [3..6] -> [5,6,7, 1,2,3,4]!",
  },
  34: {
    intuition:
      "With only 3 distinct keys (0, 1, 2), Dijkstra's Dutch National Flag algorithm partitions the array into THREE growing regions using pointers lo (right edge of 0s), mid (current scout), and hi (left edge of 2s).",
    logicSteps: [
      "Set lo = 0, mid = 0, hi = nums.length - 1.",
      "While mid <= hi: if nums[mid] === 0, swap nums[lo] with nums[mid], then advance BOTH lo++ and mid++.",
      "If nums[mid] === 1, leave it cleanly in the middle zone (mid++).",
      "If nums[mid] === 2, swap nums[mid] with nums[hi] and shrink hi-- (KEEP mid stationary so the incoming uninspected element from hi gets checked next!).",
    ],
    whyItWorks:
      "At every step [0..lo-1] holds 0s, [lo..mid-1] holds 1s, [hi+1..n-1] holds 2s, and the unknown gap hi - mid + 1 strictly shrinks by 1 per iteration -> exact O(n) single pass!",
    exampleWalkthrough:
      "For [2, 0, 1]: mid=0 sees 2 -> swaps with hi=2 -> [1, 0, 2], hi=1. Still mid=0 sees 1 -> mid=1. Mid=1 sees 0 -> swaps with lo=0 -> [0, 1, 2], lo=1, mid=2 > hi stops!",
  },
  35: {
    intuition:
      "For any array of size n, even if it contains negative numbers or billions, the first missing positive CANNOT exceed n + 1! Treat the input array itself as a 1-based Hash Table: positive value v in [1..n] belongs permanently in seat index v - 1.",
    logicSteps: [
      "Loop index i = 0..n-1.",
      "While nums[i] is within [1..n] AND nums[nums[i] - 1] !== nums[i] (target seat doesn't already hold nums[i]!): swap nums[i] with nums[nums[i] - 1].",
      "After arrangement finishes, loop i = 0..n-1: the VERY FIRST index where nums[i] !== i + 1 reveals missing positive i + 1.",
      "If indices 0..n-1 all contain 1..n, return n + 1.",
    ],
    whyItWorks:
      "Each swap puts AT LEAST ONE number permanently into its final seat v - 1. At most n elements exist, so the total number of swaps across the entire nested while loop is strictly <= n (amortized O(n) time, O(1) auxiliary space!).",
    exampleWalkthrough:
      "For [3, 4, -1, 1]: i=0 sends 3->idx2 ([-1, 4, 3, 1]). i=1 sends 4->idx3 ([-1, 1, 3, 4]) then incoming 1->idx0 ([1, -1, 3, 4]). Final scan sees idx1 has -1 != 2 -> returns 2!",
  },
};
