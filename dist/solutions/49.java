import java.util.*;
class Solution {
    public List<List<String>> groupAnagrams(String[] strs) {
        Map<String,List<String>> g=new HashMap<>();
        for(String s:strs) {
            char[] a=s.toCharArray(); Arrays.sort(a);
            g.computeIfAbsent(new String(a),k->new ArrayList<>()).add(s);
        }
        return new ArrayList<>(g.values());
    }
}
