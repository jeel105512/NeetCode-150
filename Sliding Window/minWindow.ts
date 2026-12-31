/**
 * NeetCode 19
 * LeetCode Problem 76: Minimum Window Substring
 * 
 * Question:
 * Given two strings s and t of lengths m and n 
 * respectively, return the minimum window substring of 
 * s such that every character in t (including duplicates) 
 * is included in the window. If there is no such substring, 
 * return the empty string "".
 * 
 * The testcases will be generated such that the answer 
 * is unique.
 * 
 * @param {string} s
 * @param {string} t
 * @return {string}
 */
function minWindow(s: string, t: string): string {
    // A substring of `s` can't hold all of `t` if `t` is longer.
    if (t.length > s.length) return "";

    let left: number = 0;       // Left edge of our sliding window
    let unique: number = 0;     // How many distinct characters `t` needs
    let formed: number = 0;     // How many distinct characters currently meet `t`'s required count
    // Tracks [bestLength, bestLeftIndex, bestRightIndex]; -1 means "no valid window yet"
    let result: [number, number, number] = [-1, -1, -1];

    const tMap: Map<string, number> = new Map<string, number>(); // Required counts from `t`
    const sMap: Map<string, number> = new Map<string, number>(); // Current counts inside [left, right]

    // Step 1: Count how many times each character appears in `t`.
    for (const character of t) {
        tMap.set(character, (tMap.get(character) || 0) + 1);
    }
    // Number of distinct characters we need to satisfy in the window.
    unique = tMap.size;

    // Step 2: Expand the window from the right, one character at a time.
    for (let right = 0; right < s.length; right++) {
        const currentCharacter = s[right];
        sMap.set(currentCharacter, (sMap.get(currentCharacter) || 0) + 1);

        // Increment `formed` only at the exact moment a character hits its target count.
        // Using `===` (not `>=`) prevents double-counting extra copies in `s`.
        if (
            tMap.has(currentCharacter) &&
            tMap.get(currentCharacter) === sMap.get(currentCharacter)
        ) {
            formed += 1;
        }

        // Step 3: Once the window is valid (`formed === unique`), shrink it from the left
        // to find the shortest valid substring ending at `right`.
        while (left <= right && formed === unique) {
            const leftCharacter = s[left];
            const windowLength = right - left + 1;

            // Save this window if it's the first valid one or shorter than our previous best.
            if (result[0] === -1 || windowLength < result[0]) {
                result = [windowLength, left, right];
            }

            // Remove `s[left]` from the window before moving `left` forward.
            sMap.set(leftCharacter, sMap.get(leftCharacter)! - 1);

            // If dropping `s[left]` pushes us below `t`'s requirement, the window is no longer valid.
            if (
                tMap.has(leftCharacter) &&
                sMap.get(leftCharacter)! < tMap.get(leftCharacter)!
            ) {
                formed -= 1;
            }

            left += 1;
        }
    }

    // Extract the best substring if one was found; otherwise return "".
    return result[0] === -1 ? "" : s.substring(result[1], result[2] + 1);
};

console.log(
    `s = "OUZODYXAZV", t = "XYZ"`,
    minWindow("OUZODYXAZV", "XYZ")
);
console.log(
    `s = "xyz", t = "xyz"`,
    minWindow("xyz", "xyz")
);
console.log(
    `s = "x", t = "xy"`,
    minWindow("x", "xy")
);
console.log(
    `s = "ADOBECODEBANC", t = "ABC"`,
    minWindow("ADOBECODEBANC", "ABC")
);
console.log(
    `s = "a", t = "a"`,
    minWindow("a", "a")
);
console.log(
    `s = "a", t = "aa"`,
    minWindow("a", "aa")
);
