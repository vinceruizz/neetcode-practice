class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs) {
        const foundAnagrams = new Map();
        for (const str of strs) {
            const frequency = new Array(26).fill(0);
            for (const char of str) {
                const index = char.charCodeAt(0) - 97;
                frequency[index]++;
            }
            const serializedFrequency = frequency.join(",")
            if (foundAnagrams.has(serializedFrequency)) {
                foundAnagrams.get(serializedFrequency).push(str);
            }
            else {
                foundAnagrams.set(serializedFrequency, [str]);
            }
        }
        return [...foundAnagrams.values()];
    }
}
