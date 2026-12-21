class Solution {
    public int maxSubArray(int[] nums) {
        int curr=nums[0],best=curr;
        for(int i=1;i<nums.length;i++) {
            curr=Math.max(nums[i],curr+nums[i]);
            best=Math.max(best,curr);
        }
        return best;
    }
}
