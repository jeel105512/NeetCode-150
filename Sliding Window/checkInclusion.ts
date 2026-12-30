/**
 * NeetCode 18
 * LeetCode Problem 567: Permutation in String
 * 
 * Question:
 * Given two strings s1 and s2, return true if s2 
 * contains a permutation of s1, or false otherwise.
 * 
 * In other words, return true if one of s1's permutations 
 * is the substring of s2.
 * 
 * @param {string} s1
 * @param {string} s2
 * @return {boolean}
 */
function checkInclusion(s1: string, s2: string): boolean {
    const window: number = s1.length;
    const size: number = s2.length;

    if (window > size) return false;

    const s1FrequencyMap: number[] = new Array(26).fill(0);
    const s2FrequencyMap: number[] = new Array(26).fill(0);

    for (let i = 0; i < window; i++) {
        s1FrequencyMap[s1.charCodeAt(i) - 97] += 1;
        s2FrequencyMap[s2.charCodeAt(i) - 97] += 1;
    }

    for (let j = 0; j < size - window; j++) {
        if (matchFrequencyMaps(s1FrequencyMap, s2FrequencyMap)) return true;

        s2FrequencyMap[s2.charCodeAt(j) - 97] -= 1;
        s2FrequencyMap[s2.charCodeAt(j + window) - 97] += 1;
    }

    /**
     * We match frequency maps at the end because, when j 
     * reaches size - window - 1, we slide the window forward 
     * to its final position ([size - window, size - 1]), update 
     * s2FrequencyMap, and then the loop exits without calling 
     * matchFrequencyMaps on that final window.
     */
    return matchFrequencyMaps(s1FrequencyMap, s2FrequencyMap);
};

function matchFrequencyMaps(freq1: number[], freq2: number[]): boolean {
    for (let i = 0; i < freq1.length; i++) {
        if (freq1[i] !== freq2[i]) return false;
    }

    return true;
};

console.log(
    `s1 = "abc", s2 = "lecabee"`,
    checkInclusion("abc", "lecabee")
);
console.log(
    `s1 = "abc", s2 = "lecaabee"`,
    checkInclusion("abc", "lecaabee")
);
console.log(
    `s1 = "ab", s2 = "eidbaooo"`,
    checkInclusion("ab", "eidbaooo")
);
console.log(
    `s1 = "ab", s2 = "eidboaoo"`,
    checkInclusion("ab", "eidboaoo")
);
console.log(
    `s1 = "adc", s2 = "dcda"`,
    checkInclusion("adc", "dcda")
);
