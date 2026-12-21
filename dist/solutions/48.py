# MIT-licensed solution: Peng-Yu Chen (walkccc); see WALKCCC-LICENSE.txt.
from __future__ import annotations
import itertools

class Solution:
  def rotate(self, matrix: list[list[int]]) -> None:
    matrix.reverse()
    for i, j in itertools.combinations(range(len(matrix)), 2):
      matrix[i][j], matrix[j][i] = matrix[j][i], matrix[i][j]
