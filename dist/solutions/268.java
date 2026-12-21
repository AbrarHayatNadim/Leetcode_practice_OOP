// MIT-licensed solution: Peng-Yu Chen (walkccc); see WALKCCC-LICENSE.txt.
import java.util.*;
class Solution {
  public int missingNumber(int[] nums) {
    int ans = nums.length;

    for (int i = 0; i < nums.length; ++i)
      ans ^= i ^ nums[i];

    return ans;
  }
}
