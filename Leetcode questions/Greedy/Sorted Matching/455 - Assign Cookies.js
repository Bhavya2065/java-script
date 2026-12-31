// LeetCode #455 - Assign Cookies
// Problem: https://leetcode.com/problems/assign-cookies/
// Approach: Sort greed factors and cookie sizes, then match each child greedily.
// Complexity: O(g log g + s log s) sorting time; sorting auxiliary space depends on the engine.

/**
 * @param {number[]} g
 * @param {number[]} s
 * @return {number}
 */
var findContentChildren = function (g, s) {
    let greedsatisfyCount = 0, j = 0;
    g.sort((a, b) => a - b);
    s.sort((a, b) => a - b);
    for (let i = 0; i < s.length; i++) {
        if (s[i] >= g[j]) {
            greedsatisfyCount += 1;
            j++;
        }
    }
    return j;
};