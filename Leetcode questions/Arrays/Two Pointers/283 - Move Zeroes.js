// LeetCode #283 - Move Zeroes
// Problem: https://leetcode.com/problems/move-zeroes/
// Approach 1: Two Pointers with arithmetic swapping (original LeetCode solution).
// Time: O(n) - i scans the array once; j locates the next zero.
// Auxiliary space: O(1) - only two indices, excluding debug output.
// Both solutions are asymptotically optimal because every element may need to be checked.

/**
 * @param {number[]} nums
 * @return {void} Do not return anything, modify nums in-place instead.
 */
var moveZeroes = function (nums) {
    let j = 0;
    for (let i = 1; i < nums.length; i++) {
        if(nums[j] === 0  && nums[i] !== 0){
            nums[j] = nums[i] - nums[j]
            nums[i] = nums[j] - nums[i]
            j++
        }else if(nums[j] !== 0 && nums[i] === 0){
            j = i;
        }
    }
    console.log(nums)
};

// Approach 2: Two Pointers with a temporary swap variable (new practice solution).
// Time: O(n) - right only moves forward, with at most one extra iteration for each swap.
// Auxiliary space: O(1) - left, right and temp are constant-size variables.
// Comparison: Both preserve nonzero order and move zeroes in-place. Prefer the explicit
// temporary variable for readability. The inner right-bound check is redundant; the
// return value is unnecessary for LeetCode, which checks the mutated array.

/**
 * @param {number[]} nums
 * @return {void} Do not return anything, modify nums in-place instead.
 */
const moveZeroesWithTemp = function (nums) {
  let left = 0;
  let right = left + 1;
  let temp = 0;
  while (right < nums.length) {
    if (right >= nums.length) return nums;
    if (nums[left] === 0 && nums[right] === 0) {
      right++;
      continue;
    }
    if (nums[left] === 0 && nums[right] !== 0) {
      temp = nums[left];
      nums[left] = nums[right];
      nums[right] = temp;
    } else {
      left++;
      right++;
    }
  }
  return nums;
};
