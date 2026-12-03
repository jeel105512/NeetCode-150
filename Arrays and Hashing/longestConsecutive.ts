/**
 * NeetCode 009
 * LeetCode Problem 128: Longeest Consecutive Sequence
 * 
 * Question:
 * Given an unsorted array of integers nums, return the 
 * length of the longest consecutive elements sequence.
 * 
 * You must write an algorithm that runs in O(n) time.
 * 
 * @param {number[]} nums
 * @return {number}
 */
function longestConsecutive(nums: number[]): number {
    if (nums.length === 0) return 0;

    // Put all numbers into a Set for two reasons:
    // 1. Removes duplicates (e.g., two 4s don't make a longer streak).
    // 2. Checks if a number exists in O(1) average time instead of scanning the array.
    const set: Set<number> = new Set<number>(nums);

    let longest: number = 0;

    // Loop through each unique number in the Set.
    for (const num of set) {
        // Check if `num - 1` exists in the Set.
        // If it does, `num` is NOT the start of a consecutive streak—it sits
        // in the middle or end of one. Skip it so we only start counting at
        // the very beginning of each sequence.
        if (set.has(num - 1)) continue;

        /*
        let currentLongest: number = 1;
        let currentNumber: number = num;
        while (set.has(currentNumber + 1)) {
            currentLongest += 1;
            currentNumber += 1;
        }
        */

        // `num` is confirmed to be the start of a streak, so we already have 1 number (`num`).
        let currentLongest = 1;

        // Look ahead for the next consecutive numbers:
        // When `currentLongest` is 1, we check `num + 1`.
        // When `currentLongest` is 2, we check `num + 2`, and so on.
        while (set.has(num + currentLongest)) {
            currentLongest += 1;
        }

        // Update `longest` if the streak we just counted is bigger than our previous best.
        longest = Math.max(currentLongest, longest);
    }

    return longest;
};

console.log(
    `nums = [2,20,4,10,3,4,5]`,
    longestConsecutive([2, 20, 4, 10, 3, 4, 5])
);

console.log(
    `nums = [0,3,2,5,4,6,1,1]`,
    longestConsecutive([0, 3, 2, 5, 4, 6, 1, 1])
);

console.log(
    `nums = [0,-1]`,
    longestConsecutive([0, -1])
);
