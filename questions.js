const PATTERNS = [
  { id: 1,  name: "Arrays",               icon: "📦", template: "for i in range(len(arr)): ..." },
  { id: 2,  name: "Lists & Matrices",     icon: "🔢", template: "matrix = [[...]] / [x for x in lst if ...]" },
  { id: 3,  name: "Dicts / Hash Maps",    icon: "🗺️", template: "freq = {}; freq[x] = freq.get(x, 0) + 1" },
  { id: 4,  name: "Two Pointers",         icon: "👆", template: "l, r = 0, len(arr)-1; while l < r: ..." },
  { id: 5,  name: "Sliding Window",       icon: "🪟", template: "l = 0; for r in range(len(s)): ..." },
  { id: 6,  name: "Binary Search",        icon: "🔍", template: "lo, hi = 0, len(arr)-1; while lo <= hi: mid = (lo+hi)//2" },
  { id: 7,  name: "Linked Lists",         icon: "🔗", template: "class Node: def __init__(self, val): self.val=val; self.next=None" },
  { id: 8,  name: "Stacks & Queues",      icon: "🥞", template: "stack = []; stack.append(x); stack.pop()" },
  { id: 9,  name: "Trees & Graphs",       icon: "🌳", template: "def dfs(node): if not node: return; dfs(node.left); dfs(node.right)" },
  { id: 10, name: "Dynamic Programming",  icon: "💎", template: "dp = [0]*(n+1); dp[0]=base; for i in range(1,n+1): dp[i]=..." },
  { id: 11, name: "Recursion & Backtracking", icon: "🔄", template: "def backtrack(path, choices): if done: result.append(path[:]); ..." },
  { id: 12, name: "Heaps & Priority Queues", icon: "⛰️", template: "import heapq; heapq.heappush(h, x); heapq.heappop(h)" },
];

// ─── HELPER: run user code + test harness ───────────────────────────────────
// Each question has:
//   setup    — code that defines helper classes / data (runs before user code)
//   testCode — code run after user code to produce output (calls the function)
//   solution — reference implementation
//   checks   — array of {call, expected} for the submit comparator

