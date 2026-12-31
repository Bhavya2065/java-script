// LeetCode #228 - Summary Ranges
// Problem: https://leetcode.com/problems/summary-ranges/
// Approach: Scan consecutive number sequences and produce each range.
// Complexity: O(n) time; O(1) auxiliary space excluding output.

/**
 * @param {number[]} nums
 * @return {string[]}
 */
var summaryRanges = function (nums) {
    let index = 0;
    let res = []
    let i;
    if (nums.length === 0) {
        return res;
    }
    for (i = 1; i < nums.length; i++) {
        let range = "";
        if (nums[i] - nums[i - 1] != 1) {
            (i - index === 1 || i === index) ? range = `${nums[index]}` : range = `${nums[index]}->${nums[i - 1]}`
            res.push(range);
            index = i;
        }
    }
    index === nums.length - 1 ? res.push(`${nums[index]}`) : res.push(`${nums[index]}->${nums[nums.length - 1]}`)
    return res
};