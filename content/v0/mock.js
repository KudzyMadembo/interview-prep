// Mock interview prompts and the self-scoring rubric, built from what Mupiwa said gets graded.

export const mockTypes = {
  coding: { name: "Coding problem", minutes: 35 },
  design: { name: "System design", minutes: 40 },
  resume: { name: "Resume deep-dive", minutes: 15 },
  behavioural: { name: "Behavioural (STAR)", minutes: 10 },
};

export const prompts = {
  coding: [
    "Given an array of integers and a target, return the indices of two numbers that add up to the target. (Then: what if the array is sorted? What if there are many queries?)",
    "Given a string, find the length of the longest substring without repeating characters.",
    "Given a list of daily temperatures, return for each day how many days until a warmer day.",
    "Merge two sorted linked lists into one sorted list. Then do it for k lists.",
    "Given a binary tree, return its maximum depth, then its diameter.",
    "Given a 2-D grid of land and water, count the number of islands.",
    "Given a list of courses and prerequisites, determine whether all courses can be finished.",
    "Return the k most frequent elements in an array. Discuss heap vs bucket sort.",
    "Given n, count the distinct ways to climb a staircase taking 1 or 2 steps.",
    "Design a data structure that supports push, pop, top and get-min in O(1).",
    "Given a sorted array rotated at an unknown pivot, search for a target in O(log n).",
    "Write a function that divides two numbers. Discuss how you would test it. (Mupiwa's example.)",
    "Given a log file of 10 billion lines with user IDs, find the 10 most active users. Assume it does not fit in memory.",
    "Validate whether a binary tree is a binary search tree.",
    "Given a string of brackets, determine whether it is balanced.",
  ],
  design: [
    "Design a URL shortener like bit.ly. (Mupiwa's example. Expect the drill-down: unique codes across servers, 100M users.)",
    "Design the photo upload and feed feature of a social network. (Mupiwa's Facebook example, narrowed.)",
    "Design a pastebin: users paste text and get a link.",
    "Design a rate limiter for an API.",
    "Design a notification service that sends emails and push notifications to millions of users.",
    "Design a simple key-value cache like a mini Redis.",
    "Design a system that ingests 1 million events per minute from devices and lets analysts query daily totals.",
    "Design a leaderboard for a game with 10 million players.",
  ],
  resume: [
    "Walk me through the project on your resume you are proudest of. What was your part specifically?",
    "Pick a project. Draw its components. How does the data flow from input to output?",
    "How many users or how much data did that project handle? How do you know?",
    "If I needed that project to serve 100 million users tomorrow, what breaks first and what would you change?",
    "What was the hardest bug or decision in that project, and what did you do?",
    "Which tool on your resume do you know least well? Explain how it works anyway.",
    "What would you build differently if you started that project again today?",
    "Tell me about a time something you built produced a wrong result. How did you find out and fix it?",
  ],
  behavioural: [
    "Tell me about a technical challenge you overcame.",
    "Tell me about a time you failed. What did you learn?",
    "Tell me about a disagreement with a teammate or manager and how it was resolved.",
    "Tell me about something you taught yourself recently and how you went about it.",
    "Tell me about a time you had to deliver under a tight deadline.",
    "How have you used AI coding tools in your work? Give a specific example and how you verified the output.",
    "Why this role, and why do you think you are ready for it?",
  ],
};

// Rubric: each item is a thing Mupiwa said interviewers look for. Scored 1 to 5.
export const rubric = {
  coding: [
    { id: "clarify", label: "Clarified the problem before coding (restated it, asked about input, agreed an example)" },
    { id: "structure", label: "Chose an appropriate data structure and said why, naming the alternative" },
    { id: "thinkaloud", label: "Narrated the thought process; no long silences; brute force then optimisation" },
    { id: "correct", label: "Solution is correct on the agreed example" },
    { id: "test", label: "Tested edge cases that could break it (empty, zero, duplicates, large input)" },
    { id: "complexity", label: "Stated time and space complexity and what happens at scale" },
  ],
  design: [
    { id: "clarify", label: "Clarified scope: users, regions, which feature, non-functional requirements" },
    { id: "estimate", label: "Gave rough numbers (requests/s, storage) before designing" },
    { id: "components", label: "Drew the core components and explained how they fit together" },
    { id: "deepdive", label: "Went deeper on one part when pushed (unique IDs, caching, fan-out)" },
    { id: "tradeoffs", label: "Named trade-offs and bottlenecks; said what breaks at 10x" },
    { id: "communication", label: "Led the conversation clearly and checked in with the interviewer" },
  ],
  resume: [
    { id: "substance", label: "Could explain each component and my specific contribution" },
    { id: "numbers", label: "Quoted real numbers: users, rows, latency, results" },
    { id: "scale", label: "Answered 'what changes at 100x' with concrete steps" },
    { id: "honesty", label: "Was honest about limits instead of bluffing" },
  ],
  behavioural: [
    { id: "structure", label: "Used STAR with a short situation and a specific action" },
    { id: "ownership", label: "Said 'I' and owned the decisions" },
    { id: "result", label: "Result included a number or a clear outcome" },
    { id: "concise", label: "Kept it under two minutes" },
  ],
};

// Ready-to-ship criteria. The dashboard checks these against your progress.
export const readinessCriteria = [
  { id: "lessons", label: "Every lesson checklist complete", metric: "lessonPct", target: 100 },
  { id: "cards", label: "At least 80% of flashcards mature (interval 7+ days)", metric: "cardMaturePct", target: 80 },
  { id: "problems", label: "At least 40 problems solved with a complexity note", metric: "problemsSolved", target: 40 },
  { id: "patterns", label: "Every pattern has at least 2 problems marked confident", metric: "patternsCovered", target: 11 },
  { id: "mocks", label: "At least 6 mock sessions logged", metric: "mockCount", target: 6 },
  { id: "mockscore", label: "Last three mock scores average 4 or more out of 5", metric: "mockRecentAvg", target: 4 },
  { id: "projects", label: "Every resume project has all six deep-dive answers", metric: "projectsComplete", target: 100 },
];
