/**
 * NeetCode 008
 * LeetCode Problem 271: Encode and Decode Strings
 * 
 * Question:
 * Design an algorithm to encode a list of strings to a string. 
 * The encoded string is then sent over the network and is 
 * decoded back to the original list of strings.
 */
class EncodeDecode {
    /**
     * @param {string[]} strs
     * @returns {string}
     */
    public static encode(strs: string[]): string {
        const key: string = String.fromCharCode(257);
        let encoded: string = "";

        for (const str of strs) {
            encoded += `${str.length}${key}${str}`;
        }

        return encoded;
    };

    /**
     * @param {string} str
     * @returns {string[]}
     */
    public static decode(str: string): string[] {
        const key: string = String.fromCharCode(257);
        const result: string[] = [];
        let index: number = 0;

        while (index < str.length) {
            const keyIndex: number = str.indexOf(key, index);
            const stringLength: number = Number(str.slice(index, keyIndex));
            const start: number = keyIndex + 1;
            const end: number = start + stringLength;

            result.push(str.slice(start, end));
            index = end;
        }

        return result;
    };
}

let encodedString1: string = EncodeDecode.encode(["Hello", "World"]);
console.log(
    `encode strs = ["Hello","World"]`,
    encodedString1
);
console.log(
    `decode ${encodedString1}`,
    EncodeDecode.decode(encodedString1)
);

let encodedString2: string = EncodeDecode.encode([""]);
console.log(
    `encode strs = [""]`,
    encodedString2
);
console.log(
    `decode ${encodedString2}`,
    EncodeDecode.decode(encodedString2)
);

let encodedString3: string = EncodeDecode.encode(["", ""]);
console.log(
    `encode strs = ["",""]`,
    encodedString3
);
console.log(
    `decode ${encodedString3}`,
    EncodeDecode.decode(encodedString3)
);
