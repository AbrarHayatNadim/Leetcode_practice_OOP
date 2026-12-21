class Solution:
    def permute(self, nums):
        out, path = [], []
        used = [False]*len(nums)
        def dfs():
            if len(path)==len(nums):
                out.append(path[:]); return
            for i,x in enumerate(nums):
                if used[i]: continue
                used[i]=True; path.append(x)
                dfs()
                path.pop(); used[i]=False
        dfs()
        return out
