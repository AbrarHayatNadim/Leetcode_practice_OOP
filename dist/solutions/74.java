class Solution {
    public boolean searchMatrix(int[][] m,int target) {
        int n=m[0].length,lo=0,hi=m.length*n-1;
        while(lo<=hi) {
            int mid=lo+(hi-lo)/2,x=m[mid/n][mid%n];
            if(x==target) return true;
            if(x<target) lo=mid+1; else hi=mid-1;
        }
        return false;
    }
}
