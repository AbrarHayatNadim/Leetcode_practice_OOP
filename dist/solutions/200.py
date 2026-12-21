class Solution:
    def numIslands(self, grid):
        if not grid: return 0
        m, n = len(grid), len(grid[0])
        count = 0
        for r in range(m):
            for c in range(n):
                if grid[r][c] != '1': continue
                count += 1
                grid[r][c] = '0'
                stack = [(r,c)]
                while stack:
                    i,j = stack.pop()
                    for a,b in [(i-1,j),(i+1,j),(i,j-1),(i,j+1)]:
                        if 0<=a<m and 0<=b<n and grid[a][b]=='1':
                            grid[a][b]='0'
                            stack.append((a,b))
        return count
