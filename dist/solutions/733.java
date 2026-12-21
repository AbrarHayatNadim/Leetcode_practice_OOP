import java.util.*;
class Solution {
    public int[][] floodFill(int[][] im,int sr,int sc,int color) {
        int old=im[sr][sc]; if(old==color) return im;
        Queue<int[]> q=new ArrayDeque<>(); q.add(new int[]{sr,sc});
        im[sr][sc]=color;
        int[][] d={{1,0},{-1,0},{0,1},{0,-1}};
        while(!q.isEmpty()) {
            int[] p=q.remove();
            for(int[] a:d) {
                int r=p[0]+a[0],c=p[1]+a[1];
                if(r>=0&&r<im.length&&c>=0&&c<im[0].length&&im[r][c]==old) {
                    im[r][c]=color; q.add(new int[]{r,c});
                }
            }
        }
        return im;
    }
}
