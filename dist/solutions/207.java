import java.util.*;
class Solution {
    public boolean canFinish(int n,int[][] pre) {
        List<List<Integer>> g=new ArrayList<>();
        for(int i=0;i<n;i++) g.add(new ArrayList<>());
        int[] d=new int[n];
        for(int[] p:pre){g.get(p[1]).add(p[0]);d[p[0]]++;}
        Queue<Integer> q=new ArrayDeque<>();
        for(int i=0;i<n;i++) if(d[i]==0) q.add(i);
        int done=0;
        while(!q.isEmpty()) {
            int b=q.remove(); done++;
            for(int a:g.get(b)) if(--d[a]==0) q.add(a);
        }
        return done==n;
    }
}
