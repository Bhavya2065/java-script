// LeetCode #2618 - Check if Object Instance of Class
// Problem: https://leetcode.com/problems/check-if-object-instance-of-class/
// Approach: Walk the prototype chain until a matching prototype is found.
// Complexity: O(h) time for prototype chain length; O(1) auxiliary space.

/**
 * @param {*} obj
 * @param {*} classFunction
 * @return {boolean}
 */
var checkIfInstanceOf = function (obj, classFunction) {
    if (obj === null || obj === undefined || typeof classFunction !== 'function') {
        return false;
    }
    let current = Object.getPrototypeOf(obj);
    while (current !== null) {
        if (current === classFunction.prototype) {
            return true;
        }
        current = Object.getPrototypeOf(current);
    }
    return false;
};

/**
 * checkIfInstanceOf(new Date(), Date); // true
 */