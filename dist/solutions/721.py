from collections import defaultdict
class Solution:
    def accountsMerge(self, accounts):
        parent = {}
        name = {}
        def find(x):
            parent.setdefault(x, x)
            while x != parent[x]:
                parent[x] = parent[parent[x]]
                x = parent[x]
            return x
        def union(a, b):
            parent[find(b)] = find(a)
        for account in accounts:
            for email in account[1:]:
                name[email] = account[0]
                union(account[1], email)
        groups = defaultdict(list)
        for email in parent:
            groups[find(email)].append(email)
        return [[name[root], *sorted(emails)]
                for root, emails in groups.items()]
