class Solution {
    public int rob(int[] nums) {
        int a=0,b=0;
        for(int x:nums) {
            int next=Math.max(b,a+x);
            a=b; b=next;
        }
        return b;
    }
}
