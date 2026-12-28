// LeetCode #2622 - Cache With Time Limit
// Problem: https://leetcode.com/problems/cache-with-time-limit/
// Approach: Store values and timeout IDs in a Map, expiring keys with setTimeout.
// Complexity: O(1) average per set/get/count operation; O(k) storage for live keys and timers.

var TimeLimitedCache = function () {
    const map = new Map();
    this.map = map;
};

/** 
 * @param {number} key
 * @param {number} value
 * @param {number} duration time until expiration in ms
 * @return {boolean} if un-expired key already existed
 */
TimeLimitedCache.prototype.set = function (key, value, duration) {
    const res = this.map.has(key)
    const timeoutId = setTimeout(() => {
        this.map.delete(key);
    }, duration)
    if(res) clearTimeout(this.map.get(key).timeoutId)
    this.map.set(key, {value, timeoutId});
    return res
};

/** 
 * @param {number} key
 * @return {number} value associated with key
 */
TimeLimitedCache.prototype.get = function (key) {
    if(this.map.get(key)?.value){
        return this.map.get(key).value
    }
    return -1
};

/** 
 * @return {number} count of non-expired keys
 */
TimeLimitedCache.prototype.count = function () {
    return this.map.size;
};

/**
 * const timeLimitedCache = new TimeLimitedCache()
 * timeLimitedCache.set(1, 42, 1000); // false
 * timeLimitedCache.get(1) // 42
 * timeLimitedCache.count() // 1
 */