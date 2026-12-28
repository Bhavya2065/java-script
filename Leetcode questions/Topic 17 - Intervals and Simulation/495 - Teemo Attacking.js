// LeetCode #495 - Teemo Attacking
// Problem: https://leetcode.com/problems/teemo-attacking/
// Approach: Add the smaller of the poison duration and each consecutive time gap.
// Complexity: O(n) time; O(1) auxiliary space.

/**
 * @param {number[]} timeSeries
 * @param {number} duration
 * @return {number}
 */
var findPoisonedDuration = function (timeSeries, duration) {
    let res = duration;
    for (let i = 1; i < timeSeries.length; i++) {
        let gap = timeSeries[i] - timeSeries[i - 1];
        gap >= duration ? res += duration : res += gap;
    }
    return res;
};