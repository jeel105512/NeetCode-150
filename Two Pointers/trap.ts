/**
 * NeetCode 14
 * LeetCode Problem 42: Trapping Rain Water
 * 
 * Question:
 * Given n non-negative integers representing an elevation 
 * map where the width of each bar is 1, compute how 
 * much water it can trap after raining.
 * 
 * @param {number[]} height
 * @return {number}
 */
function trap(height: number[]): number {
    /**
     * Strategy: Two Pointers (O(n) time, O(1) extra space)
     * Water above any bar is limited by the SHORTER of the tallest wall to its
     * left and the tallest wall to its right.
     */

    if (height.length === 0) return 0;

    let left: number = 0;
    let leftMax: number = height[left];
    let right: number = height.length - 1;
    let rightMax: number = height[right];
    let trappedWater: number = 0;

    while (left < right) {
        if (leftMax < rightMax) {
            /**
             * 1. Move `left` inward first because `leftMax` is the shorter wall (the bottleneck).
             * 2. Update `leftMax` to include the new bar so a taller bar raises the ceiling
             *    instead of producing negative water (if it's shorter, `leftMax` stays the cap).
             * 3. Add the water trapped above `height[left]` (`min(leftMax, rightMax) - height[left]`,
             *    which simplifies to `leftMax - height[left]` in this branch).
             */
            left += 1;
            leftMax = Math.max(leftMax, height[left]);
            trappedWater += leftMax - height[left];
        } else {
            /**
             * Mirror of the `left` branch: `rightMax` is less than or equal to `leftMax`,
             * so moving `right` inward and capping at `rightMax` safely traps water above
             * `height[right]` without going negative.
             */
            right -= 1;
            rightMax = Math.max(rightMax, height[right]);
            trappedWater += rightMax - height[right];
        }
    }

    return trappedWater;
};

console.log(
    `height = [0,2,0,3,1,0,1,3,2,1]`,
    trap([0, 2, 0, 3, 1, 0, 1, 3, 2, 1])
);
console.log(
    `height = [0,1,0,2,1,0,1,3,2,1,2,1]`,
    trap([0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1])
);
console.log(
    `height = [4,2,0,3,2,5]`,
    trap([4, 2, 0, 3, 2, 5])
);
