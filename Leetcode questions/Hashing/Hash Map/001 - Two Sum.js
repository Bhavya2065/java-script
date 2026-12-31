// LeetCode #1 - Two Sum
// Problem: https://leetcode.com/problems/two-sum/
// Approach: Hash Map (number -> index).
// Search for target - current number before storing the current number.
// Time: O(n) average | Auxiliary space: O(n)
// Remember: Do not use Math.abs(); the complement can be negative.

/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number[]}
 */
var twoSum = function (nums, target) {
  const map = new Map();
  for (var i = 0; i < nums.length; i++) {
    if (map.has(target - nums[i])) {
      return [map.get(target - nums[i]), i];
    }
    map.set(nums[i], i);
  }
};

console.log(twoSum([2, 7, 11, 15], 9));
console.log(twoSum([3, 2, 4], 6));
console.log(twoSum([3, 3], 6));
console.log(twoSum([-2, 5], 3));
