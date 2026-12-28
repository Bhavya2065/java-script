// LeetCode #125 - Valid Palindrome
// Problem: https://leetcode.com/problems/valid-palindrome/
// Approach: Normalize the text, reverse it, and compare.
// Complexity: O(n) time; O(n) auxiliary space.

/**
 * @param {string} s
 * @return {boolean}
 */
var isPalindrome = function (s) {
    const str = s.toLowerCase().replace(/[^a-zA-Z0-9]/g, "");
    return str === str.split("").reverse().join("") ? true : false;
};