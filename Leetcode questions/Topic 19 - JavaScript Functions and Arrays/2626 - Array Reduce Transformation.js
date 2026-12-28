// LeetCode #2626 - Array Reduce Transformation
// Problem: https://leetcode.com/problems/array-reduce-transformation/
// Approach: Apply a reducing callback to the accumulator and each element.
// Complexity: O(n) callback invocations; O(1) own auxiliary state.

/**
 * @param {number[]} nums
 * @param {Function} fn
 * @param {number} init
 * @return {number}
 */
var reduce = function(nums, fn, init) {
    let acc = init;
    for (const element of nums) {
        acc = fn(acc, element);
    }
    return acc;
};