// LeetCode #1408 - String Matching in an Array
// Problem: https://leetcode.com/problems/string-matching-in-an-array/
// Approach: Sort words by length and compare shorter words with longer words using includes.
// Complexity: O(n^2) pair checks plus substring-search and sorting costs; O(n) result space.

/**
 * @param {string[]} words
 * @return {string[]}
 */
var stringMatching = function (words) {
    words.sort((a, b) => b.length - a.length)
    let res = [];
    for (let i = 1; i < words.length; i++) {
        for (let j = 0; j < i; j++) {
            if (words[i].length < words[j].length) {
                if (words[j].includes(words[i])) {
                    res.push(words[i]);
                    break;
                }
            }
        }
    }
    return res;
};