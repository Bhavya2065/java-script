// LeetCode #118 - Pascal's Triangle
// Problem: https://leetcode.com/problems/pascals-triangle/
// Approach: Build each Pascal triangle row from the preceding row.
// Complexity: O(r^2) time and output space for r rows.

/**
 * @param {number} numRows
 * @return {number[][]}
 */
var generate = function (numRows) {
    let result = [];
    for (let i = 0; i < numRows; i++) {
        let row = [];
        for (let j = 0; j <= i; j++) {
            if (j == 0 || j == i) {
                row.push(1);
            } else {
                row.push(result[i - 1][j - 1] + result[i - 1][j]);
            }
        }
        result.push(row);
    }
    return result;
};