// LeetCode #189 - Rotate Array
// Problem: https://leetcode.com/problems/rotate-array/
// Approach: Use modulo and splice to move the last k elements to the front.
// Complexity: O(n) time; O(n) worst-case auxiliary space for the moved elements.

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {void} Do not return anything, modify nums in-place instead.
 */
var rotate = function (nums, k) {
    if (k === nums.length) return nums;
    if (k > nums.length) {
        k = k % nums.length;
    }
    let target = nums.length - k;
    nums.splice(0, 0, ...nums.splice(target, k));
};