class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums, target) {
        const seenNums = {};

        for (let idx = 0; idx < nums.length; idx++) {
            const compliment = target - nums[idx];

            if (seenNums[compliment] !== undefined) {
                return [idx, seenNums[compliment]];
            }

            seenNums[nums[idx]] = idx;
        }
    }
}