// LeetCode #35 - Search Insert Position
// Problem: https://leetcode.com/problems/search-insert-position/
// Approach: Use binary search to find the target or its insertion position.
// Complexity: O(log n) time; O(1) auxiliary space.
// Converted from the original accepted C solution; approach retained.

/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number}
 */
var searchInsert = function (nums, target) {
    let left = 0, right = nums.length - 1;
    while (left <= right) {
        const mid = Math.floor((right + left) / 2);
        if (nums[mid] === target) {
            return mid;
        } else if (target > nums[right]) {
            return right + 1;
        } else if (nums[mid] > target) {
            right = mid - 1;
        } else {
            left = mid + 1;
        }
    }
    return right + 1;
};
