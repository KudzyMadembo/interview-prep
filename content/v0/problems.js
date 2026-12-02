// Curated practice problems grouped by pattern, in roughly the order to learn them.
// Mostly from the NeetCode 150 / Blind 75 lists. Links go to LeetCode (free) and NeetCode (free video solutions).
// diff: E = easy, M = medium, H = hard.

const lc = slug => `https://leetcode.com/problems/${slug}/`;
const nc = slug => `https://neetcode.io/problems/${slug}`;

export const patterns = [
  {
    id: "arrays-hashing", name: "Arrays and hashing", lesson: "ds-hash",
    problems: [
      { id: "contains-duplicate", title: "Contains Duplicate", diff: "E", url: lc("contains-duplicate"), video: nc("duplicate-integer"), hint: "Set for membership." },
      { id: "valid-anagram", title: "Valid Anagram", diff: "E", url: lc("valid-anagram"), video: nc("is-anagram"), hint: "Count characters with a map." },
      { id: "two-sum", title: "Two Sum", diff: "E", url: lc("two-sum"), video: nc("two-integer-sum"), hint: "Map of value → index; one pass." },
      { id: "group-anagrams", title: "Group Anagrams", diff: "M", url: lc("group-anagrams"), video: nc("anagram-groups"), hint: "Key by sorted string or char count tuple." },
      { id: "top-k-frequent", title: "Top K Frequent Elements", diff: "M", url: lc("top-k-frequent-elements"), video: nc("top-k-elements-in-list"), hint: "Count map then heap or bucket sort." },
      { id: "product-except-self", title: "Product of Array Except Self", diff: "M", url: lc("product-of-array-except-self"), video: nc("products-of-array-discluding-self"), hint: "Prefix and suffix products." },
      { id: "longest-consecutive", title: "Longest Consecutive Sequence", diff: "M", url: lc("longest-consecutive-sequence"), video: nc("longest-consecutive-sequence"), hint: "Set; only start counting from sequence starts." },
    ],
  },
  {
    id: "two-pointers", name: "Two pointers", lesson: "algo-pointers",
    problems: [
      { id: "valid-palindrome", title: "Valid Palindrome", diff: "E", url: lc("valid-palindrome"), video: nc("is-palindrome"), hint: "Pointers from both ends, skip non-alphanumerics." },
      { id: "two-sum-ii", title: "Two Sum II (sorted)", diff: "M", url: lc("two-sum-ii-input-array-is-sorted"), video: nc("two-integer-sum-ii"), hint: "Sorted input: move the pointer on the side that helps." },
      { id: "3sum", title: "3Sum", diff: "M", url: lc("3sum"), video: nc("three-integer-sum"), hint: "Sort, fix one, two-pointer the rest, skip duplicates." },
      { id: "container-water", title: "Container With Most Water", diff: "M", url: lc("container-with-most-water"), video: nc("max-water-container"), hint: "Move the shorter side inward." },
    ],
  },
  {
    id: "sliding-window", name: "Sliding window", lesson: "algo-pointers",
    problems: [
      { id: "best-time-stock", title: "Best Time to Buy and Sell Stock", diff: "E", url: lc("best-time-to-buy-and-sell-stock"), video: nc("buy-and-sell-crypto"), hint: "Track min so far." },
      { id: "longest-substring", title: "Longest Substring Without Repeating Characters", diff: "M", url: lc("longest-substring-without-repeating-characters"), video: nc("longest-substring-without-duplicates"), hint: "Set of chars in window; shrink from left on repeat." },
      { id: "char-replacement", title: "Longest Repeating Character Replacement", diff: "M", url: lc("longest-repeating-character-replacement"), video: nc("longest-repeating-substring-with-replacement"), hint: "Window valid while length − maxFreq ≤ k." },
    ],
  },
  {
    id: "stack", name: "Stack", lesson: "ds-stackqueue",
    problems: [
      { id: "valid-parentheses", title: "Valid Parentheses", diff: "E", url: lc("valid-parentheses"), video: nc("validate-parentheses"), hint: "Push opens, match closes." },
      { id: "min-stack", title: "Min Stack", diff: "M", url: lc("min-stack"), video: nc("minimum-stack"), hint: "Second stack of running minimums." },
      { id: "daily-temperatures", title: "Daily Temperatures", diff: "M", url: lc("daily-temperatures"), video: nc("daily-temperatures"), hint: "Monotonic decreasing stack of indices." },
    ],
  },
  {
    id: "binary-search", name: "Binary search", lesson: "algo-sortsearch",
    problems: [
      { id: "binary-search", title: "Binary Search", diff: "E", url: lc("binary-search"), video: nc("binary-search"), hint: "Pick inclusive bounds and stick to them." },
      { id: "koko-bananas", title: "Koko Eating Bananas", diff: "M", url: lc("koko-eating-bananas"), video: nc("eating-bananas"), hint: "Binary search on the answer." },
      { id: "search-rotated", title: "Search in Rotated Sorted Array", diff: "M", url: lc("search-in-rotated-sorted-array"), video: nc("find-target-in-rotated-sorted-array"), hint: "One half is always sorted." },
    ],
  },
  {
    id: "linked-list", name: "Linked list", lesson: "ds-linked",
    problems: [
      { id: "reverse-list", title: "Reverse Linked List", diff: "E", url: lc("reverse-linked-list"), video: nc("reverse-a-linked-list"), hint: "prev, cur, next; three pointers." },
      { id: "merge-two-lists", title: "Merge Two Sorted Lists", diff: "E", url: lc("merge-two-sorted-lists"), video: nc("merge-two-sorted-linked-lists"), hint: "Dummy head." },
      { id: "linked-cycle", title: "Linked List Cycle", diff: "E", url: lc("linked-list-cycle"), video: nc("linked-list-cycle-detection"), hint: "Fast and slow pointers." },
      { id: "reorder-list", title: "Reorder List", diff: "M", url: lc("reorder-list"), video: nc("reorder-linked-list"), hint: "Find middle, reverse second half, merge." },
      { id: "remove-nth", title: "Remove Nth Node From End", diff: "M", url: lc("remove-nth-node-from-end-of-list"), video: nc("remove-node-from-end-of-linked-list"), hint: "Two pointers n apart." },
    ],
  },
  {
    id: "trees", name: "Trees", lesson: "ds-trees",
    problems: [
      { id: "invert-tree", title: "Invert Binary Tree", diff: "E", url: lc("invert-binary-tree"), video: nc("invert-a-binary-tree"), hint: "Swap children, recurse." },
      { id: "max-depth", title: "Maximum Depth of Binary Tree", diff: "E", url: lc("maximum-depth-of-binary-tree"), video: nc("depth-of-binary-tree"), hint: "1 + max(left, right)." },
      { id: "diameter", title: "Diameter of Binary Tree", diff: "E", url: lc("diameter-of-binary-tree"), video: nc("binary-tree-diameter"), hint: "Return height, update diameter as a side effect." },
      { id: "same-tree", title: "Same Tree", diff: "E", url: lc("same-tree"), video: nc("same-binary-tree"), hint: "Compare node by node." },
      { id: "level-order", title: "Binary Tree Level Order Traversal", diff: "M", url: lc("binary-tree-level-order-traversal"), video: nc("level-order-traversal-of-binary-tree"), hint: "BFS with a queue, process one level at a time." },
      { id: "validate-bst", title: "Validate Binary Search Tree", diff: "M", url: lc("validate-binary-search-tree"), video: nc("valid-binary-search-tree"), hint: "Pass down min/max bounds." },
      { id: "kth-smallest-bst", title: "Kth Smallest Element in a BST", diff: "M", url: lc("kth-smallest-element-in-a-bst"), video: nc("kth-smallest-integer-in-bst"), hint: "In-order traversal, stop at k." },
      { id: "lca-bst", title: "Lowest Common Ancestor of a BST", diff: "M", url: lc("lowest-common-ancestor-of-a-binary-search-tree"), video: nc("lowest-common-ancestor-in-binary-search-tree"), hint: "Walk down; split point is the answer." },
    ],
  },
  {
    id: "heap", name: "Heap / priority queue", lesson: "ds-heaps",
    problems: [
      { id: "kth-largest-stream", title: "Kth Largest Element in a Stream", diff: "E", url: lc("kth-largest-element-in-a-stream"), video: nc("kth-largest-integer-in-a-stream"), hint: "Min-heap of size k." },
      { id: "last-stone", title: "Last Stone Weight", diff: "E", url: lc("last-stone-weight"), video: nc("last-stone-weight"), hint: "Max-heap via negation." },
      { id: "kth-largest-array", title: "Kth Largest Element in an Array", diff: "M", url: lc("kth-largest-element-in-an-array"), video: nc("kth-largest-element-in-an-array"), hint: "Heap of size k, or quickselect." },
      { id: "k-closest", title: "K Closest Points to Origin", diff: "M", url: lc("k-closest-points-to-origin"), video: nc("k-closest-points-to-origin"), hint: "Heap keyed on distance." },
    ],
  },
  {
    id: "backtracking", name: "Backtracking", lesson: "algo-recursion",
    problems: [
      { id: "subsets", title: "Subsets", diff: "M", url: lc("subsets"), video: nc("subsets"), hint: "Include or exclude each element." },
      { id: "combination-sum", title: "Combination Sum", diff: "M", url: lc("combination-sum"), video: nc("combination-target-sum"), hint: "Reuse allowed: stay at the same index." },
      { id: "permutations", title: "Permutations", diff: "M", url: lc("permutations"), video: nc("permutations"), hint: "Choose, explore, un-choose." },
    ],
  },
  {
    id: "graphs", name: "Graphs", lesson: "ds-graphs",
    problems: [
      { id: "num-islands", title: "Number of Islands", diff: "M", url: lc("number-of-islands"), video: nc("count-number-of-islands"), hint: "Grid is a graph; DFS/BFS and mark visited." },
      { id: "clone-graph", title: "Clone Graph", diff: "M", url: lc("clone-graph"), video: nc("clone-graph"), hint: "Map old node → new node, DFS." },
      { id: "course-schedule", title: "Course Schedule", diff: "M", url: lc("course-schedule"), video: nc("course-schedule"), hint: "Cycle detection / topological sort." },
      { id: "pacific-atlantic", title: "Pacific Atlantic Water Flow", diff: "M", url: lc("pacific-atlantic-water-flow"), video: nc("pacific-atlantic-water-flow"), hint: "DFS from each ocean inward." },
    ],
  },
  {
    id: "dp", name: "1-D dynamic programming", lesson: "algo-dp",
    problems: [
      { id: "climbing-stairs", title: "Climbing Stairs", diff: "E", url: lc("climbing-stairs"), video: nc("climbing-stairs"), hint: "Fibonacci." },
      { id: "house-robber", title: "House Robber", diff: "M", url: lc("house-robber"), video: nc("house-robber"), hint: "dp[i] = max(dp[i−1], dp[i−2] + nums[i])." },
      { id: "coin-change", title: "Coin Change", diff: "M", url: lc("coin-change"), video: nc("coin-change"), hint: "Bottom-up over amounts." },
      { id: "lis", title: "Longest Increasing Subsequence", diff: "M", url: lc("longest-increasing-subsequence"), video: nc("longest-increasing-subsequence"), hint: "O(n²) DP first; mention O(n log n) exists." },
    ],
  },
];

export const allProblems = patterns.flatMap(p => p.problems.map(pr => ({ ...pr, patternId: p.id, patternName: p.name })));
