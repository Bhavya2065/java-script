// LeetCode #2724 - Sort By
// Problem: https://leetcode.com/problems/sort-by/
// Approach: Sort elements using the return value of the provided function as the sort key.
// Complexity: O(n log n) typical comparisons; sort auxiliary space depends on the engine.

/**
 * @param {Array} arr
 * @param {Function} fn
 * @return {Array}
 */
var sortBy = function (arr, fn) {
    return arr.sort((a, b) => fn(a) - fn(b))
};