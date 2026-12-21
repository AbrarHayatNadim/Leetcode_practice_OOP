class Solution {
    public int trap(int[] h) {
        int l=0,r=h.length-1,lm=0,rm=0,water=0;
        while(l<=r) {
            if(lm<=rm) {lm=Math.max(lm,h[l]);water+=lm-h[l++];}
            else {rm=Math.max(rm,h[r]);water+=rm-h[r--];}
        }
        return water;
    }
}
