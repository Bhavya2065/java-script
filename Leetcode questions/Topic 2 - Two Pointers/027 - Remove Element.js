// LeetCode #27 - Remove Element
// Problem: https://leetcode.com/problems/remove-element/
// Approach: Use a write index to retain values different from val.
// Complexity: O(n) time; O(1) auxiliary space.
// Converted from the original accepted C solution; approach retained.

/**
 * @param {number[]} nums
 * @param {number} val
 * @return {number}
 */
var removeElement = function (nums, val) {
    let index = 0;
    for (let i = 0; i < nums.length; i++) {
        if (nums[i] !== val) {
            nums[index] = nums[i];
            index++;
        }
    }
    return index;
};
