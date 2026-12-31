// LeetCode #414 - Third Maximum Number
// Problem: https://leetcode.com/problems/third-maximum-number/
// Approach: Track three distinct maximum values in one scan.
// Complexity: O(n) time; O(1) auxiliary space.

/**
 * @param {number[]} nums
 * @return {number}
 */
var thirdMax = function (nums) {
    let first = nums[0], second, third;
    for (let i = 1; i < nums.length; i++) {
        if (first === nums[i] || second === nums[i] || third === nums[i]) {
            continue;
        }
        if (nums[i] > first) {
            third = second
            second = first
            first = nums[i]
        }
        else if (second === undefined || nums[i] > second) {
            third = second
            second = nums[i]
        }
        else if (third === undefined || nums[i] > third) {
            third = nums[i]
        }
    }
    return third === undefined ? first : third ?? second ?? first
};