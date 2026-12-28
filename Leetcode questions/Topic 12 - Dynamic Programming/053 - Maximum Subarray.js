// LeetCode #53 - Maximum Subarray
// Problem: https://leetcode.com/problems/maximum-subarray/
// Approach: Kadane's algorithm: reset a negative running sum and track the maximum.
// Complexity: O(n) time; O(1) auxiliary space.

/**
 * @param {number[]} nums
 * @return {number}
 */
var maxSubArray = function (nums) {
    let maxSum = -Infinity;
    let currSum = 0;
    for (let i = 0; i < nums.length; i++) {
        currSum += nums[i];
        if (currSum > maxSum) maxSum = currSum;
        if (currSum < 0) currSum = 0;
    }
    return maxSum;
};