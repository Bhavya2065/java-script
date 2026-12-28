// LeetCode #2665 - Counter II
// Problem: https://leetcode.com/problems/counter-ii/
// Approach: Use closure state for increment, decrement and reset methods.
// Complexity: O(1) time per operation; O(1) state space.

/**
 * @param {integer} init
 * @return { increment: Function, decrement: Function, reset: Function }
 */
var createCounter = function (init) {
  const org = init;
  return {
    increment: () => {
      return init = init + 1;
    },
    reset: () => {
      init = org
      return init;
    },
    decrement: () => {
      return init = init - 1;
    }
  }
};

/**
 * const counter = createCounter(5)
 * counter.increment(); // 6
 * counter.reset(); // 5
 * counter.decrement(); // 4
 */