// LeetCode #2629 - Function Composition
// Problem: https://leetcode.com/problems/function-composition/
// Approach: Reverse the functions and apply them consecutively to the input.
// Complexity: O(n) reversal and n callback invocations; O(1) own auxiliary state.

/**
 * @param {Function[]} functions
 * @return {Function}
 */
var compose = function (functions) {
    functions.reverse()
    return function (x) {
        for (const element of functions) {
            x = element(x)
        }
        return x;
    }
};

/**
 * const fn = compose([x => x + 1, x => 2 * x])
 * fn(4) // 9
 */