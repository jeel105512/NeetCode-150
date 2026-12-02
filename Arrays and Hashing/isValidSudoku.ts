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
function isValidSudoku(board: string[][]): boolean {
    /*
    const set: Set<string> = new Set<string>();

    for (let r = 0; r < 9; r++) {
        for (let c = 0; c < 9; c++) {
            if (board[r][c] === ".") continue;

            const rowKey: string = `r${r}${board[r][c]}`;
            const colKey: string = `c${c}${board[r][c]}`;
            const boxKey: string = `r$box${Math.floor(r / 3) * 3 + Math.floor(c / 3)}${board[r][c]}`;

            if (
                set.has(rowKey) ||
                set.has(colKey) ||
                set.has(boxKey)
            ) return false;

            set.add(rowKey);
            set.add(colKey);
            set.add(boxKey);
        }
    }

    return true;
    */

    const rowSet: Set<string>[] = Array.from({ length: 9 }, () => new Set<string>());
    const colSet: Set<string>[] = Array.from({ length: 9 }, () => new Set<string>());
    const boxSet: Set<string>[] = Array.from({ length: 9 }, () => new Set<string>());

    for (let r = 0; r < 9; r++) {
        for (let c = 0; c < 9; c++) {
            const value: string = board[r][c];

            if (value === ".") continue;

            const boxIndex: number = Math.floor(r / 3) * 3 + Math.floor(c / 3);
            if (
                rowSet[r].has(value) ||
                colSet[c].has(value) ||
                boxSet[boxIndex].has(value)
            ) {
                return false;
            }

            rowSet[r].add(value);
            colSet[c].add(value);
            boxSet[boxIndex].add(value);
        }
    }

    return true;
}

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
    isValidSudoku([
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
    isValidSudoku([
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
