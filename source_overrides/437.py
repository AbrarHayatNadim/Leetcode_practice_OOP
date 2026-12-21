from collections import defaultdict
class Solution:
    def pathSum(self, root, targetSum):
        count = defaultdict(int, {0: 1})
        def dfs(node, prefix):
            if node is None:
                return 0
            prefix += node.val
            ans = count.get(prefix - targetSum, 0)
            count[prefix] += 1
            ans += dfs(node.left, prefix) + dfs(node.right, prefix)
            count[prefix] -= 1
            if count[prefix] == 0:
                del count[prefix]
            return ans
        return dfs(root, 0)
