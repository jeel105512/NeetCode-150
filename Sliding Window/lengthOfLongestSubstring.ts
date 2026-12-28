/**
 * NeetCode 16
 * LeetCode Problem 3: Longest Substring Without Repeating Characters
 * 
 * Question:
 * Given a string s, find the length of the longest 
 * substring without duplicate characters.
 * 
 * @param {string} s
 * @return {number}
 */
function lengthOfLongestSubstring(s: string): number {
    if (s.length <= 1) return s.length;
    
    const visitedSet: Set<string> = new Set<string>();
    let longest: number = 0;
    let left: number = 0;

    for (let right = 0; right < s.length; right++) {
        const currentCharacter: string = s[right];
        
        while (visitedSet.has(currentCharacter)) {
            visitedSet.delete(s[left]);
            left += 1;
        }

        visitedSet.add(currentCharacter);
        longest = Math.max(longest, right - left + 1);
    }

    return longest;
};

console.log(
    `s = "zxyzxyz"`,
    lengthOfLongestSubstring("zxyzxyz")
);
console.log(
    `s = "xxxx"`,
    lengthOfLongestSubstring("xxxx")
);
console.log(
    `s = "abcabcbb"`,
    lengthOfLongestSubstring("abcabcbb")
);
console.log(
    `s = "bbbbb"`,
    lengthOfLongestSubstring("bbbbb")
);
console.log(
    `s = "pwwkew"`,
    lengthOfLongestSubstring("pwwkew")
);
