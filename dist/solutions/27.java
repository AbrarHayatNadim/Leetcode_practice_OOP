// MIT-licensed solution: Peng-Yu Chen (walkccc); see WALKCCC-LICENSE.txt.
import java.util.*;
class Solution {
  public int removeElement(int[] nums, int val) {
    int i = 0;

    for (final int num : nums)
      if (num != val)
        nums[i++] = num;

    return i;
  }
}
