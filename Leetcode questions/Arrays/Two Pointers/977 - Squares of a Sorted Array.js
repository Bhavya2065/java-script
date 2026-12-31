// LeetCode #977 - Squares of a Sorted Array
// Problem: https://leetcode.com/problems/squares-of-a-sorted-array/
// Approach: Square the input and fill from the end by comparing both pointers.
// Complexity: O(n) time; O(n) auxiliary space for the squared copy.

/**
 * @param {number[]} nums
 * @return {number[]}
 */
var sortedSquares = function (nums) {
    if (nums.length === 0) return nums;
    const newNum = nums.map((ele) => Math.pow(ele, 2));
    nums.fill(0);

    let left = 0;
    let right = newNum.length - 1;

    for (let i = newNum.length - 1; i >= 0; i--) {
        if (newNum[left] < newNum[right]) {
            nums[i] = newNum[right];
            right--;
        } else {
            nums[i] = newNum[left];
            left++;
        }
    }
    return nums;
};