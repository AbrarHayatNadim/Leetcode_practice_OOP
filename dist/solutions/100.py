# MIT-licensed solution: Peng-Yu Chen (walkccc); see WALKCCC-LICENSE.txt.
from __future__ import annotations


class Solution:
  def isSameTree(self, p: TreeNode | None, q: TreeNode | None) -> bool:
    if not p or not q:
      return p == q
    return (p.val == q.val and
            self.isSameTree(p.left, q.left) and
            self.isSameTree(p.right, q.right))
