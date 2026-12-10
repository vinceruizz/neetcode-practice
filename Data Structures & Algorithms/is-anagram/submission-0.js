class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s, t) {
        if (s.length !== t.length) {
            return false;
        }

        const found = new Map();
        for (let i=0; i<s.length; i++) {
            if (!found.has(s.at(i))) {
                found.set(s.at(i), 1)
            }
            else {
                found.set(s.at(i), found.get(s.at(i)) + 1);
            }
        }
        for (let i=0; i<t.length; i++) {
            if (!found.has(t.at(i))) {
                found.set(t.at(i), -1)
            }
            else {
                found.set(t.at(i), found.get(t.at(i)) - 1);
            }
        }
        let result = true;
        found.forEach((value, key) => {
            console.log(`Key: ${key}, Value: ${value}`)
            if (value !== 0) {
                result = false;
                return;
            }
        })
        return result;
    }
}
