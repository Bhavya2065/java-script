// LeetCode #28 - Find the Index of the First Occurrence in a String
// Problem: https://leetcode.com/problems/find-the-index-of-the-first-occurrence-in-a-string/
// Approach: Compare candidate substrings with the needle.
// Complexity: O(n*m) worst-case time; O(m) auxiliary space for a substring.

/**
 * @param {string} haystack
 * @param {string} needle
 * @return {number}
 */
var strStr = function (haystack, needle) {
  if (needle.length > haystack.length) return -1;
  if(needle.length === 1) return haystack.indexOf(needle)
  for (let i = 0; i < haystack.length; i++) {
    if(needle.length > haystack.length - i) return -1
    if(haystack.substring(i, i + needle.length) === needle) return i;
  }
};