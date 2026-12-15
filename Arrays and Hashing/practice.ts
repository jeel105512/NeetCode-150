import { Heap } from "../Helpers/Heap.js";

type KFrequentElements = {
    value: number;
    freq: number;
}

class Practice {
    /**
     * NeetCode 001
     * LeetCode 217: Contains Duplicate
     * 
     * Question:
     * Given an integer array nums, return true if any value 
     * appears at least twice in the array, and return false if 
     * every element is distinct.
     * 
     * @param {number[]} nums
     * @return {boolean}
     */
    public static hasDuplicate(nums: number[]): boolean {
        const set: Set<number> = new Set<number>();

        for (let i = 0; i < nums.length; i++) {
            if (set.has(nums[i])) return true;

            set.add(nums[i]);
        }

        return false;
    };



    /**
     * NeetCode 002
     * LeetCode Problem 242: Valid Anagram
     * 
     * Question:
     * Given two strings s and t, return true if t is an 
     * anagram of s, and false otherwise.
     * 
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    public static isAnagram(s: string, t: string): boolean {
        if (s.length !== t.length) return false;

        const frequency: number[] = new Array<number>(26).fill(0);

        for (let i = 0; i < s.length; i++) {
            const sIndex = s.charCodeAt(i) - 97;
            const tIndex = t.charCodeAt(i) - 97;
            frequency[sIndex] += 1;
            frequency[tIndex] -= 1;
        }

        for (let i = 0; i < 26; i++) {
            if (frequency[i] !== 0) return false;
        }

        return true;
    };



    /**
     * NeetCode 003
     * LeetCode Problem 1: Two Sum
     * 
     * Question:
     * You are given an array of integers nums and an integer 
     * target, return indices of the two numbers such that they 
     * add up to target.
     * 
     * You may assume that each input would have exactly 
     * one solution, and you may not use the same element 
     * twice.
     * 
     * You can return the answer in any order.
     * 
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    public static twoSum(nums: number[], target: number): number[] {
        const map: Map<number, number> = new Map<number, number>();

        for (let i = 0; i < nums.length; i++) {
            if (map.has(nums[i])) {
                return [map.get(nums[i])!, i];
            }

            map.set(target - nums[i], i);
        }

        return [];
    };



    /**
     * NeetCode 004
     * LeetCode Problem 49: Group Anagrams
     * 
     * Question:
     * Given an array of strings strs, group the anagrams 
     * together. You can return the answer in any order.
     * 
     * @param {string[]} strs
     * @return {string[][]}
     */
    public static groupAnagrams(strs: string[]): string[][] {
        function frequencyString(str: string): string {
            const frequency: number[] = new Array<number>(26).fill(0);

            for (let i = 0; i < str.length; i++) {
                frequency[str.charCodeAt(i) - 97] += 1;
            }

            return frequency.join("#");
        }

        const map: Map<string, string[]> = new Map<string, string[]>();
        for (let i = 0; i < strs.length; i++) {
            const freqStr: string = frequencyString(strs[i]);

            if (!map.has(freqStr)) {
                map.set(freqStr, []);
            }

            map.get(freqStr)!.push(strs[i]);
        }

        // let result: string[][] = [];
        // for (const group of map.values()) {
        //     result.push(group);
        // }

        return [...map.values()];
    };



    /**
     * NeetCode 005
     * LeetCode Problem 347: Top K Frequent Elements
     * 
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    public static topKFrequent(nums: number[], k: number): number[] {
        const frequencyMap: Map<number, number> = new Map<number, number>();
        for (let i = 0; i < nums.length; i++) {
            frequencyMap.set(
                nums[i],
                (frequencyMap.get(nums[i]) || 0) + 1
            );
        }


        /*
        const minHeap: Heap<KFrequentElements> = new Heap<KFrequentElements>((a, b) => a.freq - b.freq);
        for (const [value, freq] of frequencyMap.entries()) {
            minHeap.insert({ value, freq });
            if (minHeap.size() > k) {
                minHeap.poll();
            }
        }
        
        let result: number[] = [];
        while(minHeap.size() > 0) {
            result.push(minHeap.poll()!.value);
        }
        
        return result;
        */

