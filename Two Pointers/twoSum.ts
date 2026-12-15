/**
 * NeetCode 11
 * LeetCode Problem 167: Two Sum II - Input Array Is Sorted
 * 
 * Question:
 * You are given a 1-indexed array of integers numbers 
 * that is already sorted in non-decreasing order.
 * 
 * Find two numbers such that they add up to a specific 
 * target number. Let these two numbers be 
 * numbers[index1] and numbers[index2] where 1 <= 
 * index1 < index2 <= numbers.length.
 * 
 * Return the indices of the two numbers index1 and 
 * index2 as an integer array [index1, index2] of length 
 * 2.
 * 
 * The tests are generated such that there is exactly one 
 * solution. You may not use the same element twice.
 * 
 * Your solution must use only constant extra space.
 * 
 * @param {number[]} numbers
 * @param {number} target
 * @return {number[]}
 */
function twoSum(numbers: number[], target: number): number[] {
    /*
    const length: number = numbers.length;

    for (let i = 0; i < numbers.length; i++) {
        const complement: number = target - numbers[i];

        let left: number = i + 1;
        let right: number = length - 1;

        while (left <= right) {
            const middleIndex: number = Math.floor((left + right) / 2);
            const middleValue: number = numbers[middleIndex];

            if (middleValue === complement) {
                return [i + 1, middleIndex + 1];
            } else if (middleValue < complement) {
                left = middleIndex + 1;
            } else {
                right = middleIndex - 1;
            }
        }
    }
    return [];
    */
    
    let left: number = 0;
    let right: number = numbers.length - 1;

    while (left < right) {
        const sum: number = numbers[left] + numbers[right];

        if (sum === target) {
            return [left + 1, right + 1];
        } else if (sum < target) {
            left += 1;
        } else {
            right -= 1;
        }
    }

    return [];
};

console.log(
    `numbers = [1,2,3,4], target = 3`,
    twoSum([1, 2, 3, 4], 3)
);
console.log(
    `numbers = [2,7,11,15, target = 9`,
    twoSum([2, 7, 11, 15], 9)
);
console.log(
    `numbers = [2,3,4], target = 6`,
    twoSum([2, 3, 4], 6)
);
console.log(
    `numbers = [-1,0], target = -1`,
    twoSum([-1, 0], -1)
);
