class Solution:
    def getMinimumDifference(self, root):
        prev = None
        best = float('inf')
        def dfs(node):
            nonlocal prev, best
            if not node:
                return
            dfs(node.left)
            if prev is not None:
                best = min(best, node.val - prev)
            prev = node.val
            dfs(node.right)
        dfs(root)
        return best
