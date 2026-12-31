// LeetCode #349 - Intersection of Two Arrays
// Problem: https://leetcode.com/problems/intersection-of-two-arrays/
// Approach: Use Sets for membership and unique intersections.
// Complexity: O(n+m) average time; O(n+m) worst-case auxiliary space.

/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @return {number[]}
 */
var intersection = function(nums1, nums2) {
    let set = new Set(nums2);
    let result = new Set();
    for (let i = 0; i < nums1.length; i++) {
        if(set.has(nums1[i])) {
            result.add(nums1[i]);
        }
    };
    return Array.from(result)
}