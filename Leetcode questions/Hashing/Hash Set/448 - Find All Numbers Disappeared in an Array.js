// LeetCode #448 - Find All Numbers Disappeared in an Array
// Problem: https://leetcode.com/problems/find-all-numbers-disappeared-in-an-array/
// Approach: Store the input in a Set and find missing values in the range.
// Complexity: O(n) average time; O(n) auxiliary space.

/**
 * @param {number[]} nums
 * @return {number[]}
 */
var findDisappearedNumbers = function(nums) {
    let res = [];
    let set = new Set(nums)
    for (let i = 1; i <= nums.length; i++) {
        if(!set.has(i)){
            res.push(i);
        }
    }
    return res
};