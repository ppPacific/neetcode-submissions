class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums: number[], target: number): number[] {
            let old = new Map();
        for (let i=0;i<nums.length;i++){
            const comp = target - nums[i];
            if (old.has(comp)) {
            return [old.get(comp), i];
            }
            old.set(nums[i],i)
        }
    }
}
