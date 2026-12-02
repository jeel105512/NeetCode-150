/*
export class MinHeap {
    private heap: number[];

    constructor() {
        this.heap = [];
    };

    // Helper: Get parent index
    private getParentIndex(i: number): number {
        return Math.floor((i - 1) / 2);
    };

    // Helper: Get left child
    private getLeftChild(i: number): number {
        return (2 * i) + 1;
    };

    // Helper: Get right child
    private getRightChild(i: number): number {
        return (2 * i) + 2;
    };

    // Helper: Swap two elements in the array
    private swap(i: number, j: number): void {
        const temp: number = this.heap[i];
        this.heap[i] = this.heap[j];
        this.heap[j] = temp;
    };

    // Private: Restore heap property by moving a node UP
    private bubbleUp(index: number): void {
        while (
            index > 0 &&
            this.heap[this.getParentIndex(index)] > this.heap[index]
        ) {
            const parentIndex = this.getParentIndex(index);
            this.swap(index, parentIndex);
            index = parentIndex;
        }
    };

    // Private: Restore heap property by moving a node DOWN
    private bubbleDown(index: number): void {
        const size: number = this.heap.length;

        while (this.getLeftChild(index) < size) {
            let minIndex: number = this.getLeftChild(index);
            const rightIndex: number = this.getRightChild(index);

            if (
                rightIndex < size &&
                this.heap[rightIndex] < this.heap[minIndex]
            ) {
                minIndex = rightIndex;
            }

            if (this.heap[index] <= this.heap[minIndex]) {
                break;
            }

            this.swap(index, minIndex);
            index = minIndex;
        }
    };

    // Public: Get the size of the heap
    public size(): number {
        return this.heap.length;
    };

    // Public: Look at the minimum element withour temoving it | O(1)
    public peek(): number | null {
        return this.heap.length === 0 ? null : this.heap[0];
    };

    // Public: Insert a new value into the heap | O(log n)
    public insert(value: number): void {
        this.heap.push(value);
        this.bubbleUp(this.heap.length - 1);
    };

    // Public: Remove and return the minimum element | O(log n)
    public pool(): number | null {
        if (this.heap.length === 0) return null;
        if (this.heap.length === 1) return this.heap.pop()!;

        const min: number = this.heap[0];
        this.heap[0] = this.heap.pop()!;
        this.bubbleDown(0);

        return min;
    };
}

export class MaxHeap {
    private heap: number[];

    constructor() {
        this.heap = [];
    };

    // Helper: Get parent index
    private getParentIndex(i: number): number {
        return Math.floor((i - 1) / 2);
    };

    // Helper: Get left child
    private getLeftChild(i: number): number {
        return (2 * i) + 1;
    };

    // Helper: Get right child
    private getRightChild(i: number): number {
        return (2 * i) + 2;
    };

    // Helper: Swap two elements in the array
    private swap(i: number, j: number): void {
        const temp: number = this.heap[i];
        this.heap[i] = this.heap[j];
        this.heap[j] = temp;
    };

    // Private: Restore heap property by moving a node UP
    private bubbleUp(index: number): void {
        while (
            index > 0 &&
            this.heap[this.getParentIndex(index)] < this.heap[index]
        ) {
            const parentIndex: number = this.getParentIndex(index);
            this.swap(index, parentIndex);
            index = parentIndex;
        }
    };

    // Private: Restore heap property by moving a node DOWN
    private bubbleDown(index: number): void {
        const size: number = this.heap.length;

        while (this.getLeftChild(index) < size) {
            let maxIndex: number = this.getLeftChild(index);
            const rightIndex: number = this.getRightChild(index);

            if (
                rightIndex < size &&
                this.heap[maxIndex] < this.heap[rightIndex]
            ) {
                maxIndex = rightIndex;
            }

            if (this.heap[maxIndex] <= this.heap[index]) {
                break;
            }

            this.swap(index, maxIndex);
            index = maxIndex;
        }
    };

    // Public: Get the size of the heap
    public size(): number {
        return this.heap.length;
    };

    // Public: Look at the minimum element withour temoving it | O(1)
    public peek(): number | null {
        return this.heap.length === 0 ? null : this.heap[0];
    };

    // Public: Insert a new value into the heap | O(log n)
    public insert(value: number): void {
        this.heap.push(value);
        this.bubbleUp(this.heap.length - 1);
    };

    // Public: Remove and return the maximum element | O(log n)
    public pool(): number | null {
        if (this.heap.length === 0) return null;
        if (this.heap.length === 1) return this.heap.pop()!;

        const max: number = this.heap[0];
        this.heap[0] = this.heap.pop()!;
        this.bubbleDown(0);

        return max;
    };
}
*/

export type Comparator<T> = (a: T, b: T) => number;

export class Heap<T> {
    private readonly heap: T[] = [];
    private readonly compare: Comparator<T>;

    constructor(compare: Comparator<T>) {
        this.compare = compare;
    };

    private getParentIndex(i: number): number {
        return Math.floor((i - 1) / 2);
    };

    private getLeftChildIndex(i: number): number {
        return 2 * i + 1;
    };

    private getRightChildIndex(i: number): number {
        return 2 * i + 2;
    };

    private swap(i: number, j: number): void {
        [this.heap[i], this.heap[j]] = [this.heap[j], this.heap[i]];
    };

    private bubbleUp(index: number): void {
        while (index > 0) {
            const parentIndex = this.getParentIndex(index);
            if (this.compare(this.heap[index], this.heap[parentIndex]) >= 0) {
                break;
            }
            this.swap(index, parentIndex);
            index = parentIndex;
        }
    };

    private bubbleDown(index: number): void {
        const size = this.heap.length;

        while (true) {
            const leftIndex = this.getLeftChildIndex(index);
            const rightIndex = this.getRightChildIndex(index);
            let targetIndex = index;

            if (
                leftIndex < size &&
                this.compare(this.heap[leftIndex], this.heap[targetIndex]) < 0
            ) {
                targetIndex = leftIndex;
            }

            if (
                rightIndex < size &&
                this.compare(this.heap[rightIndex], this.heap[targetIndex]) < 0
            ) {
                targetIndex = rightIndex;
            }

            if (targetIndex === index) {
                break;
            }

            this.swap(index, targetIndex);
            index = targetIndex;
        }
    };

    // Returns the number of elements in the heap | O(1)
    public size(): number {
        return this.heap.length;
    };

    // Returns the top element without removing it | O(1)
    public peek(): T | null {
        return this.heap.length === 0 ? null : this.heap[0];
    };

    // Inserts a new value into the heap | O(log n)
    public insert(value: T): void {
        this.heap.push(value);
        this.bubbleUp(this.heap.length - 1);
    };

    // Removes and returns the top element | O(log n)
    public poll(): T | null {
        if (this.heap.length === 0) return null;
        if (this.heap.length === 1) return this.heap.pop()!;

        const top = this.heap[0];
        this.heap[0] = this.heap.pop()!;
        this.bubbleDown(0);

        return top;
    };
}

export class MinHeap extends Heap<number> {
    constructor() {
        super((a, b) => a - b);
    }
}

export class MaxHeap extends Heap<number> {
    constructor() {
        super((a, b) => b - a);
    }
}