const QUESTIONS = [

  // ═══════════════════════════════════════════════════════════
  // PATTERN 1 — Arrays
  // ═══════════════════════════════════════════════════════════
  {
    id: 1, pattern: 1, difficulty: "Easy",
    title: "Reverse an Array In-Place",
    description: `Write a function <code>reverse_array(arr)</code> that reverses a list <strong>in-place</strong> (without using slicing or reversed()) and returns it.\n\nExample: <code>[1,2,3,4,5]</code> → <code>[5,4,3,2,1]</code>`,
    hint: "Use two pointers at index 0 and len-1, swap and move inward.",
    setup: ``,
    testCode: `print(reverse_array([1, 2, 3, 4, 5]))\nprint(reverse_array([10, 20]))\nprint(reverse_array([42]))`,
    solution: `def reverse_array(arr):
    l, r = 0, len(arr) - 1
    while l < r:
        arr[l], arr[r] = arr[r], arr[l]
        l += 1
        r -= 1
    return arr

print(reverse_array([1, 2, 3, 4, 5]))
print(reverse_array([10, 20]))
print(reverse_array([42]))`,
    checks: [
      { call: `reverse_array([1,2,3,4,5])`, expected: `[5, 4, 3, 2, 1]` },
      { call: `reverse_array([10,20])`,      expected: `[20, 10]` },
    ]
  },
  {
    id: 2, pattern: 1, difficulty: "Easy",
    title: "Find Maximum Subarray Sum (Kadane's)",
    description: `Write a function <code>max_subarray(nums)</code> that returns the <strong>maximum sum</strong> of any contiguous subarray.\n\nExample: <code>[-2,1,-3,4,-1,2,1,-5,4]</code> → <code>6</code> (subarray [4,-1,2,1])`,
    hint: "Track current_sum and max_sum. Reset current_sum to 0 when it goes negative.",
    setup: ``,
    testCode: `print(max_subarray([-2,1,-3,4,-1,2,1,-5,4]))\nprint(max_subarray([1]))\nprint(max_subarray([-1,-2,-3]))`,
    solution: `def max_subarray(nums):
    max_sum = curr = nums[0]
    for n in nums[1:]:
        curr = max(n, curr + n)
        max_sum = max(max_sum, curr)
    return max_sum

print(max_subarray([-2,1,-3,4,-1,2,1,-5,4]))
print(max_subarray([1]))
print(max_subarray([-1,-2,-3]))`,
    checks: [
      { call: `max_subarray([-2,1,-3,4,-1,2,1,-5,4])`, expected: `6` },
      { call: `max_subarray([-1,-2,-3])`,               expected: `-1` },
    ]
  },
  {
    id: 3, pattern: 1, difficulty: "Medium",
    title: "Product of Array Except Self",
    description: `Write a function <code>product_except_self(nums)</code> that returns an array where each element is the <strong>product of all other elements</strong>.\n\nDo NOT use division. O(n) time.\n\nExample: <code>[1,2,3,4]</code> → <code>[24,12,8,6]</code>`,
    hint: "Use a prefix pass (left products) and a suffix pass (right products). Multiply both.",
    setup: ``,
    testCode: `print(product_except_self([1,2,3,4]))\nprint(product_except_self([-1,1,0,-3,3]))`,
    solution: `def product_except_self(nums):
    n = len(nums)
    res = [1] * n
    prefix = 1
    for i in range(n):
        res[i] = prefix
        prefix *= nums[i]
    suffix = 1
    for i in range(n-1, -1, -1):
        res[i] *= suffix
        suffix *= nums[i]
    return res

print(product_except_self([1,2,3,4]))
print(product_except_self([-1,1,0,-3,3]))`,
    checks: [
      { call: `product_except_self([1,2,3,4])`,    expected: `[24, 12, 8, 6]` },
      { call: `product_except_self([2,3])`,          expected: `[3, 2]` },
    ]
  },
  {
    id: 4, pattern: 1, difficulty: "Medium",
    title: "Rotate Array by K Steps",
    description: `Write a function <code>rotate(nums, k)</code> that rotates an array to the <strong>right by k steps</strong> in-place.\n\nExample: <code>nums=[1,2,3,4,5,6,7], k=3</code> → <code>[5,6,7,1,2,3,4]</code>`,
    hint: "Reverse the whole array, then reverse first k, then reverse the rest.",
    setup: ``,
    testCode: `a=[1,2,3,4,5,6,7]; rotate(a,3); print(a)\nb=[1,2]; rotate(b,3); print(b)`,
    solution: `def rotate(nums, k):
    n = len(nums)
    k %= n
    def rev(l, r):
        while l < r:
            nums[l], nums[r] = nums[r], nums[l]
            l += 1; r -= 1
    rev(0, n-1); rev(0, k-1); rev(k, n-1)

a=[1,2,3,4,5,6,7]; rotate(a,3); print(a)
b=[1,2]; rotate(b,3); print(b)`,
    checks: [
      { call: `(lambda a: (rotate(a,3), a)[-1])([1,2,3,4,5,6,7])`, expected: `[5, 6, 7, 1, 2, 3, 4]` },
    ]
  },
  {
    id: 5, pattern: 1, difficulty: "Hard",
    title: "Trapping Rain Water",
    description: `Write a function <code>trap(height)</code> that computes how much water can be <strong>trapped after raining</strong> given an elevation map.\n\nExample: <code>[0,1,0,2,1,0,1,3,2,1,2,1]</code> → <code>6</code>`,
    hint: "Use two pointers. Track left_max and right_max. Add water = min(left_max,right_max) - height[i] at each step.",
    setup: ``,
    testCode: `print(trap([0,1,0,2,1,0,1,3,2,1,2,1]))\nprint(trap([4,2,0,3,2,5]))`,
    solution: `def trap(height):
    l, r = 0, len(height) - 1
    left_max = right_max = water = 0
    while l < r:
        if height[l] < height[r]:
            if height[l] >= left_max: left_max = height[l]
            else: water += left_max - height[l]
            l += 1
        else:
            if height[r] >= right_max: right_max = height[r]
            else: water += right_max - height[r]
            r -= 1
    return water

print(trap([0,1,0,2,1,0,1,3,2,1,2,1]))
print(trap([4,2,0,3,2,5]))`,
    checks: [
      { call: `trap([0,1,0,2,1,0,1,3,2,1,2,1])`, expected: `6` },
      { call: `trap([4,2,0,3,2,5])`,               expected: `9` },
    ]
  },

  // ═══════════════════════════════════════════════════════════
  // PATTERN 2 — Lists & Matrices
  // ═══════════════════════════════════════════════════════════
  {
    id: 6, pattern: 2, difficulty: "Easy",
    title: "Transpose a Matrix",
    description: `Write a function <code>transpose(matrix)</code> that returns the <strong>transpose</strong> of an m×n matrix.\n\nExample: <code>[[1,2,3],[4,5,6]]</code> → <code>[[1,4],[2,5],[3,6]]</code>`,
    hint: "Use zip(*matrix) to transpose, then convert each row to a list.",
    setup: ``,
    testCode: `print(transpose([[1,2,3],[4,5,6]]))\nprint(transpose([[1,2],[3,4]]))`,
    solution: `def transpose(matrix):
    return [list(row) for row in zip(*matrix)]

print(transpose([[1,2,3],[4,5,6]]))
print(transpose([[1,2],[3,4]]))`,
    checks: [
      { call: `transpose([[1,2,3],[4,5,6]])`, expected: `[[1, 4], [2, 5], [3, 6]]` },
      { call: `transpose([[1,2],[3,4]])`,      expected: `[[1, 3], [2, 4]]` },
    ]
  },
  {
    id: 7, pattern: 2, difficulty: "Easy",
    title: "Flatten a Nested List",
    description: `Write a function <code>flatten(lst)</code> that flattens a <strong>one-level-deep</strong> nested list.\n\nExample: <code>[[1,2],[3,[4]],5]</code> → <code>[1,2,3,[4],5]</code>`,
    hint: "Use a list comprehension: [item for sub in lst for item in (sub if isinstance(sub, list) else [sub])]",
    setup: ``,
    testCode: `print(flatten([[1,2],[3,4],[5]]))\nprint(flatten([[1],[2,3],4]))`,
    solution: `def flatten(lst):
    result = []
    for item in lst:
        if isinstance(item, list):
            result.extend(item)
        else:
            result.append(item)
    return result

print(flatten([[1,2],[3,4],[5]]))
print(flatten([[1],[2,3],4]))`,
    checks: [
      { call: `flatten([[1,2],[3,4],[5]])`, expected: `[1, 2, 3, 4, 5]` },
      { call: `flatten([[1],[2,3],4])`,      expected: `[1, 2, 3, 4]` },
    ]
  },
  {
    id: 8, pattern: 2, difficulty: "Medium",
    title: "Rotate Matrix 90 Degrees Clockwise",
    description: `Write a function <code>rotate_matrix(matrix)</code> that rotates an n×n matrix <strong>90 degrees clockwise in-place</strong>.\n\nExample: <code>[[1,2,3],[4,5,6],[7,8,9]]</code> → <code>[[7,4,1],[8,5,2],[9,6,3]]</code>`,
    hint: "Transpose first, then reverse each row.",
    setup: ``,
    testCode: `m=[[1,2,3],[4,5,6],[7,8,9]]; rotate_matrix(m); print(m)\nm2=[[1,2],[3,4]]; rotate_matrix(m2); print(m2)`,
    solution: `def rotate_matrix(matrix):
    n = len(matrix)
    # Transpose
    for i in range(n):
        for j in range(i+1, n):
            matrix[i][j], matrix[j][i] = matrix[j][i], matrix[i][j]
    # Reverse each row
    for row in matrix:
        row.reverse()

m=[[1,2,3],[4,5,6],[7,8,9]]; rotate_matrix(m); print(m)
m2=[[1,2],[3,4]]; rotate_matrix(m2); print(m2)`,
    checks: [
      { call: `(lambda m: (rotate_matrix(m), m)[-1])([[1,2,3],[4,5,6],[7,8,9]])`, expected: `[[7, 4, 1], [8, 5, 2], [9, 6, 3]]` },
    ]
  },
  {
    id: 9, pattern: 2, difficulty: "Medium",
    title: "Spiral Order Traversal",
    description: `Write a function <code>spiral_order(matrix)</code> that returns all elements of an m×n matrix in <strong>spiral order</strong>.\n\nExample: <code>[[1,2,3],[4,5,6],[7,8,9]]</code> → <code>[1,2,3,6,9,8,7,4,5]</code>`,
    hint: "Maintain top, bottom, left, right boundaries. Peel off one layer at a time.",
    setup: ``,
    testCode: `print(spiral_order([[1,2,3],[4,5,6],[7,8,9]]))\nprint(spiral_order([[1,2,3,4],[5,6,7,8],[9,10,11,12]]))`,
    solution: `def spiral_order(matrix):
    res = []
    top, bottom, left, right = 0, len(matrix)-1, 0, len(matrix[0])-1
    while top <= bottom and left <= right:
        for c in range(left, right+1): res.append(matrix[top][c])
        top += 1
        for r in range(top, bottom+1): res.append(matrix[r][right])
        right -= 1
        if top <= bottom:
            for c in range(right, left-1, -1): res.append(matrix[bottom][c])
            bottom -= 1
        if left <= right:
            for r in range(bottom, top-1, -1): res.append(matrix[r][left])
            left += 1
    return res

print(spiral_order([[1,2,3],[4,5,6],[7,8,9]]))
print(spiral_order([[1,2,3,4],[5,6,7,8],[9,10,11,12]]))`,
    checks: [
      { call: `spiral_order([[1,2,3],[4,5,6],[7,8,9]])`, expected: `[1, 2, 3, 6, 9, 8, 7, 4, 5]` },
    ]
  },
  {
    id: 10, pattern: 2, difficulty: "Hard",
    title: "Search in a 2D Matrix II",
    description: `Write a function <code>search_matrix(matrix, target)</code>. The matrix has integers <strong>sorted ascending in each row and each column</strong>. Return <code>True</code> if target exists.\n\nExample: target=5 in <code>[[1,4,7],[2,5,8],[3,6,9]]</code> → <code>True</code>`,
    hint: "Start at top-right. If too big, move left. If too small, move down. O(m+n).",
    setup: ``,
    testCode: `m=[[1,4,7,11],[2,5,8,12],[3,6,9,16],[10,13,14,17]]\nprint(search_matrix(m, 5))\nprint(search_matrix(m, 20))`,
    solution: `def search_matrix(matrix, target):
    r, c = 0, len(matrix[0]) - 1
    while r < len(matrix) and c >= 0:
        if matrix[r][c] == target: return True
        elif matrix[r][c] > target: c -= 1
        else: r += 1
    return False

m=[[1,4,7,11],[2,5,8,12],[3,6,9,16],[10,13,14,17]]
print(search_matrix(m, 5))
print(search_matrix(m, 20))`,
    checks: [
      { call: `search_matrix([[1,4,7],[2,5,8],[3,6,9]], 5)`,  expected: `True` },
      { call: `search_matrix([[1,4,7],[2,5,8],[3,6,9]], 10)`, expected: `False` },
    ]
  },

  // ═══════════════════════════════════════════════════════════
  // PATTERN 3 — Dicts / Hash Maps
  // ═══════════════════════════════════════════════════════════
  {
    id: 11, pattern: 3, difficulty: "Easy",
    title: "Two Sum",
    description: `Write a function <code>two_sum(nums, target)</code> that returns the <strong>indices</strong> of the two numbers that add up to target.\n\nExample: <code>nums=[2,7,11,15], target=9</code> → <code>[0,1]</code>`,
    hint: "Store seen numbers in a dict mapping value → index. Check if complement exists.",
    setup: ``,
    testCode: `print(two_sum([2,7,11,15], 9))\nprint(two_sum([3,2,4], 6))\nprint(two_sum([3,3], 6))`,
    solution: `def two_sum(nums, target):
    seen = {}
    for i, n in enumerate(nums):
        comp = target - n
        if comp in seen:
            return [seen[comp], i]
        seen[n] = i
    return []

print(two_sum([2,7,11,15], 9))
print(two_sum([3,2,4], 6))
print(two_sum([3,3], 6))`,
    checks: [
      { call: `two_sum([2,7,11,15], 9)`, expected: `[0, 1]` },
      { call: `two_sum([3,2,4], 6)`,     expected: `[1, 2]` },
    ]
  },
  {
    id: 12, pattern: 3, difficulty: "Easy",
    title: "Valid Anagram",
    description: `Write a function <code>is_anagram(s, t)</code> that returns <code>True</code> if <code>t</code> is an anagram of <code>s</code>.\n\nExample: <code>s="anagram", t="nagaram"</code> → <code>True</code>`,
    hint: "Count character frequencies in both strings using a dict, then compare.",
    setup: ``,
    testCode: `print(is_anagram("anagram","nagaram"))\nprint(is_anagram("rat","car"))\nprint(is_anagram("ab","a"))`,
    solution: `def is_anagram(s, t):
    if len(s) != len(t): return False
    count = {}
    for c in s: count[c] = count.get(c,0) + 1
    for c in t:
        if c not in count or count[c] == 0: return False
        count[c] -= 1
    return True

print(is_anagram("anagram","nagaram"))
print(is_anagram("rat","car"))
print(is_anagram("ab","a"))`,
    checks: [
      { call: `is_anagram("anagram","nagaram")`, expected: `True` },
      { call: `is_anagram("rat","car")`,          expected: `False` },
    ]
  },
  {
    id: 13, pattern: 3, difficulty: "Medium",
    title: "Group Anagrams",
    description: `Write a function <code>group_anagrams(strs)</code> that groups a list of strings into <strong>anagram groups</strong>.\n\nExample: <code>["eat","tea","tan","ate","nat","bat"]</code> → <code>[["eat","tea","ate"],["tan","nat"],["bat"]]</code>`,
    hint: "Use sorted(word) as the dict key. All anagrams will share the same sorted key.",
    setup: ``,
    testCode: `res = group_anagrams(["eat","tea","tan","ate","nat","bat"])\nfor g in sorted(res, key=len, reverse=True): print(sorted(g))`,
    solution: `def group_anagrams(strs):
    groups = {}
    for s in strs:
        key = tuple(sorted(s))
        groups.setdefault(key, []).append(s)
    return list(groups.values())

res = group_anagrams(["eat","tea","tan","ate","nat","bat"])
for g in sorted(res, key=len, reverse=True): print(sorted(g))`,
    checks: [
      { call: `len(group_anagrams(["eat","tea","tan","ate","nat","bat"]))`, expected: `3` },
    ]
  },
  {
    id: 14, pattern: 3, difficulty: "Medium",
    title: "Longest Consecutive Sequence",
    description: `Write a function <code>longest_consecutive(nums)</code> that returns the length of the <strong>longest consecutive elements sequence</strong> in O(n).\n\nExample: <code>[100,4,200,1,3,2]</code> → <code>4</code> (sequence 1,2,3,4)`,
    hint: "Put all nums in a set. Only start counting from n where n-1 is NOT in set.",
    setup: ``,
    testCode: `print(longest_consecutive([100,4,200,1,3,2]))\nprint(longest_consecutive([0,3,7,2,5,8,4,6,0,1]))`,
    solution: `def longest_consecutive(nums):
    s = set(nums)
    best = 0
    for n in s:
        if n - 1 not in s:
            cur = n; length = 1
            while cur + 1 in s:
                cur += 1; length += 1
            best = max(best, length)
    return best

print(longest_consecutive([100,4,200,1,3,2]))
print(longest_consecutive([0,3,7,2,5,8,4,6,0,1]))`,
    checks: [
      { call: `longest_consecutive([100,4,200,1,3,2])`,    expected: `4` },
      { call: `longest_consecutive([0,3,7,2,5,8,4,6,0,1])`, expected: `9` },
    ]
  },
  {
    id: 15, pattern: 3, difficulty: "Hard",
    title: "LRU Cache",
    description: `Implement an <code>LRUCache</code> class with capacity <code>k</code> supporting <code>get(key)</code> and <code>put(key, value)</code> — both in <strong>O(1)</strong>.\n\nEvict the least recently used item when capacity is exceeded.`,
    hint: "Use an OrderedDict. Move to end on access. Popitem(last=False) evicts LRU.",
    setup: ``,
    testCode: `from collections import OrderedDict\ncache = LRUCache(2)\ncache.put(1,1); cache.put(2,2)\nprint(cache.get(1))  # 1\ncache.put(3,3)       # evicts key 2\nprint(cache.get(2))  # -1\ncache.put(4,4)       # evicts key 1\nprint(cache.get(1))  # -1\nprint(cache.get(3))  # 3\nprint(cache.get(4))  # 4`,
    solution: `from collections import OrderedDict

class LRUCache:
    def __init__(self, capacity):
        self.cap = capacity
        self.cache = OrderedDict()

    def get(self, key):
        if key not in self.cache: return -1
        self.cache.move_to_end(key)
        return self.cache[key]

    def put(self, key, value):
        if key in self.cache: self.cache.move_to_end(key)
        self.cache[key] = value
        if len(self.cache) > self.cap:
            self.cache.popitem(last=False)

cache = LRUCache(2)
cache.put(1,1); cache.put(2,2)
print(cache.get(1))
cache.put(3,3)
print(cache.get(2))
cache.put(4,4)
print(cache.get(1))
print(cache.get(3))
print(cache.get(4))`,
    checks: []
  },

  // ═══════════════════════════════════════════════════════════
  // PATTERN 4 — Two Pointers
  // ═══════════════════════════════════════════════════════════
  {
    id: 16, pattern: 4, difficulty: "Easy",
    title: "Valid Palindrome",
    description: `Write a function <code>is_palindrome(s)</code> that returns <code>True</code> if the string (considering only <strong>alphanumeric characters, ignoring case</strong>) is a palindrome.\n\nExample: <code>"A man, a plan, a canal: Panama"</code> → <code>True</code>`,
    hint: "Use two pointers. Skip non-alphanumeric characters. Compare lowercased chars.",
    setup: ``,
    testCode: `print(is_palindrome("A man, a plan, a canal: Panama"))\nprint(is_palindrome("race a car"))\nprint(is_palindrome(" "))`,
    solution: `def is_palindrome(s):
    l, r = 0, len(s) - 1
    while l < r:
        while l < r and not s[l].isalnum(): l += 1
        while l < r and not s[r].isalnum(): r -= 1
        if s[l].lower() != s[r].lower(): return False
        l += 1; r -= 1
    return True

print(is_palindrome("A man, a plan, a canal: Panama"))
print(is_palindrome("race a car"))
print(is_palindrome(" "))`,
    checks: [
      { call: `is_palindrome("A man, a plan, a canal: Panama")`, expected: `True` },
      { call: `is_palindrome("race a car")`,                     expected: `False` },
    ]
  },
  {
    id: 17, pattern: 4, difficulty: "Easy",
    title: "Move Zeroes to End",
    description: `Write a function <code>move_zeroes(nums)</code> that moves all <strong>zeros to the end</strong> while maintaining the relative order of non-zero elements. Modify in-place.\n\nExample: <code>[0,1,0,3,12]</code> → <code>[1,3,12,0,0]</code>`,
    hint: "Use a write pointer. Iterate, write non-zeros, then fill the rest with zeros.",
    setup: ``,
    testCode: `a=[0,1,0,3,12]; move_zeroes(a); print(a)\nb=[0]; move_zeroes(b); print(b)`,
    solution: `def move_zeroes(nums):
    write = 0
    for n in nums:
        if n != 0:
            nums[write] = n
            write += 1
    while write < len(nums):
        nums[write] = 0
        write += 1

a=[0,1,0,3,12]; move_zeroes(a); print(a)
b=[0]; move_zeroes(b); print(b)`,
    checks: [
      { call: `(lambda a: (move_zeroes(a), a)[-1])([0,1,0,3,12])`, expected: `[1, 3, 12, 0, 0]` },
    ]
  },
  {
    id: 18, pattern: 4, difficulty: "Medium",
    title: "3Sum",
    description: `Write a function <code>three_sum(nums)</code> that returns all unique triplets that sum to zero.\n\nExample: <code>[-1,0,1,2,-1,-4]</code> → <code>[[-1,-1,2],[-1,0,1]]</code>`,
    hint: "Sort first. Fix one element, use two-pointer for the rest. Skip duplicates carefully.",
    setup: ``,
    testCode: `print(sorted(three_sum([-1,0,1,2,-1,-4])))\nprint(three_sum([0,1,1]))\nprint(three_sum([0,0,0]))`,
    solution: `def three_sum(nums):
    nums.sort(); res = []
    for i, n in enumerate(nums):
        if i > 0 and n == nums[i-1]: continue
        l, r = i+1, len(nums)-1
        while l < r:
            s = n + nums[l] + nums[r]
            if s < 0: l += 1
            elif s > 0: r -= 1
            else:
                res.append([n, nums[l], nums[r]])
                l += 1
                while l < r and nums[l] == nums[l-1]: l += 1
    return res

print(sorted(three_sum([-1,0,1,2,-1,-4])))
print(three_sum([0,1,1]))
print(three_sum([0,0,0]))`,
    checks: [
      { call: `sorted(three_sum([-1,0,1,2,-1,-4]))`, expected: `[[-1, -1, 2], [-1, 0, 1]]` },
      { call: `three_sum([0,0,0])`,                   expected: `[[0, 0, 0]]` },
    ]
  },
  {
    id: 19, pattern: 4, difficulty: "Medium",
    title: "Container With Most Water",
    description: `Write a function <code>max_water(height)</code> that finds the two lines that form a container holding the <strong>most water</strong>.\n\nExample: <code>[1,8,6,2,5,4,8,3,7]</code> → <code>49</code>`,
    hint: "Two pointers. Move the pointer pointing to the shorter line inward.",
    setup: ``,
    testCode: `print(max_water([1,8,6,2,5,4,8,3,7]))\nprint(max_water([1,1]))`,
    solution: `def max_water(height):
    l, r = 0, len(height) - 1
    best = 0
    while l < r:
        best = max(best, min(height[l], height[r]) * (r - l))
        if height[l] < height[r]: l += 1
        else: r -= 1
    return best

print(max_water([1,8,6,2,5,4,8,3,7]))
print(max_water([1,1]))`,
    checks: [
      { call: `max_water([1,8,6,2,5,4,8,3,7])`, expected: `49` },
      { call: `max_water([1,1])`,                 expected: `1` },
    ]
  },
  {
    id: 20, pattern: 4, difficulty: "Hard",
    title: "Find Duplicate Number (Floyd's Cycle)",
    description: `Given an array of <code>n+1</code> integers in range [1,n], write <code>find_duplicate(nums)</code> to find the <strong>duplicate without modifying the array</strong> and using O(1) extra space.\n\nExample: <code>[1,3,4,2,2]</code> → <code>2</code>`,
    hint: "Treat values as pointers — detect a cycle using slow/fast pointers (Floyd's algorithm).",
    setup: ``,
    testCode: `print(find_duplicate([1,3,4,2,2]))\nprint(find_duplicate([3,1,3,4,2]))\nprint(find_duplicate([1,1]))`,
    solution: `def find_duplicate(nums):
    slow = fast = nums[0]
    while True:
        slow = nums[slow]
        fast = nums[nums[fast]]
        if slow == fast: break
    slow = nums[0]
    while slow != fast:
        slow = nums[slow]
        fast = nums[fast]
    return slow

print(find_duplicate([1,3,4,2,2]))
print(find_duplicate([3,1,3,4,2]))
print(find_duplicate([1,1]))`,
    checks: [
      { call: `find_duplicate([1,3,4,2,2])`, expected: `2` },
      { call: `find_duplicate([3,1,3,4,2])`, expected: `3` },
    ]
  },

  // ═══════════════════════════════════════════════════════════
  // PATTERN 5 — Sliding Window
  // ═══════════════════════════════════════════════════════════
  {
    id: 21, pattern: 5, difficulty: "Easy",
    title: "Max Sum Subarray of Size K",
    description: `Write a function <code>max_sum_k(nums, k)</code> that returns the <strong>maximum sum</strong> of any contiguous subarray of size k.\n\nExample: <code>nums=[2,1,5,1,3,2], k=3</code> → <code>9</code>`,
    hint: "Use a fixed-size window. Slide it: add the new element, drop the oldest.",
    setup: ``,
    testCode: `print(max_sum_k([2,1,5,1,3,2], 3))\nprint(max_sum_k([2,3,4,1,5], 2))`,
    solution: `def max_sum_k(nums, k):
    window = sum(nums[:k])
    best = window
    for i in range(k, len(nums)):
        window += nums[i] - nums[i-k]
        best = max(best, window)
    return best

print(max_sum_k([2,1,5,1,3,2], 3))
print(max_sum_k([2,3,4,1,5], 2))`,
    checks: [
      { call: `max_sum_k([2,1,5,1,3,2], 3)`, expected: `9` },
      { call: `max_sum_k([2,3,4,1,5], 2)`,    expected: `7` },
    ]
  },
  {
    id: 22, pattern: 5, difficulty: "Easy",
    title: "Longest Substring Without Repeating Characters",
    description: `Write a function <code>length_of_longest(s)</code> that returns the length of the <strong>longest substring without repeating characters</strong>.\n\nExample: <code>"abcabcbb"</code> → <code>3</code> ("abc")`,
    hint: "Expand right pointer, shrink left when duplicate found. Track chars in a set.",
    setup: ``,
    testCode: `print(length_of_longest("abcabcbb"))\nprint(length_of_longest("bbbbb"))\nprint(length_of_longest("pwwkew"))`,
    solution: `def length_of_longest(s):
    seen = set(); l = best = 0
    for r, c in enumerate(s):
        while c in seen:
            seen.remove(s[l]); l += 1
        seen.add(c)
        best = max(best, r - l + 1)
    return best

print(length_of_longest("abcabcbb"))
print(length_of_longest("bbbbb"))
print(length_of_longest("pwwkew"))`,
    checks: [
      { call: `length_of_longest("abcabcbb")`, expected: `3` },
      { call: `length_of_longest("pwwkew")`,   expected: `3` },
    ]
  },
  {
    id: 23, pattern: 5, difficulty: "Medium",
    title: "Find All Anagrams in a String",
    description: `Write a function <code>find_anagrams(s, p)</code> that returns all start indices of <code>p</code>'s anagrams in <code>s</code>.\n\nExample: <code>s="cbaebabacd", p="abc"</code> → <code>[0,6]</code>`,
    hint: "Use a frequency dict for p and a sliding window of size len(p). Compare dicts.",
    setup: ``,
    testCode: `print(find_anagrams("cbaebabacd","abc"))\nprint(find_anagrams("abab","ab"))`,
    solution: `def find_anagrams(s, p):
    from collections import Counter
    pc = Counter(p); wc = Counter(s[:len(p)])
    res = [0] if wc == pc else []
    for i in range(len(p), len(s)):
        wc[s[i]] += 1
        old = s[i - len(p)]
        wc[old] -= 1
        if wc[old] == 0: del wc[old]
        if wc == pc: res.append(i - len(p) + 1)
    return res

print(find_anagrams("cbaebabacd","abc"))
print(find_anagrams("abab","ab"))`,
    checks: [
      { call: `find_anagrams("cbaebabacd","abc")`, expected: `[0, 6]` },
      { call: `find_anagrams("abab","ab")`,         expected: `[0, 1, 2]` },
    ]
  },
  {
    id: 24, pattern: 5, difficulty: "Medium",
    title: "Longest Subarray with At Most K Distinct Characters",
    description: `Write a function <code>longest_k_distinct(s, k)</code> that returns the length of the longest substring with <strong>at most k distinct characters</strong>.\n\nExample: <code>s="eceba", k=2</code> → <code>3</code> ("ece")`,
    hint: "Expand right, shrink left when distinct count exceeds k. Use a frequency dict.",
    setup: ``,
    testCode: `print(longest_k_distinct("eceba", 2))\nprint(longest_k_distinct("aa", 1))\nprint(longest_k_distinct("araaci", 2))`,
    solution: `def longest_k_distinct(s, k):
    freq = {}; l = best = 0
    for r, c in enumerate(s):
        freq[c] = freq.get(c, 0) + 1
        while len(freq) > k:
            freq[s[l]] -= 1
            if freq[s[l]] == 0: del freq[s[l]]
            l += 1
        best = max(best, r - l + 1)
    return best

print(longest_k_distinct("eceba", 2))
print(longest_k_distinct("aa", 1))
print(longest_k_distinct("araaci", 2))`,
    checks: [
      { call: `longest_k_distinct("eceba", 2)`,  expected: `3` },
      { call: `longest_k_distinct("araaci", 2)`, expected: `4` },
    ]
  },
  {
    id: 25, pattern: 5, difficulty: "Hard",
    title: "Minimum Window Substring",
    description: `Write a function <code>min_window(s, t)</code> that finds the <strong>minimum window substring</strong> of <code>s</code> containing all characters of <code>t</code>.\n\nExample: <code>s="ADOBECODEBANC", t="ABC"</code> → <code>"BANC"</code>`,
    hint: "Expand right until all t chars covered, then shrink left while still valid. Track have/need counts.",
    setup: ``,
    testCode: `print(min_window("ADOBECODEBANC","ABC"))\nprint(min_window("a","a"))\nprint(min_window("a","aa"))`,
    solution: `def min_window(s, t):
    from collections import Counter
    need = Counter(t); have = {}
    formed = 0; required = len(need)
    l = 0; res = ""; res_len = float('inf')
    for r, c in enumerate(s):
        have[c] = have.get(c, 0) + 1
        if c in need and have[c] == need[c]: formed += 1
        while formed == required:
            if r - l + 1 < res_len:
                res_len = r - l + 1; res = s[l:r+1]
            have[s[l]] -= 1
            if s[l] in need and have[s[l]] < need[s[l]]: formed -= 1
            l += 1
    return res

print(min_window("ADOBECODEBANC","ABC"))
print(min_window("a","a"))
print(min_window("a","aa"))`,
    checks: [
      { call: `min_window("ADOBECODEBANC","ABC")`, expected: `BANC` },
      { call: `min_window("a","a")`,                expected: `a` },
    ]
  },

  // ═══════════════════════════════════════════════════════════
  // PATTERN 6 — Binary Search
  // ═══════════════════════════════════════════════════════════
  {
    id: 26, pattern: 6, difficulty: "Easy",
    title: "Binary Search (Classic)",
    description: `Write a function <code>binary_search(nums, target)</code> that returns the index of target in a sorted array, or <code>-1</code> if not found.\n\nExample: <code>nums=[-1,0,3,5,9,12], target=9</code> → <code>4</code>`,
    hint: "lo=0, hi=len-1. mid=(lo+hi)//2. Adjust lo/hi based on comparison.",
    setup: ``,
    testCode: `print(binary_search([-1,0,3,5,9,12], 9))\nprint(binary_search([-1,0,3,5,9,12], 2))\nprint(binary_search([5], 5))`,
    solution: `def binary_search(nums, target):
    lo, hi = 0, len(nums) - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        if nums[mid] == target: return mid
        elif nums[mid] < target: lo = mid + 1
        else: hi = mid - 1
    return -1

print(binary_search([-1,0,3,5,9,12], 9))
print(binary_search([-1,0,3,5,9,12], 2))
print(binary_search([5], 5))`,
    checks: [
      { call: `binary_search([-1,0,3,5,9,12], 9)`, expected: `4` },
      { call: `binary_search([-1,0,3,5,9,12], 2)`, expected: `-1` },
    ]
  },
  {
    id: 27, pattern: 6, difficulty: "Easy",
    title: "First and Last Position of Element",
    description: `Write a function <code>search_range(nums, target)</code> that returns the first and last position of <code>target</code> in a sorted array.\n\nExample: <code>[5,7,7,8,8,10], target=8</code> → <code>[3,4]</code>`,
    hint: "Run binary search twice — once biased left (use hi=mid-1 on match), once biased right.",
    setup: ``,
    testCode: `print(search_range([5,7,7,8,8,10], 8))\nprint(search_range([5,7,7,8,8,10], 6))\nprint(search_range([], 0))`,
    solution: `def search_range(nums, target):
    def find(bias):
        lo, hi, idx = 0, len(nums)-1, -1
        while lo <= hi:
            mid = (lo+hi)//2
            if nums[mid] == target:
                idx = mid
                if bias == 'left': hi = mid - 1
                else: lo = mid + 1
            elif nums[mid] < target: lo = mid + 1
            else: hi = mid - 1
        return idx
    return [find('left'), find('right')]

print(search_range([5,7,7,8,8,10], 8))
print(search_range([5,7,7,8,8,10], 6))
print(search_range([], 0))`,
    checks: [
      { call: `search_range([5,7,7,8,8,10], 8)`, expected: `[3, 4]` },
      { call: `search_range([5,7,7,8,8,10], 6)`, expected: `[-1, -1]` },
    ]
  },
  {
    id: 28, pattern: 6, difficulty: "Medium",
    title: "Search in Rotated Sorted Array",
    description: `Write a function <code>search_rotated(nums, target)</code> for a <strong>rotated</strong> sorted array. Return index of target, or -1.\n\nExample: <code>[4,5,6,7,0,1,2], target=0</code> → <code>4</code>`,
    hint: "At mid, figure out which half is sorted, then check if target lies in that half.",
    setup: ``,
    testCode: `print(search_rotated([4,5,6,7,0,1,2], 0))\nprint(search_rotated([4,5,6,7,0,1,2], 3))\nprint(search_rotated([1], 0))`,
    solution: `def search_rotated(nums, target):
    lo, hi = 0, len(nums) - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        if nums[mid] == target: return mid
        if nums[lo] <= nums[mid]:
            if nums[lo] <= target < nums[mid]: hi = mid - 1
            else: lo = mid + 1
        else:
            if nums[mid] < target <= nums[hi]: lo = mid + 1
            else: hi = mid - 1
    return -1

print(search_rotated([4,5,6,7,0,1,2], 0))
print(search_rotated([4,5,6,7,0,1,2], 3))
print(search_rotated([1], 0))`,
    checks: [
      { call: `search_rotated([4,5,6,7,0,1,2], 0)`, expected: `4` },
      { call: `search_rotated([4,5,6,7,0,1,2], 3)`, expected: `-1` },
    ]
  },
  {
    id: 29, pattern: 6, difficulty: "Medium",
    title: "Koko Eating Bananas",
    description: `Koko can eat at most <code>k</code> bananas/hour. Write <code>min_eating_speed(piles, h)</code> for the <strong>minimum k</strong> to finish all piles within h hours.\n\nExample: <code>piles=[3,6,7,11], h=8</code> → <code>4</code>`,
    hint: "Binary search on the answer space [1, max(piles)]. For each k, compute hours needed.",
    setup: ``,
    testCode: `print(min_eating_speed([3,6,7,11], 8))\nprint(min_eating_speed([30,11,23,4,20], 5))\nprint(min_eating_speed([30,11,23,4,20], 6))`,
    solution: `import math
def min_eating_speed(piles, h):
    lo, hi = 1, max(piles)
    while lo < hi:
        mid = (lo + hi) // 2
        hours = sum(math.ceil(p / mid) for p in piles)
        if hours <= h: hi = mid
        else: lo = mid + 1
    return lo

print(min_eating_speed([3,6,7,11], 8))
print(min_eating_speed([30,11,23,4,20], 5))
print(min_eating_speed([30,11,23,4,20], 6))`,
    checks: [
      { call: `min_eating_speed([3,6,7,11], 8)`,       expected: `4` },
      { call: `min_eating_speed([30,11,23,4,20], 5)`,  expected: `30` },
    ]
  },
  {
    id: 30, pattern: 6, difficulty: "Hard",
    title: "Median of Two Sorted Arrays",
    description: `Write a function <code>find_median(nums1, nums2)</code> that returns the <strong>median of two sorted arrays</strong> in O(log(min(m,n))).\n\nExample: <code>[1,3], [2]</code> → <code>2.0</code>`,
    hint: "Binary search on the smaller array. Partition both arrays so left halves have equal or equal+1 total elements.",
    setup: ``,
    testCode: `print(find_median([1,3],[2]))\nprint(find_median([1,2],[3,4]))\nprint(find_median([0,0],[0,0]))`,
    solution: `def find_median(nums1, nums2):
    A, B = nums1, nums2
    if len(A) > len(B): A, B = B, A
    total = len(A) + len(B)
    half = total // 2
    lo, hi = 0, len(A)
    while True:
        i = (lo + hi) // 2
        j = half - i
        Aleft = A[i-1] if i > 0 else float('-inf')
        Aright = A[i]  if i < len(A) else float('inf')
        Bleft = B[j-1] if j > 0 else float('-inf')
        Bright = B[j]  if j < len(B) else float('inf')
        if Aleft <= Bright and Bleft <= Aright:
            if total % 2: return float(min(Aright, Bright))
            return (max(Aleft, Bleft) + min(Aright, Bright)) / 2
        elif Aleft > Bright: hi = i - 1
        else: lo = i + 1

print(find_median([1,3],[2]))
print(find_median([1,2],[3,4]))
print(find_median([0,0],[0,0]))`,
    checks: [
      { call: `find_median([1,3],[2])`,   expected: `2.0` },
      { call: `find_median([1,2],[3,4])`, expected: `2.5` },
    ]
  },

  // ═══════════════════════════════════════════════════════════
  // PATTERN 7 — Linked Lists
  // ═══════════════════════════════════════════════════════════
  {
    id: 31, pattern: 7, difficulty: "Easy",
    title: "Reverse a Linked List",
    description: `Given the setup code defining <code>ListNode</code>, write a function <code>reverse_list(head)</code> that <strong>reverses a linked list</strong> in-place and returns the new head.\n\nExample: <code>1→2→3→4→5</code> → <code>5→4→3→2→1</code>`,
    hint: "Keep prev=None, curr=head. At each step: save next, point curr.next=prev, advance.",
    setup: `class ListNode:
    def __init__(self, val=0, nxt=None):
        self.val = val; self.next = nxt
def make_list(arr):
    dummy = ListNode(); cur = dummy
    for v in arr: cur.next = ListNode(v); cur = cur.next
    return dummy.next
def list_to_arr(head):
    res = []
    while head: res.append(head.val); head = head.next
    return res`,
    testCode: `print(list_to_arr(reverse_list(make_list([1,2,3,4,5]))))\nprint(list_to_arr(reverse_list(make_list([1,2]))))\nprint(list_to_arr(reverse_list(make_list([]))))`,
    solution: `class ListNode:
    def __init__(self, val=0, nxt=None):
        self.val = val; self.next = nxt
def make_list(arr):
    dummy = ListNode(); cur = dummy
    for v in arr: cur.next = ListNode(v); cur = cur.next
    return dummy.next
def list_to_arr(head):
    res = []
    while head: res.append(head.val); head = head.next
    return res

def reverse_list(head):
    prev = None
    while head:
        nxt = head.next
        head.next = prev
        prev = head
        head = nxt
    return prev

print(list_to_arr(reverse_list(make_list([1,2,3,4,5]))))
print(list_to_arr(reverse_list(make_list([1,2]))))
print(list_to_arr(reverse_list(make_list([]))))`,
    checks: []
  },
  {
    id: 32, pattern: 7, difficulty: "Easy",
    title: "Merge Two Sorted Lists",
    description: `Write a function <code>merge_lists(l1, l2)</code> that merges two <strong>sorted linked lists</strong> into one sorted list.\n\nExample: <code>1→2→4</code> and <code>1→3→4</code> → <code>1→1→2→3→4→4</code>`,
    hint: "Use a dummy head. Compare l1.val and l2.val at each step, attach the smaller one.",
    setup: `class ListNode:
    def __init__(self, val=0, nxt=None):
        self.val = val; self.next = nxt
def make_list(arr):
    dummy = ListNode(); cur = dummy
    for v in arr: cur.next = ListNode(v); cur = cur.next
    return dummy.next
def list_to_arr(head):
    res = []
    while head: res.append(head.val); head = head.next
    return res`,
    testCode: `print(list_to_arr(merge_lists(make_list([1,2,4]), make_list([1,3,4]))))\nprint(list_to_arr(merge_lists(make_list([]), make_list([]))))\nprint(list_to_arr(merge_lists(make_list([0]), make_list([]))))`,
    solution: `class ListNode:
    def __init__(self, val=0, nxt=None):
        self.val = val; self.next = nxt
def make_list(arr):
    dummy = ListNode(); cur = dummy
    for v in arr: cur.next = ListNode(v); cur = cur.next
    return dummy.next
def list_to_arr(head):
    res = []
    while head: res.append(head.val); head = head.next
    return res

def merge_lists(l1, l2):
    dummy = cur = ListNode()
    while l1 and l2:
        if l1.val <= l2.val: cur.next = l1; l1 = l1.next
        else: cur.next = l2; l2 = l2.next
        cur = cur.next
    cur.next = l1 or l2
    return dummy.next

print(list_to_arr(merge_lists(make_list([1,2,4]), make_list([1,3,4]))))
print(list_to_arr(merge_lists(make_list([]), make_list([]))))
print(list_to_arr(merge_lists(make_list([0]), make_list([]))))`,
    checks: []
  },
  {
    id: 33, pattern: 7, difficulty: "Medium",
    title: "Linked List Cycle Detection",
    description: `Write a function <code>has_cycle(head)</code> that returns <code>True</code> if a linked list has a <strong>cycle</strong>.\n\nUse the fast & slow pointer approach (Floyd's algorithm).`,
    hint: "slow moves 1 step, fast moves 2. If they meet, there's a cycle.",
    setup: `class ListNode:
    def __init__(self, val=0, nxt=None):
        self.val = val; self.next = nxt
def make_cycle_list(arr, pos):
    nodes = [ListNode(v) for v in arr]
    for i in range(len(nodes)-1): nodes[i].next = nodes[i+1]
    if pos >= 0: nodes[-1].next = nodes[pos]
    return nodes[0] if nodes else None`,
    testCode: `print(has_cycle(make_cycle_list([3,2,0,-4], 1)))\nprint(has_cycle(make_cycle_list([1,2], 0)))\nprint(has_cycle(make_cycle_list([1], -1)))`,
    solution: `class ListNode:
    def __init__(self, val=0, nxt=None):
        self.val = val; self.next = nxt
def make_cycle_list(arr, pos):
    nodes = [ListNode(v) for v in arr]
    for i in range(len(nodes)-1): nodes[i].next = nodes[i+1]
    if pos >= 0: nodes[-1].next = nodes[pos]
    return nodes[0] if nodes else None

def has_cycle(head):
    slow = fast = head
    while fast and fast.next:
        slow = slow.next
        fast = fast.next.next
        if slow is fast: return True
    return False

print(has_cycle(make_cycle_list([3,2,0,-4], 1)))
print(has_cycle(make_cycle_list([1,2], 0)))
print(has_cycle(make_cycle_list([1], -1)))`,
    checks: []
  },
  {
    id: 34, pattern: 7, difficulty: "Medium",
    title: "Remove Nth Node From End",
    description: `Write a function <code>remove_nth(head, n)</code> that removes the <strong>nth node from the end</strong> of the list and returns the head.\n\nExample: <code>1→2→3→4→5, n=2</code> → <code>1→2→3→5</code>`,
    hint: "Use two pointers: advance fast n+1 steps ahead. Then move both until fast is None.",
    setup: `class ListNode:
    def __init__(self, val=0, nxt=None):
        self.val = val; self.next = nxt
def make_list(arr):
    dummy = ListNode(); cur = dummy
    for v in arr: cur.next = ListNode(v); cur = cur.next
    return dummy.next
def list_to_arr(head):
    res = []
    while head: res.append(head.val); head = head.next
    return res`,
    testCode: `print(list_to_arr(remove_nth(make_list([1,2,3,4,5]), 2)))\nprint(list_to_arr(remove_nth(make_list([1]), 1)))\nprint(list_to_arr(remove_nth(make_list([1,2]), 1)))`,
    solution: `class ListNode:
    def __init__(self, val=0, nxt=None):
        self.val = val; self.next = nxt
def make_list(arr):
    dummy = ListNode(); cur = dummy
    for v in arr: cur.next = ListNode(v); cur = cur.next
    return dummy.next
def list_to_arr(head):
    res = []
    while head: res.append(head.val); head = head.next
    return res

def remove_nth(head, n):
    dummy = ListNode(0, head)
    fast = slow = dummy
    for _ in range(n + 1): fast = fast.next
    while fast:
        fast = fast.next; slow = slow.next
    slow.next = slow.next.next
    return dummy.next

print(list_to_arr(remove_nth(make_list([1,2,3,4,5]), 2)))
print(list_to_arr(remove_nth(make_list([1]), 1)))
print(list_to_arr(remove_nth(make_list([1,2]), 1)))`,
    checks: []
  },
  {
    id: 35, pattern: 7, difficulty: "Hard",
    title: "Merge K Sorted Lists",
    description: `Write a function <code>merge_k_lists(lists)</code> that merges <strong>k sorted linked lists</strong> into one sorted list.\n\nUse a min-heap for O(n log k) efficiency.`,
    hint: "Push (node.val, i, node) into a heap for each head. Pop min, push next node if exists.",
    setup: `class ListNode:
    def __init__(self, val=0, nxt=None):
        self.val = val; self.next = nxt
def make_list(arr):
    dummy = ListNode(); cur = dummy
    for v in arr: cur.next = ListNode(v); cur = cur.next
    return dummy.next
def list_to_arr(head):
    res = []
    while head: res.append(head.val); head = head.next
    return res`,
    testCode: `lists = [make_list([1,4,5]), make_list([1,3,4]), make_list([2,6])]\nprint(list_to_arr(merge_k_lists(lists)))\nprint(list_to_arr(merge_k_lists([])))\nprint(list_to_arr(merge_k_lists([make_list([])])))`,
    solution: `import heapq
class ListNode:
    def __init__(self, val=0, nxt=None):
        self.val = val; self.next = nxt
def make_list(arr):
    dummy = ListNode(); cur = dummy
    for v in arr: cur.next = ListNode(v); cur = cur.next
    return dummy.next
def list_to_arr(head):
    res = []
    while head: res.append(head.val); head = head.next
    return res

def merge_k_lists(lists):
    heap = []
    for i, node in enumerate(lists):
        if node: heapq.heappush(heap, (node.val, i, node))
    dummy = cur = ListNode()
    while heap:
        val, i, node = heapq.heappop(heap)
        cur.next = node; cur = cur.next
        if node.next: heapq.heappush(heap, (node.next.val, i, node.next))
    return dummy.next

lists = [make_list([1,4,5]), make_list([1,3,4]), make_list([2,6])]
print(list_to_arr(merge_k_lists(lists)))
print(list_to_arr(merge_k_lists([])))
print(list_to_arr(merge_k_lists([make_list([])])))`,
    checks: []
  },

  // ═══════════════════════════════════════════════════════════
  // PATTERN 8 — Stacks & Queues
  // ═══════════════════════════════════════════════════════════
  {
    id: 36, pattern: 8, difficulty: "Easy",
    title: "Valid Parentheses",
    description: `Write a function <code>is_valid(s)</code> that returns <code>True</code> if the string of brackets is <strong>valid</strong> (every open bracket is closed in correct order).\n\nExample: <code>"()[]{}"</code> → <code>True</code>, <code>"(]"</code> → <code>False</code>`,
    hint: "Use a stack. Push on open, pop and verify on close. Stack must be empty at end.",
    setup: ``,
    testCode: `print(is_valid("()[]{}"))  # True\nprint(is_valid("(]"))     # False\nprint(is_valid("([)]"))   # False\nprint(is_valid("{[]}"))   # True`,
    solution: `def is_valid(s):
    stack = []; pairs = {')':'(', ']':'[', '}':'{'}
    for c in s:
        if c in pairs:
            if not stack or stack[-1] != pairs[c]: return False
            stack.pop()
        else:
            stack.append(c)
    return not stack

print(is_valid("()[]{}"))
print(is_valid("(]"))
print(is_valid("([)]"))
print(is_valid("{[]}"))`,
    checks: [
      { call: `is_valid("()[]{}")`, expected: `True` },
      { call: `is_valid("(]")`,     expected: `False` },
    ]
  },
  {
    id: 37, pattern: 8, difficulty: "Easy",
    title: "Implement Queue Using Two Stacks",
    description: `Implement a <code>MyQueue</code> class using <strong>two stacks</strong> with O(1) amortized push/pop.\n\nSupport: <code>push(x)</code>, <code>pop()</code>, <code>peek()</code>, <code>empty()</code>`,
    hint: "Use inbox and outbox stacks. Pour inbox into outbox when outbox is empty.",
    setup: ``,
    testCode: `q = MyQueue()\nq.push(1); q.push(2)\nprint(q.peek())  # 1\nprint(q.pop())   # 1\nprint(q.empty()) # False`,
    solution: `class MyQueue:
    def __init__(self):
        self.inbox = []; self.outbox = []

    def push(self, x):
        self.inbox.append(x)

    def _transfer(self):
        if not self.outbox:
            while self.inbox: self.outbox.append(self.inbox.pop())

    def pop(self):
        self._transfer(); return self.outbox.pop()

    def peek(self):
        self._transfer(); return self.outbox[-1]

    def empty(self):
        return not self.inbox and not self.outbox

q = MyQueue()
q.push(1); q.push(2)
print(q.peek())
print(q.pop())
print(q.empty())`,
    checks: []
  },
  {
    id: 38, pattern: 8, difficulty: "Medium",
    title: "Daily Temperatures",
    description: `Write a function <code>daily_temperatures(temps)</code> that returns an array where each element is the number of <strong>days until a warmer temperature</strong>.\n\nExample: <code>[73,74,75,71,69,72,76,73]</code> → <code>[1,1,4,2,1,1,0,0]</code>`,
    hint: "Use a monotonic decreasing stack of indices. When a warmer day is found, pop and record distance.",
    setup: ``,
    testCode: `print(daily_temperatures([73,74,75,71,69,72,76,73]))\nprint(daily_temperatures([30,40,50,60]))\nprint(daily_temperatures([30,60,90]))`,
    solution: `def daily_temperatures(temps):
    res = [0] * len(temps)
    stack = []
    for i, t in enumerate(temps):
        while stack and temps[stack[-1]] < t:
            j = stack.pop()
            res[j] = i - j
        stack.append(i)
    return res

print(daily_temperatures([73,74,75,71,69,72,76,73]))
print(daily_temperatures([30,40,50,60]))
print(daily_temperatures([30,60,90]))`,
    checks: [
      { call: `daily_temperatures([73,74,75,71,69,72,76,73])`, expected: `[1, 1, 4, 2, 1, 1, 0, 0]` },
    ]
  },
  {
    id: 39, pattern: 8, difficulty: "Medium",
    title: "Min Stack",
    description: `Implement a <code>MinStack</code> that supports <code>push(x)</code>, <code>pop()</code>, <code>top()</code>, and <code>get_min()</code> — all in <strong>O(1)</strong>.\n\n<code>get_min()</code> must return the minimum at all times.`,
    hint: "Use two stacks: main and a min-stack. Push to min-stack only when the new value is <= current min.",
    setup: ``,
    testCode: `ms = MinStack()\nms.push(-2); ms.push(0); ms.push(-3)\nprint(ms.get_min())  # -3\nms.pop()\nprint(ms.top())       # 0\nprint(ms.get_min())  # -2`,
    solution: `class MinStack:
    def __init__(self):
        self.stack = []; self.min_stack = []

    def push(self, x):
        self.stack.append(x)
        min_val = min(x, self.min_stack[-1]) if self.min_stack else x
        self.min_stack.append(min_val)

    def pop(self):
        self.stack.pop(); self.min_stack.pop()

    def top(self):
        return self.stack[-1]

    def get_min(self):
        return self.min_stack[-1]

ms = MinStack()
ms.push(-2); ms.push(0); ms.push(-3)
print(ms.get_min())
ms.pop()
print(ms.top())
print(ms.get_min())`,
    checks: []
  },
  {
    id: 40, pattern: 8, difficulty: "Hard",
    title: "Largest Rectangle in Histogram",
    description: `Write a function <code>largest_rect(heights)</code> that finds the <strong>largest rectangular area</strong> in a histogram.\n\nExample: <code>[2,1,5,6,2,3]</code> → <code>10</code>`,
    hint: "Use a monotonic increasing stack storing indices. Pop when a shorter bar is found. Extend left to the stack's top.",
    setup: ``,
    testCode: `print(largest_rect([2,1,5,6,2,3]))\nprint(largest_rect([2,4]))\nprint(largest_rect([1,1]))`,
    solution: `def largest_rect(heights):
    stack = []; max_area = 0
    for i, h in enumerate(heights + [0]):
        start = i
        while stack and stack[-1][1] > h:
            idx, ht = stack.pop()
            max_area = max(max_area, ht * (i - idx))
            start = idx
        stack.append((start, h))
    return max_area

print(largest_rect([2,1,5,6,2,3]))
print(largest_rect([2,4]))
print(largest_rect([1,1]))`,
    checks: [
      { call: `largest_rect([2,1,5,6,2,3])`, expected: `10` },
      { call: `largest_rect([2,4])`,           expected: `4` },
    ]
  },

  // ═══════════════════════════════════════════════════════════
  // PATTERN 9 — Trees & Graphs
  // ═══════════════════════════════════════════════════════════
  {
    id: 41, pattern: 9, difficulty: "Easy",
    title: "Max Depth of Binary Tree",
    description: `Write a function <code>max_depth(root)</code> that returns the <strong>maximum depth</strong> of a binary tree.\n\nExample: <code>[3,9,20,null,null,15,7]</code> → <code>3</code>`,
    hint: "Recursively: return 1 + max(max_depth(left), max_depth(right)). Base: if not root, return 0.",
    setup: `class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val = val; self.left = left; self.right = right
def build(arr, i=0):
    if i >= len(arr) or arr[i] is None: return None
    node = TreeNode(arr[i])
    node.left = build(arr, 2*i+1)
    node.right = build(arr, 2*i+2)
    return node`,
    testCode: `print(max_depth(build([3,9,20,None,None,15,7])))\nprint(max_depth(build([1,None,2])))\nprint(max_depth(None))`,
    solution: `class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val = val; self.left = left; self.right = right
def build(arr, i=0):
    if i >= len(arr) or arr[i] is None: return None
    node = TreeNode(arr[i])
    node.left = build(arr, 2*i+1)
    node.right = build(arr, 2*i+2)
    return node

def max_depth(root):
    if not root: return 0
    return 1 + max(max_depth(root.left), max_depth(root.right))

print(max_depth(build([3,9,20,None,None,15,7])))
print(max_depth(build([1,None,2])))
print(max_depth(None))`,
    checks: []
  },
  {
    id: 42, pattern: 9, difficulty: "Easy",
    title: "Number of Islands",
    description: `Write a function <code>num_islands(grid)</code> that counts the number of <strong>islands</strong> (groups of connected '1's) in a 2D grid.\n\nExample: grid with one large island and one small → <code>2</code>`,
    hint: "DFS: when you find a '1', increment count, then DFS to mark all connected '1's as '0'.",
    setup: ``,
    testCode: `g1=[["1","1","1","1","0"],["1","1","0","1","0"],["1","1","0","0","0"],["0","0","0","0","0"]]\nprint(num_islands(g1))\ng2=[["1","1","0","0","0"],["1","1","0","0","0"],["0","0","1","0","0"],["0","0","0","1","1"]]\nprint(num_islands(g2))`,
    solution: `def num_islands(grid):
    def dfs(r, c):
        if r<0 or r>=len(grid) or c<0 or c>=len(grid[0]) or grid[r][c]!='1': return
        grid[r][c]='0'
        dfs(r+1,c); dfs(r-1,c); dfs(r,c+1); dfs(r,c-1)
    count = 0
    for r in range(len(grid)):
        for c in range(len(grid[0])):
            if grid[r][c]=='1':
                dfs(r,c); count+=1
    return count

g1=[["1","1","1","1","0"],["1","1","0","1","0"],["1","1","0","0","0"],["0","0","0","0","0"]]
print(num_islands(g1))
g2=[["1","1","0","0","0"],["1","1","0","0","0"],["0","0","1","0","0"],["0","0","0","1","1"]]
print(num_islands(g2))`,
    checks: []
  },
  {
    id: 43, pattern: 9, difficulty: "Medium",
    title: "Level-Order Traversal (BFS)",
    description: `Write a function <code>level_order(root)</code> that returns the <strong>level-order traversal</strong> of a binary tree as a list of lists.\n\nExample: <code>[3,9,20,None,None,15,7]</code> → <code>[[3],[9,20],[15,7]]</code>`,
    hint: "Use a deque as a queue. Each iteration processes all nodes at the current level.",
    setup: `from collections import deque
class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val = val; self.left = left; self.right = right
def build(arr, i=0):
    if i >= len(arr) or arr[i] is None: return None
    node = TreeNode(arr[i])
    node.left = build(arr, 2*i+1)
    node.right = build(arr, 2*i+2)
    return node`,
    testCode: `print(level_order(build([3,9,20,None,None,15,7])))\nprint(level_order(build([1])))\nprint(level_order(None))`,
    solution: `from collections import deque
class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val = val; self.left = left; self.right = right
def build(arr, i=0):
    if i >= len(arr) or arr[i] is None: return None
    node = TreeNode(arr[i])
    node.left = build(arr, 2*i+1)
    node.right = build(arr, 2*i+2)
    return node

def level_order(root):
    if not root: return []
    q = deque([root]); res = []
    while q:
        level = []
        for _ in range(len(q)):
            node = q.popleft()
            level.append(node.val)
            if node.left: q.append(node.left)
            if node.right: q.append(node.right)
        res.append(level)
    return res

print(level_order(build([3,9,20,None,None,15,7])))
print(level_order(build([1])))
print(level_order(None))`,
    checks: []
  },
  {
    id: 44, pattern: 9, difficulty: "Medium",
    title: "Course Schedule (Cycle Detection)",
    description: `There are <code>n</code> courses and a list of prerequisites. Write <code>can_finish(n, prereqs)</code> that returns <code>True</code> if you can finish all courses.\n\nExample: <code>n=2, prereqs=[[1,0]]</code> → <code>True</code>`,
    hint: "Build adjacency list. DFS with 3 states: 0=unvisited, 1=visiting, 2=done. Cycle if we hit state=1.",
    setup: ``,
    testCode: `print(can_finish(2, [[1,0]]))\nprint(can_finish(2, [[1,0],[0,1]]))\nprint(can_finish(4, [[1,0],[2,1],[3,2]]))`,
    solution: `def can_finish(n, prereqs):
    graph = {i: [] for i in range(n)}
    for a, b in prereqs: graph[a].append(b)
    state = [0] * n
    def dfs(u):
        if state[u] == 1: return False
        if state[u] == 2: return True
        state[u] = 1
        for v in graph[u]:
            if not dfs(v): return False
        state[u] = 2
        return True
    return all(dfs(i) for i in range(n))

print(can_finish(2, [[1,0]]))
print(can_finish(2, [[1,0],[0,1]]))
print(can_finish(4, [[1,0],[2,1],[3,2]]))`,
    checks: [
      { call: `can_finish(2, [[1,0]])`,          expected: `True` },
      { call: `can_finish(2, [[1,0],[0,1]])`,    expected: `False` },
    ]
  },
  {
    id: 45, pattern: 9, difficulty: "Hard",
    title: "Word Ladder (BFS Shortest Path)",
    description: `Write a function <code>ladder_length(begin, end, word_list)</code> that returns the <strong>length of the shortest transformation sequence</strong> from begin to end, changing one letter at a time.\n\nExample: <code>begin="hit", end="cog", wordList=["hot","dot","dog","lot","log","cog"]</code> → <code>5</code>`,
    hint: "BFS from begin. For each word, try all 26 letters for each position. Check if result is in word_set.",
    setup: ``,
    testCode: `print(ladder_length("hit","cog",["hot","dot","dog","lot","log","cog"]))\nprint(ladder_length("hit","cog",["hot","dot","dog","lot","log"]))\nprint(ladder_length("a","c",["a","b","c"]))`,
    solution: `from collections import deque
def ladder_length(begin, end, word_list):
    word_set = set(word_list)
    if end not in word_set: return 0
    q = deque([(begin, 1)])
    visited = {begin}
    while q:
        word, steps = q.popleft()
        for i in range(len(word)):
            for c in 'abcdefghijklmnopqrstuvwxyz':
                nw = word[:i] + c + word[i+1:]
                if nw == end: return steps + 1
                if nw in word_set and nw not in visited:
                    visited.add(nw); q.append((nw, steps+1))
    return 0

print(ladder_length("hit","cog",["hot","dot","dog","lot","log","cog"]))
print(ladder_length("hit","cog",["hot","dot","dog","lot","log"]))
print(ladder_length("a","c",["a","b","c"]))`,
    checks: [
      { call: `ladder_length("hit","cog",["hot","dot","dog","lot","log","cog"])`, expected: `5` },
    ]
  },

  // ═══════════════════════════════════════════════════════════
  // PATTERN 10 — Dynamic Programming
  // ═══════════════════════════════════════════════════════════
  {
    id: 46, pattern: 10, difficulty: "Easy",
    title: "Climbing Stairs",
    description: `Write a function <code>climb_stairs(n)</code> to count distinct ways to climb <code>n</code> stairs, taking 1 or 2 steps at a time.\n\nExample: <code>n=3</code> → <code>3</code> (1+1+1, 1+2, 2+1)`,
    hint: "It's Fibonacci! dp[i] = dp[i-1] + dp[i-2]. Base: dp[1]=1, dp[2]=2.",
    setup: ``,
    testCode: `print(climb_stairs(2))\nprint(climb_stairs(3))\nprint(climb_stairs(5))`,
    solution: `def climb_stairs(n):
    if n <= 2: return n
    a, b = 1, 2
    for _ in range(3, n+1):
        a, b = b, a + b
    return b

print(climb_stairs(2))
print(climb_stairs(3))
print(climb_stairs(5))`,
    checks: [
      { call: `climb_stairs(2)`, expected: `2` },
      { call: `climb_stairs(5)`, expected: `8` },
    ]
  },
  {
    id: 47, pattern: 10, difficulty: "Easy",
    title: "House Robber",
    description: `Write a function <code>rob(nums)</code> representing money in houses. You cannot rob <strong>two adjacent houses</strong>. Return the max amount you can rob.\n\nExample: <code>[2,7,9,3,1]</code> → <code>12</code>`,
    hint: "dp[i] = max(dp[i-1], dp[i-2] + nums[i]). Only need last two values.",
    setup: ``,
    testCode: `print(rob([1,2,3,1]))\nprint(rob([2,7,9,3,1]))\nprint(rob([0]))`,
    solution: `def rob(nums):
    prev2 = prev1 = 0
    for n in nums:
        prev2, prev1 = prev1, max(prev1, prev2 + n)
    return prev1

print(rob([1,2,3,1]))
print(rob([2,7,9,3,1]))
print(rob([0]))`,
    checks: [
      { call: `rob([1,2,3,1])`,   expected: `4` },
      { call: `rob([2,7,9,3,1])`, expected: `12` },
    ]
  },
  {
    id: 48, pattern: 10, difficulty: "Medium",
    title: "Coin Change",
    description: `Write a function <code>coin_change(coins, amount)</code> that returns the <strong>fewest coins</strong> needed to make up the amount. Return -1 if not possible.\n\nExample: <code>coins=[1,5,11], amount=15</code> → <code>3</code>`,
    hint: "dp[i] = min(dp[i], dp[i-coin]+1) for each coin. Init dp with infinity.",
    setup: ``,
    testCode: `print(coin_change([1,5,11], 15))\nprint(coin_change([1,2,5], 11))\nprint(coin_change([2], 3))`,
    solution: `def coin_change(coins, amount):
    dp = [float('inf')] * (amount + 1)
    dp[0] = 0
    for i in range(1, amount + 1):
        for c in coins:
            if c <= i:
                dp[i] = min(dp[i], dp[i-c] + 1)
    return dp[amount] if dp[amount] != float('inf') else -1

print(coin_change([1,5,11], 15))
print(coin_change([1,2,5], 11))
print(coin_change([2], 3))`,
    checks: [
      { call: `coin_change([1,2,5], 11)`, expected: `3` },
      { call: `coin_change([2], 3)`,       expected: `-1` },
    ]
  },
  {
    id: 49, pattern: 10, difficulty: "Medium",
    title: "Longest Common Subsequence",
    description: `Write a function <code>lcs(text1, text2)</code> that returns the length of their <strong>longest common subsequence</strong>.\n\nExample: <code>text1="abcde", text2="ace"</code> → <code>3</code>`,
    hint: "2D dp table. If chars match: dp[i][j]=dp[i-1][j-1]+1. Else: max of above/left.",
    setup: ``,
    testCode: `print(lcs("abcde","ace"))\nprint(lcs("abc","abc"))\nprint(lcs("abc","def"))`,
    solution: `def lcs(text1, text2):
    m, n = len(text1), len(text2)
    dp = [[0]*(n+1) for _ in range(m+1)]
    for i in range(1, m+1):
        for j in range(1, n+1):
            if text1[i-1] == text2[j-1]:
                dp[i][j] = dp[i-1][j-1] + 1
            else:
                dp[i][j] = max(dp[i-1][j], dp[i][j-1])
    return dp[m][n]

print(lcs("abcde","ace"))
print(lcs("abc","abc"))
print(lcs("abc","def"))`,
    checks: [
      { call: `lcs("abcde","ace")`, expected: `3` },
      { call: `lcs("abc","abc")`,   expected: `3` },
      { call: `lcs("abc","def")`,   expected: `0` },
    ]
  },
  {
    id: 50, pattern: 10, difficulty: "Hard",
    title: "Edit Distance",
    description: `Write a function <code>edit_distance(word1, word2)</code> that returns the <strong>minimum number of operations</strong> (insert, delete, replace) to convert word1 to word2.\n\nExample: <code>"horse","ros"</code> → <code>3</code>`,
    hint: "dp[i][j] = min edits to convert word1[:i] to word2[:j]. If chars match, carry diagonal. Else, 1 + min(diagonal,above,left).",
    setup: ``,
    testCode: `print(edit_distance("horse","ros"))\nprint(edit_distance("intention","execution"))\nprint(edit_distance("","abc"))`,
    solution: `def edit_distance(word1, word2):
    m, n = len(word1), len(word2)
    dp = list(range(n+1))
    for i in range(1, m+1):
        prev = dp[:]
        dp[0] = i
        for j in range(1, n+1):
            if word1[i-1] == word2[j-1]:
                dp[j] = prev[j-1]
            else:
                dp[j] = 1 + min(prev[j], dp[j-1], prev[j-1])
    return dp[n]

print(edit_distance("horse","ros"))
print(edit_distance("intention","execution"))
print(edit_distance("","abc"))`,
    checks: [
      { call: `edit_distance("horse","ros")`,           expected: `3` },
      { call: `edit_distance("intention","execution")`, expected: `5` },
    ]
  },

  // ═══════════════════════════════════════════════════════════
  // PATTERN 11 — Recursion & Backtracking
  // ═══════════════════════════════════════════════════════════
  {
    id: 51, pattern: 11, difficulty: "Easy",
    title: "Power Set (All Subsets)",
    description: `Write a function <code>subsets(nums)</code> that returns <strong>all possible subsets</strong> (the power set).\n\nExample: <code>[1,2,3]</code> → <code>[[],[1],[2],[1,2],[3],[1,3],[2,3],[1,2,3]]</code>`,
    hint: "For each element, either include it or not. Build result iteratively or via backtracking.",
    setup: ``,
    testCode: `res = sorted([sorted(s) for s in subsets([1,2,3])])\nprint(res)\nprint(len(subsets([1,2,3,4])))`,
    solution: `def subsets(nums):
    res = [[]]
    for n in nums:
        res += [s + [n] for s in res]
    return res

res = sorted([sorted(s) for s in subsets([1,2,3])])
print(res)
print(len(subsets([1,2,3,4])))`,
    checks: [
      { call: `len(subsets([1,2,3]))`, expected: `8` },
      { call: `len(subsets([]))`,       expected: `1` },
    ]
  },
  {
    id: 52, pattern: 11, difficulty: "Easy",
    title: "Generate Valid Parentheses",
    description: `Write a function <code>generate_parens(n)</code> that returns all <strong>valid combinations of n pairs of parentheses</strong>.\n\nExample: <code>n=3</code> → <code>["((()))","(()())","(())()","()(())","()()()"]</code>`,
    hint: "Backtrack: add '(' if open < n, add ')' if close < open. Base: len==2n.",
    setup: ``,
    testCode: `print(sorted(generate_parens(3)))\nprint(sorted(generate_parens(1)))`,
    solution: `def generate_parens(n):
    res = []
    def bt(s, open, close):
        if len(s) == 2*n: res.append(s); return
        if open < n: bt(s+'(', open+1, close)
        if close < open: bt(s+')', open, close+1)
    bt('', 0, 0)
    return res

print(sorted(generate_parens(3)))
print(sorted(generate_parens(1)))`,
    checks: [
      { call: `len(generate_parens(3))`, expected: `5` },
      { call: `sorted(generate_parens(1))`, expected: `['()']` },
    ]
  },
  {
    id: 53, pattern: 11, difficulty: "Medium",
    title: "Combination Sum",
    description: `Write a function <code>combination_sum(candidates, target)</code> that finds all <strong>unique combinations</strong> that sum to target. Numbers can be reused.\n\nExample: <code>candidates=[2,3,6,7], target=7</code> → <code>[[2,2,3],[7]]</code>`,
    hint: "Backtrack: for each candidate (starting from index i), recurse with reduced target. Allow reuse by passing same i.",
    setup: ``,
    testCode: `print(sorted(combination_sum([2,3,6,7], 7)))\nprint(sorted(combination_sum([2,3,5], 8)))`,
    solution: `def combination_sum(candidates, target):
    res = []
    def bt(start, cur, remain):
        if remain == 0: res.append(cur[:]); return
        for i in range(start, len(candidates)):
            if candidates[i] <= remain:
                cur.append(candidates[i])
                bt(i, cur, remain - candidates[i])
                cur.pop()
    bt(0, [], target)
    return res

print(sorted(combination_sum([2,3,6,7], 7)))
print(sorted(combination_sum([2,3,5], 8)))`,
    checks: [
      { call: `sorted(combination_sum([2,3,6,7], 7))`, expected: `[[2, 2, 3], [7]]` },
    ]
  },
  {
    id: 54, pattern: 11, difficulty: "Medium",
    title: "Permutations",
    description: `Write a function <code>permutations(nums)</code> that returns <strong>all permutations</strong> of a list of distinct integers.\n\nExample: <code>[1,2,3]</code> → 6 permutations`,
    hint: "Backtrack: swap nums[start] with nums[i] for i in [start, n). Recurse with start+1. Undo the swap.",
    setup: ``,
    testCode: `res = sorted(permutations([1,2,3]))\nprint(res)\nprint(len(permutations([1,2,3,4])))`,
    solution: `def permutations(nums):
    res = []
    def bt(start):
        if start == len(nums): res.append(nums[:]); return
        for i in range(start, len(nums)):
            nums[start], nums[i] = nums[i], nums[start]
            bt(start + 1)
            nums[start], nums[i] = nums[i], nums[start]
    bt(0)
    return res

res = sorted(permutations([1,2,3]))
print(res)
print(len(permutations([1,2,3,4])))`,
    checks: [
      { call: `len(permutations([1,2,3]))`, expected: `6` },
    ]
  },
  {
    id: 55, pattern: 11, difficulty: "Hard",
    title: "N-Queens",
    description: `Write a function <code>solve_n_queens(n)</code> that returns all distinct solutions to the <strong>N-Queens puzzle</strong>. Each solution lists column positions per row.\n\nExample: <code>n=4</code> → <code>2</code> solutions`,
    hint: "Track cols, diag1 (r-c), diag2 (r+c) as sets. Place queen in each row, recurse to next row.",
    setup: ``,
    testCode: `print(len(solve_n_queens(4)))\nprint(len(solve_n_queens(1)))\nprint(len(solve_n_queens(5)))`,
    solution: `def solve_n_queens(n):
    res = []; cols = set(); diag1 = set(); diag2 = set()
    board = [-1] * n
    def bt(row):
        if row == n: res.append(board[:]); return
        for col in range(n):
            if col in cols or (row-col) in diag1 or (row+col) in diag2: continue
            cols.add(col); diag1.add(row-col); diag2.add(row+col)
            board[row] = col
            bt(row + 1)
            cols.remove(col); diag1.remove(row-col); diag2.remove(row+col)
    bt(0)
    return res

print(len(solve_n_queens(4)))
print(len(solve_n_queens(1)))
print(len(solve_n_queens(5)))`,
    checks: [
      { call: `len(solve_n_queens(4))`, expected: `2` },
      { call: `len(solve_n_queens(1))`, expected: `1` },
    ]
  },

  // ═══════════════════════════════════════════════════════════
  // PATTERN 12 — Heaps & Priority Queues
  // ═══════════════════════════════════════════════════════════
  {
    id: 56, pattern: 12, difficulty: "Easy",
    title: "Kth Largest Element",
    description: `Write a function <code>kth_largest(nums, k)</code> that returns the <strong>kth largest element</strong> in an unsorted array.\n\nExample: <code>[3,2,1,5,6,4], k=2</code> → <code>5</code>`,
    hint: "Use a min-heap of size k. If heap grows past k, pop the smallest. The top is the kth largest.",
    setup: ``,
    testCode: `print(kth_largest([3,2,1,5,6,4], 2))\nprint(kth_largest([3,2,3,1,2,4,5,5,6], 4))`,
    solution: `import heapq
def kth_largest(nums, k):
    heap = []
    for n in nums:
        heapq.heappush(heap, n)
        if len(heap) > k: heapq.heappop(heap)
    return heap[0]

print(kth_largest([3,2,1,5,6,4], 2))
print(kth_largest([3,2,3,1,2,4,5,5,6], 4))`,
    checks: [
      { call: `kth_largest([3,2,1,5,6,4], 2)`,          expected: `5` },
      { call: `kth_largest([3,2,3,1,2,4,5,5,6], 4)`, expected: `4` },
    ]
  },
  {
    id: 57, pattern: 12, difficulty: "Easy",
    title: "K Closest Points to Origin",
    description: `Write a function <code>k_closest(points, k)</code> that returns the <strong>k closest points to the origin</strong> (0,0).\n\nExample: <code>points=[[1,3],[-2,2]], k=1</code> → <code>[[-2,2]]</code>`,
    hint: "Use a max-heap of size k storing (-distance, point). Pop when size > k.",
    setup: ``,
    testCode: `print(sorted(k_closest([[1,3],[-2,2]], 1)))\nprint(sorted(k_closest([[3,3],[5,-1],[-2,4]], 2)))`,
    solution: `import heapq
def k_closest(points, k):
    heap = []
    for x, y in points:
        d = -(x*x + y*y)
        heapq.heappush(heap, (d, x, y))
        if len(heap) > k: heapq.heappop(heap)
    return [[x, y] for _, x, y in heap]

print(sorted(k_closest([[1,3],[-2,2]], 1)))
print(sorted(k_closest([[3,3],[5,-1],[-2,4]], 2)))`,
    checks: [
      { call: `sorted(k_closest([[1,3],[-2,2]], 1))`, expected: `[[-2, 2]]` },
    ]
  },
  {
    id: 58, pattern: 12, difficulty: "Medium",
    title: "Top K Frequent Elements",
    description: `Write a function <code>top_k_frequent(nums, k)</code> that returns the <strong>k most frequent elements</strong>.\n\nExample: <code>[1,1,1,2,2,3], k=2</code> → <code>[1,2]</code>`,
    hint: "Build frequency dict, then use a min-heap of size k on (freq, val) pairs.",
    setup: ``,
    testCode: `print(sorted(top_k_frequent([1,1,1,2,2,3], 2)))\nprint(sorted(top_k_frequent([1], 1)))`,
    solution: `import heapq
from collections import Counter
def top_k_frequent(nums, k):
    count = Counter(nums)
    return heapq.nlargest(k, count.keys(), key=count.get)

print(sorted(top_k_frequent([1,1,1,2,2,3], 2)))
print(sorted(top_k_frequent([1], 1)))`,
    checks: [
      { call: `sorted(top_k_frequent([1,1,1,2,2,3], 2))`, expected: `[1, 2]` },
    ]
  },
  {
    id: 59, pattern: 12, difficulty: "Medium",
    title: "Task Scheduler",
    description: `Write a function <code>least_interval(tasks, n)</code> that returns the minimum intervals needed to execute all tasks with a <strong>cooldown of n</strong> between identical tasks.\n\nExample: <code>tasks=["A","A","A","B","B","B"], n=2</code> → <code>8</code>`,
    hint: "Use a max-heap of frequencies. Simulate rounds: each round execute up to n+1 tasks (highest freq first).",
    setup: ``,
    testCode: `print(least_interval(["A","A","A","B","B","B"], 2))\nprint(least_interval(["A","A","A","B","B","B"], 0))\nprint(least_interval(["A","A","A","A","A","A","B","C","D","E","F","G"], 2))`,
    solution: `import heapq
from collections import Counter, deque
def least_interval(tasks, n):
    freq = Counter(tasks)
    heap = [-f for f in freq.values()]
    heapq.heapify(heap)
    q = deque()  # (freq, available_at_time)
    time = 0
    while heap or q:
        time += 1
        if heap:
            f = 1 + heapq.heappop(heap)
            if f < 0: q.append((f, time + n))
        if q and q[0][1] == time:
            heapq.heappush(heap, q.popleft()[0])
    return time

print(least_interval(["A","A","A","B","B","B"], 2))
print(least_interval(["A","A","A","B","B","B"], 0))
print(least_interval(["A","A","A","A","A","A","B","C","D","E","F","G"], 2))`,
    checks: [
      { call: `least_interval(["A","A","A","B","B","B"], 2)`, expected: `8` },
      { call: `least_interval(["A","A","A","B","B","B"], 0)`, expected: `6` },
    ]
  },
  {
    id: 60, pattern: 12, difficulty: "Hard",
    title: "Find Median from Data Stream",
    description: `Implement a <code>MedianFinder</code> class that supports:\n- <code>add_num(num)</code>: add a number\n- <code>find_median()</code>: return current median\n\nAll in O(log n) add, O(1) median.`,
    hint: "Use two heaps: a max-heap (lower half) and min-heap (upper half). Balance after each insert.",
    setup: ``,
    testCode: `mf = MedianFinder()\nmf.add_num(1); mf.add_num(2)\nprint(mf.find_median())  # 1.5\nmf.add_num(3)\nprint(mf.find_median())  # 2.0\nmf.add_num(4)\nprint(mf.find_median())  # 2.5`,
    solution: `import heapq
class MedianFinder:
    def __init__(self):
        self.small = []  # max-heap (negated)
        self.large = []  # min-heap

    def add_num(self, num):
        heapq.heappush(self.small, -num)
        # Balance: move top of small to large
        heapq.heappush(self.large, -heapq.heappop(self.small))
        # Ensure small has >= elements
        if len(self.large) > len(self.small):
            heapq.heappush(self.small, -heapq.heappop(self.large))

    def find_median(self):
        if len(self.small) > len(self.large):
            return float(-self.small[0])
        return (-self.small[0] + self.large[0]) / 2.0

mf = MedianFinder()
mf.add_num(1); mf.add_num(2)
print(mf.find_median())
mf.add_num(3)
print(mf.find_median())
mf.add_num(4)
print(mf.find_median())`,
    checks: []
  },
];
