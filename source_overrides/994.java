import java.util.*;
class Solution {
    public int orangesRotting(int[][] grid) {
        int m=grid.length, n=grid[0].length, fresh=0, minutes=0;
        Queue<int[]> q=new ArrayDeque<>();
        for(int r=0;r<m;r++) for(int c=0;c<n;c++) {
            if(grid[r][c]==2) q.add(new int[]{r,c,0});
            else if(grid[r][c]==1) fresh++;
        }
        int[][] d={{-1,0},{1,0},{0,-1},{0,1}};
        while(!q.isEmpty()) {
            int[] p=q.remove();
            minutes=p[2];
            for(int[] x:d) {
                int r=p[0]+x[0], c=p[1]+x[1];
                if(r>=0&&r<m&&c>=0&&c<n&&grid[r][c]==1) {
                    grid[r][c]=2; fresh--;
                    q.add(new int[]{r,c,minutes+1});
                }
            }
        }
        return fresh==0?minutes:-1;
    }
}
