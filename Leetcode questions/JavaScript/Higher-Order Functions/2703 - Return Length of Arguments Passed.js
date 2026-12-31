// LeetCode #2703 - Return Length of Arguments Passed
// Problem: https://leetcode.com/problems/return-length-of-arguments-passed/
// Approach: Collect rest arguments and return their length.
// Complexity: O(1) length access; O(n) time and space if argument collection is counted.

/**
 * @param {...(null|boolean|number|string|Array|Object)} args
 * @return {number}
 */
var argumentsLength = function(...args) {
    return args.length
};

/**
 * argumentsLength(1, 2, 3); // 3
 */