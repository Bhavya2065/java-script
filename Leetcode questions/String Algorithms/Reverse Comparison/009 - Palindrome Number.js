// LeetCode #9 - Palindrome Number
// Problem: https://leetcode.com/problems/palindrome-number/
// Approach: Convert the number to a string, reverse it, and compare.
// Complexity: O(d) time and space for d digits.


var isPalindrome = function(x) {
    const str = x.toString();
    const reversestr = str.split("").reverse().join("");
    return str == reversestr;
};