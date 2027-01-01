// LeetCode #11 - Container With Most Water
// Problem: https://leetcode.com/problems/container-with-most-water/
// Approach: Opposite-direction Two Pointers (optimal). Track the maximum area
// and move the pointer at the shorter height inward; a narrower container
// cannot improve while retaining the limiting height.
// Time: O(n) - pointers move inward and never backwards.
// Auxiliary space: O(1) - only a fixed number of variables.

/**
 * @param {number[]} height
 * @return {number}
 */
var maxArea = function (height) {
  let left = 0;
  let right = height.length - 1;
  let res = 0;
  let tempRes = 0;
  while (left < right) {
    if (height[left] === 0) left++;
    if (height[right] === 0) right--;
    if (height[left] <= height[right]) {
      tempRes = height[left] * (right - left);
      left++;
    } else {
      tempRes = height[right] * (right - left);
      right--;
    }
    if (tempRes > res) res = tempRes;
  }
  return res;
};
