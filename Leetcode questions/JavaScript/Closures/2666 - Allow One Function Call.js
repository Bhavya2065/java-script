// LeetCode #2666 - Allow One Function Call
// Problem: https://leetcode.com/problems/allow-one-function-call/
// Approach: Use closure state to allow a function to execute only once.
// Complexity: O(1) own work per call excluding callback/argument handling; O(1) state.

/**
 * @param {Function} fn
 * @return {Function}
 */
var once = function (fn) {
  let flag = 0;
  return function (...args) {
    if (flag == 0) {
      flag += 1;
      return fn(...args);
    }
  };
};


/**
 * let fn = (a,b,c) => (a + b + c)
 * let onceFn = once(fn)
 *
 * onceFn(1,2,3); // 6
 * onceFn(2,3,6); // returns undefined without calling fn
 */
