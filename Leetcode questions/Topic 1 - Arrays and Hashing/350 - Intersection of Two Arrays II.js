// LeetCode #350 - Intersection of Two Arrays II
// Problem: https://leetcode.com/problems/intersection-of-two-arrays-ii/
// Approach: Count frequencies in a Map and decrement matches.
// Complexity: O(n+m) average time; O(n) auxiliary space excluding output.

/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @return {number[]}
 */
var intersect = function (nums1, nums2) {
    const freq = new Map();

    for (const num of nums1) {
        freq.set(num, (freq.get(num) || 0) + 1);
    }

    const result = [];

    for (const num of nums2) {
        if ((freq.get(num) || 0) > 0) {
            result.push(num);
            freq.set(num, freq.get(num) - 1);
        }
    }

    return result;
};