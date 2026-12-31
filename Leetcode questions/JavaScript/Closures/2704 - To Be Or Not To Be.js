// LeetCode #2704 - To Be Or Not To Be
// Problem: https://leetcode.com/problems/to-be-or-not-to-be/
// Approach: Return an object with two closure methods that compare values and throw on mismatch.
// Complexity: O(1) time and state per comparison.

/**
 * @param {string} val
 * @return {Object}
 */
var expect = function (val) {
    return {
        toBe: function (num) {
            if (val === num) return true;
            throw new Error("Not Equal");
        },
        notToBe: function (num) {
            if (val !== num) return true;
            throw new Error("Equal");
        }
    };
};


/**
 * expect(5).toBe(5); // true
 * expect(5).notToBe(5); // throws "Equal"
 */