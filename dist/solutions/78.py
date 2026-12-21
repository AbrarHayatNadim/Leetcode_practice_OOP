class Solution:
    def subsets(self, nums):
        out, path = [], []
        def dfs(i):
            if i == len(nums):
                out.append(path[:])
                return
            dfs(i+1)
            path.append(nums[i])
            dfs(i+1)
            path.pop()
        dfs(0)
        return out
