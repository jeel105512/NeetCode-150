/**
 * NeetCode 15
 * LeetCode Problem 121: Best Time to Buy and Sell Stock
 * 
 * Question:
 * You are given an array prices where prices[i] is the 
 * price of a given stock on the ith day.
 * 
 * You want to maximize your profit by choosing a single 
 * day to buy one stock and choosing a different day in 
 * the future to sell that stock.
 * 
 * Return the maximum profit you can achieve from this 
 * transaction. If you cannot achieve any profit, return 0.
 * 
 * @param {number[]} prices
 * @return {number}
 */
function maxProfit(prices: number[]): number {
    /*
    if (prices.length === 0) return 0;
    
    let profit: number = 0;

    let left: number = 0;
    let right: number = 1;

    while (left < prices.length && right < prices.length) {
        if (prices[right] < prices[left]) {
            left = right;
        }

        profit = Math.max(profit, prices[right] - prices[left]);

        right += 1;
    }

    return profit;
    */

    if (prices.length === 0) return 0;

    let minPrice: number = prices[0];
    let profit: number = 0;

    for (let i = 0; i < prices.length; i++) {
        if (prices[i] < minPrice) {
            minPrice = prices[i];
        }
        
        profit = Math.max(profit, prices[i] - minPrice);
    }
    
    return profit;
};

console.log(
    `prices = [10,1,5,6,7,1]`,
    maxProfit([10, 1, 5, 6, 7, 1])
);
console.log(
    `prices = [10,8,7,5,2]`,
    maxProfit([10, 8, 7, 5, 2])
);
console.log(
    `prices = [7,1,5,3,6,4]`,
    maxProfit([7, 1, 5, 3, 6, 4])
);
console.log(
    `prices = [7,6,4,3,1]`,
    maxProfit([7, 6, 4, 3, 1])
);
