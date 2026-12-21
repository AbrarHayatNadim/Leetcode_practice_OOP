import java.util.*;
class Solution {
    public int numIslands(char[][] g) {
        int m=g.length,n=g[0].length,count=0;
        int[][] d={{1,0},{-1,0},{0,1},{0,-1}};
        for(int i=0;i<m;i++) for(int j=0;j<n;j++) {
            if(g[i][j]!='1') continue;
            count++; g[i][j]='0';
            Deque<int[]> st=new ArrayDeque<>(); st.push(new int[]{i,j});
            while(!st.isEmpty()) {
                int[] p=st.pop();
                for(int[] a:d) {
                    int r=p[0]+a[0],c=p[1]+a[1];
                    if(r>=0&&r<m&&c>=0&&c<n&&g[r][c]=='1') {
                        g[r][c]='0'; st.push(new int[]{r,c});
                    }
                }
            }
        }
        return count;
    }
}
