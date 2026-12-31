// LeetCode #88 - Merge Sorted Array
// Problem: https://leetcode.com/problems/merge-sorted-array/
// Approach: Copy the second array into the first and use selection sort on the merged values.
// Complexity: O((m+n)^2) time; O(1) auxiliary space.
// Converted from the original accepted C solution; approach retained.

/**
 * @param {number[]} nums1
 * @param {number} m
 * @param {number[]} nums2
 * @param {number} n
 * @return {void}
 */
var merge = function (nums1, m, nums2, n) {
    for (let i = m; i < m + n; i++) {
        nums1[i] = nums2[i - m];
    }
    for (let i = 0; i < m + n - 1; i++) {
        let min = i;
        for (let j = i + 1; j < m + n; j++) {
            if (nums1[j] < nums1[min]) {
                min = j;
            }
        }
        if (min !== i) {
            const temp = nums1[i];
            nums1[i] = nums1[min];
            nums1[min] = temp;
        }
    }
};
