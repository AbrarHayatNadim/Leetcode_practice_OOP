# MIT-licensed solution: Peng-Yu Chen (walkccc); see WALKCCC-LICENSE.txt.
from __future__ import annotations


class Solution:
  def searchRange(self, nums: list[int], target: int) -> list[int]:
    l = bisect_left(nums, target)
    if l == len(nums) or nums[l] != target:
      return -1, -1
    r = bisect_right(nums, target) - 1
    return l, r
