// LeetCode #108 - Convert Sorted Array to Binary Search Tree
// Problem: https://leetcode.com/problems/convert-sorted-array-to-binary-search-tree/
// Approach: Recursively split around the midpoint to build a balanced BST.
// Complexity: O(n log n) time with array slices; O(n) peak auxiliary space excluding the tree.

/**
 * Definition for a binary tree node.
 * function TreeNode(val, left, right) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.left = (left===undefined ? null : left)
 *     this.right = (right===undefined ? null : right)
 * }
 */
/**
 * @param {number[]} nums
 * @return {TreeNode}
 */
var sortedArrayToBST = function(nums) {
    if (nums.length === 0) return null;

    const mid = Math.floor(nums.length / 2);

    const root = new TreeNode(nums[mid]);

    root.left = sortedArrayToBST(nums.slice(0, mid));
    root.right = sortedArrayToBST(nums.slice(mid + 1));

    return root;
};