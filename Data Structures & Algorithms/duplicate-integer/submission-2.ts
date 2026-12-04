class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums: number[]): boolean {
        const seen = new Set();
        for (const no of nums){
            if(seen.has(no)){
                return true
            }
            seen.add(no);
        }
        return false;
    }
}
