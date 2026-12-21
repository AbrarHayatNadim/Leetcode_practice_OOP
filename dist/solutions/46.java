import java.util.*;
class Solution {
    public List<List<Integer>> permute(int[] nums) {
        List<List<Integer>> out=new ArrayList<>();
        dfs(nums,new boolean[nums.length],new ArrayList<>(),out);
        return out;
    }
    void dfs(int[] a,boolean[] used,List<Integer> p,List<List<Integer>> out) {
        if(p.size()==a.length) {out.add(new ArrayList<>(p));return;}
        for(int i=0;i<a.length;i++) if(!used[i]) {
            used[i]=true; p.add(a[i]); dfs(a,used,p,out);
            p.remove(p.size()-1); used[i]=false;
        }
    }
}
