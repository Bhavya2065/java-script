// LeetCode #2667 - Create Hello World Function
// Problem: https://leetcode.com/problems/create-hello-world-function/
// Approach: Return a closure which always returns Hello World.
// Complexity: O(1) function-body time and state.

/**
 * @return {Function}
 */
var createHelloWorld = function() {
    
    return function(...args) {
        return "Hello World"
    }
};

/**
 * const f = createHelloWorld();
 * f(); // "Hello World"
 */