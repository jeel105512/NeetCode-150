/**
 * NeetCode 13
 * LeetCode Problem 11: Container With Most Water
 * 
 * Question:
 * You are given an integer array height of length n. 
 * There are n vertical lines drawn such that the two 
 * endpoints of the ith line are (i, 0) and (i, 
 * height[i]).
 * 
 * Find two lines that together with the x-axis form a 
 * container, such that the container contains the most 
 * water.
 * 
 * Return the maximum amount of water a container can 
 * store.
 * 
 * Notice that you may not slant the container.
 * 
 * @param {number[]} heights
 * @return {number}
 */
function maxArea(heights: number[]): number {
    let start: number = 0;
    let end: number = heights.length - 1;
    let area: number = 0;

    while (start < end) {
        const currentArea = Math.min(heights[start], heights[end]) * (end - start);
        area = Math.max(currentArea, area);

        if (heights[start] < heights[end]) {
            start += 1;
        } else {
            end -= 1;
        }
    }

    return area;
};

console.log(
    `heights = [1,7,2,5,4,7,3,6]`,
    maxArea([1, 7, 2, 5, 4, 7, 3, 6])
);
console.log(
    `heights = [2,2,2]`,
    maxArea([2, 2, 2])
);
console.log(
    `heights = [1,8,6,2,5,4,8,3,7]`,
    maxArea([1, 8, 6, 2, 5, 4, 8, 3, 7])
);
console.log(
    `heights = [1,1]`,
    maxArea([1, 1])
);
console.log(
    `heights = [1,2,1]`,
    maxArea([1, 2, 1])
);
