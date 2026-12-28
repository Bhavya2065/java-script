// LeetCode #119 - Pascal's Triangle II
// Problem: https://leetcode.com/problems/pascals-triangle-ii/
// Approach: Generate binomial coefficients and use symmetry to produce the row.
// Complexity: O(r) time; O(r) space for the row and temporary copies.

/**
 * @param {number} rowIndex
 * @return {number[]}
 */

 
var getRow = function (rowIndex) {
    let i;
    let res = [1];
    for (i = 0; i < Math.floor(rowIndex / 2); i++) {
        let current = res[res.length - 1];
        let next = (current * (rowIndex - i)) / (i + 1);
        res.push(next)
    }
    rowIndex % 2 === 0 ? res.push(...res.slice(0, res.length - 1).toReversed()) : res.push(...res.toReversed());
    return res;
};