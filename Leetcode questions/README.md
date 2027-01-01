# LeetCode Questions

63 solved questions organized by problem-solving pattern and subpattern. All solution files are JavaScript.

Click the problem name to open LeetCode or the solution file name to open its code. Complexity refers to the saved approach, excluding the result unless noted.

## Hashing

### Hash Map

| Problem | Solution | Time | Space |
|---|---|---|---|
| [1. Two Sum](https://leetcode.com/problems/two-sum/) | [001 - Two Sum.js](Hashing/Hash%20Map/001%20-%20Two%20Sum.js) | O(n) average | O(n) |
| [49. Group Anagrams](https://leetcode.com/problems/group-anagrams/) | [049 - Group Anagrams.js](Hashing/Hash%20Map/049%20-%20Group%20Anagrams.js) | O(n k log k) average | O(n k) worst-case, including grouped result |
| [136. Single Number](https://leetcode.com/problems/single-number/) | [136 - Single Number.js](Hashing/Hash%20Map/136%20-%20Single%20Number.js) | O(n) average time | O(n) auxiliary space |
| [242. Valid Anagram](https://leetcode.com/problems/valid-anagram/) | [242 - Valid Anagram.js (two approaches)](Hashing/Hash%20Map/242%20-%20Valid%20Anagram.js) | O(n) average | O(1) (26 lowercase letters) |
| [350. Intersection of Two Arrays II](https://leetcode.com/problems/intersection-of-two-arrays-ii/) | [350 - Intersection of Two Arrays II.js](Hashing/Hash%20Map/350%20-%20Intersection%20of%20Two%20Arrays%20II.js) | O(n+m) average time | O(n) auxiliary space excluding output |

### Hash Set

| Problem | Solution | Time | Space |
|---|---|---|---|
| [217. Contains Duplicate](https://leetcode.com/problems/contains-duplicate/) | [217 - Contains Duplicate.js](Hashing/Hash%20Set/217%20-%20Contains%20Duplicate.js) | O(n) average | O(n) |
| [349. Intersection of Two Arrays](https://leetcode.com/problems/intersection-of-two-arrays/) | [349 - Intersection of Two Arrays.js](Hashing/Hash%20Set/349%20-%20Intersection%20of%20Two%20Arrays.js) | O(n+m) average time | O(n+m) worst-case auxiliary space |
| [448. Find All Numbers Disappeared in an Array](https://leetcode.com/problems/find-all-numbers-disappeared-in-an-array/) | [448 - Find All Numbers Disappeared in an Array.js](Hashing/Hash%20Set/448%20-%20Find%20All%20Numbers%20Disappeared%20in%20an%20Array.js) | O(n) average time | O(n) auxiliary space |

## Arrays

### Two Pointers

| Problem | Solution | Time | Space |
|---|---|---|---|
| [11. Container With Most Water](https://leetcode.com/problems/container-with-most-water/) | [011 - Container With Most Water.js](Arrays/Two%20Pointers/011%20-%20Container%20With%20Most%20Water.js) | O(n) time | O(1) auxiliary space |
| [26. Remove Duplicates from Sorted Array](https://leetcode.com/problems/remove-duplicates-from-sorted-array/) | [026 - Remove Duplicates from Sorted Array.js](Arrays/Two%20Pointers/026%20-%20Remove%20Duplicates%20from%20Sorted%20Array.js) | O(n) time | O(1) auxiliary space |
| [27. Remove Element](https://leetcode.com/problems/remove-element/) | [027 - Remove Element.js](Arrays/Two%20Pointers/027%20-%20Remove%20Element.js) | O(n) time | O(1) auxiliary space |
| [125. Valid Palindrome](https://leetcode.com/problems/valid-palindrome/) | [125 - Valid Palindrome.js (three approaches)](Arrays/Two%20Pointers/125%20-%20Valid%20Palindrome.js) | O(n) time (all) | O(n) approaches 1-2; O(1) approach 3 |
| [167. Two Sum II - Input Array Is Sorted](https://leetcode.com/problems/two-sum-ii-input-array-is-sorted/) | [167 - Two Sum II - Input Array Is Sorted.js](Arrays/Two%20Pointers/167%20-%20Two%20Sum%20II%20-%20Input%20Array%20Is%20Sorted.js) | O(n) time | O(1) auxiliary space |
| [283. Move Zeroes](https://leetcode.com/problems/move-zeroes/) | [283 - Move Zeroes.js (two approaches)](Arrays/Two%20Pointers/283%20-%20Move%20Zeroes.js) | O(n) time | O(1) auxiliary space |
| [977. Squares of a Sorted Array](https://leetcode.com/problems/squares-of-a-sorted-array/) | [977 - Squares of a Sorted Array.js](Arrays/Two%20Pointers/977%20-%20Squares%20of%20a%20Sorted%20Array.js) | O(n) time | O(n) auxiliary space for the squared copy |

### Sliding Window

| Problem | Solution | Time | Space |
|---|---|---|---|
| [219. Contains Duplicate II](https://leetcode.com/problems/contains-duplicate-ii/) | [219 - Contains Duplicate II.js](Arrays/Sliding%20Window/219%20-%20Contains%20Duplicate%20II.js) | O(n) average time | O(n) auxiliary space |

### Prefix Sum

| Problem | Solution | Time | Space |
|---|---|---|---|
| [303. Range Sum Query - Immutable](https://leetcode.com/problems/range-sum-query-immutable/) | [303 - Range Sum Query - Immutable.js](Arrays/Prefix%20Sum/303%20-%20Range%20Sum%20Query%20-%20Immutable.js) | O(n) construction, O(1) query time | O(n) auxiliary space |

### Prefix and Suffix Product

| Problem | Solution | Time | Space |
|---|---|---|---|
| [238. Product of Array Except Self](https://leetcode.com/problems/product-of-array-except-self/) | [238 - Product of Array Except Self.js](Arrays/Prefix%20and%20Suffix%20Product/238%20-%20Product%20of%20Array%20Except%20Self.js) | O(n) time | O(1) auxiliary space excluding output |

### Kadane Algorithm

| Problem | Solution | Time | Space |
|---|---|---|---|
| [53. Maximum Subarray](https://leetcode.com/problems/maximum-subarray/) | [053 - Maximum Subarray.js](Arrays/Kadane%20Algorithm/053%20-%20Maximum%20Subarray.js) | O(n) time | O(1) auxiliary space |

### Binary Search

| Problem | Solution | Time | Space |
|---|---|---|---|
| [35. Search Insert Position](https://leetcode.com/problems/search-insert-position/) | [035 - Search Insert Position.js](Arrays/Binary%20Search/035%20-%20Search%20Insert%20Position.js) | O(log n) time | O(1) auxiliary space |

### Boyer-Moore Voting

| Problem | Solution | Time | Space |
|---|---|---|---|
| [169. Majority Element](https://leetcode.com/problems/majority-element/) | [169 - Majority Element.js](Arrays/Boyer-Moore%20Voting/169%20-%20Majority%20Element.js) | O(n) time | O(1) auxiliary space |

### Rotation

| Problem | Solution | Time | Space |
|---|---|---|---|
| [189. Rotate Array](https://leetcode.com/problems/rotate-array/) | [189 - Rotate Array.js](Arrays/Rotation/189%20-%20Rotate%20Array.js) | O(n) time | O(n) worst-case auxiliary space for the moved elements |

### Linear Scan

| Problem | Solution | Time | Space |
|---|---|---|---|
| [414. Third Maximum Number](https://leetcode.com/problems/third-maximum-number/) | [414 - Third Maximum Number.js](Arrays/Linear%20Scan/414%20-%20Third%20Maximum%20Number.js) | O(n) time | O(1) auxiliary space |
| [485. Max Consecutive Ones](https://leetcode.com/problems/max-consecutive-ones/) | [485 - Max Consecutive Ones.js](Arrays/Linear%20Scan/485%20-%20Max%20Consecutive%20Ones.js) | O(n) time | O(1) auxiliary space |

### Consecutive Ranges

| Problem | Solution | Time | Space |
|---|---|---|---|
| [228. Summary Ranges](https://leetcode.com/problems/summary-ranges/) | [228 - Summary Ranges.js](Arrays/Consecutive%20Ranges/228%20-%20Summary%20Ranges.js) | O(n) time | O(1) auxiliary space excluding output |

### Sorting - Selection Sort

| Problem | Solution | Time | Space |
|---|---|---|---|
| [88. Merge Sorted Array](https://leetcode.com/problems/merge-sorted-array/) | [088 - Merge Sorted Array.js](Arrays/Sorting%20-%20Selection%20Sort/088%20-%20Merge%20Sorted%20Array.js) | O((m+n)^2) time | O(1) auxiliary space |

## Greedy

### Running Minimum

| Problem | Solution | Time | Space |
|---|---|---|---|
| [121. Best Time to Buy and Sell Stock](https://leetcode.com/problems/best-time-to-buy-and-sell-stock/) | [121 - Best Time to Buy and Sell Stock.js](Greedy/Running%20Minimum/121%20-%20Best%20Time%20to%20Buy%20and%20Sell%20Stock.js) | O(n) time | O(1) auxiliary space |

### Sorted Matching

| Problem | Solution | Time | Space |
|---|---|---|---|
| [455. Assign Cookies](https://leetcode.com/problems/assign-cookies/) | [455 - Assign Cookies.js](Greedy/Sorted%20Matching/455%20-%20Assign%20Cookies.js) | O(g log g + s log s) sorting time | sorting auxiliary space depends on the engine |

## Dynamic Programming

### Row Construction

| Problem | Solution | Time | Space |
|---|---|---|---|
| [118. Pascal's Triangle](https://leetcode.com/problems/pascals-triangle/) | [118 - Pascal's Triangle.js](Dynamic%20Programming/Row%20Construction/118%20-%20Pascal%27s%20Triangle.js) | O(r^2) | O(r^2) output |

## Linked List

### Cycle Detection - Hash Set

| Problem | Solution | Time | Space |
|---|---|---|---|
| [141. Linked List Cycle](https://leetcode.com/problems/linked-list-cycle/) | [141 - Linked List Cycle.js](Linked%20List/Cycle%20Detection%20-%20Hash%20Set/141%20-%20Linked%20List%20Cycle.js) | O(n) average time | O(n) auxiliary space |

## Trees

### Divide and Conquer

| Problem | Solution | Time | Space |
|---|---|---|---|
| [108. Convert Sorted Array to Binary Search Tree](https://leetcode.com/problems/convert-sorted-array-to-binary-search-tree/) | [108 - Convert Sorted Array to Binary Search Tree.js](Trees/Divide%20and%20Conquer/108%20-%20Convert%20Sorted%20Array%20to%20Binary%20Search%20Tree.js) | O(n log n) time with array slices | O(n) peak auxiliary space excluding the tree |

## String Algorithms

### Reverse Comparison

| Problem | Solution | Time | Space |
|---|---|---|---|
| [9. Palindrome Number](https://leetcode.com/problems/palindrome-number/) | [009 - Palindrome Number.js](String%20Algorithms/Reverse%20Comparison/009%20-%20Palindrome%20Number.js) | O(d) | O(d) |

### Prefix Matching

| Problem | Solution | Time | Space |
|---|---|---|---|
| [14. Longest Common Prefix](https://leetcode.com/problems/longest-common-prefix/) | [014 - Longest Common Prefix.js](String%20Algorithms/Prefix%20Matching/014%20-%20Longest%20Common%20Prefix.js) | O(n*m^2) conservative worst case with repeated prefix searches | O(m) peak prefix storage |

### Substring Search

| Problem | Solution | Time | Space |
|---|---|---|---|
| [28. Find the Index of the First Occurrence in a String](https://leetcode.com/problems/find-the-index-of-the-first-occurrence-in-a-string/) | [028 - Find the Index of the First Occurrence in a String.js](String%20Algorithms/Substring%20Search/028%20-%20Find%20the%20Index%20of%20the%20First%20Occurrence%20in%20a%20String.js) | O(n*m) worst-case time | O(m) auxiliary space for a substring |
| [1408. String Matching in an Array](https://leetcode.com/problems/string-matching-in-an-array/) | [1408 - String Matching in an Array.js](String%20Algorithms/Substring%20Search/1408%20-%20String%20Matching%20in%20an%20Array.js) | O(n^2) pair checks plus substring-search and sorting costs | O(n) result space |

## Math

### Carry Propagation

| Problem | Solution | Time | Space |
|---|---|---|---|
| [66. Plus One](https://leetcode.com/problems/plus-one/) | [066 - Plus One.js](Math/Carry%20Propagation/066%20-%20Plus%20One.js) | O(n) time | O(n) result space |

### Combinatorics

| Problem | Solution | Time | Space |
|---|---|---|---|
| [119. Pascal's Triangle II](https://leetcode.com/problems/pascals-triangle-ii/) | [119 - Pascal's Triangle II.js](Math/Combinatorics/119%20-%20Pascal%27s%20Triangle%20II.js) | O(r) time | O(r) space for the row and temporary copies |

### Sum Difference

| Problem | Solution | Time | Space |
|---|---|---|---|
| [268. Missing Number](https://leetcode.com/problems/missing-number/) | [268 - Missing Number.js](Math/Sum%20Difference/268%20-%20Missing%20Number.js) | O(n) time | O(1) auxiliary space |

## Matrix

### Grid Traversal

| Problem | Solution | Time | Space |
|---|---|---|---|
| [463. Island Perimeter](https://leetcode.com/problems/island-perimeter/) | [463 - Island Perimeter.js](Matrix/Grid%20Traversal/463%20-%20Island%20Perimeter.js) | O(rows*cols) time | O(1) auxiliary space |

## Intervals

### Overlap and Duration

| Problem | Solution | Time | Space |
|---|---|---|---|
| [495. Teemo Attacking](https://leetcode.com/problems/teemo-attacking/) | [495 - Teemo Attacking.js](Intervals/Overlap%20and%20Duration/495%20-%20Teemo%20Attacking.js) | O(n) time | O(1) auxiliary space |

## JavaScript

### Closures

| Problem | Solution | Time | Space |
|---|---|---|---|
| [2620. Counter](https://leetcode.com/problems/counter/) | [2620 - Counter.js](JavaScript/Closures/2620%20-%20Counter.js) | O(1) per call | O(1) |
| [2665. Counter II](https://leetcode.com/problems/counter-ii/) | [2665 - Counter II.js](JavaScript/Closures/2665%20-%20Counter%20II.js) | O(1) per operation | O(1) |
| [2666. Allow One Function Call](https://leetcode.com/problems/allow-one-function-call/) | [2666 - Allow One Function Call.js](JavaScript/Closures/2666%20-%20Allow%20One%20Function%20Call.js) | O(1) own work per call excluding callback/argument handling | O(1) state |
| [2667. Create Hello World Function](https://leetcode.com/problems/create-hello-world-function/) | [2667 - Create Hello World Function.js](JavaScript/Closures/2667%20-%20Create%20Hello%20World%20Function.js) | O(1) function body | O(1) state |
| [2704. To Be Or Not To Be](https://leetcode.com/problems/to-be-or-not-to-be/) | [2704 - To Be Or Not To Be.js](JavaScript/Closures/2704%20-%20To%20Be%20Or%20Not%20To%20Be.js) | O(1) per comparison | O(1) |

### Array Transformations

| Problem | Solution | Time | Space |
|---|---|---|---|
| [2626. Array Reduce Transformation](https://leetcode.com/problems/array-reduce-transformation/) | [2626 - Array Reduce Transformation.js](JavaScript/Array%20Transformations/2626%20-%20Array%20Reduce%20Transformation.js) | O(n) callback invocations | O(1) own auxiliary state |
| [2634. Filter Elements from Array](https://leetcode.com/problems/filter-elements-from-array/) | [2634 - Filter Elements from Array.js](JavaScript/Array%20Transformations/2634%20-%20Filter%20Elements%20from%20Array.js) | O(n) callback invocations | O(n) worst-case output space |
| [2635. Apply Transform Over Each Element in Array](https://leetcode.com/problems/apply-transform-over-each-element-in-array/) | [2635 - Apply Transform Over Each Element in Array.js](JavaScript/Array%20Transformations/2635%20-%20Apply%20Transform%20Over%20Each%20Element%20in%20Array.js) | O(n) callback invocations | O(n) output space |
| [2677. Chunk Array](https://leetcode.com/problems/chunk-array/) | [2677 - Chunk Array.js](JavaScript/Array%20Transformations/2677%20-%20Chunk%20Array.js) | O(n) time | O(n) output space |
| [2724. Sort By](https://leetcode.com/problems/sort-by/) | [2724 - Sort By.js](JavaScript/Array%20Transformations/2724%20-%20Sort%20By.js) | O(n log n) typical comparisons | sort auxiliary space depends on the engine |

### Higher-Order Functions

| Problem | Solution | Time | Space |
|---|---|---|---|
| [2629. Function Composition](https://leetcode.com/problems/function-composition/) | [2629 - Function Composition.js](JavaScript/Higher-Order%20Functions/2629%20-%20Function%20Composition.js) | O(n) reversal and n callback invocations | O(1) own auxiliary state |
| [2703. Return Length of Arguments Passed](https://leetcode.com/problems/return-length-of-arguments-passed/) | [2703 - Return Length of Arguments Passed.js](JavaScript/Higher-Order%20Functions/2703%20-%20Return%20Length%20of%20Arguments%20Passed.js) | O(1) length access; O(n) including rest collection | O(n) including rest collection |

### Promises

| Problem | Solution | Time | Space |
|---|---|---|---|
| [2621. Sleep](https://leetcode.com/problems/sleep/) | [2621 - Sleep.js](JavaScript/Promises/2621%20-%20Sleep.js) | O(1) setup; waits millis | O(1) |
| [2723. Add Two Promises](https://leetcode.com/problems/add-two-promises/) | [2723 - Add Two Promises.js](JavaScript/Promises/2723%20-%20Add%20Two%20Promises.js) | O(1) own work; wait depends on promises | O(1) |

### Timers and Cache

| Problem | Solution | Time | Space |
|---|---|---|---|
| [2622. Cache With Time Limit](https://leetcode.com/problems/cache-with-time-limit/) | [2622 - Cache With Time Limit.js](JavaScript/Timers%20and%20Cache/2622%20-%20Cache%20With%20Time%20Limit.js) | O(1) average per set/get/count operation | O(k) storage for live keys and timers |
| [2715. Timeout Cancellation](https://leetcode.com/problems/timeout-cancellation/) | [2715 - Timeout Cancellation.js](JavaScript/Timers%20and%20Cache/2715%20-%20Timeout%20Cancellation.js) | O(1) setup/cancellation excluding callback work | O(1) timer state |
| [2725. Interval Cancellation](https://leetcode.com/problems/interval-cancellation/) | [2725 - Interval Cancellation.js](JavaScript/Timers%20and%20Cache/2725%20-%20Interval%20Cancellation.js) | O(1) setup/cancellation excluding callback work | O(1) timer state |

### Prototypes and Objects

| Problem | Solution | Time | Space |
|---|---|---|---|
| [2618. Check if Object Instance of Class](https://leetcode.com/problems/check-if-object-instance-of-class/) | [2618 - Check if Object Instance of Class.js](JavaScript/Prototypes%20and%20Objects/2618%20-%20Check%20if%20Object%20Instance%20of%20Class.js) | O(h) time for prototype chain length | O(1) auxiliary space |
| [2619. Array Prototype Last](https://leetcode.com/problems/array-prototype-last/) | [2619 - Array Prototype Last.js](JavaScript/Prototypes%20and%20Objects/2619%20-%20Array%20Prototype%20Last.js) | O(1) time | O(1) auxiliary space |
| [2695. Array Wrapper](https://leetcode.com/problems/array-wrapper/) | [2695 - Array Wrapper.js](JavaScript/Prototypes%20and%20Objects/2695%20-%20Array%20Wrapper.js) | O(n) valueOf/toString | O(1) valueOf; O(n) serialization output |
| [2726. Calculator with Method Chaining](https://leetcode.com/problems/calculator-with-method-chaining/) | [2726 - Calculator with Method Chaining.js](JavaScript/Prototypes%20and%20Objects/2726%20-%20Calculator%20with%20Method%20Chaining.js) | O(1) per basic operation; exponentiation varies | O(1) |
| [2727. Is Object Empty](https://leetcode.com/problems/is-object-empty/) | [2727 - Is Object Empty.js](JavaScript/Prototypes%20and%20Objects/2727%20-%20Is%20Object%20Empty.js) | O(n) time | O(n) auxiliary space for the keys array |

### Generators

| Problem | Solution | Time | Space |
|---|---|---|---|
| [2648. Generate Fibonacci Sequence](https://leetcode.com/problems/generate-fibonacci-sequence/) | [2648 - Generate Fibonacci Sequence.js](JavaScript/Generators/2648%20-%20Generate%20Fibonacci%20Sequence.js) | O(1) work per yield (amortized) | O(k) space after k yields due to the array |
