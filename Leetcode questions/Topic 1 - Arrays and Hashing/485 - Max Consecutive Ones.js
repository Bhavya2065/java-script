// LeetCode #485 - Max Consecutive Ones
// Problem: https://leetcode.com/problems/max-consecutive-ones/
// Approach: Track the length of each consecutive run of ones.
// Complexity: O(n) time; O(1) auxiliary space.

/**
 * @param {number[]} nums
 * @return {number}
 */
var findMaxConsecutiveOnes = function (nums) {
    let res = 0, count = 0;
    for (let i = 0; i < nums.length; i++) {
        if (nums[i] === 1) {
            count++;
        }
        if (i === nums.length - 1 || nums[i + 1] === 0) {
            if (count > res) res = count;
            count = 0;
        }
    }
    return res;
};