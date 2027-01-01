// LeetCode #167 - Two Sum II - Input Array Is Sorted
// Problem: https://leetcode.com/problems/two-sum-ii-input-array-is-sorted/
// Approach: Opposite-direction Two Pointers on the sorted array (optimal).
// Time: O(n) - one pointer moves inward per iteration.
// Auxiliary space: O(1) - fixed indices and a two-element result.
// The problem guarantees exactly one valid pair; return one-based indices.

/**
 * @param {number[]} numbers
 * @param {number} target
 * @return {number[]}
 */
var twoSum = function (numbers, target) {
  let left = 0;
  let right = numbers.length - 1;
  for (let i = 0; i < numbers.length; i++) {
    if (numbers[left] + numbers[right] === target) {
      return [left + 1, right + 1];
    }
    numbers[left] + numbers[right] > target ? right-- : left++;
  }
};
