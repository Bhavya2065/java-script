// LeetCode #2723 - Add Two Promises
// Problem: https://leetcode.com/problems/add-two-promises/
// Approach: Await both promises and return the sum of their resolved values.
// Complexity: O(1) own work and auxiliary space; duration depends on promise completion.

/**
 * @param {Promise} promise1
 * @param {Promise} promise2
 * @return {Promise}
 */
var addTwoPromises = async function(promise1, promise2) {
    return await promise1 + await promise2
};

/**
 * addTwoPromises(Promise.resolve(2), Promise.resolve(2))
 *   .then(console.log); // 4
 */