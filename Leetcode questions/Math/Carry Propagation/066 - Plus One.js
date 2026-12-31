// LeetCode #66 - Plus One
// Problem: https://leetcode.com/problems/plus-one/
// Approach: Propagate a carry from the final digit and allocate a result array.
// Complexity: O(n) time; O(n) result space.
// Converted from the original accepted C solution; approach retained.

/**
 * @param {number[]} digits
 * @return {number[]}
 */
var plusOne = function (digits) {
    const result = new Array(digits.length + 1);
    let carry = 1;
    for (let i = digits.length - 1; i >= 0; i--) {
        const sum = digits[i] + carry;
        result[i + 1] = sum % 10;
        carry = Math.floor(sum / 10);
    }
    if (carry) {
        result[0] = carry;
    } else {
        for (let i = 0; i < digits.length; i++) {
            result[i] = result[i + 1];
        }
        result.length = digits.length;
    }
    return result;
};
