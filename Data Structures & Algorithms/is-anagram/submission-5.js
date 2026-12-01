class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s, t) {
        // if not same length, then not anagram
        if (s.length !== t.length) return false

        const sFreq = new Map();

        for (let i = 0; i < s.length; i++) {
            sFreq.set(s[i], (sFreq.get(s[i]) || 0) + 1);
            sFreq.set(t[i], (sFreq.get(t[i]) || 0) - 1);
        }

        for (const count of sFreq.values()) {
            if (count != 0) {
                return false
            }
        }

        return true;
    }
}
