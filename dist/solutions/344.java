// MIT-licensed solution: Peng-Yu Chen (walkccc); see WALKCCC-LICENSE.txt.
import java.util.*;
class Solution {
  public void reverseString(char[] s) {
    int l = 0;
    int r = s.length - 1;

    while (l < r) {
      char temp = s[l];
      s[l++] = s[r];
      s[r--] = temp;
    }
  }
}
