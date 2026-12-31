// LeetCode #2621 - Sleep
// Problem: https://leetcode.com/problems/sleep/
// Approach: Return a Promise that resolves after a setTimeout delay.
// Complexity: O(1) setup and timer state; elapsed time depends on millis.

/**
 * @param {number} millis
 * @return {Promise}
 */
async function sleep(millis) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve(`${millis}`);
        }, millis)
    })
}

/** 
 * let t = Date.now()
 * sleep(100).then(() => console.log(Date.now() - t)) // 100
 */