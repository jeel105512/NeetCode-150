/**
 * NeetCode 17
 * LeetCode Problem 424: Longest Repeating Character Replacement
 * 
 * Question:
 * You are given a string s and an integer k. You can 
 * choose any character of the string and change it to any 
 * other uppercase English character. You can perform this 
 * operation at most k times.
 * 
 * Return the length of the longest substring containing the 
 * same letter you can get after performing the above 
 * operations.
 * 
 * @param {string} s
 * @param {number} k
 * @return {number}
 */
function characterReplacement(s: string, k: number): number {
    let occuranceArray: number[] = new Array(26).fill(0);
    let left: number = 0;
    let maxOccurance: number = 0;
    let longest: number = 0;

    for (let right = 0; right < s.length; right++) {
        const rightIndex: number = s.charCodeAt(right) - 65;
        occuranceArray[rightIndex] += 1;
        maxOccurance = Math.max(maxOccurance, occuranceArray[rightIndex]);

        while ((right - left + 1) - maxOccurance > k) {
            const leftIndex: number = s.charCodeAt(left) - 65;
            occuranceArray[leftIndex] -= 1;
            left += 1;
        }

        longest = Math.max(longest, right - left + 1);
    }

    return longest;
};

console.log(
    `s = "XYYX", k = 2`,
    characterReplacement("XYYX", 2)
);
console.log(
    `s = "ABAB", k = 2`,
    characterReplacement("ABAB", 2)
);
console.log(
    `s = "AABABBA", k = 1`,
    characterReplacement("AABABBA", 1)
);