        const frequency: number[][] = [...frequencyMap.entries()].sort((a, b) => b[1] - a[1]);

        let result: number[] = [];
        for (let i = 0; i < k; i++) {
            result.push(frequency[i][0]);
        }

        return result;
    };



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
    public static productExceptSelf(nums: number[]): number[] {
        const length: number = nums.length;
        const result: number[] = new Array(length).fill(1);

        let prefix: number = 1;
        let suffix: number = 1;

        for (let i = 0; i < length; i++) {
            result[i] *= prefix;
            prefix *= nums[i];
        }

        for (let j = length - 1; j >= 0; j--) {
            result[j] *= suffix;
            suffix *= nums[j];
        }


        return result;

        /*
        result[i] *= prefix;
        prefix *= nums[i];

        prefix = 1;
        [1,2,4,6]
        
        prefix = 1;
        [1,1,1,1]
        prefix = 1;

        prefix = 1;
        [1,1,1,1]
        prefix = 2;

        prefix = 2;
        [1,1,2,1]
        prefix = 8;

        prefix = 8;
        [1,1,2,8]
        prefix = 24;
        
        loop 2;

        suffix = 1;
        result = [1,1,2,8]
        nums = [1,2,4,6]
        [48,24,12,8]
        
        result[j] *= suffix;
        suffix *= nums[j];
        
        suffix = 1;
        result = [1,1,2,8]
        suffix = 6;
        
        suffix = 6;
        result = [1,1,12,8]
        suffix = 24;

        suffix = 24;
        result = [1,24,12,8]
        suffix = 48;

        suffix = 48;
        result = [48,24,12,8]
        suffix = ...;
        */
    };



    /**
     * NeetCode 007
     * LeetCode Problem 36: Valid Sudoku
     * 
     * Question:
     * Determine if a 9 x 9 Sudoku board is valid. Only the 
     * filled cells need to be validated according to the 
     * following rules:
     * 
     * Each row must contain the digits 1-9 without 
     * repetition.
     * 
     * Each column must contain the digits 1-9 without 
     * repetition.
     * 
     * Each of the nine 3 x 3 sub-boxes of the grid must 
     * contain the digits 1-9 without repetition.
     * 
     * Note:
     * 
     * A Sudoku board (partially filled) could be valid but 
     * is not necessarily solvable.
     * 
     * Only the filled cells need to be validated according 
     * to the mentioned rules.
     * 
     * @param {character[][]} board
     * @return {boolean}
     */
    public static isValidSudoku(board: string[][]): boolean {
        const rows: Set<string>[] = Array.from({ length: 9 }, () => new Set<string>());
        const cols: Set<string>[] = Array.from({ length: 9 }, () => new Set<string>());
        const boxes: Set<string>[] = Array.from({ length: 9 }, () => new Set<string>());

        for (let r = 0; r < 9; r++) {
            for (let c = 0; c < 9; c++) {
                const value: string = board[r][c];

                if (value === ".") continue;

                const boxIndex: number = Math.floor(r / 3) * 3 + Math.floor(c / 3);

                if (
                    rows[r].has(value) ||
                    cols[c].has(value) ||
                    boxes[boxIndex].has(value)
                ) return false;

                rows[r].add(value);
                cols[c].add(value);
                boxes[boxIndex].add(value);
            }
        }

        return true;
    };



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
    public static longestConsecutive(nums: number[]): number {
        let longest: number = 0;
        const set: Set<number> = new Set<number>();

        for (let i = 0; i < nums.length; i++) {
            set.add(nums[i]);
        }

        for (let i = 0; i < nums.length; i++) {
            const num: number = nums[i];

            if (set.has(num - 1)) continue;

            let currentLongest: number = 1;
            while (set.has(num + currentLongest)) {
                currentLongest += 1;
            }

            longest = Math.max(currentLongest, longest);
        }

        return longest;
    };
}



