// LeetCode #463 - Island Perimeter
// Problem: https://leetcode.com/problems/island-perimeter/
// Approach: Count each land cell's exposed sides.
// Complexity: O(rows*cols) time; O(1) auxiliary space.

/**
 * @param {number[][]} grid
 * @return {number}
 */
var islandPerimeter = function (grid) {
    let perimeter = 0;
    for (let i = 0; i < grid.length; i++) {
        for (let j = 0; j < grid[i].length; j++) {
            if (grid[i][j] === 1) {
                if (i === 0 || grid[i - 1][j] === 0) perimeter++; // Top
                if (i === grid.length - 1 || grid[i + 1][j] === 0) perimeter++ // Bottom
                if (j === 0 || grid[i][j - 1] === 0) perimeter++; // Left
                if (j === grid[i].length - 1 || grid[i][j + 1] === 0) perimeter++; // Right
            }
        }
    }
    return perimeter;
};