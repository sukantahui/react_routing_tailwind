const questions = [
  {
    id: 1,
    question: "What fundamental property guarantees that Huffman codes can be decoded unambiguously without delimiter characters between symbols?",
    options: [
      "The Prefix-Free Property: no symbol's codeword is a prefix of any other symbol's codeword",
      "Every symbol is encoded using an identical fixed bit width",
      "All codewords always begin with a 1-bit parity flag",
      "Symbols are sorted alphabetically inside the compressed bitstream"
    ],
    answer: "The Prefix-Free Property: no symbol's codeword is a prefix of any other symbol's codeword",
    explanation: "Because real symbols are placed exclusively at the leaves of the Huffman binary tree, no leaf can be an ancestor of another leaf, ensuring no codeword is a prefix of another."
  },
  {
    id: 2,
    question: "Why does Huffman Coding place all input characters strictly at leaf nodes rather than internal nodes?",
    options: [
      "An internal node represents an ancestor path prefix; placing a symbol there would make its code a prefix of its descendants' codes",
      "Internal nodes cannot store char fields in C structs",
      "Min-Heaps only allow leaf nodes to be extracted",
      "It reduces the number of tree nodes from 2k to k"
    ],
    answer: "An internal node represents an ancestor path prefix; placing a symbol there would make its code a prefix of its descendants' codes",
    explanation: "If an internal node held a character with code '10' and a descendant leaf had code '101', the decoder reading '101' would not know whether to stop at '10' or continue to '101'."
  },
  {
    id: 3,
    question: "Given k >= 1 distinct characters with non-zero frequency, how many total nodes exist in the completed Huffman tree?",
    options: [
      "2k - 1 nodes (k leaves and k - 1 internal nodes)",
      "2k + 1 nodes",
      "k * log2(k) nodes",
      "k nodes total"
    ],
    answer: "2k - 1 nodes (k leaves and k - 1 internal nodes)",
    explanation: "Every greedy merge combines 2 existing nodes under 1 new internal parent. To reduce k trees down to 1 root takes k - 1 merges, creating k - 1 internal nodes plus the k original leaves."
  },
  {
    id: 4,
    question: "During Huffman tree construction using a Min-Heap of k initial symbols, how many times is `extractMin` called in total across the merge loop?",
    options: [
      "2(k - 1) times",
      "k times",
      "k - 1 times",
      "k * (k - 1) times"
    ],
    answer: "2(k - 1) times",
    explanation: "Each of the k - 1 merge iterations extracts the two smallest nodes from the Min-Heap (2 extractMin calls) and inserts 1 combined parent node, giving 2(k - 1) extractions in the merge loop."
  },
  {
    id: 5,
    question: "For the classic frequency set {a:5, b:9, c:12, d:13, e:16, f:45}, which two nodes are merged in the very first step?",
    options: [
      "'a' (5) and 'b' (9) to form an internal node of weight 14",
      "'e' (16) and 'f' (45) to form an internal node of weight 61",
      "'c' (12) and 'd' (13) to form an internal node of weight 25",
      "'a' (5) and 'f' (45) to form an internal node of weight 50"
    ],
    answer: "'a' (5) and 'b' (9) to form an internal node of weight 14",
    explanation: "Huffman's greedy rule always extracts the two smallest-frequency nodes first. Among {5, 9, 12, 13, 16, 45}, the two minimums are 5 ('a') and 9 ('b')."
  },
  {
    id: 6,
    question: "Using the frequency set {a:5, b:9, c:12, d:13, e:16, f:45} (100 total characters), what is the minimum total number of bits produced by Huffman coding?",
    options: [
      "224 bits",
      "300 bits",
      "256 bits",
      "180 bits"
    ],
    answer: "224 bits",
    explanation: "Lengths are f:1 (45*1=45), c:3 (12*3=36), d:3 (13*3=39), e:3 (16*3=48), a:4 (5*4=20), b:4 (9*4=36). Sum = 45 + 36 + 39 + 48 + 20 + 36 = 224 bits, compared to 300 bits for 3-bit fixed encoding."
  },
  {
    id: 7,
    question: "In the second merge step for {a:5, b:9, c:12, d:13, e:16, f:45} (after a:5 and b:9 merge into 14), which two nodes are extracted next?",
    options: [
      "'c' (12) and 'd' (13) to form an internal node of weight 25",
      "Internal node (14) and 'c' (12) to form weight 26",
      "Internal node (14) and 'e' (16) to form weight 30",
      "'d' (13) and 'e' (16) to form weight 29"
    ],
    answer: "'c' (12) and 'd' (13) to form an internal node of weight 25",
    explanation: "After step 1, the Min-Heap holds {12, 13, 14, 16, 45}. The two smallest weights are 12 ('c') and 13 ('d'), which merge into weight 25."
  },
  {
    id: 8,
    question: "Why is a binary Min-Heap preferred over re-sorting an array at every merge step?",
    options: [
      "Min-Heap reduces the tree construction time from O(k^2 log k) to O(k log k)",
      "Min-Heap guarantees the output string is always shorter than the header",
      "Arrays cannot store pointers to tree structs in C",
      "Min-Heap eliminates the need for DFS during code generation"
    ],
    answer: "Min-Heap reduces the tree construction time from O(k^2 log k) to O(k log k)",
    explanation: "Extracting two minimums and inserting one merged node takes O(log k) per step in a Min-Heap across k - 1 steps -> O(k log k), whereas re-sorting at each step takes O(k^2 log k)."
  },
  {
    id: 9,
    question: "What is the maximum capacity ever needed for the Min-Heap array when compressing an arbitrary ASCII/byte stream?",
    options: [
      "k (at most 256 for 8-bit bytes), because every merge removes 2 nodes and adds 1, shrinking heap size by 1",
      "2k - 1, because internal nodes are also inserted into the heap",
      "N (the total length of the input string)",
      "2^k, because tree height can grow exponentially"
    ],
    answer: "k (at most 256 for 8-bit bytes), because every merge removes 2 nodes and adds 1, shrinking heap size by 1",
    explanation: "The heap starts with k leaves. Each iteration extracts 2 nodes and inserts 1 merged node, so heap size strictly decreases (k, k-1, ..., 1) and never exceeds k."
  },
  {
    id: 10,
    question: "What critical bug occurs if a C program counts frequencies using `freq[str[i]]++` on a string containing bytes >= 128 without casting?",
    options: [
      "On platforms with signed char, str[i] is negative (-128..-1), causing out-of-bounds negative array indexing",
      "The compiler refuses to compile any array indexed by char",
      "Frequency counts wrap around at 127",
      "malloc automatically frees the array"
    ],
    answer: "On platforms with signed char, str[i] is negative (-128..-1), causing out-of-bounds negative array indexing",
    explanation: "Always cast to `(unsigned char)str[i]` before indexing `freq[256]`, guaranteeing an index in the safe range [0, 255]."
  },
  {
    id: 11,
    question: "What happens in a naive Huffman DFS `generateCodes` function if the input consists of only 1 unique character (e.g., \"AAAAA\")?",
    options: [
      "The merge loop runs 0 times and the root is a leaf at depth 0, producing an empty 0-bit code unless explicitly handled as '0'",
      "The Min-Heap crashes with a divide-by-zero error",
      "The single character automatically receives the 8-bit code '00000000'",
      "The while loop runs infinitely"
    ],
    answer: "The merge loop runs 0 times and the root is a leaf at depth 0, producing an empty 0-bit code unless explicitly handled as '0'",
    explanation: "When k = 1, `while (heap->size > 1)` is immediately false. Depth at the root leaf is 0, so a guard `if (depth == 0)` must assign at least a 1-bit code like '0' so the decoder knows how many characters to emit."
  },
  {
    id: 12,
    question: "When decoding a Huffman-compressed bitstream using the Huffman tree, what happens each time you follow a bit '0' or '1' and land on a leaf node?",
    options: [
      "Emit the leaf's character and immediately reset the traversal cursor back to the root",
      "Delete the leaf node from the tree and continue from its sibling",
      "Skip the next bit as a stop delimiter",
      "Push the character onto a Min-Heap"
    ],
    answer: "Emit the leaf's character and immediately reset the traversal cursor back to the root",
    explanation: "Because Huffman codes are prefix-free, hitting a leaf unambiguously terminates the current symbol's code; the next bit in the stream immediately begins the next symbol from the root."
  },
  {
    id: 13,
    question: "What is the worst-case maximum height (longest codeword length) of a Huffman tree with k distinct symbols?",
    options: [
      "k - 1 bits, which occurs when frequencies grow like Fibonacci numbers (1, 1, 2, 3, 5, 8, ...)",
      "Always ceil(log2(k)) bits",
      "Always 8 bits",
      "2k bits"
    ],
    answer: "k - 1 bits, which occurs when frequencies grow like Fibonacci numbers (1, 1, 2, 3, 5, 8, ...)",
    explanation: "If symbol frequencies follow the Fibonacci sequence, every newly merged subtree is still smaller than or equal to the next symbol, creating a completely skewed tree of height k - 1."
  },
  {
    id: 14,
    question: "If all k symbols in an input file appear with the exact same frequency (uniform distribution), what does the Huffman tree look like?",
    options: [
      "A balanced (complete/nearly complete) tree where code lengths are either floor(log2 k) or ceil(log2 k), giving little or no savings over fixed-length encoding",
      "A maximally skewed linear chain of height k - 1",
      "Every symbol receives a 1-bit code",
      "Huffman coding fails to terminate"
    ],
    answer: "A balanced (complete/nearly complete) tree where code lengths are either floor(log2 k) or ceil(log2 k), giving little or no savings over fixed-length encoding",
    explanation: "Huffman coding exploits skewed frequency distributions. When all characters are equally likely, entropy is maximized and variable-length coding degenerates to balanced fixed-width lengths."
  },
  {
    id: 15,
    question: "In the C `HuffmanNode` struct, why do we include an explicit `int isLeaf` flag instead of checking `ch != '*'`?",
    options: [
      "Because the actual input text itself might contain the literal '*' character as a valid symbol",
      "Because C forbids comparing char fields inside structs",
      "Because checking `isLeaf` makes `malloc` allocate half as much memory",
      "Because internal nodes do not have left and right pointers"
    ],
    answer: "Because the actual input text itself might contain the literal '*' character as a valid symbol",
    explanation: "Using a sentinel character like '$' or '*' fails if the user compresses text containing '$' or '*'. Checking `isLeaf` (or `!node->left && !node->right`) works cleanly for all 256 byte values."
  },
  {
    id: 16,
    question: "What is the time complexity of decoding a compressed bitstream of total length B bits using the Huffman tree?",
    options: [
      "O(B), because each bit advances the tree cursor by exactly one edge",
      "O(B log k), because each bit requires a heap extraction",
      "O(B^2), because the tree must be rebuilt for every character",
      "O(k^2), independent of bitstream length"
    ],
    answer: "O(B), because each bit advances the tree cursor by exactly one edge",
    explanation: "Each bit in the encoded stream moves the pointer one step down (`left` or `right`) in O(1) time, so decoding the entire B-bit stream takes O(B) time."
  },
  {
    id: 17,
    question: "What is the total time complexity of the entire Huffman compression pipeline on an input of length N with k distinct symbols?",
    options: [
      "O(N + k log k), where O(N) scans/encodes the text and O(k log k) builds the tree",
      "O(N^2 log N)",
      "O(k^3)",
      "O(N log N * k)"
    ],
    answer: "O(N + k log k), where O(N) scans/encodes the text and O(k log k) builds the tree",
    explanation: "Frequency counting and encoding each scan N characters in O(N) time (using a direct codeTable lookup), while the Min-Heap merges k symbols in O(k log k)."
  },
  {
    id: 18,
    question: "What is the time complexity of building the initial Min-Heap of k leaf nodes using bottom-up `minHeapify` (Floyd's algorithm) vs k repeated insertions?",
    options: [
      "O(k) for bottom-up buildMinHeap vs O(k log k) for k repeated insertions",
      "O(k log k) for bottom-up buildMinHeap vs O(k^2) for k insertions",
      "O(1) for both",
      "O(k^2) for bottom-up buildMinHeap"
    ],
    answer: "O(k) for bottom-up buildMinHeap vs O(k log k) for k repeated insertions",
    explanation: "Bottom-up `buildMinHeap` starts at index `(k / 2) - 1` and sifts down, summing heights across levels to O(k). Subsequent k - 1 merges still take O(k log k)."
  },
  {
    id: 19,
    question: "Which traversal order MUST be used in C to free all dynamically allocated nodes of a Huffman tree without Use-After-Free bugs?",
    options: [
      "Post-order traversal: free left subtree, free right subtree, then free the current node",
      "Pre-order traversal: free the current node first, then traverse left and right",
      "Level-order traversal without storing child pointers",
      "Free only the root node; the OS immediately reclaims children during execution"
    ],
    answer: "Post-order traversal: free left subtree, free right subtree, then free the current node",
    explanation: "Freeing a parent before reading `node->left` and `node->right` is a Use-After-Free error. Post-order ensures both subtrees are freed before releasing the parent."
  },
  {
    id: 20,
    question: "Can Huffman Coding produce multiple different valid codebooks for the exact same frequency table?",
    options: [
      "Yes: ties in Min-Heap frequencies or swapping left/right (0/1) branches yield different codes with the exact same optimal total bit length",
      "No: the Huffman tree is always mathematically unique down to every 0 and 1 bit",
      "Only if the input length N is a prime number",
      "Only when fixed-length codes are shorter than Huffman codes"
    ],
    answer: "Yes: ties in Min-Heap frequencies or swapping left/right (0/1) branches yield different codes with the exact same optimal total bit length",
    explanation: "Swapping left/right children flips 0s and 1s without changing codeword lengths, and breaking frequency ties differently changes subtree shapes while preserving minimum weighted path length."
  },
  {
    id: 21,
    question: "In the Kraft-McMillan inequality for a binary prefix-free code with codeword lengths l_1, l_2, ..., l_k, what condition holds for any completed Huffman tree (k >= 2)?",
    options: [
      "Sum of 2^(-l_i) over all k symbols equals exactly 1",
      "Sum of 2^(-l_i) is strictly greater than k",
      "Sum of l_i equals 2^k",
      "Product of l_i equals 1"
    ],
    answer: "Sum of 2^(-l_i) over all k symbols equals exactly 1",
    explanation: "Because a Huffman tree for k >= 2 is a full binary tree (every internal node has 2 children), its leaves partition the entire probability space so sum(2^-l_i) = 1."
  },
  {
    id: 22,
    question: "Why might Huffman compression make a very tiny 10-byte file LARGER instead of smaller on disk?",
    options: [
      "The compressed file must also store the codebook or frequency header so the decoder can reconstruct the tree",
      "Huffman trees always pad every character to 16 bits",
      "Min-Heap nodes take 64 bytes inside the output bitstream",
      "Huffman coding is lossy on files under 1 KB"
    ],
    answer: "The compressed file must also store the codebook or frequency header so the decoder can reconstruct the tree",
    explanation: "Without storing the frequency table or canonical code lengths in the file header, a decoder cannot rebuild the Huffman tree; on tiny inputs, header overhead outweighs payload savings."
  },
  {
    id: 23,
    question: "If symbol frequencies are already given in sorted non-decreasing order, can a Huffman tree be constructed faster than O(k log k)?",
    options: [
      "Yes, in O(k) time using two FIFO queues (one for sorted leaves, one for newly merged internal nodes)",
      "No, Omega(k log k) is an unbreakable lower bound even for sorted frequencies",
      "Yes, in O(1) time without visiting all k symbols",
      "Only by using a Max-Heap instead of a Min-Heap"
    ],
    answer: "Yes, in O(k) time using two FIFO queues (one for sorted leaves, one for newly merged internal nodes)",
    explanation: "Since newly merged parent sums are monotonically non-decreasing, the two smallest nodes at every step always sit at the fronts of the two queues, allowing O(1) extraction per merge."
  },
  {
    id: 24,
    question: "In `minHeapify(heap, idx)` for a 0-indexed array storing `HuffmanNode *`, what are the left and right child indices?",
    options: [
      "left = 2 * idx + 1 and right = 2 * idx + 2",
      "left = 2 * idx and right = 2 * idx + 1",
      "left = idx / 2 and right = idx / 2 + 1",
      "left = idx + 1 and right = idx + 2"
    ],
    answer: "left = 2 * idx + 1 and right = 2 * idx + 2",
    explanation: "In a 0-indexed binary heap stored in a contiguous C array, node `idx` has children at `2*idx + 1` and `2*idx + 2`, and parent at `(idx - 1) / 2`."
  },
  {
    id: 25,
    question: "Which statement accurately describes the optimality of Huffman Coding?",
    options: [
      "Among all instantaneous (prefix-free) symbol-by-symbol codes, Huffman coding produces the minimum expected codeword length",
      "Huffman coding always achieves a 90% compression ratio regardless of input entropy",
      "Huffman coding is a lossy compression algorithm like JPEG",
      "Huffman coding always outperforms LZ77 + Huffman (DEFLATE) on repeated substrings"
    ],
    answer: "Among all instantaneous (prefix-free) symbol-by-symbol codes, Huffman coding produces the minimum expected codeword length",
    explanation: "Huffman's greedy algorithm is mathematically proven optimal for symbol-by-symbol prefix-free lossless coding, though multi-symbol dictionary methods like LZ77 (used alongside Huffman in ZIP/PNG) capture repeated phrases too."
  }
];

export default questions;
