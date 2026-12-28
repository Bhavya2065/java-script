// LeetCode #2634 - Filter Elements from Array
// Problem: https://leetcode.com/problems/filter-elements-from-array/
// Approach: Keep each input element whose callback returns a truthy result.
// Complexity: O(n) callback invocations; O(n) worst-case output space.

/**
 * @param {number[]} arr
 * @param {Function} fn
 * @return {number[]}
 */
var filter = function (arr, fn) {
  let res = [];
  for (let i = 0; i < arr.length; i++) {
    if (fn(arr[i], i)) {
      res.push(arr[i]);
    }
  }
  return res;
};