from collections import deque
class Solution:
    def averageOfLevels(self, root):
        if not root:
            return []
        q, output = deque([root]), []
        while q:
            n, total = len(q), 0
            for _ in range(n):
                node = q.popleft()
                total += node.val
                if node.left:
                    q.append(node.left)
                if node.right:
                    q.append(node.right)
            output.append(total / n)
        return output
