import java.util.*;
class Solution {
    public List<List<Integer>> levelOrder(TreeNode root) {
        List<List<Integer>> out=new ArrayList<>();
        if(root==null) return out;
        Queue<TreeNode> q=new ArrayDeque<>(); q.add(root);
        while(!q.isEmpty()) {
            List<Integer> level=new ArrayList<>();
            int size=q.size();
            for(int i=0;i<size;i++) {
                TreeNode n=q.remove(); level.add(n.val);
                if(n.left!=null) q.add(n.left);
                if(n.right!=null) q.add(n.right);
            }
            out.add(level);
        }
        return out;
    }
}
