// MIT-licensed solution: Peng-Yu Chen (walkccc); see WALKCCC-LICENSE.txt.
import java.util.*;
class Solution {
  public int addDigits(int num) {
    return 1 + (num - 1) % 9;
  }
}
