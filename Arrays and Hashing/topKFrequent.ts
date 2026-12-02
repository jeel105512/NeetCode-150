/**
 * NeetCode 005
 * LeetCode Problem 347: Top K Frequent Elements
 * 
 * @param {number[]} nums
 * @param {number} k
 * @return {number[]}
 */

import { Heap } from "../Helpers/Heap.js";

type FrequencyEntry = {
    value: number,
    freq: number,
};

function topKFrequent(nums: number[], k: number): number[] {
    const frequencyMap: Map<number, number> = new Map<number, number>();

    for (let i = 0; i < nums.length; i++) {
        if (!frequencyMap.has(nums[i])) {
            frequencyMap.set(nums[i], 0);
        }

        frequencyMap.set(nums[i], frequencyMap.get(nums[i])! + 1);
    }

    const minHeap: Heap<FrequencyEntry> = new Heap<FrequencyEntry>((a, b) => a.freq - b.freq);

    for (const [value, freq] of frequencyMap.entries()) {
        minHeap.insert({ value, freq });
        if (minHeap.size() > k) {
            minHeap.poll();
        }
    }

    const result: number[] = [];
    while (minHeap.size() > 0) {
        result.push(minHeap.poll()!.value);
    }

    return result;
};

console.log(
    `nums = [1,2,2,3,3,3], k = 2`,
    topKFrequent([1, 2, 2, 3, 3, 3], 2)
);
console.log(
    `nums = [7,7], k = 1`,
    topKFrequent([7, 7], 1)
);
