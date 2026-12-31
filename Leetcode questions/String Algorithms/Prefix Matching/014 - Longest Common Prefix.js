// LeetCode #14 - Longest Common Prefix
// Problem: https://leetcode.com/problems/longest-common-prefix/
// Approach: Shrink a candidate prefix until every string starts with it.
// Complexity: Repeated substring and indexOf checks; O(m) peak prefix space.

/**
 * @param {string[]} strs
 * @return {string}
 */
 
var longestCommonPrefix = function(strs) {
    if (strs.length === 0) return "";

    // Start by assuming the first string is the common prefix
    let prefix = strs[0];

    for (let i = 1; i < strs.length; i++) {
        // Shrink prefix until it matches the start of strs[i]
        while (strs[i].indexOf(prefix) !== 0) {
            prefix = prefix.substring(0, prefix.length - 1);
            if (prefix === "") return "";
        }
    }

    return prefix;
};
