class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums, target) {
        const differenceMap = new Map();
        for (let i=0; i<nums.length; i++) {
            const difference = target - nums.at(i);
            if (differenceMap.has(difference)) {
                return [differenceMap.get(difference), i];
            }
            else {
                differenceMap.set(nums.at(i), i);
            }
        }
        return [-1,-1];
    }
}
