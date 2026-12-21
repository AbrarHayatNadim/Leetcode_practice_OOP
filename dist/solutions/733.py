from collections import deque
class Solution:
    def floodFill(self, image, sr, sc, color):
        old = image[sr][sc]
        if old == color: return image
        q = deque([(sr,sc)])
        image[sr][sc] = color
        while q:
            r,c = q.popleft()
            for a,b in [(r-1,c),(r+1,c),(r,c-1),(r,c+1)]:
                if 0<=a<len(image) and 0<=b<len(image[0]) and image[a][b]==old:
                    image[a][b]=color
                    q.append((a,b))
        return image
