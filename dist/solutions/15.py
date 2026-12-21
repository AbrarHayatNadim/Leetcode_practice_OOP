class Solution:
    def threeSum(self, nums):
        nums.sort()
        out = []
        for i, x in enumerate(nums):
            if i and x == nums[i-1]:
                continue
            l, r = i+1, len(nums)-1
            while l < r:
                total = x + nums[l] + nums[r]
                if total < 0:
                    l += 1
                elif total > 0:
                    r -= 1
                else:
                    out.append([x, nums[l], nums[r]])
                    l += 1
                    r -= 1
                    while l < r and nums[l] == nums[l-1]:
                        l += 1
                    while l < r and nums[r] == nums[r+1]:
                        r -= 1
        return out
