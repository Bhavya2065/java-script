// LeetCode #136 - Single Number
// Problem: https://leetcode.com/problems/single-number/
// Approach: Count each number in an object, then find the number with frequency one.
// Complexity: O(n) average time; O(n) auxiliary space.

/**
 * @param {number[]} nums
 * @return {number}
 */
var singleNumber = function (nums) {
    const obj = {}
    for (const element of nums) {
        obj[element] = (obj[element] || 0) + 1;
    }
    return parseInt(Object.keys(obj).find((element) => obj[element] === 1))
};