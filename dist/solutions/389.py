# MIT-licensed solution: Peng-Yu Chen (walkccc); see WALKCCC-LICENSE.txt.
from __future__ import annotations
import functools
import operator

class Solution:
  def findTheDifference(self, s: str, t: str) -> str:
    sXors = chr(functools.reduce(operator.xor, map(ord, s), 0))
    tXors = chr(functools.reduce(operator.xor, map(ord, t), 0))
    return chr(ord(sXors) ^ ord(tXors))
