from collections import deque
class Solution:
    def openLock(self, deadends, target):
        seen = set(deadends)
        if '0000' in seen:
            return -1
        q = deque([('0000', 0)])
        seen.add('0000')
        while q:
            state, dist = q.popleft()
            if state == target:
                return dist
            for i in range(4):
                for change in (-1, 1):
                    digit = str((int(state[i]) + change) % 10)
                    nxt = state[:i] + digit + state[i+1:]
                    if nxt not in seen:
                        seen.add(nxt)
                        q.append((nxt, dist + 1))
        return -1
