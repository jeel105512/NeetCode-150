/**
 * NeetCode 12
 * LeetCode Problem 15: 3Sum
 * 
 * Question:
 * Given an integer array nums, return all the triplets 
 * [nums[i], nums[j], nums[k]] such that i != j, i != 
 * k, and j != k, and nums[i] + nums[j] + nums[k] == 
 * 0.
 * 
 * Notice that the solution set must not contain duplicate 
 * triplets.
 * 
 * @param {number[]} nums
 * @return {number[][]}
 */
function threeSum(nums: number[]): number[][] {
    nums.sort((a: number, b: number) => a - b);
    const length = nums.length;
    const result: number[][] = [];

    let index: number = 0;

    while (index < length - 2) {
        let left: number = index + 1;
        let right: number = length - 1;

        const current: number = -(nums[index]);

        while (left < right) {
            const sum: number = nums[left] + nums[right];

            if (sum === current) {
                result.push([nums[index], nums[left], nums[right]]);

                while (
                    left < right &&
                    nums[left] === nums[left + 1]
                ) {
                    left += 1;
                }
                while (
                    left < right &&
                    nums[right] === nums[right - 1]
                ) {
                    right -= 1;
                }

                left += 1;
                right -= 1;
            } else if (sum < current) {
                left += 1;
            } else {
                right -= 1;
            }
        }

        while (
            index + 1 < length &&
            nums[index] === nums[index + 1]
        ) {
            index += 1;
        }

        index += 1;

        if (index < length - 2 && nums[index] > 0) break;
    }

    return result;
};

console.log(
    `nums = [-1,0,1,2,-1,-4]`,
    threeSum([-1, 0, 1, 2, -1, -4])
);
console.log(
    `nums = [0,1,1]`,
    threeSum([0, 1, 1])
);
console.log(
    `nums = [0,0,0]`,
    threeSum([0, 0, 0])
);
console.log(
    `nums = [0,0,0,0]`,
    threeSum([0, 0, 0, 0])
);
console.log(
    `nums = [-2,0,0,2,2]`,
    threeSum([-2, 0, 0, 2, 2])
);
