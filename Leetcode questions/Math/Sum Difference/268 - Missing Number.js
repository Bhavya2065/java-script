// LeetCode #268 - Missing Number
// Problem: https://leetcode.com/problems/missing-number/
// Approach: Subtract the actual sum from the expected sum.
// Complexity: O(n) time; O(1) auxiliary space.

/**
 * @param {number[]} nums
 * @return {number}
 */
var missingNumber = function(nums) {
    if (nums.length === 0) {
        return false;
    }
    let sum1 = 0;
    let sum2 = nums.reduce((curVal, acc) => {
        return curVal + acc
    }, 0)
    for (let i = 0; i <= nums.length; i++) {
        sum1 = sum1 + i;
    }
    if(sum1 === sum2){
        return 0
    } else{
        return Math.abs(sum2 - sum1)
    }
};