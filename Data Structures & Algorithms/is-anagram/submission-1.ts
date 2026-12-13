class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s: string, t: string): boolean {
        if (s.length !== t.length) return false
        const count = new Map();

        for (const char of s) {
            count.set(char, (count.get(char) || 0) + 1);
        }

        // 3. Decrement counts using string t
        for (const char of t) {
            if (!count.has(char) || count.get(char) === 0) {
            return false;
            }
            count.set(char, count.get(char) - 1);
        }

        return true;
    }
}
