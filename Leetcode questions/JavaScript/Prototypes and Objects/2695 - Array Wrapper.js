// LeetCode #2695 - Array Wrapper
// Problem: https://leetcode.com/problems/array-wrapper/
// Approach: Implement valueOf using reduce and toString using JSON serialization.
// Complexity: O(n) valueOf; O(n) serialization time and output space.

/**
 * @param {number[]} nums
 * @return {void}
 */

var ArrayWrapper = function (nums) {
    this.nums = nums;
};

/**
 * @return {number}
 */
ArrayWrapper.prototype.valueOf = function () {
    const res = this.nums.reduce((curVal, acc) => curVal + acc, 0)
    return res;
}

/**
 * @return {string}
 */
ArrayWrapper.prototype.toString = function () {
    return JSON.stringify(this.nums)
}

/**
 * const obj1 = new ArrayWrapper([1,2]);
 * const obj2 = new ArrayWrapper([3,4]);
 * obj1 + obj2; // 10
 * String(obj1); // "[1,2]"
 * String(obj2); // "[3,4]"
 */