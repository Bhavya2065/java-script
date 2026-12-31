// LeetCode #238 - Product of Array Except Self
// Problem: https://leetcode.com/problems/product-of-array-except-self/
// Approach: Store left prefix products in the output array, then multiply by the running right suffix product.
// Complexity: O(n) time; O(1) auxiliary space excluding the output.

/**
 * @param {number[]} nums
 * @return {number[]}
 */
var productExceptSelf = function (nums) {
  let res = [1];
  let rightProduct = 1;

  for (let i = 1; i < nums.length; i++) {
    res.push(nums[i - 1] * res[i - 1]);
  }

  for (let i = nums.length - 1; i >= 0; i--) {
    if (i < nums.length - 1) rightProduct = rightProduct * nums[i + 1];
    res[i] = rightProduct * res[i];
  }

  return res;
};

console.log(productExceptSelf([1, 2, 3, 4]));
console.log(productExceptSelf([-1, 1, 0, -3, 3]));
