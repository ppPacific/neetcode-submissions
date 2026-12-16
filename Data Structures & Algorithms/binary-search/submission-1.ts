class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number}
     */
    search(nums: number[], target: number): number {
        let left = 0;
        let right = nums.length - 1;

        while (left <= right) {
            // Prevent integer overflow in very large arrays
            const mid = Math.floor(left + (right - left) / 2);

            if (nums[mid] === target) {
            return mid; // Target found, return its index
            } else if (nums[mid] < target) {
            left = mid + 1; // Search the right half
            } else {
            right = mid - 1; // Search the left half
            }
        }

        return -1;
    }
}
