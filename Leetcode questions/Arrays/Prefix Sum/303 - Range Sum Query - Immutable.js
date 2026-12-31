// LeetCode #303 - Range Sum Query - Immutable
// Problem: https://leetcode.com/problems/range-sum-query-immutable/
// Approach: Precompute prefix sums; subtract two prefix values for a range.
// Complexity: O(n) construction, O(1) query time; O(n) auxiliary space.

/**
 * @param {number[]} nums
 */
var NumArray = function (nums) {
    this.prefix = [];
    let sum = nums[0];
    for (let i = 0; i < nums.length; i++) {
        if (i === 0) {
            this.prefix.push(nums[i]);
        } else {
            sum = sum + nums[i];
            this.prefix.push(sum)
        }
    }
    this.nums = nums;
    this.res = [null];
};

/** 
 * @param {number} left 
 * @param {number} right
 * @return {number}
 */
NumArray.prototype.sumRange = function (left, right) {
    let res = 0;
    return left === 0 ? this.prefix[right] : this.prefix[right] - this.prefix[left - 1]
};

/** 
 * Your NumArray object will be instantiated and called as such:
 * var obj = new NumArray(nums)
 * var param_1 = obj.sumRange(left,right)
 */