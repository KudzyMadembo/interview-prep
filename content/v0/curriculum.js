// Curriculum built from Mupiwa's advice (Zoom call, 23 Nov 2026).
// Each pillar maps to something Mupiwa said interviewers expect.
// Resource types: article | video | course | book | tool | practice. free: true/false.

export const pillars = [
  {
    id: "ds",
    name: "Data Structures",
    icon: "🧱",
    mupiwa: "Knowing the main data structures and what the use cases are. When you are given a problem, the expectation is that you solve it using the right data structure.",
    lessons: [
      {
        id: "ds-arrays",
        title: "Arrays and strings",
        summary: "The baseline structure. Everything else is judged against it. Know indexing, slicing, in-place swaps, and why insert/delete in the middle is O(n).",
        keyPoints: [
          "Index access is O(1); search in an unsorted array is O(n).",
          "Insert or delete in the middle shifts elements: O(n). Append at the end is amortised O(1).",
          "Strings are immutable in Python, so building a string in a loop with += is O(n²). Use a list and join.",
          "Sorted arrays unlock binary search (O(log n)) and two-pointer tricks.",
        ],
        resources: [
          { title: "NeetCode roadmap: Arrays & Hashing", url: "https://neetcode.io/roadmap", type: "practice", free: true, note: "Start here. Videos plus problems in the order to learn them." },
          { title: "Tech Interview Handbook: Array cheatsheet", url: "https://www.techinterviewhandbook.org/algorithms/array/", type: "article", free: true },
          { title: "Problem Solving with Algorithms and Data Structures using Python", url: "https://runestone.academy/ns/books/published/pythonds3/index.html", type: "book", free: true, note: "Free interactive textbook. Good if Python is your main language." },
        ],
        checklist: [
          "I can state the Big-O of access, search, insert and delete for an array.",
          "I can explain why string concatenation in a loop is slow and what to do instead.",
          "I have solved 5 array problems from the problem tracker.",
        ],
      },
      {
        id: "ds-hash",
        title: "Hash maps and sets",
        summary: "Mupiwa's own example: a problem you brute-force with a list can often be O(n) with a hash map. This is the single most common interview optimisation.",
        keyPoints: [
          "Average O(1) insert, lookup and delete. Worst case O(n) with bad hashing, but interviewers accept average case.",
          "Use a map when you need to count things, look things up by key, or check 'have I seen this before'.",
          "Use a set when you only care about membership, not an associated value.",
          "Trade-off: extra O(n) memory. Mupiwa's warning: 10 billion rows will not fit in a map in memory.",
          "Keys must be hashable (immutable). In Python, lists cannot be keys; tuples can.",
        ],
        resources: [
          { title: "NeetCode: Two Sum (the canonical hash map problem)", url: "https://neetcode.io/problems/two-integer-sum", type: "practice", free: true },
          { title: "Tech Interview Handbook: Hash table cheatsheet", url: "https://www.techinterviewhandbook.org/algorithms/hash-table/", type: "article", free: true },
          { title: "VisuAlgo: Hash table visualisation", url: "https://visualgo.net/en/hashtable", type: "tool", free: true },
        ],
        checklist: [
          "I can explain how a hash table achieves O(1) lookup and when it degrades.",
          "I can name three problem types where a hash map replaces a nested loop.",
          "I have solved Two Sum, Group Anagrams and Contains Duplicate.",
        ],
      },
      {
        id: "ds-linked",
        title: "Linked lists",
        summary: "O(1) insert and delete at a known node, O(n) access by index. Interviews use them to test pointer manipulation and care with edge cases.",
        keyPoints: [
          "Singly linked: each node has value and next. Doubly linked adds prev.",
          "Reversal, finding the middle (fast/slow pointers) and cycle detection are the classic questions.",
          "Edge cases: empty list, single node, head/tail operations. Mupiwa: edge cases are where programs break.",
          "Use a dummy head node to simplify insertions and deletions.",
        ],
        resources: [
          { title: "NeetCode roadmap: Linked List section", url: "https://neetcode.io/roadmap", type: "practice", free: true },
          { title: "Tech Interview Handbook: Linked list cheatsheet", url: "https://www.techinterviewhandbook.org/algorithms/linked-list/", type: "article", free: true },
          { title: "VisuAlgo: Linked list", url: "https://visualgo.net/en/list", type: "tool", free: true },
        ],
        checklist: [
          "I can reverse a linked list on a whiteboard without looking anything up.",
          "I can explain fast/slow pointers for middle and cycle detection.",
          "I can list the edge cases I would test for any linked list function.",
        ],
      },
      {
        id: "ds-stackqueue",
        title: "Stacks and queues",
        summary: "LIFO and FIFO. Stacks show up in parsing, matching brackets, undo, and DFS. Queues drive BFS and anything processed in arrival order.",
        keyPoints: [
          "Stack: push/pop/peek all O(1). Python list works as a stack.",
          "Queue: enqueue/dequeue O(1) with collections.deque. A Python list pop(0) is O(n), a common interview mistake.",
          "Monotonic stack pattern: next greater element, daily temperatures.",
          "Priority queue is a different structure (see heaps).",
        ],
        resources: [
          { title: "NeetCode roadmap: Stack section", url: "https://neetcode.io/roadmap", type: "practice", free: true },
          { title: "Tech Interview Handbook: Stack and Queue", url: "https://www.techinterviewhandbook.org/algorithms/stack/", type: "article", free: true },
        ],
        checklist: [
          "I can implement a queue with two stacks and explain the amortised cost.",
          "I have solved Valid Parentheses and Min Stack.",
        ],
      },
      {
        id: "ds-trees",
        title: "Trees and binary search trees",
        summary: "Hierarchical data. BSTs give O(log n) search, insert and delete when balanced. Traversals (in-order, pre-order, post-order, level-order) are the core skill.",
        keyPoints: [
          "Binary tree: each node has up to two children. BST: left < node < right.",
          "In-order traversal of a BST yields sorted order.",
          "Balanced BST operations are O(log n); a degenerate tree becomes a linked list at O(n).",
          "Recursion is natural for trees; always define the base case (null node) first.",
          "Height, depth, diameter, lowest common ancestor are standard questions.",
        ],
        resources: [
          { title: "NeetCode roadmap: Trees section", url: "https://neetcode.io/roadmap", type: "practice", free: true },
          { title: "Tech Interview Handbook: Tree cheatsheet", url: "https://www.techinterviewhandbook.org/algorithms/tree/", type: "article", free: true },
          { title: "VisuAlgo: Binary search tree", url: "https://visualgo.net/en/bst", type: "tool", free: true },
        ],
        checklist: [
          "I can write all four traversals recursively and level-order iteratively.",
          "I can explain why a BST can degrade to O(n) and what balanced trees fix.",
          "I have solved Invert Binary Tree, Max Depth and Validate BST.",
        ],
      },
      {
        id: "ds-heaps",
        title: "Heaps and priority queues",
        summary: "Get the min or max in O(1) and insert or remove in O(log n). The answer whenever a question says 'top k', 'k smallest', or 'schedule by priority'.",
        keyPoints: [
          "A binary heap is a complete binary tree stored in an array.",
          "Python heapq is a min-heap; negate values for a max-heap.",
          "Building a heap from n items is O(n); n inserts is O(n log n).",
          "Top-k pattern: keep a heap of size k, O(n log k).",
        ],
        resources: [
          { title: "NeetCode roadmap: Heap / Priority Queue", url: "https://neetcode.io/roadmap", type: "practice", free: true },
          { title: "Tech Interview Handbook: Heap cheatsheet", url: "https://www.techinterviewhandbook.org/algorithms/heap/", type: "article", free: true },
          { title: "VisuAlgo: Heap", url: "https://visualgo.net/en/heap", type: "tool", free: true },
        ],
        checklist: [
          "I can explain when to use a heap instead of sorting.",
          "I have solved Kth Largest Element and Top K Frequent Elements.",
        ],
      },
      {
        id: "ds-graphs",
        title: "Graphs",
        summary: "Nodes and edges. Your graph data science background helps here. Interviews mostly want BFS, DFS, adjacency lists and recognising that a grid is a graph.",
        keyPoints: [
          "Represent with an adjacency list (dict of lists) in interviews; adjacency matrix only for dense graphs.",
          "BFS finds shortest path in unweighted graphs; DFS explores and detects cycles.",
          "Both are O(V + E).",
          "Topological sort for dependency ordering. Dijkstra for weighted shortest paths (know it exists, implement if time).",
          "Track visited nodes or you will loop forever.",
        ],
        resources: [
          { title: "NeetCode roadmap: Graphs section", url: "https://neetcode.io/roadmap", type: "practice", free: true },
          { title: "Tech Interview Handbook: Graph cheatsheet", url: "https://www.techinterviewhandbook.org/algorithms/graph/", type: "article", free: true },
          { title: "VisuAlgo: Graph traversal", url: "https://visualgo.net/en/dfsbfs", type: "tool", free: true },
        ],
        checklist: [
          "I can write BFS and DFS on an adjacency list from memory.",
          "I can explain when BFS beats DFS and vice versa.",
          "I have solved Number of Islands and Clone Graph.",
        ],
      },
      {
        id: "ds-choose",
        title: "Choosing the right structure",
        summary: "This is what Mupiwa actually tests: given a problem, which structure and why. Build the habit of saying the trade-off out loud.",
        keyPoints: [
          "Need fast lookup by key? Hash map. Need order plus fast lookup? Balanced BST or sorted array plus binary search.",
          "Need the min/max repeatedly? Heap. Need most recent first? Stack. Need arrival order? Queue.",
          "Need relationships between entities? Graph. Need prefix search? Trie.",
          "Always name the alternative you rejected and why: 'A list would work but is O(n) per lookup, so I will use a set.'",
          "Memory matters: Mupiwa's 10-billion-rows point. If it does not fit, think streaming, sorting on disk, or a database.",
        ],
        resources: [
          { title: "Tech Interview Handbook: Algorithms study cheatsheet", url: "https://www.techinterviewhandbook.org/algorithms/study-cheatsheet/", type: "article", free: true, note: "One page per structure with 'what to look out for' and corner cases." },
          { title: "Grokking the Coding Interview patterns (free overview)", url: "https://www.designgurus.io/blog/grokking-the-coding-interview-patterns", type: "article", free: true },
          { title: "Big-O Cheat Sheet (structure comparison table)", url: "https://www.bigocheatsheet.com/", type: "article", free: true },
        ],
        checklist: [
          "I can fill in a table of structure vs operation vs Big-O from memory.",
          "For any problem in the tracker I can say which structure I chose and which I rejected.",
        ],
      },
    ],
  },
  {
    id: "algo",
    name: "Algorithms and Complexity",
    icon: "📈",
    mupiwa: "You cannot go through an interview without something related to algorithm analysis. You must be able to say how fast it runs and how much memory it uses, and what happens at one million or one billion rows.",
    lessons: [
      {
        id: "algo-bigo",
        title: "Big-O fundamentals",
        summary: "Big-O describes how time or space grows with input size n. Interviewers want the dominant term, not exact counts.",
        keyPoints: [
          "Common classes in order: O(1), O(log n), O(n), O(n log n), O(n²), O(2ⁿ), O(n!).",
          "Drop constants and lower-order terms: 3n² + 10n is O(n²).",
          "Nested loops over the same input multiply: O(n²). Sequential loops add: O(n).",
          "Halving the input each step gives log n (binary search, balanced trees).",
          "Know best, average and worst case. Say which one you are quoting.",
        ],
        resources: [
          { title: "Big-O Cheat Sheet", url: "https://www.bigocheatsheet.com/", type: "article", free: true, note: "The standard reference chart." },
          { title: "freeCodeCamp: Big-O cheat sheet and time complexity chart", url: "https://www.freecodecamp.org/news/big-o-cheat-sheet-time-complexity-chart/", type: "article", free: true, note: "Beginner walkthrough with code examples." },
          { title: "MIT 6.006 Introduction to Algorithms (OpenCourseWare)", url: "https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/", type: "course", free: true, note: "Lectures 1 and 2 cover asymptotic analysis properly." },
          { title: "Abdul Bari: Algorithms playlist", url: "https://www.youtube.com/playlist?list=PLDN4rrl48XKpZkf03iYFl-O29szjTrs_O", type: "video", free: true, note: "Clear whiteboard explanations of analysis and classic algorithms." },
        ],
        checklist: [
          "I can order the common complexity classes from fastest to slowest.",
          "I can look at a loop structure and state its Big-O within 30 seconds.",
          "I can explain the difference between O(n log n) and O(log n).",
        ],
      },
      {
        id: "algo-analyse",
        title: "Analysing your own solution",
        summary: "Mupiwa's exact expectation: after you solve a problem, state time and space complexity and reason about scale. Make this a reflex at the end of every problem.",
        keyPoints: [
          "Time: count the work per element and how many elements are touched.",
          "Space: count extra memory you allocate, not the input. Recursion depth counts as space.",
          "Scale check: 'At 1,000 rows this is fine. At 1 billion, O(n²) is 10¹⁸ operations, which will never finish.'",
          "Memory check: 'A map of 10 billion entries will not fit in RAM, so I would process in chunks or use a database.'",
          "Say the trade-off: 'I used O(n) extra space to bring time from O(n²) to O(n).'",
        ],
        resources: [
          { title: "Real Python: Time and space complexity cheat sheet", url: "https://realpython.com/cheatsheets/time-complexity/", type: "article", free: true, note: "Includes a 'New to Big O?' section." },
          { title: "Python wiki: Time complexity of built-in operations", url: "https://wiki.python.org/moin/TimeComplexity", type: "article", free: true, note: "What list, dict and set operations actually cost." },
        ],
        checklist: [
          "Every problem I log in the tracker has a time and space complexity written down.",
          "I can explain what happens to my last three solutions at 1 million and 1 billion inputs.",
        ],
      },
      {
        id: "algo-sortsearch",
        title: "Sorting and binary search",
        summary: "Know what the built-in sort costs (O(n log n)) and when sorting first makes the rest easy. Binary search is the most-tested O(log n) idea.",
        keyPoints: [
          "Python's sort is Timsort: O(n log n) time, O(n) space, stable.",
          "Binary search needs sorted input; each step halves the range.",
          "Off-by-one errors are the classic bug: decide whether hi is inclusive and stay consistent.",
          "Binary search on the answer: 'minimum speed to finish in h hours' style problems.",
          "Know merge sort and quicksort conceptually, including quicksort's O(n²) worst case.",
        ],
        resources: [
          { title: "NeetCode roadmap: Binary Search section", url: "https://neetcode.io/roadmap", type: "practice", free: true },
          { title: "Tech Interview Handbook: Sorting and searching", url: "https://www.techinterviewhandbook.org/algorithms/sorting-searching/", type: "article", free: true },
          { title: "VisuAlgo: Sorting", url: "https://visualgo.net/en/sorting", type: "tool", free: true },
        ],
        checklist: [
          "I can write binary search correctly first time.",
          "I can state the complexity of merge sort, quicksort and the built-in sort.",
        ],
      },
      {
        id: "algo-pointers",
        title: "Two pointers and sliding window",
        summary: "The patterns that turn O(n²) array and string problems into O(n). Very high frequency in interviews.",
        keyPoints: [
          "Two pointers: usually on sorted input, or one from each end, or fast/slow.",
          "Sliding window: maintain a window with a running state (sum, count map) and move the edges.",
          "Fixed-size window vs variable-size window with a condition.",
          "Pattern cue: 'subarray', 'substring', 'contiguous', 'longest/shortest ... with at most k'.",
        ],
        resources: [
          { title: "NeetCode roadmap: Two Pointers and Sliding Window", url: "https://neetcode.io/roadmap", type: "practice", free: true },
          { title: "freeCodeCamp: Data structure and algorithm patterns for LeetCode interviews", url: "https://www.freecodecamp.org/news/data-structure-and-algorithm-patterns-for-leetcode-interviews/", type: "article", free: true },
        ],
        checklist: [
          "I have solved Valid Palindrome, 3Sum and Longest Substring Without Repeating Characters.",
          "I can describe the pattern cue words that tell me to use a window.",
        ],
      },
      {
        id: "algo-recursion",
        title: "Recursion and backtracking",
        summary: "Recursion is how you traverse trees and graphs. Backtracking is recursion that tries options and undoes them: subsets, permutations, combinations.",
        keyPoints: [
          "Always state the base case first, then the recursive step.",
          "Recursion depth is space complexity. Python's default limit is about 1,000.",
          "Backtracking template: choose, explore, un-choose.",
          "Complexity is usually exponential (O(2ⁿ) subsets, O(n!) permutations); say so.",
        ],
        resources: [
          { title: "NeetCode roadmap: Backtracking", url: "https://neetcode.io/roadmap", type: "practice", free: true },
          { title: "Tech Interview Handbook: Recursion", url: "https://www.techinterviewhandbook.org/algorithms/recursion/", type: "article", free: true },
        ],
        checklist: [
          "I can write the subsets and permutations backtracking from memory.",
          "I can explain the recursion depth and its space cost for a tree of height h.",
        ],
      },
      {
        id: "algo-dp",
        title: "Dynamic programming basics",
        summary: "Lower priority for an analyst role, but one-dimensional DP (climbing stairs, house robber, coin change) is fair game. Learn the idea: overlapping subproblems, store results.",
        keyPoints: [
          "Memoisation: top-down recursion with a cache. Tabulation: bottom-up array.",
          "Define the state clearly: 'dp[i] = best answer using the first i items'.",
          "Start with brute-force recursion, notice repeated calls, add a cache.",
          "Most interview DP is O(n) or O(n²) time after caching.",
        ],
        resources: [
          { title: "NeetCode roadmap: 1-D Dynamic Programming", url: "https://neetcode.io/roadmap", type: "practice", free: true },
          { title: "Tech Interview Handbook: Dynamic programming", url: "https://www.techinterviewhandbook.org/algorithms/dynamic-programming/", type: "article", free: true },
        ],
        checklist: [
          "I have solved Climbing Stairs, House Robber and Coin Change.",
          "I can explain memoisation vs tabulation in one sentence each.",
        ],
      },
    ],
  },
  {
    id: "sd",
    name: "System Design",
    icon: "🏗️",
    mupiwa: "As an analyst it will not be super deep, but you need high-level understanding: the core components of a system, how they fit together, and the ability to go deeper on one part when asked. Example: design a URL shortener.",
    lessons: [
      {
        id: "sd-what",
        title: "What an analyst-level design interview looks like",
        summary: "45 minutes, a vague prompt, a whiteboard. They want to see you clarify scope, draw the main boxes, explain how data flows, and reason about one bottleneck. Not a distributed-systems PhD.",
        keyPoints: [
          "You lead. Ask questions first; do not start drawing.",
          "Expect: 'design X' then 'how would you handle Y' on one piece.",
          "Breadth first, then depth where they steer you.",
          "Numbers matter: users, requests per second, data size. Rough estimates are fine.",
        ],
        resources: [
          { title: "Hello Interview: System design in a hurry", url: "https://www.hellointerview.com/learn/system-design/in-a-hurry/introduction", type: "course", free: true, note: "The best short free guide. Read 'Introduction' through 'Delivery framework' first." },
          { title: "The Pragmatic Engineer: Preparing for the systems design and coding interview", url: "https://blog.pragmaticengineer.com/preparing-for-the-systems-design-and-coding-interviews/", type: "article", free: true },
          { title: "NeetCode: System Design for Beginners", url: "https://neetcode.io/courses/system-design-for-beginners/0", type: "course", free: false, note: "21 short lessons with diagrams. Some lessons free." },
        ],
        checklist: [
          "I can describe the shape of a design interview and what is graded.",
          "I have read the Hello Interview delivery framework.",
        ],
      },
      {
        id: "sd-blocks",
        title: "Core building blocks",
        summary: "Mupiwa: 'what are the core components and how do they fit together'. Learn these ten boxes and you can draw almost any system.",
        keyPoints: [
          "Client → DNS → Load balancer → Web/app servers (stateless) → Database.",
          "Cache (Redis/Memcached) in front of the database for hot reads.",
          "CDN for static files and images close to users.",
          "Object storage (S3-style) for files; the database stores only the URL.",
          "Message queue (Kafka/SQS) to decouple slow work from the request path.",
          "Background workers consume the queue.",
          "Replication for read scaling and failover; sharding for write scaling.",
        ],
        resources: [
          { title: "System Design Primer (GitHub)", url: "https://github.com/donnemartin/system-design-primer", type: "article", free: true, note: "The canonical free reference. Read the 'Index of system design topics'." },
          { title: "ByteByteGo: System Design 101 (GitHub)", url: "https://github.com/ByteByteGoHq/system-design-101", type: "article", free: true, note: "Visual explanations of every building block." },
          { title: "roadmap.sh: System design", url: "https://roadmap.sh/system-design", type: "article", free: true },
        ],
        checklist: [
          "I can draw the ten blocks and say what each one is for.",
          "I can explain where a cache, a queue and a CDN each go and why.",
        ],
      },
      {
        id: "sd-framework",
        title: "A repeatable framework",
        summary: "Mupiwa's Facebook example: you cannot build it from 'make Facebook'. Ask users, regions, which feature. The framework below makes that automatic.",
        keyPoints: [
          "1. Clarify: functional requirements (which features?) and non-functional (how many users, latency, availability).",
          "2. Estimate: users, requests/second, storage per year. Back-of-envelope only.",
          "3. API: list the 2 to 4 endpoints.",
          "4. High-level design: draw the boxes and the data flow for each endpoint.",
          "5. Deep dive: pick the hard part (hot keys, uniqueness, fan-out) and go deeper.",
          "6. Bottlenecks and trade-offs: single points of failure, what breaks at 10x.",
        ],
        resources: [
          { title: "Hello Interview: Delivery framework", url: "https://www.hellointerview.com/learn/system-design/in-a-hurry/delivery", type: "article", free: true },
          { title: "System Design Primer: How to approach a system design interview question", url: "https://github.com/donnemartin/system-design-primer#how-to-approach-a-system-design-interview-question", type: "article", free: true },
        ],
        checklist: [
          "I can recite the six steps without notes.",
          "I have run the framework end to end on two practice prompts in the mock tool.",
        ],
      },
      {
        id: "sd-data",
        title: "Databases, indexing and scaling data",
        summary: "Your analytics background is an advantage here. Be able to say when SQL vs NoSQL, what an index does, and how replication and sharding scale a database.",
        keyPoints: [
          "SQL: relational, transactions, joins. Pick it by default.",
          "NoSQL (key-value, document, wide-column): flexible schema, horizontal scale, weaker consistency. Pick it for a stated reason.",
          "An index turns O(n) scans into O(log n) lookups at the cost of slower writes and extra storage.",
          "Replication: copies for reads and failover. Sharding: split data across machines by a key.",
          "CAP in one line: under a network partition you choose consistency or availability.",
        ],
        resources: [
          { title: "System Design Primer: Database section", url: "https://github.com/donnemartin/system-design-primer#database", type: "article", free: true },
          { title: "ByteByteGo: System Design 101, database visuals", url: "https://github.com/ByteByteGoHq/system-design-101#database", type: "article", free: true },
          { title: "Designing Data-Intensive Applications (Kleppmann)", url: "https://dataintensive.net/", type: "book", free: false, note: "Deeper than needed, but chapters 1 to 3 and 5 to 6 are gold if you have time." },
        ],
        checklist: [
          "I can explain what an index is and its trade-off in two sentences.",
          "I can explain replication vs sharding and when each is needed.",
        ],
      },
      {
        id: "sd-cache",
        title: "Caching, CDNs and load balancing",
        summary: "The three tools that make a system fast and able to scale horizontally.",
        keyPoints: [
          "Cache-aside: check cache, on miss read DB and populate. Set a TTL.",
          "Cache invalidation is the hard part; say so and offer TTL or write-through.",
          "CDN caches static content at edge locations near users.",
          "Load balancer spreads traffic over stateless servers so you can add more (horizontal scaling).",
          "Vertical scaling (bigger machine) is simpler but has a ceiling.",
        ],
        resources: [
          { title: "System Design Primer: Cache", url: "https://github.com/donnemartin/system-design-primer#cache", type: "article", free: true },
          { title: "System Design Primer: Load balancer", url: "https://github.com/donnemartin/system-design-primer#load-balancer", type: "article", free: true },
          { title: "Hello Interview: Key technologies", url: "https://www.hellointerview.com/learn/system-design/in-a-hurry/key-technologies", type: "article", free: true },
        ],
        checklist: [
          "I can explain cache-aside and name one invalidation strategy.",
          "I can explain why servers should be stateless for horizontal scaling.",
        ],
      },
      {
        id: "sd-urlshort",
        title: "Worked example: URL shortener",
        summary: "Mupiwa named this one. Learn it fully, then expect the drill-down: how do you generate unique short codes, and what happens with 100 million users?",
        keyPoints: [
          "Clarify: custom aliases? expiry? analytics? Expected 100M URLs, read-heavy (100:1).",
          "API: POST /shorten {longUrl} → {shortUrl}; GET /{code} → 302 redirect.",
          "Short code: base62 of an auto-increment ID (7 chars covers 3.5 trillion), or hash plus collision check.",
          "Storage: a table of code → long URL. Reads dominate, so cache hot codes in Redis.",
          "Scale: stateless app servers behind a load balancer; replicate the DB for reads; shard by code if writes grow.",
          "Deep-dive bait: ID generation across many servers (ranges per server or a ticket service), and the 301 vs 302 analytics trade-off.",
        ],
        resources: [
          { title: "Hello Interview: Design a URL shortener (Bit.ly)", url: "https://www.hellointerview.com/learn/system-design/problem-breakdowns/bitly", type: "article", free: true, note: "Full walkthrough in the same framework." },
          { title: "System Design Primer: Design Pastebin (very similar problem)", url: "https://github.com/donnemartin/system-design-primer/blob/master/solutions/system_design/pastebin/README.md", type: "article", free: true },
        ],
        checklist: [
          "I can present the URL shortener in under 15 minutes with a drawing.",
          "I can answer 'how do you guarantee unique codes across servers' confidently.",
          "I can answer 'what changes at 100 million users'.",
        ],
      },
      {
        id: "sd-photos",
        title: "Worked example: photo upload and feed",
        summary: "Mupiwa's Facebook example, narrowed the way they said: just uploading a picture and showing it to users. Good second rehearsal.",
        keyPoints: [
          "Clarify: who sees the photo (followers?), size limits, regions, 10M daily users.",
          "Upload path: client → app server → object storage; store metadata (user, URL, timestamp) in DB; push a job to a queue to make thumbnails.",
          "View path: CDN serves the image; feed query reads metadata ordered by time.",
          "Deep dive: feed generation. Pull (query at read time) vs push (fan-out on write to followers' feeds). Celebrities break push.",
          "Scale: CDN for images, cache for feeds, shard metadata by user ID.",
        ],
        resources: [
          { title: "Hello Interview: Design Instagram", url: "https://www.hellointerview.com/learn/system-design/problem-breakdowns/instagram", type: "article", free: true },
          { title: "System Design Primer: Design the Twitter timeline and search", url: "https://github.com/donnemartin/system-design-primer/blob/master/solutions/system_design/twitter/README.md", type: "article", free: true },
        ],
        checklist: [
          "I can draw the upload and view paths separately.",
          "I can explain pull vs push feeds and the celebrity problem.",
        ],
      },
    ],
  },
  {
    id: "resume",
    name: "Resume Defence",
    icon: "📄",
    mupiwa: "The details you put there matter because you will be grilled on them. 'Your program serves 1,000 users. Make it work for 100 million. What changes?' If you cannot answer, it is a problem already.",
    lessons: [
      {
        id: "res-audit",
        title: "Audit every line",
        summary: "Go through your resume line by line. For each claim, can you explain it for five minutes? If not, rewrite it or be ready to say honestly what your part was.",
        keyPoints: [
          "Remove or soften anything you cannot substantiate. Mupiwa: flowery resumes that cannot be defended fail.",
          "Every project needs: problem, your role, components, data volume, result.",
          "Numbers beat adjectives: '12,000 rows nightly' beats 'large-scale'.",
          "Know the tools you list well enough to answer a 'how does X work' follow-up.",
        ],
        resources: [
          { title: "Design Gurus: How to explain past projects in software engineering interviews", url: "https://www.designgurus.io/answers/detail/how-to-explain-past-projects-in-software-engineering-interviews", type: "article", free: true },
          { title: "Tech Interview Handbook: Resume guide", url: "https://www.techinterviewhandbook.org/resume/", type: "article", free: true },
        ],
        checklist: [
          "I have listed every project and claim on my resume in the Resume Defence tool.",
          "I have removed or rewritten anything I cannot explain in depth.",
        ],
      },
      {
        id: "res-deepdive",
        title: "The project deep-dive template",
        summary: "Prepare each project against the exact questions Mupiwa predicted. Store your answers in the app and rehearse them aloud.",
        keyPoints: [
          "What problem did it solve and for whom?",
          "Draw the components. How does component A work?",
          "What was the traffic or data volume? 1,000 users? 10,000 rows?",
          "What breaks first at 100x? What would you change?",
          "What would you do differently now?",
          "What was the hardest bug or decision?",
        ],
        resources: [
          { title: "Exponent: Elevating past projects (behavioural course)", url: "https://www.tryexponent.com/courses/eng-behavioral/elevating-past-projects", type: "course", free: false, note: "Parts are free. Challenges plain STAR with a stronger structure." },
        ],
        checklist: [
          "Every project in the Resume Defence tool has all six questions answered.",
          "I have said each project's two-minute summary out loud at least three times.",
        ],
      },
      {
        id: "res-star",
        title: "STAR with numbers",
        summary: "Situation, Task, Action, Result. Keep Situation short, make Action specific to what you did, and put a number in the Result.",
        keyPoints: [
          "Situation and Task: 20 seconds total.",
          "Action: 'I' not 'we'. Which decisions were yours?",
          "Result: a number, a before/after, or what was learned.",
          "Prepare 5 stories: a technical challenge, a failure, a disagreement, something you taught yourself, something you shipped.",
        ],
        resources: [
          { title: "Tech Interview Handbook: Behavioural interview guide", url: "https://www.techinterviewhandbook.org/behavioral-interview/", type: "article", free: true },
          { title: "Google Interview Warmup", url: "https://grow.google/certificates/interview-warmup/", type: "tool", free: true, note: "Practise answering out loud and get a transcript." },
        ],
        checklist: [
          "I have five STAR stories written in the app, each with a number in the result.",
        ],
      },
    ],
  },
  {
    id: "conduct",
    name: "Interview Conduct",
    icon: "🗣️",
    mupiwa: "It is supposed to be interactive, not a grilling. First make sure you are solving the problem you were asked. Walk through your thought process and the trade-offs. Then test it, including the cases that could break it.",
    lessons: [
      {
        id: "con-clarify",
        title: "Clarify before you code",
        summary: "Mupiwa's first rule. Repeat the question back, ask about input size, types, edge cases and what to return. Agree on an example before writing anything.",
        keyPoints: [
          "Restate the problem in your own words and get a nod.",
          "Ask: input size? sorted? duplicates? negative numbers? empty input? what to return on failure?",
          "Walk through one small example by hand with the interviewer.",
          "For design prompts: users, regions, which feature (the Facebook example).",
        ],
        resources: [
          { title: "CodePath: UMPIRE interview strategy", url: "https://github.com/codepath/compsci_guides/wiki/UMPIRE-Interview-Strategy", type: "article", free: true, note: "Understand, Match, Plan, Implement, Review, Evaluate." },
          { title: "Tech Interview Handbook: Coding interview cheatsheet", url: "https://www.techinterviewhandbook.org/coding-interview-cheatsheet/", type: "article", free: true, note: "Best practices before, during and after the interview." },
        ],
        checklist: [
          "I have a fixed list of five clarifying questions I ask every time.",
          "In my last three mock sessions I clarified before coding.",
        ],
      },
      {
        id: "con-thinkaloud",
        title: "Think aloud and name trade-offs",
        summary: "Mupiwa: there is no single right answer in computer science, so your reasoning is what is graded. Say why A over B.",
        keyPoints: [
          "State the brute force first, with its complexity, then improve it.",
          "'I could use X or Y. X is O(n) time but O(n) space; Y is O(n log n) with O(1) space. Given the constraints I will pick X.'",
          "Silence for more than 30 seconds is a problem. Narrate even when stuck: 'I am considering whether sorting helps here.'",
          "If the interviewer hints, take the hint and say thank you.",
        ],
        resources: [
          { title: "Tech Interview Handbook: Coding interview techniques", url: "https://www.techinterviewhandbook.org/coding-interview-techniques/", type: "article", free: true },
          { title: "Design Gurus: Mastering the UMPIRE strategy", url: "https://www.designgurus.io/blog/mastering-the-umpire-interview-strategy-in-coding-a-step-by-step-guide", type: "article", free: true },
        ],
        checklist: [
          "I can present brute force then optimised for any tracker problem.",
          "My mock session self-scores for 'communication' average 4 or more out of 5.",
        ],
      },
      {
        id: "con-test",
        title: "Test with cases that break it",
        summary: "Mupiwa's division example: integers, floats, divide by zero. Not 50/2 then 100/4. Users do not know your assumptions.",
        keyPoints: [
          "Normal case, empty input, single element, duplicates, negatives, very large input, wrong type.",
          "Trace your code line by line on the agreed example before saying 'done'.",
          "Say what your code does on bad input: raise, return None, or ignore. Pick one and justify it.",
          "Then state time and space complexity (the Evaluate step).",
        ],
        resources: [
          { title: "Tech Interview Handbook: Coding interview cheatsheet, after coding", url: "https://www.techinterviewhandbook.org/coding-interview-cheatsheet/#after-coding", type: "article", free: true },
        ],
        checklist: [
          "I have a memorised edge-case checklist and use it in every mock.",
          "I traced my code by hand before declaring done in my last three mocks.",
        ],
      },
      {
        id: "con-mock",
        title: "Mock interview routine",
        summary: "Mupiwa agreed to run a mock later. Before that, build volume with peers and self-recorded sessions so the real one with them is a measurement, not a first attempt.",
        keyPoints: [
          "Weekly: one timed self-mock in this app (45 min, camera on, talk aloud).",
          "Every two weeks: one peer mock on Pramp.",
          "Record yourself and watch for silence, skipped clarification, skipped testing.",
          "Score yourself with the rubric here and log it.",
        ],
        resources: [
          { title: "Pramp (free peer mock interviews)", url: "https://www.pramp.com/", type: "tool", free: true, note: "Free tier is limited per month; enough for every two weeks." },
          { title: "interviewing.io", url: "https://interviewing.io/", type: "tool", free: false, note: "Paid expert mocks. Save for the final stretch." },
          { title: "Google Interview Warmup", url: "https://grow.google/certificates/interview-warmup/", type: "tool", free: true },
        ],
        checklist: [
          "I have logged at least five mock sessions in the app.",
          "I have done at least two peer mocks on Pramp.",
          "I have booked the mock with Mupiwa.",
        ],
      },
    ],
  },
  {
    id: "ai",
    name: "AI Coding Tools",
    icon: "🤖",
    mupiwa: "Being familiar with Copilot, Claude Code and what is interesting out there is good to understand. You said this is not the hard part, so keep it light but concrete.",
    lessons: [
      {
        id: "ai-landscape",
        title: "The landscape",
        summary: "Know the three main tools, how they differ, and have one specific story of using each kind well.",
        keyPoints: [
          "GitHub Copilot: inline completions and chat inside the IDE.",
          "Claude Code: terminal-first agent that edits files, runs commands and tests across a whole repo.",
          "Cursor: an AI-native editor with multi-file edits and codebase chat.",
          "All of them are fast but error-prone. Your value is directing, reviewing and verifying.",
        ],
        resources: [
          { title: "Claude Code documentation", url: "https://code.claude.com/docs", type: "article", free: true },
          { title: "GitHub Copilot documentation", url: "https://docs.github.com/en/copilot", type: "article", free: true },
          { title: "Cursor documentation", url: "https://cursor.com/docs", type: "article", free: true },
          { title: "AI coding assistants compared (2026)", url: "https://www.techinterview.org/post/3233475093/ai-coding-assistants-2026-comparison/", type: "article", free: true },
        ],
        checklist: [
          "I can describe each tool in one sentence and name a task I did with one of them.",
        ],
      },
      {
        id: "ai-talk",
        title: "How to talk about AI tools in an interview",
        summary: "Weak answer: 'I use Copilot all the time.' Strong answer: a specific task, the tool, how you checked the output, and the result.",
        keyPoints: [
          "Name the task, the tool, what you asked for, what it got wrong, how you verified.",
          "Show judgement: when you would not use AI (security-sensitive code, things you do not understand yet).",
          "Mention that you still practise coding unaided for interviews.",
          "Ask the recruiter beforehand whether AI tools are allowed in the technical round.",
        ],
        resources: [
          { title: "PracHub: AI coding interview guide", url: "https://prachub.com/resources/ai-coding-interview-guide", type: "article", free: true, note: "What interviewers grade: approach, control, verification, communication." },
          { title: "igotanoffer: AI-assisted coding interviews", url: "https://igotanoffer.com/en/advice/ai-assisted-coding-interview", type: "article", free: true },
        ],
        checklist: [
          "I have two prepared stories about using an AI tool, each with a verification step.",
          "I have a one-line answer for 'when would you not use AI?'",
        ],
      },
    ],
  },
];

export const allLessons = pillars.flatMap(p => p.lessons.map(l => ({ ...l, pillarId: p.id })));
