from collections import deque
class Solution:
    def canFinish(self, numCourses, prerequisites):
        graph = [[] for _ in range(numCourses)]
        indeg = [0]*numCourses
        for a,b in prerequisites:
            graph[b].append(a); indeg[a]+=1
        q=deque(i for i,d in enumerate(indeg) if d==0)
        done=0
        while q:
            b=q.popleft(); done+=1
            for a in graph[b]:
                indeg[a]-=1
                if indeg[a]==0: q.append(a)
        return done==numCourses
