/**
 * NeetCode 10
 * LeetCode Problem 125: Valid Palindrome
 * 
 * Question:
 * A phrase is a palindrome if, after converting all 
 * uppercase letters into lowercase letters and removing all 
 * non-alphanumeric characters, it reads the same forward 
 * and backward. Alphanumeric characters include letters 
 * and numbers.
 * 
 * Given a string s, return true if it is a palindrome, or 
 * false otherwise.
 * 
 * @param {string} s
 * @return {boolean}
 */
function isPalindrome(s: string): boolean {
    s = s.toLocaleLowerCase();
    let str: string = "";
    for (let i = 0; i < s.length; i++) {
        // if (/[^a-zA-Z0-9]/.test(s[i])) continue;
        if ((s[i] >= 'a' && s[i] < 'z') || (s[i] >= '0' && s[i] < '9')) {
            str += s[i];
        }
    }

    let left: number = 0;
    let right: number = str.length - 1;

    while (left <= right) {
        const leftCharacter: string = str[left];
        const rightCharacter: string = str[right];

        if (leftCharacter !== rightCharacter) return false;

        left += 1;
        right -= 1;
    }

    return true;
}

console.log(
    `s = "Was it a car or a cat I saw?"`,
    isPalindrome("Was it a car or a cat I saw?")
);

console.log(
    `s = "tab a cat"`,
    isPalindrome("tab a cat")
);

console.log(
    `s = ".,"`,
    isPalindrome(".,")
);
