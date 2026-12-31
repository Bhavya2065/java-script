// LeetCode #2727 - Is Object Empty
// Problem: https://leetcode.com/problems/is-object-empty/
// Approach: Use Object.keys to check whether any enumerable own keys exist.
// Complexity: O(n) time; O(n) auxiliary space for the keys array.

/**
 * @param {Object|Array} obj
 * @return {boolean}
 */
var isEmpty = function (obj) {
    return Object.keys(obj).length === 0;
};