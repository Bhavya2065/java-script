// LeetCode #2619 - Array Prototype Last
// Problem: https://leetcode.com/problems/array-prototype-last/
// Approach: Extend Array.prototype with a method for retrieving the last element.
// Complexity: O(1) time; O(1) auxiliary space.

/**
 * @return {null|boolean|number|string|Array|Object}
 */

Array.prototype.last = function() {
    if(this.length === 0){
        return -1;
    }else{
        return this[this.length - 1]; 
    }
};

const arr = [1, 2, 3];
arr.last(); // 3
 