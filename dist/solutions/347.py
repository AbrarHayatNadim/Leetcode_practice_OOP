from collections import Counter
import heapq
class Solution:
    def topKFrequent(self, nums, k):
        heap = []
        for x,f in Counter(nums).items():
            heapq.heappush(heap,(f,x))
            if len(heap)>k: heapq.heappop(heap)
        return [x for f,x in heap]
