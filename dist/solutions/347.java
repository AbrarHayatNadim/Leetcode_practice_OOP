import java.util.*;
class Solution {
    public int[] topKFrequent(int[] nums,int k) {
        Map<Integer,Integer> f=new HashMap<>();
        for(int x:nums) f.merge(x,1,Integer::sum);
        PriorityQueue<Integer> pq=new PriorityQueue<>(Comparator.comparingInt(f::get));
        for(int x:f.keySet()) {
            pq.add(x); if(pq.size()>k) pq.poll();
        }
        int[] out=new int[k];
        for(int i=0;i<k;i++) out[i]=pq.remove();
        return out;
    }
}