/**
 * NeetCode 008
 * LeetCode Problem 271: Encode and Decode Strings
 * 
 * Question:
 * Design an algorithm to encode a list of strings to a string. 
 * The encoded string is then sent over the network and is 
 * decoded back to the original list of strings.
 */
class Encode_Decode {
    /**
     * @param {string[]} strs
     * @returns {string}
     */
    public static encode(strs: string[]): string {
        const key: string = String.fromCharCode(257);

        let encoded: string = "";
        for (let i = 0; i < strs.length; i++) {
            const str: string = strs[i];
            const length: number = str.length;
            encoded += `${length}${key}${str}`;
        }

        return encoded;
    };

    /**
     * @param {string} str
     * @returns {string[]}
     */
    public static decode(str: string): string[] {
        const key: string = String.fromCharCode(257);
        let decoded: string[] = [];
        let i: number = 0;

        while (i < str.length) {

            const keyIndex = str.indexOf(key, i);
            const wordLength = Number(str.slice(i, keyIndex));

            const start = keyIndex + 1;
            const end = start + wordLength;
            const word = str.slice(start, end);
            
            decoded.push(word);
            i = end;
            // console.log(keyIndex, start, end, wordLength, word);
        }

        return decoded;
    };
}

console.log("hasDuplicate:");
console.log(
    `nums = [1, 2, 3, 3]`,
    Practice.hasDuplicate([1, 2, 3, 3])
);
console.log(
    `nums = [1, 2, 3, 4]`,
    Practice.hasDuplicate([1, 2, 3, 4])
);

console.log("isAnagram:");
console.log(
    `s = "racecar", t = "carrace"`,
    Practice.isAnagram("racecar", "carrace")
);
console.log(
    `s = "jar", t = "jam"`,
    Practice.isAnagram("jar", "jam")
);
console.log(
    `s = "x", t = "x"`,
    Practice.isAnagram("x", "x")
);
console.log(
    `s = "xx", t = "bb"`,
    Practice.isAnagram("xx", "bb")
);

console.log("twoSum:");
console.log(
    `nums = [3,4,5,6], target = 7`,
    Practice.twoSum([3, 4, 5, 6], 7)
);
console.log(
    `nums = [4,5,6], target = 10`,
    Practice.twoSum([4, 5, 6], 10)
);
console.log(
    `nums = [3,2,4], target = 6`,
    Practice.twoSum([3, 2, 4], 6)
);
console.log(
    `nums = [5,5], target = 10`,
    Practice.twoSum([5, 5], 10)
);

console.log("groupAnagrams:");
console.log(
    `strs = ["act","pots","tops","cat","stop","hat"]`,
    Practice.groupAnagrams(["act", "pots", "tops", "cat", "stop", "hat"])
);
console.log(
    `strs = ["x"]`,
    Practice.groupAnagrams(["x"])
);
console.log(
    `strs = [""]`,
    Practice.groupAnagrams([""])
);
console.log(
    `strs = ["bdddddddddd","bbbbbbbbbbc"]`,
    Practice.groupAnagrams(["bdddddddddd", "bbbbbbbbbbc"])
);

console.log("topKFrequent:");
console.log(
    `nums = [1,2,2,3,3,3], k = 2`,
    Practice.topKFrequent([1, 2, 2, 3, 3, 3], 2)
);
console.log(
    `nums = [7,7], k = 1`,
    Practice.topKFrequent([7, 7], 1)
);

console.log("productExceptSelf:");
console.log(
    `nums = [1,2,4,6]`,
    Practice.productExceptSelf([1, 2, 4, 6])
);
console.log(
    `nums = [-1,0,1,2,3]`,
    Practice.productExceptSelf([-1, 0, 1, 2, 3])
);

