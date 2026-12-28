// LeetCode #2648 - Generate Fibonacci Sequence
// Problem: https://leetcode.com/problems/generate-fibonacci-sequence/
// Approach: Yield Fibonacci numbers one at a time and keep the generated values.
// Complexity: O(1) work per yield (amortized); O(k) space after k yields due to the array.

/**
 * @return {Generator<number>}
 */
var fibGenerator = function* () {
  let val1 = 0;
  let val2 = 1;
  let arr = []
  while (true) {
    let res = val1 + val2;
    arr.push(val1);
    yield val1;
    val1 = val2;
    val2 = res;
  }
};

/**
 * const gen = fibGenerator();
 * gen.next().value; // 0
 * gen.next().value; // 1
 */