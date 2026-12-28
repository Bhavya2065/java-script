// LeetCode #26 - Remove Duplicates from Sorted Array
// Problem: https://leetcode.com/problems/remove-duplicates-from-sorted-array/
// Approach: Scan sorted values and write only new distinct elements.
// Complexity: O(n) time; O(1) auxiliary space.
// Converted from the original accepted C solution; approach retained.

/**
 * @param {number[]} nums
 * @return {number}
 */
var removeDuplicates = function (nums) {
    if (nums.length === 0) {
        return 0;
    }
    let j = 1;
    for (let i = 1; i < nums.length; i++) {
        if (nums[i] !== nums[i - 1]) {
            nums[j] = nums[i];
            j++;
        }
    }
    return j;
};
