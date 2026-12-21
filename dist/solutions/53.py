class Solution:
    def maxSubArray(self, nums):
        curr = best = nums[0]
        for i in range(1, len(nums)):
            x = nums[i]
            curr = max(x, curr + x)
            best = max(best, curr)
        return best
