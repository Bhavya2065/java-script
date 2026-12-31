// LeetCode #2677 - Chunk Array
// Problem: https://leetcode.com/problems/chunk-array/
// Approach: Slice the array into blocks of the requested size.
// Complexity: O(n) time; O(n) output space.

/**
 * @param {Array} arr
 * @param {number} size
 * @return {Array}
 */
var chunk = function (arr, size) {
    let res = [];
    for (let i = 0; i < arr.length; i += size) {
        res.push(arr.slice(i, i + size));
    }
    return res
};
