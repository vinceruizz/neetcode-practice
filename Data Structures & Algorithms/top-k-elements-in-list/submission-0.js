class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums, k) {
        const frequencies = new Map();
        const frequencyBuckets = new Map();
        for (const num of nums) {
            if (frequencies.has(num)) {
                frequencies.set(num, frequencies.get(num) + 1);
            }
            else {
                frequencies.set(num, 1);
            }
        }
        frequencies.forEach((val, key) => {
            if (frequencyBuckets.has(val)) {
                frequencyBuckets.get(val).push(key);
            }
            else {
                frequencyBuckets.set(val, [key]);
            }
        });
        const result = [];
        for (let i=nums.length; i>0; i--) {
            if (frequencyBuckets.has(i)) {
                for (const item of frequencyBuckets.get(i)) {
                    result.push(item);
                    if (result.length === k) return result;
                }
            }
        }
        return result;
    }
}
