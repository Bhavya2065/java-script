// LeetCode #169 - Majority Element
// Problem: https://leetcode.com/problems/majority-element/
// Approach: Boyer-Moore majority vote with a candidate and counter.
// Complexity: O(n) time; O(1) auxiliary space.

/**
 * @param {number[]} nums
 * @return {number}
 */
var majorityElement = function (nums) {
    let candidate = nums[0];
    let count = 1;
    for (let i = 1; i < nums.length; i++) {
        if (count === 0) {
            candidate = nums[i];
        }
        candidate === nums[i] ? count++ : count--;
    }
    return candidate
};