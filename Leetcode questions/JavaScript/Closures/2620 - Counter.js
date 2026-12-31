// LeetCode #2620 - Counter
// Problem: https://leetcode.com/problems/counter/
// Approach: Use a closure to retain and increment the counter.
// Complexity: O(1) time and state per call.

/**
 * @param {number} n
 * @return {Function} counter
 */
var createCounter = function(n) {
    
    return function () {
        return n++
    };
};

/** 
 * const counter = createCounter(10)
 * counter() // 10
 * counter() // 11
 * counter() // 12
 */