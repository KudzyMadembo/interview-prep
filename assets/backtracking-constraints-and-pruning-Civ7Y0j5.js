const e={id:"backtracking-constraints-and-pruning",unitId:"backtracking",order:3,title:"Constraint problems: word search, N-Queens, Sudoku and pruning",summary:"The harder backtracking questions search a grid or a board under rules: find a word by walking between letters, place queens that cannot attack each other, fill a Sudoku. This lesson shows the mark, explore, unmark template behind word search, the constraint sets that make each N-Queens and Sudoku check O(1), and the early return that stops the search once one answer is found. It traces each search by hand and explains how to talk honestly about exponential worst cases and pruning.",keyPoints:["Quick refresher: backtracking is choose, explore, un-choose. In grid problems that becomes mark the cell, explore its neighbours, unmark the cell.","Marking stops one path from using the same cell twice; unmarking restores the board so a different path can use that cell later. The unmark is the backtrack step and the one people forget.","Word search: try every cell as a start; check bounds and letter first so a mismatch kills the branch in O(1). Worst case about O(R * C * 4^L) for a word of length L.","N-Queens: place exactly one queen per row, so only columns and diagonals can clash. Cells on one diagonal share r - c; on the other they share r + c. Three sets make each check three O(1) lookups.","Add to the sets on choose and remove on un-choose so they always describe the current partial board.","Sudoku: row, column and 3 by 3 box sets (box number (r // 3) * 3 + c // 3); try only digits allowed by all three; return True the moment the board is full so the recursion stops.","Pruning cuts the branches explored in practice, often from hours to milliseconds, but the worst case stays exponential (about 9^(empty cells) for Sudoku, O(n!) for N-Queens). Say both."],body:"",resources:[{title:"NeetCode: N-Queens",url:"https://neetcode.io/problems/n-queens",type:"practice",free:!0},{title:"NeetCode: Word Search",url:"https://neetcode.io/problems/search-for-word",type:"practice",free:!0},{title:"GeeksforGeeks: N-Queen problem",url:"https://www.geeksforgeeks.org/n-queen-problem-backtracking-3/",type:"article",free:!0},{title:"Tech Interview Handbook: Recursion cheatsheet",url:"https://www.techinterviewhandbook.org/algorithms/recursion/",type:"article",free:!0}],video:{youtubeId:"Ph95IHmRp5M",title:"N-Queens - Backtracking - Leetcode 51 - Python",channel:"NeetCode"},check:[{q:"In word search, why do you mark a cell before exploring its neighbours and unmark it afterwards? Describe a tiny example where forgetting the unmark gives a wrong answer.",rubric:["Marking prevents a path from reusing the same cell twice within one word.","Unmarking restores the board so a different path through the same cell can still be tried later.","Example: searching for 'BBA' on a one-row board A B B. The correct path is the right B, then the middle B, then A. A first attempt from the middle B marks the middle and right B and fails; without unmarking, both stay blocked, so the correct path from the right B is never found.","The unmark is the actual backtrack step; it is the piece people forget and the one interviewers watch for."]},{q:"Explain how tracking columns and both diagonals with sets makes each N-Queens placement check O(1), and why placing one queen per row is the right framing.",rubric:["Placing exactly one queen per row removes row conflicts by construction and turns the problem into choosing a column for each row.","Columns conflict when c is equal; diagonals conflict when r - c is equal (one direction) or r + c is equal (the other).","Keeping three sets of used values means checking a candidate is three set lookups, O(1), instead of scanning the board.","Add to the sets on choose and remove on un-choose so the sets always reflect the current partial board."]},{q:"An interviewer asks whether pruning changes the complexity of your Sudoku solver. How do you answer honestly, and why?",rubric:["Pruning cuts the branches explored in practice and can make the difference between instant and hours, so it is worth doing.","The worst-case bound is still exponential, roughly 9^(empty cells), because an adversarial board can defeat the pruning.","Say both: 'exponential worst case, dramatically faster in practice because constraints eliminate most branches early'.","When only one solution is needed, return True as soon as the board is complete so the recursion stops instead of exhausting the search."]}],bites:[{emoji:"🔤",title:"Lift your finger, free the square",body:`Picture a crossword-style **grid** of letters (a table of rows and columns), where each square is called a **cell**. Your job: trace a word by stepping from letter to *touching* letter, never reusing a square.

You put your finger on a promising first letter. You step to a neighbour that matches the second letter, and keep going. When you get stuck, you **lift your finger back one square** and try a different neighbour. And here's the crucial part: when you abandon a square, it becomes **available again** for other attempts. That *"lift your finger and free the square"* move is the heart of this lesson. ☝️

This is **backtracking**: building a solution one choice at a time, and undoing a choice when it leads nowhere. But these puzzles have a twist. Most possible choices **break a rule**. Place eight queens on a chessboard by trying every arrangement of eight pieces and you'd check billions of boards. Check the rules after **every single queen** instead, and you rarely go more than a few steps down a bad path.

Rejecting a bad path as early as possible is called **pruning** (like a gardener snipping off a branch that will never flower ✂️). Good pruning is the difference between an answer in milliseconds and one that never arrives.

**By the end you'll be able to:**
- write *word search* with correct marking and unmarking, and show a board where forgetting to unmark gives the wrong answer,
- explain the diagonal trick that makes *N-Queens* checks instant,
- sketch a *Sudoku* solver that stops the moment it succeeds,
- and talk honestly about how slow these can get. 🚀`,words:["grid","cell","backtracking","pruning"],quiz:{q:"In the letter-grid story, what happens to a square when you lift your finger off it?",options:["It's blocked forever","It becomes available again for other attempts","The puzzle restarts"],answer:1,why:"Abandoning a square frees it, so a completely different attempt can still use it. Forgetting to free it is the classic bug you'll meet in this lesson."}},{emoji:"🗺️",title:"Grids in Python: lists of lists",explain:{what:"A grid is stored as a list of lists: a list of rows, each row a list of cells.",how:"board[r][c] picks row r, then column c, both counted from 0. A cell's neighbours are the four cells up, down, left and right, and a bounds check (0 <= r < rows and 0 <= c < cols) confirms a cell is inside the grid.",why:"Every grid puzzle in this lesson moves between neighbouring cells, so reading cells and checking bounds are the basic moves."},body:'**Code** is a set of instructions for a computer, written in a **programming language**; we use **Python**, which reads almost like English.\n\nA **list** is a row of items in order, in square brackets: `["A", "B", "B"]`. Each item\'s position is its **index**, counted from 0. A grid is simply a **list of lists**: a list of rows, where each row is itself a list.\n\n```python\nboard = [["A", "B", "C", "E"],\n         ["S", "F", "C", "S"],\n         ["A", "D", "E", "E"]]\nprint(board[1][2])    # shows: C\n```\n\n- `board[1]` is the row at index 1: `["S", "F", "C", "S"]`.\n- `board[1][2]` is the item at index 2 *of that row*: `"C"`.\n- So `board[r][c]` is the cell in **row r, column c**, both counted from 0. Rows go down, columns go across.\n- `print` shows something on the screen. Anything after `#` is a **comment**, a note for humans.\n\nText like `"C"` is a **string** (how code stores text). `list("ABB")` splits a string into a list of single letters: `["A", "B", "B"]`.\n\n`len(board)` gives how many rows (3); `len(board[0])` gives how many columns in the first row (4).\n\n**Neighbours.** A cell\'s **neighbours** are the four cells directly up, down, left and right (not diagonal). From cell (1, 2): up is (0, 2), down (2, 2), left (1, 1), right (1, 3).\n\n**Bounds check.** Cell (0, 2) has no "up" neighbour: row −1 doesn\'t exist. Before using a cell you must check it\'s inside the grid: `0 <= r < rows and 0 <= c < cols`. That\'s a **bounds check**. Forget it and Python complains, or worse, quietly reads the wrong cell. 🙈',words:["code","programming language","Python","list","index","list of lists","comment","print","string","len","neighbour","bounds check"],quiz:{q:"In the 3-row, 4-column board, which of these cells fails the bounds check?",options:["(2, 3)","(0, 0)","(3, 1)"],answer:2,why:"Rows run 0 to 2, so row 3 doesn't exist. (2, 3) is the bottom-right corner, which is fine."}},{emoji:"🧰",title:"Functions, yes/no answers and any()",explain:{what:"The Python pieces used in this lesson: functions, True/False, if, comparisons, and/or/not, for loops with range, any() and tuples.",how:"Functions return answers; if tests a condition; and/or/not combine yes/no values; a for loop repeats per item; any() returns True as soon as it meets one true item.",why:"The solvers return True or False up the chain of calls, and any() stopping at the first success is what lets word search quit as soon as one direction works."},body:'A few more Python pieces:\n\n- A **function** is a named, reusable recipe, created with **`def`**. It hands back an answer with **`return`**, which also stops it.\n- **`True`** and **`False`** are Python\'s yes and no. A yes/no value is called a **boolean**.\n- **`if`** runs the indented lines below it only when its test is true.\n- Comparisons: `==` means "is equal to?", `!=` means "is NOT equal to?". **`and`** needs both sides true; **`or`** needs at least one; **`not`** flips true and false.\n- A **for loop** repeats its indented lines once per item: `for c in range(4):` runs with c = 0, 1, 2, 3. **`range(a, b)`** gives whole numbers from a up to, but **not including**, b. A **loop** in general is any code that repeats.\n- **`any(...)`** asks *"is at least one of these true?"* and, importantly, **stops at the first true one** without checking the rest.\n\n```python\nprint(any([False, True, False]))   # shows: True\nprint(not (3 != 3))                # shows: True\n```\n\nLine 1: one of the three is true, so `any` says `True`. Line 2: `3 != 3` is `False` (3 *is* equal to 3), and `not` flips it to `True`.\n\nWe\'ll also use a **tuple**: like a list but written with round brackets and fixed once made, handy for pairs like `(1, 0)`.\n\nThese are all the building blocks. Everything else in this lesson is these pieces arranged cleverly. 🧱',words:["function","def","return","True","False","boolean","if","==","!=","and","or","not","for loop","range","loop","any","tuple"],quiz:{q:"What does `any([False, False, True, False])` return, and how many items must it look at?",options:["False, after checking all four","True, after checking only the first three","True, after checking all four"],answer:1,why:"any stops as soon as it meets a True. The third item is True, so the fourth is never even looked at."}},{emoji:"🔁",title:"Refresher: choose, explore, un-choose",explain:{what:"Backtracking changes a shared state for a choice, explores, then undoes the change; in grid problems this is mark, explore, unmark.",how:"Choose by marking the cell (or adding to the board), recurse to make the remaining choices, then unmark so the board is exactly as before. Check the constraints before recursing.",why:"Undoing keeps one board usable for every branch, and checking rules early kills doomed branches in one step instead of thousands."},body:`**Recursion** is when a function calls itself on a smaller version of the problem. Each **recursive call** pauses the caller until it returns, and all the paused calls wait on the **call stack**: a pile like a stack of plates, newest on top, and the top one finishes first.

Backtracking keeps **one** shared piece of **state** (the current contents of what you're tracking: a path, a board) and walks a **decision tree** (a drawing of every sequence of choices, where each **branch** is one option) **depth-first**: all the way down one branch before trying the next. For each option it:

1. **chooses** (changes the state),
2. **explores** (recurses to make the remaining choices),
3. **un-chooses** (puts the state back exactly),

so the next option starts from exactly the same state.

In grid problems, the state is the **board**, and choose / un-choose become **mark / unmark**:
- **Mark:** temporarily change a cell (say to \`'#'\`) so the current path can't step on it again.
- **Unmark:** restore it afterwards.

The puzzles here also have **constraints**: rules a solution must obey, like *"no two queens in one column"* or *"each digit once per row"*. The big skill is checking constraints **before** recursing, so a doomed branch dies in one step instead of a thousand. That's pruning in action. ✂️

Think of trying keys on a ring: if a key won't even fit into the lock, you don't try turning it. You move to the next key immediately. 🔑`,words:["recursion","recursive call","call stack","state","decision tree","branch","depth-first","mark","unmark","constraint"],quiz:{q:"In grid backtracking, what does 'mark' do?",options:["Deletes the cell from the grid permanently","Temporarily changes the cell so the current path can't reuse it","Prints the cell"],answer:1,why:"Marking is temporary: the cell is restored (unmarked) when the path backs up, so other paths can still use it."}},{emoji:"🔍",title:"Word search: the code",explain:{what:"Word search checks whether a word can be traced through neighbouring cells, each used at most once.",how:"dfs(r, c, i) rejects off-board or wrong-letter cells instantly, otherwise marks the cell with '#', tries the four neighbours for the next letter, then restores the cell. Every cell is tried as a start.",why:"The early check prunes almost every branch for free; marking stops a path reusing a cell; unmarking frees the cell for other paths."},body:`**Problem:** given a grid of letters and a word, can the word be spelled by moving between neighbouring cells, using each cell at most once in that word?

\`\`\`python
DIRS = ((1, 0), (-1, 0), (0, 1), (0, -1))     # down, up, right, left

def exist(board, word):
    rows, cols = len(board), len(board[0])

    def dfs(r, c, i):                           # can word[i:] start at (r, c)?
        if i == len(word):
            return True                         # every letter matched
        if not (0 <= r < rows and 0 <= c < cols) or board[r][c] != word[i]:
            return False                        # off the board or wrong letter
        saved = board[r][c]
        board[r][c] = "#"                       # mark: this path is using it
        found = any(dfs(r + dr, c + dc, i + 1) for dr, dc in DIRS)
        board[r][c] = saved                     # unmark: free it for other paths
        return found

    return any(dfs(r, c, 0) for r in range(rows) for c in range(cols))
\`\`\`

Line by line:
- \`DIRS\` is a tuple of four (row change, column change) pairs. Adding \`(1, 0)\` to a cell moves one row **down**, \`(0, -1)\` one column **left**.
- \`dfs(r, c, i)\` (short for "**depth-first search**", a search that walks depth-first) asks: *can the rest of the word, from letter \`i\`, be spelled starting at cell (r, c)?*
- **Base case** (the stopping rule): if \`i\` reached the end of the word, every letter matched → \`True\`.
- **The pruning line:** if the cell fails the bounds check **or** holds the wrong letter, stop immediately → \`False\`. One quick check, no further calls.
- **Mark:** remember the letter in \`saved\`, then overwrite the cell with \`"#"\`. A \`#\` never matches a letter, so this path can't step back onto it.
- **Explore:** try all four neighbours with the next letter. \`any(...)\` stops at the first direction that works.
- **Unmark:** put the letter back, **whether or not** we found the word.
- The last line tries **every cell** as a starting point.`,words:["depth-first search","base case"],quiz:{q:"Why is the letter check done BEFORE marking and recursing?",options:["So a wrong cell is rejected in one quick step, before any further calls","Because Python requires it","So the cell gets marked twice"],answer:0,why:"Checking first means a mismatched cell costs one comparison and creates no further calls. That cheap early rejection is the most effective pruning in word search."}},{emoji:"🚧",title:"What marking prevents",explain:{what:"Marking stops a single path from using the same cell twice within one word.",how:"While a cell is part of the current path it holds '#', which matches no letter, so the path can't step back onto it.",why:"Without marking, 'ABCB' would wrongly be found by reusing the B at (0, 1). The rules say each cell may be used once per word."},body:`Let's see marking do its job. The board:

\`\`\`text
     c=0 c=1 c=2 c=3
r=0   A   B   C   E
r=1   S   F   C   S
r=2   A   D   E   E
\`\`\`

**Word "ABCCED":** A(0,0) → B(0,1) → C(0,2) → C(1,2) → E(2,2) → D(2,1). Every step goes to a touching cell, no cell reused. \`exist\` returns **\`True\`**. ✅

**Word "ABCB":** A(0,0) → B(0,1) → C(0,2) → now we need a **B** next to (0,2). Its neighbours:

| Neighbour of (0,2) | Holds | Matches "B"? |
|---|---|---|
| down (1,2) | C | no |
| up (−1,2) | off the board | no |
| right (0,3) | E | no |
| left (0,1) | \`#\` (marked: this path used it) | no |

The only B touching that C is the one **we already used**, and it's marked \`#\`. So this path fails. No other start works either, so \`exist\` returns **\`False\`**. ✅ Correct, because spelling "ABCB" would need the B at (0,1) **twice**.

Without marking, the path would happily step back onto (0,1) and wrongly report \`True\`. 🙅

That's the first job: **marking prevents one path from reusing a cell within one word.**

\`\`\`python
board = [list("ABCE"), list("SFCS"), list("ADEE")]
print(exist(board, "ABCCED"))   # shows: True
print(exist(board, "ABCB"))     # shows: False
\`\`\`

(\`list("ABCE")\` turns the string into \`["A", "B", "C", "E"]\`.)

The second job, **unmarking**, is subtler, and it's the one people forget. Next step. 👇`,words:[],quiz:{q:'Without marking, what would `exist(board, "ABCB")` wrongly return?',options:["False","True, by stepping back onto the B already used","An error"],answer:1,why:"Nothing would stop the path from going C → back to the same B. Marking makes that used B look like '#', which can't match."}},{emoji:"🧪",title:"Worked example: board A B B, word BBA",explain:{what:"A step-by-step trace of word search for 'BBA' on the one-row board A B B.",how:"We follow the call stack and the board: the failed attempt from (0, 1) marks two cells, then unmarks both as it backs out, so the attempt from (0, 2) sees a clean board and succeeds.",why:"It sets up the key experiment: the same board shows exactly why unmarking is essential."},body:`A tiny board: one row, cells \`(0,0)=A\`, \`(0,1)=B\`, \`(0,2)=B\`. Word: **"BBA"**. It's spelled right to left: start at (0,2), step to (0,1), step to (0,0). ✅

The last line of \`exist\` tries starts in order. (0,0) holds A, not B: rejected at once. Then **(0,1)**. Remember the direction order: down, up, right, left.

| Step | Call stack (top on right) | Event | Board after |
|---|---|---|---|
| 1 | dfs(0,1,i=0) | B matches word[0]; mark | A # B |
| 2 | dfs(0,1,0), dfs(0,2,1) | down and up are off the board; right: B matches word[1]; mark | A # # |
| 3 | dfs(0,1,0), dfs(0,2,1), dfs(0,1,2) | from (0,2): down, up, right are off the board; left (0,1) is #, not A: False | A # # |
| 4 | dfs(0,1,0), dfs(0,2,1) | no direction worked: **unmark** (0,2), return False | A # B |
| 5 | dfs(0,1,0), dfs(0,0,1) | left: A is not word[1] (B): False | A # B |
| 6 | dfs(0,1,0) | no direction worked; **unmark** (0,1), return False | A B B |

Starting at (0,1) failed, and **the board is back to A B B**. 🧹

Then the scan tries **(0,2)** as a start: B ✅ → left to (0,1): B ✅ → left to (0,0): A ✅. Found! \`True\`. 🎉

\`\`\`python
print(exist([list("ABB")], "BBA"))   # shows: True
\`\`\`

Look at rows 4 and 6: those two unmarks are what leave the board clean for the next attempt. Hold that thought, because next we delete them. 😈`,words:[],quiz:{q:"After the failed attempt starting at (0,1), what does the board look like?",options:["A # #","A # B","A B B, fully restored"],answer:2,why:"Each call unmarks its own cell before returning: (0,2) at step 4 and (0,1) at step 6. So the board is back to A B B."}},{emoji:"💀",title:"Delete the unmark and watch it fail",explain:{what:"Unmarking restores a cell after its path is finished, so other paths can use it.",how:"After trying all four neighbours, put the saved letter back, whether or not the word was found. Without it, cells from failed paths stay as '#'.",why:"A failed attempt would otherwise block cells that a later, correct path needs. On the board A B B, the word 'BBA' is then wrongly reported missing."},body:`Now the experiment. Delete the line \`board[r][c] = saved\`. Everything else stays the same.

Steps 1 to 6 happen exactly as before, **except nothing is unmarked**. So after the failed attempt from (0,1), the board is left as:

\`\`\`text
A # #
\`\`\`

The scan moves on and tries (0,2) as a start. It finds \`#\`, not B. Rejected! There are no more starts. The function returns **\`False\`**, for a word that is plainly there. 😱

| | With unmark | Without unmark |
|---|---|---|
| Board after the failed start at (0,1) | A B B | A # # |
| Start at (0,2) sees | B ✅ | # ❌ |
| Answer | True ✅ | False ❌ |

**What went wrong?** A **failed** attempt permanently blocked cells that a completely **unrelated later attempt** needed. The \`#\`s were supposed to mean *"in use by the current path"*, but they stayed behind after that path was abandoned. Like a hotel that never cleans the rooms after guests check out: soon nobody new can stay. 🏨

So here are the two jobs, side by side:
- **Mark** prevents **one path** from reusing a cell.
- **Unmark** restores the board so **a different path** through the same cell can still be tried later.

The unmark *is* the backtrack step: it's literally "lifting your finger and freeing the square". It's the line people forget, and it's **the line interviewers watch for**. 👀 When you write word search in an interview, say it aloud: *"Mark, explore the four neighbours, unmark."*`,words:[],quiz:{q:"Without the unmark line, why is 'BBA' not found on A B B?",options:["The failed attempt from (0,1) left (0,1) and (0,2) marked, so the start at (0,2) sees # instead of B","The word is too long","The bounds check fails"],answer:0,why:"The failed path's marks were never cleared, so the correct path, starting at (0,2), is blocked before it begins."}},{emoji:"📈",title:"How slow can word search get?",explain:{what:"Word search's worst-case cost: about O(R × C × 4^L) for an R by C grid and a word of length L.",how:"Count R × C starts; from each, 4 directions for the first step and at most 3 after (the previous cell is marked), for L − 1 steps. The call stack is at most L deep.",why:"It's exponential in the word length, so it's honest to say so, but the cheap letter check kills most branches, which is why it's fast in practice."},body:`To describe growth, programmers use **Big-O**: a label for how work grows as the input grows, ignoring small fixed extras. The **worst case** is the slowest possible input of a given size.

Let's count for word search. Call the grid's rows **R**, its columns **C**, and the word's length **L**.

1. There are **R × C** possible starting cells.
2. From a start, the first step has up to **4** directions.
3. Every later step has up to **3** (the cell you came from is marked).
4. A word of length L takes L − 1 steps after the start.

So the worst case is about \`R × C × 4 × 3^(L − 1)\` calls, usually rounded up and written **O(R × C × 4^L)**. (\`4^L\` means 4 multiplied by itself L times.)

| L | 4^L |
|---|---|
| 3 | 64 |
| 5 | 1,024 |
| 10 | 1,048,576 |

That's **exponential** in L: each extra letter multiplies the work. But words are short, and in practice it's fast, because the letter check prunes almost every branch. On a random board, most neighbours hold the wrong letter, so most branches die after one comparison. ✂️

**Memory:** the call stack is at most about L deep, so extra memory is **O(L)**.

**What if you're not allowed to change the board?** Keep a **set** (a Python collection where asking "is this in it?" is very quick) called \`visited\`, holding the (r, c) pairs on the current path. Add the cell to it on mark, remove it on unmark. Same logic, O(L) extra memory, board untouched. 🧼`,words:["Big-O","worst case","R","C","L","exponential","set"],quiz:{q:"Why can every step after the first have at most 3 directions, not 4?",options:["The board is small","The cell you just came from is marked, so it can't be stepped on","Python only allows 3"],answer:1,why:"One neighbour is the cell you arrived from, which is marked '#' and can never match. That leaves at most 3."}},{emoji:"♛",title:"N-Queens: one queen per row",explain:{what:"N-Queens asks you to place n queens on an n by n board so no two share a row, column or diagonal.",how:"Since every row must hold exactly one queen, place them row by row: for each row, choose a column. Then only column and diagonal clashes need checking.",why:"The framing removes row conflicts by construction and shrinks the search from billions of boards to choosing one column per row."},body:`**Problem:** place **n queens** on an **n by n** chessboard so that no two attack each other. In chess, a queen attacks along its **row**, its **column**, and **both diagonals** (the slanted lines through it). For n = 4: four queens on a 4 by 4 board.

The obvious approach: try every way to put 4 queens on the 16 squares, then check. That's 1,820 boards for n = 4, and over **4 billion** for n = 8. 🐌

**The framing that changes everything:** two queens in the same row always attack each other. There are n rows and n queens. So **every row has exactly one queen**.

Therefore: place queens **row by row**. In row 0, choose a column. In row 1, choose a column. And so on.

| Before the framing | After the framing |
|---|---|
| place n queens anywhere on n × n squares | choose one column for each row |
| check rows, columns and diagonals | rows can't clash by construction |
| billions of boards for n = 8 | at most 8 × 7 × 6 × ... choices, before pruning |

"By construction" means *the way we build the answer makes the problem impossible*: we never put two queens in one row, so we never need to check rows. 🎯

So only two kinds of clash remain: **same column** and **same diagonal**. Next step: a beautiful trick that checks both instantly.`,words:["queen","diagonal"],quiz:{q:"Why can we place exactly one queen per row?",options:["Because queens can't move sideways","Because two queens in a row always clash, and there are n queens for n rows","Because the board has more rows than columns"],answer:1,why:"Any row with two queens is a clash, and n queens must fit into n rows, so each row gets exactly one. That turns the puzzle into choosing a column per row."}},{emoji:"✨",title:"The diagonal trick: r − c and r + c",explain:{what:"Every diagonal has one constant value of r − c, and every anti-diagonal one constant value of r + c.",how:"Moving down-right adds 1 to both r and c (difference unchanged); moving down-left adds 1 to r and removes 1 from c (sum unchanged). So two cells share a diagonal exactly when they share r − c or r + c.",why:"Storing used columns, r − c values and r + c values in three sets makes 'is this cell attacked?' three instant lookups instead of a board scan."},body:`Write \`r − c\` (row minus column) in every cell of a 4 by 4 board:

| r − c | c=0 | c=1 | c=2 | c=3 |
|---|---|---|---|---|
| r=0 | 0 | −1 | −2 | −3 |
| r=1 | 1 | 0 | −1 | −2 |
| r=2 | 2 | 1 | 0 | −1 |
| r=3 | 3 | 2 | 1 | 0 |

Look along any slanted line running **top-left to bottom-right**: the numbers are all the same! Why? Moving one step down-right adds 1 to r **and** 1 to c, so the difference doesn't change.

Now \`r + c\`:

| r + c | c=0 | c=1 | c=2 | c=3 |
|---|---|---|---|---|
| r=0 | 0 | 1 | 2 | 3 |
| r=1 | 1 | 2 | 3 | 4 |
| r=2 | 2 | 3 | 4 | 5 |
| r=3 | 3 | 4 | 5 | 6 |

Along every line running **top-right to bottom-left** (the **anti-diagonal**), the numbers are the same: moving down-left adds 1 to r and **subtracts** 1 from c, so the sum doesn't change. 🤯

**So:** a new cell is attacked by an earlier queen exactly when
- its **column** is already taken, or
- its **r − c** is already taken (same diagonal), or
- its **r + c** is already taken (same anti-diagonal).

Keep three sets of used values, \`cols\`, \`diag\` and \`anti\`, and checking a cell is three quick lookups. No scanning the board at all.

Example: a queen at (1, 3) has r − c = −2 and r + c = 4. Is (3, 1) safe? Its r + c = 4: **attacked**, along the anti-diagonal. Is (3, 3) diagonally safe? r − c = 0 and r + c = 6, neither taken; but its column 3 is, so it's attacked by column. ♛`,words:["anti-diagonal"],quiz:{q:"A queen sits at (2, 0). Which cell is on its anti-diagonal (same r + c)?",options:["(0, 2)","(3, 1)","(2, 3)"],answer:0,why:"(2, 0) has r + c = 2, and so does (0, 2). (3, 1) has r − c = 2, which is the same diagonal (the other direction), not the anti-diagonal."}},{emoji:"👑",title:"N-Queens: the code",explain:{what:"The N-Queens solver: one queen per row, with three sets tracking used columns, diagonals (r − c) and anti-diagonals (r + c).",how:"For each column of row r, skip it if any of its three values is in the sets. Otherwise add the values and the column (choose), solve the next row (explore), then remove them again (un-choose).",why:"Each check is three instant set lookups, and keeping the sets in step with the board means they always describe exactly the queens placed so far."},body:'```python\ndef solve_n_queens(n):\n    out, placement = [], []                 # placement[r] = column of row r\'s queen\n    cols, diag, anti = set(), set(), set()\n\n    def go(r):\n        if r == n:\n            out.append(placement[:])\n            return\n        for c in range(n):\n            if c in cols or (r - c) in diag or (r + c) in anti:\n                continue                    # attacked: prune\n            cols.add(c); diag.add(r - c); anti.add(r + c)        # choose\n            placement.append(c)\n            go(r + 1)                                            # explore\n            cols.discard(c); diag.discard(r - c); anti.discard(r + c)   # un-choose\n            placement.pop()\n\n    go(0)\n    return out\n\nprint(solve_n_queens(4))                               # [[1, 3, 0, 2], [2, 0, 3, 1]]\nprint([len(solve_n_queens(n)) for n in range(4, 9)])   # [2, 10, 4, 40, 92]\n```\n\nLine by line:\n- `placement` records, for each row so far, which column its queen is in. `[1, 3, 0, 2]` means row 0 → column 1, row 1 → column 3, and so on.\n- `cols, diag, anti = set(), set(), set()` makes three empty sets.\n- `go(r)` places a queen in row `r`. If `r == n`, every row is filled: record a copy (`placement[:]` makes a fresh copy) and return.\n- `for c in range(n):` tries each column of this row.\n- The `if` line **is the whole safety check**: `x in s` asks "is x in the set?". If any of the three values is taken, **`continue`** skips to the next column. Pruned. ✂️\n- **Choose:** **`add`** puts a value into a set: the column and both diagonal values. Then **`append`** records the column.\n- **Explore:** `go(r + 1)`, the next row.\n- **Un-choose:** **`discard`** removes a value from a set, and **`pop`** removes the last item of a list. We remove exactly what we added, so the sets always describe **only the queens currently on the board**.\n\nThe second print counts solutions for n = 4 to 8: 2, 10, 4, 40, 92. The famous 8-queens puzzle has **92** answers. 👑',words:["placement","in","continue","add","append","discard","pop"],quiz:{q:"What happens if you forget the `discard` lines in un-choose?",options:["Nothing, the sets reset automatically","It finds more solutions","Columns and diagonals from abandoned queens stay 'taken', so valid placements are wrongly rejected"],answer:2,why:"The sets would still list queens that were removed, so later branches would see clashes with ghosts. 👻 Un-choose must undo everything choose did."}},{emoji:"🔍",title:"Worked example: tracing 4-Queens",explain:{what:"A by-hand trace of the N-Queens search for n = 4, showing every rejection and back-up.",how:"Row by row we try columns 0 to 3, rejecting any whose column, r − c or r + c is taken; when a row has no safe column we back up and move the previous queen.",why:"It shows the sets cutting most branches instantly, and how backing up finds the first solution, [1, 3, 0, 2]."},body:`Columns are 0 to 3. "X" means the check rejected that column.

\`\`\`text
row 0: col 0
   row 1: col 0 X (column), col 1 X (diagonal), col 2
      row 2: cols 0,1,2,3 all X            dead end: back up
   row 1: col 3
      row 2: col 0 X, col 1
         row 3: cols 0,1,2,3 all X         dead end: back up
      row 2: cols 2,3 X                    dead end: back up
   (row 1 exhausted: back up to row 0)
row 0: col 1
   row 1: cols 0,1,2 X, col 3
      row 2: col 0
         row 3: cols 0,1 X, col 2          SOLUTION [1, 3, 0, 2]
\`\`\`

Check a few rejections by hand:

| Queens so far | Candidate | Why rejected |
|---|---|---|
| (0,0) | (1,1) | r − c = 0, same as (0,0): diagonal |
| (0,0), (1,2) | (2,1) | r + c = 3, same as (1,2): anti-diagonal |
| (0,0), (1,2) | (2,3) | r − c = −1, same as (1,2): diagonal |
| (0,1) | (1,0) | r + c = 1, same as (0,1): anti-diagonal |

At the moment of the first solution, the call stack is: \`go(0)\` (col 1), \`go(1)\` (col 3), \`go(2)\` (col 0), \`go(3)\` (col 2), and \`go(4)\` records it.

The search then **keeps going** (we want *all* solutions) and finds \`[2, 0, 3, 1]\` from row 0, col 2. In total \`go\` is called just **17** times for n = 4.

Notice how quickly row 0, col 0 was abandoned: the sets rejected most columns **before any recursion happened**. That's pruning paying off. ✂️`,words:[],quiz:{q:"With queens at (0,1) and (1,3), is (2,0) safe?",options:["No, same column as (0,1)","Yes: column 0, r − c = 2 and r + c = 2 are all unused","No, same anti-diagonal as (1,3)"],answer:1,why:"(0,1) uses column 1, r − c = −1, r + c = 1; (1,3) uses column 3, −2 and 4. (2,0) has column 0, r − c = 2, r + c = 2: no clash."}},{emoji:"🧮",title:"N-Queens: how much work?",explain:{what:"N-Queens' worst case is O(n!): at most n choices for row 0, n − 1 for row 1, and so on.",how:"Multiply the choices per row: n × (n − 1) × ... × 1 = n!. The diagonal checks prune far more, so the real number of calls is much smaller (2,057 for n = 8 versus a 40,320-leaf bound).",why:"It gives the honest two-part answer interviewers want: the worst-case bound, plus what pruning does in practice."},body:`Count the worst case. Row 0 has **n** options. Row 1 has at most **n − 1** (one column is already used). Row 2 at most **n − 2**. And so on.

So the tree has at most \`n × (n − 1) × (n − 2) × ... × 1\` leaves. That product is called **factorial**, written **n!**:

| n | n! (upper bound on leaves) |
|---|---|
| 4 | 24 |
| 6 | 720 |
| 8 | 40,320 |

So N-Queens is **O(n!)** in the worst case: work that grows like n factorial.

**In practice, it's far less.** The diagonal checks cut way more than the column rule alone. For n = 8, the code makes just **2,057** calls to \`go\`, compared with the 40,320 leaves the n! bound allows. Most branches die in the \`if\` line before they ever recurse. 🤯

**The honest statement:** *"O(n!) upper bound, much less in practice because of the diagonal pruning."*

**Memory:** the three sets, the placement list and the call stack each hold at most n things: **O(n)**, meaning it grows in step with n.

**Fun facts for tiny inputs:** for n = 1 there's **1** solution (one queen on one square). For n = 2 and n = 3 there are **0**: the board is too cramped. Interviewers like asking for those. 🧐`,words:["factorial","n!","O(n!)","O(n)"],quiz:{q:"How many solutions does N-Queens have for n = 3?",options:["0","1","3"],answer:0,why:"A 3 by 3 board is too cramped: every placement of three queens has a clash. n = 1 has one solution; n = 2 and n = 3 have none."}},{emoji:"🔢",title:"Sudoku: rows, columns and boxes",explain:{what:"Sudoku's rules become three families of sets (rows, columns, boxes), and the box number of a cell is (r // 3) * 3 + c // 3.",how:"r // 3 picks the band of three rows and c // 3 the stack of three columns; band × 3 + stack numbers the boxes 0 to 8. A digit is allowed if it isn't in the cell's row, column or box set.",why:"Checking a digit becomes three instant lookups instead of scanning 27 cells, which is what makes the search fast."},body:"**Problem:** fill a 9 by 9 grid so that every row, every column and every 3 by 3 **box** contains the digits 1 to 9 exactly once.\n\nSame backtracking recipe, but now **three families** of sets:\n- `rows[r]`: the digits already used in row r,\n- `cols[c]`: the digits already used in column c,\n- `boxes[b]`: the digits already used in box b.\n\nA digit is allowed in a cell only if it's in **none** of its three sets. Three quick lookups. ⚡\n\n**Which box is cell (r, c) in?** The formula: `(r // 3) * 3 + c // 3`.\n\n`//` is Python's \"divide and drop the remainder\": `7 // 3` is 2 (3 goes into 7 twice).\n\n- `r // 3` says which **band** of three rows the cell is in: rows 0-2 → 0, rows 3-5 → 1, rows 6-8 → 2.\n- `c // 3` says which **stack** of three columns: columns 0-2 → 0, 3-5 → 1, 6-8 → 2.\n- `band * 3 + stack` numbers the nine boxes 0 to 8, left to right, top to bottom:\n\n```text\nbox numbers:   0 | 1 | 2\n               3 | 4 | 5\n               6 | 7 | 8\n```\n\n**Try it:** cell (4, 7). `4 // 3 = 1` (middle band). `7 // 3 = 2` (right stack). `1 * 3 + 2 = 5`: the **middle-right** box. ✅\n\nAnother: cell (8, 0). `8 // 3 = 2`, `0 // 3 = 0`, `2 * 3 + 0 = 6`: bottom-left. ✅",words:["box","//"],quiz:{q:"Which box is cell (2, 5) in?",options:["Box 1","Box 2","Box 4"],answer:0,why:"2 // 3 = 0 (top band), 5 // 3 = 1 (middle stack), so 0 × 3 + 1 = 1: the top-middle box."}},{emoji:"🧩",title:"Sudoku: the code",explain:{what:"The Sudoku solver: fill the empty cells in order, trying only digits allowed by the row, column and box sets.",how:"go(k) tries digits 1 to 9 in empty cell k, skipping any already in its row, column or box set. For an allowed digit it writes it, updates the sets and recurses; if that fails it undoes everything and tries the next digit.",why:"Set lookups prune bad digits instantly, and returning False when nothing fits is what makes the previous cell change its mind."},body:`\`\`\`python
def solve_sudoku(board):                    # board: 9 lists of 9 numbers, 0 = empty
    rows = [set() for _ in range(9)]
    cols = [set() for _ in range(9)]
    boxes = [set() for _ in range(9)]
    empties = []
    for r in range(9):
        for c in range(9):
            d = board[r][c]
            if d:
                rows[r].add(d); cols[c].add(d); boxes[(r // 3) * 3 + c // 3].add(d)
            else:
                empties.append((r, c))

    def go(k):
        if k == len(empties):
            return True                     # every empty cell filled: stop everything
        r, c = empties[k]
        b = (r // 3) * 3 + c // 3
        for d in range(1, 10):
            if d in rows[r] or d in cols[c] or d in boxes[b]:
                continue                    # breaks a rule: prune
            board[r][c] = d                 # choose
            rows[r].add(d); cols[c].add(d); boxes[b].add(d)
            if go(k + 1):
                return True                 # solved: keep the digit, do not undo
            board[r][c] = 0                 # un-choose
            rows[r].discard(d); cols[c].discard(d); boxes[b].discard(d)
        return False                        # no digit fits: tell the caller to back up

    return go(0)
\`\`\`

Line by line:
- \`[set() for _ in range(9)]\` makes a list of nine empty sets (the \`_\` means "I don't need the counter's name").
- The double loop visits all 81 cells. \`if d:\` is true for any digit 1-9 and false for 0 (empty). Given digits go into their three sets; empty cells are listed in \`empties\`.
- \`go(k)\` fills empty cell number \`k\`. If \`k\` reached the end, the board is complete → \`True\`.
- For each digit 1 to 9: three set lookups. Taken anywhere? \`continue\`. ✂️
- **Choose:** write the digit and add it to the three sets.
- \`if go(k + 1): return True\`: if the rest of the board got solved, stop at once, **keeping** the digit.
- Otherwise **un-choose**: blank the cell and discard the digit from all three sets.
- If no digit fits, \`return False\`, which tells the caller to undo its own digit and try its next one. **That's the backtrack.** 🔙

On a classic puzzle with **51** empty cells, this makes about **4,200** calls and finishes instantly.`,words:[],quiz:{q:"What does `return False` at the end of `go` mean?",options:["The puzzle has no solution at all","No digit fits this cell, so the previous cell must undo its digit and try another","The board is full"],answer:1,why:"It only reports failure for the current choices. The caller then un-chooses its own digit and moves on. Only if go(0) returns False is the whole puzzle unsolvable."}},{emoji:"🚦",title:"Early return: find one vs find all",explain:{what:"An early return stops the whole search the moment one solution is found, by passing True up through every waiting call.",how:"When go(k + 1) returns True, return True at once without undoing; every caller does the same, so the solved board stays in place. For 'find all', record and keep exploring instead.",why:"When only one answer is needed, exploring further is pure waste, and undoing on the way out would erase the answer you just found."},body:"Look closely at these two lines in the Sudoku solver:\n\n```text\nif go(k + 1):\n    return True                 # solved: keep the digit, do not undo\n```\n\nThis is an **early return**: stopping the **whole** search as soon as one solution is found, by passing `True` back up.\n\nHere's how it ripples. 🌊 Say the last empty cell is filled and `go(51)` returns `True`. Then `go(50)` sees `True`, returns `True` immediately **without undoing its digit**. `go(49)` sees that, does the same. All the way up to `go(0)`. Every waiting call on the call stack returns at once, and the filled board is **left in place**.\n\n**What if you undid anyway?** If the un-choose ran even after `True`, every digit would be erased on the way out, and you'd hand back an empty board that says \"solved\". 😬\n\n**Find one vs find all:**\n\n| The question asks for... | What to do at a solution | Example |\n|---|---|---|\n| **one** solution | return `True` up the stack immediately; don't undo | Sudoku |\n| **all** solutions | record a copy, then undo and **keep exploring** | N-Queens |\n\nN-Queens always undoes, because after recording `[1, 3, 0, 2]` it must go on to find `[2, 0, 3, 1]`.\n\n**A smarter Sudoku** (worth mentioning): instead of filling empty cells in order, fill the one with the **fewest** allowed digits first. A cell with one candidate never causes a wrong guess, and a cell with zero candidates reveals a dead end **immediately**. Same algorithm (step-by-step recipe), better ordering, often far fewer calls. 🧠",words:["early return","algorithm"],quiz:{q:"A question asks for ALL N-Queens solutions. Should you return True at the first one?",options:["Yes, always return early","No: record it, undo, and keep exploring for the rest","Only if n is even"],answer:1,why:"Returning early fits 'find one' questions like Sudoku. For 'find all', stopping would miss the other solutions."}},{emoji:"⚖️",title:"Talking about pruning honestly",explain:{what:"The honest way to describe pruning: it slashes the work in practice but does not change the exponential worst case.",how:"Any search tree with branching factor b and depth d has up to b^d leaves (9^(empty cells) for Sudoku). Constraint checks cut the effective branching factor close to 1 on typical inputs, but an adversarial input can defeat them.",why:"Claiming pruning makes it fast in all cases is wrong; ignoring pruning undersells your solution. Saying both shows real understanding."},body:`Every search here is a tree. Two numbers describe it:
- the **branching factor** (b): how many choices each step offers,
- the **depth** (d): how many steps a full solution takes.

A tree like that has up to **b^d** leaves (b multiplied by itself d times). So the worst cases are:

| Puzzle | b | d | Worst case |
|---|---|---|---|
| Sudoku | 9 digits | number of empty cells | 9^(empty cells) |
| Word search | 4 (then 3) | word length L | 4^L per start |
| N-Queens | up to n | n rows | n! |

For a Sudoku with **50** empty cells, 9^50 is a number with **48 digits**. 😱 Yet real puzzles solve in milliseconds. Our classic 51-empty-cell puzzle took about **4,200** calls. Why? The constraint checks reject most digits at most cells, so the **effective** branching factor (how many choices really survive) is close to 1.

So when an interviewer asks *"does pruning change the complexity?"* (**complexity** means how the work grows as the input grows), **say both halves**:

> *"The worst case is still exponential, because an adversarial input can defeat the pruning. In practice the constraint checks cut almost every branch early, which is the difference between instant and hours."*

An **adversarial input** is one deliberately built to be as hard as possible for your code: a nearly empty board where the checks rarely reject anything early.

Then **name your prunings** (this impresses):
1. Check the **cheap rule first** (the letter mismatch).
2. Use **sets** instead of scanning the board.
3. **Order choices well** (fewest candidates first).
4. **Return early** when one answer is enough. 🎤`,words:["branching factor","depth","adversarial input","complexity"],quiz:{q:"An interviewer asks whether pruning changes your Sudoku solver's complexity. Best answer?",options:["Yes, pruning makes it O(1)","The worst case stays exponential (about 9^empty cells), but pruning cuts most branches in practice","Pruning has no effect at all"],answer:1,why:"Both halves matter: the bound is unchanged because a hard input can defeat the checks, yet on real puzzles the checks make it run in milliseconds."}},{emoji:"🪤",title:"Traps that catch everyone",body:'1. **Forgetting to unmark.** *Why it happens:* the code seems to work on the first examples you try. *Result:* a failed path permanently blocks cells, as the `A B B` board showed. *Fix:* every mark needs an unmark **after** the recursive calls.\n2. **Unmarking too early.** *Why:* you think "I\'m done with this cell" too soon. *Result:* restoring the cell before exploring the neighbours lets the path walk back onto it. *Fix:* unmark only after all four directions are tried.\n3. **Checking the letter after marking.** *Why:* the order of lines feels unimportant. *Result:* you mark and recurse on cells that were never part of the path. *Fix:* check first, mark only cells that matched.\n4. **Scanning the board for queen clashes.** *Why:* it\'s the obvious way. *Result:* it works, but costs O(n) per check instead of three set lookups. *Fix:* use `cols`, `r − c` and `r + c` sets.\n5. **Mixing up the diagonal keys.** *Why:* `r − c` and `r + c` look alike. *Fix:* check one pair of cells by hand to confirm.\n6. **Undoing after a successful Sudoku call.** *Why:* "always un-choose" became a reflex. *Result:* the solution is erased on the way out. *Fix:* return `True` immediately.\n7. **Claiming pruning makes it polynomial** (meaning: no longer exponential). *Why:* it runs fast on the examples. *Fix:* say "exponential worst case, fast in practice". 🎯',words:["polynomial"],quiz:{q:"Your word search unmarks the cell right after marking it, before exploring the neighbours. What goes wrong?",options:["Nothing","The path can walk back onto that cell, reusing it","It never finds any word"],answer:1,why:"Restoring the letter before exploring means the cell looks unused while the path is still on it, so a neighbour can step straight back."}},{emoji:"🎤",title:"How this shows up in interviews",body:`**Name the template in your first sentence:**
- Word search: *"This is backtracking on a grid: mark the cell, explore four neighbours, unmark."*
- N-Queens: *"One queen per row, so I choose a column per row and track columns and both diagonals in sets, which makes each check instant."*
- Sudoku: *"Row, column and box sets; I return True as soon as the board is full."*

**Write the constraint checks before the recursion**, so the recursive part stays short and readable. Say "mark" and "unmark" out loud as you write them.

**Give the complexity with its base**, then what pruning cuts: *"O(R × C × 4^L)"*, *"O(n!)"*, *"9 to the number of empty cells, but the set checks cut most branches."*

**Follow-ups to expect:**
- *"What if you can't modify the board?"* → a \`visited\` set.
- *"Why do you need to unmark?"* → another path may need the cell; give the \`A B B\` example.
- *"Does pruning change the complexity?"* → not the worst case.
- *"How would you speed up Sudoku?"* → fewest-candidates-first.
- *"What about searching for many words at once?"* → put the words in a **trie** (a letter-by-letter tree of words that share beginnings) and walk the board once.

**Test cases to mention:** a word longer than the number of cells (impossible), a word that needs a cell twice, N-Queens with n = 1, 2 and 3 (1, 0 and 0 solutions), and an already-full Sudoku (\`go(0)\` returns \`True\` straight away). 💪`,words:["trie"],quiz:{q:"An interviewer asks why you unmark in word search. What's the strongest answer?",options:[`"It's good practice."`,'"A different path may need that cell later: on board A B B, the word BBA is missed without it."','"Python requires it."'],answer:1,why:"It states the purpose and backs it with a concrete failing example, which is exactly what interviewers listen for."}},{emoji:"🏁",title:"Recap: constraints and pruning",body:`- 🔤 **Grid backtracking** is **mark → explore neighbours → unmark**. Marking stops one path reusing a cell; **unmarking frees it for other paths**. The unmark is the backtrack step people forget.
- ✂️ **Check bounds and the letter first**: an instant rejection is the cheapest pruning. Word search is about O(R × C × 4^L), fast in practice.
- ♛ **N-Queens:** one queen per row (row clashes impossible by construction). Columns, **r − c** (diagonal) and **r + c** (anti-diagonal) in sets make each check three instant lookups.
- 🔁 **Add to the sets on choose, remove on un-choose**, so they always describe the current board.
- 🔢 **Sudoku:** row, column and box sets, with box number \`(r // 3) * 3 + c // 3\`.
- 🏁 **"Find one"** returns \`True\` up the stack immediately (don't undo); **"find all"** records and keeps exploring.
- ⚖️ **Worst cases stay exponential** (9^(empty cells), O(n!)); pruning makes them fast in practice. **Say both.**

Next up: the **✅ Check**. You'll explain these in your own words. You've got this! 🎉`,words:[],quiz:{q:"Which pair correctly matches diagonal direction to its constant value?",options:["Top-left to bottom-right: r + c. Top-right to bottom-left: r − c","Top-left to bottom-right: r − c. Top-right to bottom-left: r + c","Both use r × c"],answer:1,why:"Moving down-right adds 1 to both, keeping r − c fixed; moving down-left keeps r + c fixed."}}],glossary:[{term:"grid",meaning:"A table of rows and columns, like a crossword or chessboard. In Python, stored as a list of lists."},{term:"cell",meaning:"One square of a grid, identified by its row and column."},{term:"backtracking",meaning:"Building a solution one choice at a time and undoing a choice when it leads nowhere."},{term:"pruning",meaning:"Abandoning a branch of the search as soon as it cannot lead to a valid answer."},{term:"code",meaning:"Instructions written in a programming language for a computer to carry out."},{term:"programming language",meaning:"A set of words and rules for writing instructions a computer can follow. Python is one."},{term:"Python",meaning:"The programming language used in this course. It reads almost like English."},{term:"list",meaning:'A row of items kept in order, written with square brackets, like ["A", "B"].'},{term:"index",meaning:"An item's position number in a list, counting from 0."},{term:"list of lists",meaning:"A list whose items are themselves lists. A grid is a list of rows, so board[r][c] is row r, column c."},{term:"comment",meaning:"A note for humans inside code. In Python it starts with #, and the computer ignores it."},{term:"print",meaning:"A Python instruction that shows something on the screen."},{term:"string",meaning:'How code stores text, written in quotes, like "ABB".'},{term:"len",meaning:'A Python tool that gives how many items are in a list: len(["A", "B"]) is 2.'},{term:"neighbour",meaning:"One of the four cells directly up, down, left or right of a cell."},{term:"bounds check",meaning:"Making sure a cell is inside the grid before using it: 0 <= r < rows and 0 <= c < cols."},{term:"function",meaning:"A named, reusable recipe of instructions, created with def and used by writing its name with brackets."},{term:"def",meaning:"The Python word that starts creating a function: def name(inputs):"},{term:"return",meaning:"Inside a function, hands a result back and stops the function."},{term:"True",meaning:`Python's word for "yes".`},{term:"False",meaning:`Python's word for "no".`},{term:"boolean",meaning:"A yes/no value: True or False."},{term:"if",meaning:"A Python word that runs the indented lines below it only when a test is true."},{term:"==",meaning:`Python's "is equal to?" test.`},{term:"!=",meaning:`Python's "is not equal to?" test: 3 != 4 is True.`},{term:"and",meaning:"Combines two tests; the result is True only if both are true."},{term:"or",meaning:"Combines two tests; the result is True if at least one is true."},{term:"not",meaning:"Flips a yes/no value: not True is False."},{term:"for loop",meaning:"A loop that runs its indented lines once for each item, like for c in range(4):"},{term:"range",meaning:"A Python tool that gives whole numbers from a start up to, but not including, an end: range(1, 4) gives 1, 2, 3."},{term:"loop",meaning:"Code that repeats the same instructions over and over."},{term:"any",meaning:"A Python tool that returns True if at least one item is true, and stops checking at the first true one."},{term:"tuple",meaning:"Like a list, but written with round brackets and fixed once made, such as the pair (1, 0)."},{term:"recursion",meaning:"When a function solves a problem by calling itself on a smaller version of it."},{term:"recursive call",meaning:"A function calling itself. The caller pauses until that call returns."},{term:"call stack",meaning:"Python's pile of calls that have started but not finished: newest on top, and the top one finishes first."},{term:"state",meaning:"The current contents of what a program is tracking, such as the board right now."},{term:"decision tree",meaning:"A drawing of every possible sequence of choices, where each branch is one option."},{term:"branch",meaning:"One option in a decision tree: a line leading down to the choices that follow it."},{term:"depth-first",meaning:"Exploring by going all the way down one branch before backing up to try the next."},{term:"mark",meaning:"Temporarily change a cell (for example to '#') so the current path cannot use it again."},{term:"unmark",meaning:"Restore a marked cell to its original value once its path is finished, so other paths can use it."},{term:"constraint",meaning:'A rule a solution must obey, such as "no two queens in one column".'},{term:"depth-first search",meaning:"A search that follows one path as far as it can before backing up; the dfs in word search."},{term:"base case",meaning:"The stopping rule of a recursive function: the situation where it returns without calling itself again."},{term:"Big-O",meaning:"A way of describing how work grows as the input grows, ignoring small fixed extras, written like O(n!)."},{term:"worst case",meaning:"The slowest possible input of a given size, used to state an upper limit on the work."},{term:"R",meaning:"In word search, the number of rows in the grid."},{term:"C",meaning:"In word search, the number of columns in the grid."},{term:"L",meaning:"In word search, the length of the word (how many letters)."},{term:"exponential",meaning:"Growth where each extra step multiplies the work, like 4^L. It becomes enormous very quickly."},{term:"set",meaning:'A Python collection that keeps one copy of each item, where asking "is x in it?" is very quick.'},{term:"queen",meaning:"A chess piece that attacks every square along its row, its column and both diagonals."},{term:"diagonal",meaning:"A slanted line on a board running top-left to bottom-right. Every cell on one has the same r − c."},{term:"anti-diagonal",meaning:"A slanted line running top-right to bottom-left. Every cell on one has the same r + c."},{term:"placement",meaning:"In N-Queens, the list giving each row's queen column: [1, 3, 0, 2] means row 0's queen is in column 1."},{term:"in",meaning:`Python's "is this inside?" test: 3 in {1, 3} is True. Very quick for sets.`},{term:"continue",meaning:"Inside a loop, skips the rest of this round and moves on to the next item."},{term:"add",meaning:"Put a value into a set: cols.add(2)."},{term:"append",meaning:"Add an item to the end of a list."},{term:"discard",meaning:"Remove a value from a set (no complaint if it is not there): cols.discard(2)."},{term:"pop",meaning:"Remove the last item from a list."},{term:"factorial",meaning:"Multiplying a number by every whole number below it down to 1: 4 factorial is 24."},{term:"n!",meaning:"How factorial is written: n × (n − 1) × ... × 1. 8! is 40,320."},{term:"O(n!)",meaning:"Work that grows like n factorial: the worst case for N-Queens."},{term:"O(n)",meaning:"An amount that grows in step with n: twice as big when n doubles."},{term:"box",meaning:"In Sudoku, one of the nine 3 by 3 squares, numbered 0 to 8 left to right, top to bottom."},{term:"//",meaning:`Python's "divide and drop the remainder": 7 // 3 is 2.`},{term:"early return",meaning:"Stopping the whole search as soon as one solution is found, by passing True back up through every waiting call."},{term:"algorithm",meaning:"A step-by-step recipe for solving a problem."},{term:"branching factor",meaning:"How many choices each step of a search offers, often written b."},{term:"depth",meaning:"How many steps (choices) a full solution takes, often written d."},{term:"complexity",meaning:"How the work (or memory) a solution needs grows as the input grows, described with Big-O."},{term:"adversarial input",meaning:"An input deliberately built to be as hard as possible for a particular piece of code."},{term:"polynomial",meaning:"Growth like n, n × n or n × n × n, which stays manageable, unlike exponential growth."},{term:"trie",meaning:"A tree of letters where words sharing a beginning share a path, used to search for many words at once."}]};export{e as default};
