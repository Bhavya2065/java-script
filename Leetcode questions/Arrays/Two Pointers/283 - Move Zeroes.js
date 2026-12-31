// LeetCode #283 - Move Zeroes
// Problem: https://leetcode.com/problems/move-zeroes/
// Approach: Use two indices to move nonzero values forward in place.
// Complexity: O(n) time; O(1) auxiliary space.

/**
 * @param {number[]} nums
 * @return {void} Do not return anything, modify nums in-place instead.
 */
var moveZeroes = function (nums) {
    let j = 0;
    for (let i = 1; i < nums.length; i++) {
        if(nums[j] === 0  && nums[i] !== 0){
            nums[j] = nums[i] - nums[j]
            nums[i] = nums[j] - nums[i]
            j++
        }else if(nums[j] !== 0 && nums[i] === 0){
            j = i;
        }
    }
    console.log(nums)
};