console.log("isValidSudoku:");
console.log(
    `board = [
        ["1","2",".",".","3",".",".",".","."],
        ["4",".",".","5",".",".",".",".","."],
        [".","9","8",".",".",".",".",".","3"],
        ["5",".",".",".","6",".",".",".","4"],
        [".",".",".","8",".","3",".",".","5"],
        ["7",".",".",".","2",".",".",".","6"],
        [".",".",".",".",".",".","2",".","."],
        [".",".",".","4","1","9",".",".","8"],
        [".",".",".",".","8",".",".","7","9"]
    ]`,
    Practice.isValidSudoku([
        ["1", "2", ".", ".", "3", ".", ".", ".", "."],
        ["4", ".", ".", "5", ".", ".", ".", ".", "."],
        [".", "9", "8", ".", ".", ".", ".", ".", "3"],
        ["5", ".", ".", ".", "6", ".", ".", ".", "4"],
        [".", ".", ".", "8", ".", "3", ".", ".", "5"],
        ["7", ".", ".", ".", "2", ".", ".", ".", "6"],
        [".", ".", ".", ".", ".", ".", "2", ".", "."],
        [".", ".", ".", "4", "1", "9", ".", ".", "8"],
        [".", ".", ".", ".", "8", ".", ".", "7", "9"]
    ])
);
console.log(
    `board = [
        ["1","2",".",".","3",".",".",".","."],
        ["4",".",".","5",".",".",".",".","."],
        [".","9","1",".",".",".",".",".","3"],
        ["5",".",".",".","6",".",".",".","4"],
        [".",".",".","8",".","3",".",".","5"],
        ["7",".",".",".","2",".",".",".","6"],
        [".",".",".",".",".",".","2",".","."],
        [".",".",".","4","1","9",".",".","8"],
        [".",".",".",".","8",".",".","7","9"]
    ]`,
    Practice.isValidSudoku([
        ["1", "2", ".", ".", "3", ".", ".", ".", "."],
        ["4", ".", ".", "5", ".", ".", ".", ".", "."],
        [".", "9", "1", ".", ".", ".", ".", ".", "3"],
        ["5", ".", ".", ".", "6", ".", ".", ".", "4"],
        [".", ".", ".", "8", ".", "3", ".", ".", "5"],
        ["7", ".", ".", ".", "2", ".", ".", ".", "6"],
        [".", ".", ".", ".", ".", ".", "2", ".", "."],
        [".", ".", ".", "4", "1", "9", ".", ".", "8"],
        [".", ".", ".", ".", "8", ".", ".", "7", "9"]
    ])
);

console.log("longestConsecutive:");
console.log(
    `nums = [2,20,4,10,3,4,5]`,
    Practice.longestConsecutive([2, 20, 4, 10, 3, 4, 5])
);
console.log(
    `nums = [0,3,2,5,4,6,1,1]`,
    Practice.longestConsecutive([0, 3, 2, 5, 4, 6, 1, 1])
);
console.log(
    `nums = [0,-1]`,
    Practice.longestConsecutive([0, -1])
);

console.log("Encode and Decode Strings:");
let encodedString1: string = Encode_Decode.encode(["Hello", "World"]);
console.log(
    `encode strs = ["Hello","World"]`,
    encodedString1
);
console.log(
    `decode ${encodedString1}`,
    Encode_Decode.decode(encodedString1)
);
let encodedString2: string = Encode_Decode.encode([""]);
console.log(
    `encode strs = [""]`,
    encodedString2
);
console.log(
    `decode ${encodedString2}`,
    Encode_Decode.decode(encodedString2)
);
let encodedString3: string = Encode_Decode.encode(["", ""]);
console.log(
    `encode strs = ["",""]`,
    encodedString3
);
console.log(
    `decode ${encodedString3}`,
    Encode_Decode.decode(encodedString3)
);