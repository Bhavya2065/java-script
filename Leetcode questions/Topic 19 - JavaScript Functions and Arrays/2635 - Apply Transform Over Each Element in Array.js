// LeetCode #2635 - Apply Transform Over Each Element in Array
// Problem: https://leetcode.com/problems/apply-transform-over-each-element-in-array/
// Approach: Apply a callback to each value and index, accumulating results.
// Complexity: O(n) callback invocations; O(n) output space.

/**
 * @param {number[]} arr
 * @param {Function} fn
 * @return {number[]}
 */
var map = function (arr, fn) {
    let res = [];
    for (let i = 0; i < arr.length; i++) {
        res.push(fn(arr[i], i));
    }
    return res;
};