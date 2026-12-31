// LeetCode #217 - Contains Duplicate
// Problem: https://leetcode.com/problems/contains-duplicate/
// Approach: Create a Set of the array values and compare sizes.
// A Set removes duplicates; a smaller size means duplicates exist.
// Time: O(n) average | Auxiliary space: O(n)
// Interview follow-up: inserting one element at a time allows early return.

/**
 * @param {number[]} nums
 * @return {boolean}
 */
var containDuplicate = function (nums) {
  const set = new Set(nums);
  return set.size < nums.length ? true : false;
};

// LeetCode's required function name is containsDuplicate.
console.log(containDuplicate([1, 2, 3, 1]));
console.log(containDuplicate([1, 2, 3, 4]));
console.log(containDuplicate([1, 1, 1, 3, 3, 4, 3, 2, 4, 2]));
