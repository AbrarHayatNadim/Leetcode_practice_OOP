import java.util.*;
class Solution {
    public int pathSum(TreeNode root, int targetSum) {
        Map<Long,Integer> counts = new HashMap<>();
        counts.put(0L,1);
        return dfs(root,0L,targetSum,counts);
    }
    private int dfs(TreeNode n,long p,int target,Map<Long,Integer> counts) {
        if(n==null) return 0;
        p+=n.val;
        int result=counts.getOrDefault(p-target,0);
        counts.merge(p,1,Integer::sum);
        result+=dfs(n.left,p,target,counts)+dfs(n.right,p,target,counts);
        int left=counts.get(p)-1;
        if(left==0) counts.remove(p);
        else counts.put(p,left);
        return result;
    }
}
