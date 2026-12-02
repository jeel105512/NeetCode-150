/**
 * NeetCode 006
 * LeetCode Problem 238: Product of Array Except Self
 * 
 * Question:
 * Given an integer array nums, return an array answer 
 * such that answer[i] is equal to the product of all the 
 * elements of nums except nums[i].
 * 
 * The product of any prefix or suffix of nums is 
 * guaranteed to fit in a 32-bit integer.
 * 
 * You must write an algorithm that runs in O(n) time and 
 * without using the division operation.
 * 
 * @param {number[]} nums
 * @return {number[]}
 */
function productExceptSelf(nums: number[]): number[] {
    /*
    const len: number = nums.length;
    let left: number[] = new Array(len).fill(1);
    let right: number[] = new Array(len).fill(1);
    let result: number[] = [];

    for (let i = 1; i < len; i++) {
        left[i] = nums[i - 1] * left[i - 1];
    }

    for (let j = len - 2; j >= 0; j--) {
        right[j] = nums[j + 1] * right[j + 1];
    }

    for (let k = 0; k < len; k++) {
        result.push(left[k] * right[k]);
    }

    return result;
    */

    let pre: number = 1;
    let post: number = 1;
    const ans: number[] = new Array<number>(nums.length).fill(1);

    for (let i = 0; i < nums.length; i++) {
        // pre = (nums[i - 1] ?? 1) * pre;
        // ans[i] = pre;
        // or
        ans[i] = pre;
        pre *= nums[i];
    }

    for (let j = nums.length - 1; j >= 0; j--) {
        // post = (nums[j + 1] ?? 1) * post;
        // ans[j] = ans[j] * post;
        // or
        ans[j] *= post;
        post *= nums[j];
    }

    return ans;
};

console.log(
    `nums = [1,2,4,6]`,
    productExceptSelf([1, 2, 4, 6])
);
console.log(
    `nums = [-1,0,1,2,3]`,
    productExceptSelf([-1, 0, 1, 2, 3])
);
