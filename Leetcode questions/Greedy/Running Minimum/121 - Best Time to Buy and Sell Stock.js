// LeetCode #121 - Best Time to Buy and Sell Stock
// Problem: https://leetcode.com/problems/best-time-to-buy-and-sell-stock/
// Approach: Track the minimum buy price and maximum profit.
// Complexity: O(n) time; O(1) auxiliary space.

/**
 * @param {number[]} prices
 * @return {number}
 */
var maxProfit = function (prices) {
    let profit = 0;
    let buy = prices[0];
    for (let i = 0; i < prices.length; i++) {
        if (buy > prices[i]) {
            buy = prices[i];
        } else if (profit < prices[i] - buy) {
            profit = prices[i] - buy;
        }
    }
    return profit
};