# MIT-licensed solution: Peng-Yu Chen (walkccc); see WALKCCC-LICENSE.txt.
from __future__ import annotations


class Solution:
  def reverseWords(self, s: str) -> str:
    return ' '.join(reversed(s.split()))
