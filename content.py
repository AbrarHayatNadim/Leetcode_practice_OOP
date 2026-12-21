import json, re
from pathlib import Path
P=[]
def add(id,title,slug,difficulty,tags,priority,statement,approach,time,space,py,java,example,steps,question,answer,pitfall):
 P.append(dict(id=id,title=title,slug=slug,difficulty=difficulty,tags=tags.split('|'),priority=priority,statement=statement,approach=approach.split('|'),time=time,space=space,python=py.strip(),java=java.strip(),example=example,steps=[dict(state=s.split('~')[0],text=s.split('~')[1]) for s in steps.split('|')],question=question,answer=answer,pitfall=pitfall,url='https://leetcode.com/problems/'+slug+'/'))
add(1,'Two Sum','two-sum','Easy','Arrays|Hash Map','P1','Find two different positions whose values add to a given target.','Store seen values with their indices.|For each value x, look for target - x before storing x.|Return the stored index and current index when a match is found.','O(n) average','O(n)', '''class Solution:
    def twoSum(self, nums, target):
        seen = {}
        for i, x in enumerate(nums):
            if target - x in seen:
                return [seen[target - x], i]
            seen[x] = i
''','''import java.util.*;
class Solution {
    public int[] twoSum(int[] nums, int target) {
        Map<Integer,Integer> seen = new HashMap<>();
        for (int i=0; i<nums.length; i++) {
            int need = target - nums[i];
            if (seen.containsKey(need))
                return new int[]{seen.get(need), i};
            seen.put(nums[i], i);
        }
        return new int[0];
    }
}''','nums = [3, 8, 4, 6], target = 10','3,8,4,6~Start with an empty map.|3 → 0~At index 0, need 7; store 3.|3 → 0, 8 → 1~At index 1, need 2; store 8.|3,8,4,6~At index 2, need 6; store 4.|4 + 6 = 10~At index 3, find 4 at index 2. Return [2,3].','Why check before inserting?','It prevents using the current index twice when the target is twice its value.','Returning values instead of indices; reusing the same element.')
add(217,'Contains Duplicate','contains-duplicate','Easy','Arrays|Hash Set','P1','Determine whether an integer collection contains any repeated value.','Create an empty set.|Scan each value. Return true if already present.|Otherwise insert the value and continue.','O(n) average','O(n)', '''class Solution:
    def containsDuplicate(self, nums):
        seen = set()
        for x in nums:
            if x in seen:
                return True
            seen.add(x)
        return False''','''import java.util.*;
class Solution {
    public boolean containsDuplicate(int[] nums) {
        Set<Integer> seen = new HashSet<>();
        for (int x : nums)
            if (!seen.add(x)) return true;
        return false;
    }
}''','nums = [5, 2, 5, 9]','∅~Start with empty set.|5~Insert 5.|5,2~Insert 2.|5,2,5~5 is already in the set. Return true.','Why does a set help?','Membership lookup is O(1) on average, so a single pass is enough.','Assuming a set preserves order.')
add(242,'Valid Anagram','valid-anagram','Easy','Strings|Hash Map','P1','Check whether two strings have exactly the same character frequencies.','Reject unequal lengths.|Count characters in the first string and subtract counts from the other.|All counts must finish at zero.','O(n)','O(1) for fixed alphabet', '''from collections import Counter
class Solution:
    def isAnagram(self, s, t):
        return Counter(s) == Counter(t)''','''class Solution {
    public boolean isAnagram(String s, String t) {
        if (s.length()!=t.length()) return false;
        int[] count = new int[26];
        for (int i=0; i<s.length(); i++) {
            count[s.charAt(i)-'a']++;
            count[t.charAt(i)-'a']--;
        }
        for (int n: count) if (n!=0) return false;
        return true;
    }
}''','s = "aab", t = "aba"','a:0,b:0~Initialize counts.|a:2,b:1~Count characters of aab.|a:1,b:1~Subtract a.|a:1,b:0~Subtract b.|a:0,b:0~Subtract a. All counts are zero.','How does sorting compare?','Sorting each string costs O(n log n), while frequency counting takes O(n).','Java solution assumes lowercase English letters as in the standard problem constraints.')
add(125,'Valid Palindrome','valid-palindrome','Easy','Strings|Two Pointers','P1','Decide whether a string reads the same in both directions after ignoring punctuation, spaces and case.','Use left and right pointers.|Skip non-alphanumeric characters from each end.|Compare normalized letters and move inward; any mismatch means false.','O(n)','O(1)', '''class Solution:
    def isPalindrome(self, s):
        l, r = 0, len(s) - 1
        while l < r:
            if not s[l].isalnum():
                l += 1
            elif not s[r].isalnum():
                r -= 1
            elif s[l].lower() != s[r].lower():
                return False
            else:
                l += 1
                r -= 1
        return True''','''class Solution {
    public boolean isPalindrome(String s) {
        int l=0,r=s.length()-1;
        while(l<r) {
            char a=s.charAt(l),b=s.charAt(r);
            if(!Character.isLetterOrDigit(a)) l++;
            else if(!Character.isLetterOrDigit(b)) r--;
            else if(Character.toLowerCase(a)!=Character.toLowerCase(b)) return false;
            else { l++; r--; }
        }
        return true;
    }
}''','s = "A, b a"','A,·,b,·,a~Compare outer letters A and a.|·,b,·~Move pointers inward, skip punctuation and spaces.|b~Pointers meet; return true.','Why avoid building a cleaned string?','Two pointers can skip unwanted characters in place, using constant extra space.','Failing to handle strings of only punctuation.')
add(121,'Best Time to Buy and Sell Stock','best-time-to-buy-and-sell-stock','Easy','Arrays|Greedy','P1','Find the maximum profit from buying once and selling on a later day.','Track the lowest price seen so far.|For each day compute profit if selling today.|Keep the maximum nonnegative profit.','O(n)','O(1)', '''class Solution:
    def maxProfit(self, prices):
        low, best = float('inf'), 0
        for p in prices:
            low = min(low, p)
            best = max(best, p - low)
        return best''','''class Solution {
    public int maxProfit(int[] prices) {
        int low=Integer.MAX_VALUE,best=0;
        for(int p:prices) {
            low=Math.min(low,p);
            best=Math.max(best,p-low);
        }
        return best;
    }
}''','prices = [8, 3, 6, 2, 7]','8, best=0~Lowest price 8.|3, best=0~New minimum 3.|6, best=3~Selling at 6 gives profit 3.|2, best=3~New minimum 2.|7, best=5~Selling at 7 gives profit 5.','What is the invariant?','After each day, low is the minimum price so far and best is the best legal trade up to that day.','Subtracting global minimum from global maximum without checking chronological order.')
add(704,'Binary Search','binary-search','Easy','Arrays|Binary Search','P1','Locate a target in a sorted list, returning its index or -1.','Keep an inclusive interval [lo, hi].|Compare the midpoint and discard the half that cannot contain the target.|Stop when found or the interval becomes empty.','O(log n)','O(1)', '''class Solution:
    def search(self, nums, target):
        lo, hi = 0, len(nums) - 1
        while lo <= hi:
            mid = lo + (hi - lo) // 2
            if nums[mid] == target:
                return mid
            if nums[mid] < target:
                lo = mid + 1
            else:
                hi = mid - 1
        return -1''','''class Solution {
    public int search(int[] nums, int target) {
        int lo=0,hi=nums.length-1;
        while(lo<=hi) {
            int mid=lo+(hi-lo)/2;
            if(nums[mid]==target) return mid;
            if(nums[mid]<target) lo=mid+1;
            else hi=mid-1;
        }
        return -1;
    }
}''','nums = [1, 3, 5, 7, 9], target = 7','1,3,5,7,9~lo=0, hi=4; mid value 5.|7,9~Discard left half because 5 < 7.|7~mid=3; found index 3.','Why is binary search logarithmic?','Each comparison reduces the remaining search range by approximately half.','Using mid instead of mid+1 or mid-1 can cause an infinite loop.')
add(20,'Valid Parentheses','valid-parentheses','Easy','Strings|Stack','P1','Verify that brackets close in the correct nested order.','Push each opening bracket onto a stack.|For every closing bracket, pop and verify the matching opener.|The stack must be empty at the end.','O(n)','O(n)', '''class Solution:
    def isValid(self, s):
        pair = {')':'(', ']':'[', '}':'{'}
        stack = []
        for c in s:
            if c in pair:
                if not stack or stack.pop() != pair[c]:
                    return False
            else:
                stack.append(c)
        return not stack''','''import java.util.*;
class Solution {
    public boolean isValid(String s) {
        Deque<Character> st=new ArrayDeque<>();
        for(char c:s.toCharArray()) {
            if(c=='('||c=='['||c=='{') st.push(c);
            else {
                if(st.isEmpty()) return false;
                char a=st.pop();
                if((c==')'&&a!='(')||(c==']'&&a!='[')||(c=='}'&&a!='{')) return false;
            }
        }
        return st.isEmpty();
    }
}''','s = "{[()]}"','∅~Start empty.|{~Push opening brace.|{,[~Push square bracket.|{,[,(~Push parenthesis.|{,[~Match and pop parenthesis.|{~Match and pop square bracket.|∅~Match and pop brace. Valid.','Why use a stack instead of a queue?','The most recently opened bracket must close first, following LIFO order.','Popping an empty stack or leaving unmatched openers.')
add(206,'Reverse Linked List','reverse-linked-list','Easy','Linked List|Pointers','P1','Reverse the links of a singly linked list and return its new head.','Maintain prev, curr and a saved next node.|Redirect curr.next to prev, then advance both pointers.|Return prev after the final node.','O(n)','O(1)', '''class Solution:
    def reverseList(self, head):
        prev, curr = None, head
        while curr:
            nxt = curr.next
            curr.next = prev
            prev, curr = curr, nxt
        return prev''','''class Solution {
    public ListNode reverseList(ListNode head) {
        ListNode prev=null,curr=head;
        while(curr!=null) {
            ListNode next=curr.next;
            curr.next=prev;
            prev=curr;
            curr=next;
        }
        return prev;
    }
}''','head = 7 → 2 → 9','7,2,9~prev=null, curr=7.|7 → null~Save 2, reverse 7.|2 → 7~Save 9, reverse 2.|9 → 2 → 7~Reverse 9. Return new head 9.','Why save the next pointer first?','Changing curr.next destroys the reference to the remaining original list unless saved first.','Losing the remaining list by overwriting next.')
add(141,'Linked List Cycle','linked-list-cycle','Easy','Linked List|Two Pointers','P1','Check whether following next pointers eventually revisits a node.','Start slow and fast pointers at head.|Move slow one edge and fast two edges each iteration.|A meeting indicates a cycle; reaching null means no cycle.','O(n)','O(1)', '''class Solution:
    def hasCycle(self, head):
        slow = fast = head
        while fast and fast.next:
            slow = slow.next
            fast = fast.next.next
            if slow is fast:
                return True
        return False''','''class Solution {
    public boolean hasCycle(ListNode head) {
        ListNode s=head,f=head;
        while(f!=null&&f.next!=null) {
            s=s.next; f=f.next.next;
            if(s==f) return true;
        }
        return false;
    }
}''','A → B → C → D → B','A,A~Both pointers start at A.|B,C~Slow moves one; fast moves two.|C,B~Fast wraps around the cycle.|D,D~They meet at D; cycle found.','Why will the pointers meet in a cycle?','Inside a cycle, the fast pointer gains one node per iteration relative to slow, eventually erasing their distance.','Comparing node values instead of node identity.')
add(53,'Maximum Subarray','maximum-subarray','Medium','Arrays|Dynamic Programming','P1','Find the largest possible sum of a nonempty contiguous subarray.','Track the maximum sum ending at the current position.|Either extend the previous subarray or start a new one.|Track the largest ending sum over all positions.','O(n)','O(1)', '''class Solution:
    def maxSubArray(self, nums):
        curr = best = nums[0]
        for i in range(1, len(nums)):
            x = nums[i]
            curr = max(x, curr + x)
            best = max(best, curr)
        return best''','''class Solution {
    public int maxSubArray(int[] nums) {
        int curr=nums[0],best=curr;
        for(int i=1;i<nums.length;i++) {
            curr=Math.max(nums[i],curr+nums[i]);
            best=Math.max(best,curr);
        }
        return best;
    }
}''','nums = [-4, 3, -1, 5, -6]','-4~Ending sum -4; best -4.|3~Start anew at 3; best 3.|3,-1~Extend: ending sum 2.|3,-1,5~Extend: sum 7; best 7.|-6~Ending sum 1; best remains 7.','Why initialize from the first element?','A nonempty answer is required, so an all-negative array must return its largest negative value.','Initializing best to zero fails all-negative inputs.')
add(70,'Climbing Stairs','climbing-stairs','Easy','Dynamic Programming|Math','P1','Count ways to reach stair n when a move climbs one or two steps.','Define ways(k) = ways(k-1) + ways(k-2).|Use ways(0)=1 and ways(1)=1.|Update two previous results iteratively.','O(n)','O(1)', '''class Solution:
    def climbStairs(self, n):
        a, b = 1, 1
        for _ in range(n):
            a, b = b, a + b
        return a''','''class Solution {
    public int climbStairs(int n) {
        int a=1,b=1;
        for(int i=0;i<n;i++) {
            int next=a+b;
            a=b; b=next;
        }
        return a;
    }
}''','n = 4','1,1~ways(0)=1, ways(1)=1.|1,2~ways(2)=2.|2,3~ways(3)=3.|3,5~ways(4)=5.','Why is naive recursion inefficient?','It recomputes overlapping subproblems exponentially many times.','Confusing the count of ways with the number of moves.')
add(3,'Longest Substring Without Repeating Characters','longest-substring-without-repeating-characters','Medium','Strings|Sliding Window|Hash Map','P1','Find the maximum length of a contiguous substring with distinct characters.','Maintain a window and a map of last seen positions.|When a duplicate appears inside the window, advance left beyond its old location.|Update the best window length.','O(n) average','O(min(n, alphabet))', '''class Solution:
    def lengthOfLongestSubstring(self, s):
        last = {}
        left = best = 0
        for right, c in enumerate(s):
            if c in last:
                left = max(left, last[c] + 1)
            last[c] = right
            best = max(best, right - left + 1)
        return best''','''import java.util.*;
class Solution {
    public int lengthOfLongestSubstring(String s) {
        Map<Character,Integer> last=new HashMap<>();
        int left=0,best=0;
        for(int r=0;r<s.length();r++) {
            char c=s.charAt(r);
            if(last.containsKey(c)) left=Math.max(left,last.get(c)+1);
            last.put(c,r);
            best=Math.max(best,r-left+1);
        }
        return best;
    }
}''','s = "abcaef"','a~Window a; best 1.|a,b~Window ab; best 2.|a,b,c~Window abc; best 3.|b,c,a~Duplicate a; move left to 1.|b,c,a,e~Window bcae; best 4.|b,c,a,e,f~Window bcaef; best 5.','Why use max when moving left?','An old occurrence outside the active window must never move the left pointer backward.','Confusing substring with subsequence.')
add(15,'3Sum','3sum','Medium','Arrays|Sorting|Two Pointers','P2','Find unique value triplets with sum zero.','Sort the array and fix one value at a time.|Use two pointers on the remaining suffix to find the required pair.|Skip duplicate fixed values and duplicate pair values after each match.','O(n²)','O(n) sorting copy in Python; output excluded', '''class Solution:
    def threeSum(self, nums):
        nums.sort()
        out = []
        for i, x in enumerate(nums):
            if i and x == nums[i-1]:
                continue
            l, r = i+1, len(nums)-1
            while l < r:
                total = x + nums[l] + nums[r]
                if total < 0:
                    l += 1
                elif total > 0:
                    r -= 1
                else:
                    out.append([x, nums[l], nums[r]])
                    l += 1
                    r -= 1
                    while l < r and nums[l] == nums[l-1]:
                        l += 1
                    while l < r and nums[r] == nums[r+1]:
                        r -= 1
        return out''','''import java.util.*;
class Solution {
    public List<List<Integer>> threeSum(int[] nums) {
        Arrays.sort(nums);
        List<List<Integer>> out=new ArrayList<>();
        for(int i=0;i<nums.length;i++) {
            if(i>0&&nums[i]==nums[i-1]) continue;
            int l=i+1,r=nums.length-1;
            while(l<r) {
                int sum=nums[i]+nums[l]+nums[r];
                if(sum<0) l++;
                else if(sum>0) r--;
                else {
                    out.add(Arrays.asList(nums[i],nums[l],nums[r]));
                    l++; r--;
                    while(l<r&&nums[l]==nums[l-1]) l++;
                    while(l<r&&nums[r]==nums[r+1]) r--;
                }
            }
        }
        return out;
    }
}''','nums = [-3, 2, 1, -1, 0]','-3,-1,0,1,2~Sort the values.|-3,-1,2~Sum -2; raise left pointer.|-3,0,2~Sum -1; raise left pointer.|-3,1,2~Sum 0; record triplet.|-1,0,2~Next fixed value -1; sum 1, lower right.|-1,0,1~Sum 0; record triplet.','Why sort before using two pointers?','In sorted order, increasing left increases the sum and decreasing right decreases it.','Forgetting duplicate removal or returning index triplets.')
add(11,'Container With Most Water','container-with-most-water','Medium','Arrays|Two Pointers|Greedy','P2','Choose two vertical lines that maximize the area between them.','Start at the outermost pair.|Compute width times the shorter height.|Move the shorter side inward because keeping it cannot improve area with reduced width.','O(n)','O(1)', '''class Solution:
    def maxArea(self, height):
        l, r, best = 0, len(height)-1, 0
        while l < r:
            best = max(best, (r-l)*min(height[l],height[r]))
            if height[l] <= height[r]: l += 1
            else: r -= 1
        return best''','''class Solution {
    public int maxArea(int[] h) {
        int l=0,r=h.length-1,best=0;
        while(l<r) {
            best=Math.max(best,(r-l)*Math.min(h[l],h[r]));
            if(h[l]<=h[r]) l++; else r--;
        }
        return best;
    }
}''','heights = [2, 6, 3, 5]','2,6,3,5~Area 3 × 2 = 6.|6,3,5~Move left. Area 2 × 5 = 10.|6,3~Move right. Area 1 × 3 = 3; best 10.','Why can we discard the smaller height?','For a fixed shorter wall, moving the other wall inward reduces width without increasing the limiting height.','Using max height instead of min height.')
add(21,'Merge Two Sorted Lists','merge-two-sorted-lists','Easy','Linked List|Pointers','P1','Combine two sorted linked lists into one sorted list by relinking nodes.','Use a dummy head and tail pointer.|Append the smaller current node and advance its source.|Attach the rest of the nonempty list and return dummy.next.','O(m+n)','O(1)', '''class Solution:
    def mergeTwoLists(self, list1, list2):
        dummy = tail = ListNode()
        while list1 and list2:
            if list1.val <= list2.val:
                tail.next, list1 = list1, list1.next
            else:
                tail.next, list2 = list2, list2.next
            tail = tail.next
        tail.next = list1 or list2
        return dummy.next''','''class Solution {
    public ListNode mergeTwoLists(ListNode a,ListNode b) {
        ListNode dummy=new ListNode(0),tail=dummy;
        while(a!=null&&b!=null) {
            if(a.val<=b.val) {tail.next=a;a=a.next;}
            else {tail.next=b;b=b.next;}
            tail=tail.next;
        }
        tail.next=a!=null?a:b;
        return dummy.next;
    }
}''','a = [1, 6], b = [2, 4]','1,6 / 2,4~Compare first nodes.|1~Choose 1 from a.|1,2~Choose 2 from b.|1,2,4~Choose 4 from b.|1,2,4,6~Attach remaining a.','What is the dummy node for?','It removes the special case of constructing the first output node.','Returning dummy instead of dummy.next.')
add(104,'Maximum Depth of Binary Tree','maximum-depth-of-binary-tree','Easy','Trees|Recursion|DFS','P1','Return the maximum number of nodes along a root-to-leaf path.','Depth of null is zero.|Recursively calculate depth of left and right children.|Return one plus the larger depth.','O(n)','O(h) call stack', '''class Solution:
    def maxDepth(self, root):
        if not root:
            return 0
        return 1 + max(self.maxDepth(root.left), self.maxDepth(root.right))''','''class Solution {
    public int maxDepth(TreeNode root) {
        if(root==null) return 0;
        return 1+Math.max(maxDepth(root.left),maxDepth(root.right));
    }
}''','tree = [4, 2, 9, 1]','4~Visit root 4.|4,2,1~Left branch reaches leaf 1.|1:1,2:2~Return depths upward on left.|9:1~Right child has depth 1.|4:3~Root depth = 1 + max(2,1) = 3.','What is h in the space complexity?','The height of the tree, equal to the deepest recursion stack. It is O(log n) for balanced trees and O(n) in a skewed tree.','Returning zero for a leaf instead of one.')
add(226,'Invert Binary Tree','invert-binary-tree','Easy','Trees|Recursion|DFS','P1','Mirror a binary tree by swapping each node’s left and right children.','Return immediately at null nodes.|Swap the children of the current node.|Recursively invert both child subtrees.','O(n)','O(h)', '''class Solution:
    def invertTree(self, root):
        if root:
            root.left, root.right = self.invertTree(root.right), self.invertTree(root.left)
        return root''','''class Solution {
    public TreeNode invertTree(TreeNode root) {
        if(root==null) return null;
        TreeNode left=invertTree(root.left);
        root.left=invertTree(root.right);
        root.right=left;
        return root;
    }
}''','tree = [4, 2, 7, 1, 3, 6, 9]','4 / 2,7~Root with left 2 and right 7.|2 / 1,3~Mirror subtree 2: swap 1 and 3.|7 / 6,9~Mirror subtree 7: swap 6 and 9.|4 / 7,2~Swap mirrored children at root.','Do we need to create new nodes?','No. The tree can be changed in place unless immutability is required.','Swapping one child before saving the other.')
add(102,'Binary Tree Level Order Traversal','binary-tree-level-order-traversal','Medium','Trees|BFS|Queue','P1','Group node values by their depth, from the root down.','Place root in a queue.|At each iteration process exactly the queue size at the start of that level.|Enqueue children for the next level.','O(n)','O(w) auxiliary, w = maximum width', '''from collections import deque
class Solution:
    def levelOrder(self, root):
        if not root: return []
        q, out = deque([root]), []
        while q:
            level = []
            for _ in range(len(q)):
                node = q.popleft()
                level.append(node.val)
                if node.left: q.append(node.left)
                if node.right: q.append(node.right)
            out.append(level)
        return out''','''import java.util.*;
class Solution {
    public List<List<Integer>> levelOrder(TreeNode root) {
        List<List<Integer>> out=new ArrayList<>();
        if(root==null) return out;
        Queue<TreeNode> q=new ArrayDeque<>(); q.add(root);
        while(!q.isEmpty()) {
            List<Integer> level=new ArrayList<>();
            int size=q.size();
            for(int i=0;i<size;i++) {
                TreeNode n=q.remove(); level.add(n.val);
                if(n.left!=null) q.add(n.left);
                if(n.right!=null) q.add(n.right);
            }
            out.add(level);
        }
        return out;
    }
}''','tree = [5, 2, 8, 1, 3]','5~Queue contains root; level [5].|2,8~Process next queue layer; level [2,8].|1,3~Process final queue layer; level [1,3].|∅~Return [[5],[2,8],[1,3]].','Why record queue size before iterating?','Children are added while processing the current level, and should only be processed in the next level.','Using a loop condition that changes when children are enqueued.')
add(98,'Validate Binary Search Tree','validate-binary-search-tree','Medium','Trees|BST|DFS','P1','Verify that every node meets the strict ordering rule for its entire subtree.','Carry lower and upper bounds down the tree.|Check that each node is strictly within its bounds.|For left children tighten the upper bound; for right children tighten the lower bound.','O(n)','O(h)', '''class Solution:
    def isValidBST(self, root):
        def valid(node, lo, hi):
            if not node: return True
            if not lo < node.val < hi: return False
            return (valid(node.left, lo, node.val) and
                    valid(node.right, node.val, hi))
        return valid(root, float('-inf'), float('inf'))''','''class Solution {
    public boolean isValidBST(TreeNode root) {
        return valid(root, Long.MIN_VALUE, Long.MAX_VALUE);
    }
    private boolean valid(TreeNode n,long lo,long hi) {
        if(n==null) return true;
        if(n.val<=lo||n.val>=hi) return false;
        return valid(n.left,lo,n.val)&&valid(n.right,n.val,hi);
    }
}''','tree = [5, 2, 8, null, null, 4]','5~Root has no finite bounds.|2~Left child must be < 5. Pass.|8~Right child must be > 5. Pass.|4~Left child of 8 must be > 5 and < 8. Fail.','Why is checking only immediate children insufficient?','A descendant may obey its parent but violate an ancestor’s ordering constraint.','Allowing equal values where strict ordering is required.')
add(200,'Number of Islands','number-of-islands','Medium','Graphs|DFS|Matrix','P1','Count connected groups of land cells in a binary grid using four-direction adjacency.','Visit each grid cell.|When unvisited land appears, count a new island and flood-fill its connected land.|Mark visited cells so each island is counted once.','O(rows × cols)','O(rows × cols) worst case', '''class Solution:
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
        return count''','''import java.util.*;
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
}''','grid = [[1,1,0],[0,1,0],[0,0,1]]','110 / 010 / 001~Scan first cell: discover island 1.|000 / 000 / 001~Flood connected land at (0,0),(0,1),(1,1).|000 / 000 / 000~Discover and flood island 2 at (2,2).|count=2~All cells visited; answer 2.','How is this relevant to image analysis?','Connected-component labeling identifies contiguous foreground regions in binary masks, such as segmented tissue regions.','Counting diagonal contacts as connected; mutating input when it must be preserved.')
add(733,'Flood Fill','flood-fill','Easy','Matrix|Graphs|BFS','P1','Recolor the connected component containing a specified pixel.','Remember the original pixel color.|If the new color matches the old one, return immediately.|Use BFS or DFS to recolor adjacent pixels of the original color.','O(rows × cols)','O(rows × cols) worst case', '''from collections import deque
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
        return image''','''import java.util.*;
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
}''','image = [[1,1,0],[1,0,1]], start = (0,0), color = 2','110 / 101~Original grid.|210 / 101~Recolor seed (0,0).|220 / 201~Explore adjacent matching pixels.|220 / 201~Unconnected 1 at (1,2) stays unchanged.','Why mark a node when it is enqueued?','It prevents multiple queue entries and repeated work for the same pixel.','Infinite revisiting when old and new colors are equal.')
add(198,'House Robber','house-robber','Medium','Dynamic Programming|Arrays','P1','Maximize selected nonadjacent values in a line.','At each position, choose to skip or take the current value.|Taking it adds to the optimum ending two positions earlier.|Track two previous optimums, eliminating the DP array.','O(n)','O(1)', '''class Solution:
    def rob(self, nums):
        prev2 = prev1 = 0
        for x in nums:
            prev2, prev1 = prev1, max(prev1, prev2 + x)
        return prev1''','''class Solution {
    public int rob(int[] nums) {
        int a=0,b=0;
        for(int x:nums) {
            int next=Math.max(b,a+x);
            a=b; b=next;
        }
        return b;
    }
}''','nums = [3, 8, 4, 7]','0,0~Two initial optimums are zero.|0,3~Take 3.|3,8~Take 8 rather than 3.|8,8~Skip 4; 3 + 4 < 8.|8,15~Take 7 plus best through index 1: 15.','What is the recurrence?','dp[i] = max(dp[i-1], nums[i] + dp[i-2]).','Using the current value of prev1 when computing the take option.')
add(322,'Coin Change','coin-change','Medium','Dynamic Programming','P2','Find the minimum number of coins that make an exact amount, with unlimited copies of each denomination.','Set dp[0]=0 and all other amounts to infinity.|For each amount, try every usable coin and update from a smaller amount.|Return -1 if target amount remains unreachable.','O(amount × number of coins)','O(amount)', '''class Solution:
    def coinChange(self, coins, amount):
        dp = [amount+1] * (amount+1)
        dp[0] = 0
        for a in range(1, amount+1):
            for c in coins:
                if c <= a:
                    dp[a] = min(dp[a], dp[a-c]+1)
        return dp[amount] if dp[amount]<=amount else -1''','''import java.util.*;
class Solution {
    public int coinChange(int[] coins,int amount) {
        int[] dp=new int[amount+1]; Arrays.fill(dp,amount+1); dp[0]=0;
        for(int a=1;a<=amount;a++) for(int c:coins)
            if(c<=a) dp[a]=Math.min(dp[a],dp[a-c]+1);
        return dp[amount]>amount?-1:dp[amount];
    }
}''','coins = [1, 3, 4], amount = 6','0,∞,∞,∞,∞,∞,∞~Initialize dp.|0,1,2,1~Fill amounts 1,2,3.|0,1,2,1,1,2~Fill amounts 4 and 5.|0,1,2,1,1,2,2~For amount 6, use 3 + 3. Answer 2.','Why does greedy fail here?','Taking the largest coin 4 leaves 2 to fill with ones, while two coins of value 3 are optimal.','Confusing minimum coins with the number of combinations.')
add(78,'Subsets','subsets','Medium','Backtracking|Recursion','P2','Generate every subset of a list of distinct integers.','Start with an empty path.|At every index choose to include the value or exclude it.|Save a copy at each leaf; restore the path when backtracking.','O(n × 2^n)','O(n) auxiliary, excluding output', '''class Solution:
    def subsets(self, nums):
        out, path = [], []
        def dfs(i):
            if i == len(nums):
                out.append(path[:])
                return
            dfs(i+1)
            path.append(nums[i])
            dfs(i+1)
            path.pop()
        dfs(0)
        return out''','''import java.util.*;
class Solution {
    public List<List<Integer>> subsets(int[] nums) {
        List<List<Integer>> out=new ArrayList<>();
        dfs(nums,0,new ArrayList<>(),out);
        return out;
    }
    void dfs(int[] a,int i,List<Integer> p,List<List<Integer>> out) {
        if(i==a.length) {out.add(new ArrayList<>(p));return;}
        dfs(a,i+1,p,out);
        p.add(a[i]); dfs(a,i+1,p,out); p.remove(p.size()-1);
    }
}''','nums = [2, 5]','[]~Start with empty path.|[] / [5]~Exclude 2; exclude or include 5.|[2] / [2,5]~Include 2; exclude or include 5.|4 subsets~Return all four leaves.','Why do we copy the path?','Without a copy, saved results would reference the same mutable list that changes during traversal.','Forgetting to undo the include decision.')
add(46,'Permutations','permutations','Medium','Backtracking|Recursion','P2','Arrange all distinct input elements in every possible ordering.','Keep a path and a used-index array.|At each position try every unused element.|Restore the used flag and path after recursive exploration.','O(n × n!)','O(n) auxiliary, excluding output', '''class Solution:
    def permute(self, nums):
        out, path = [], []
        used = [False]*len(nums)
        def dfs():
            if len(path)==len(nums):
                out.append(path[:]); return
            for i,x in enumerate(nums):
                if used[i]: continue
                used[i]=True; path.append(x)
                dfs()
                path.pop(); used[i]=False
        dfs()
        return out''','''import java.util.*;
class Solution {
    public List<List<Integer>> permute(int[] nums) {
        List<List<Integer>> out=new ArrayList<>();
        dfs(nums,new boolean[nums.length],new ArrayList<>(),out);
        return out;
    }
    void dfs(int[] a,boolean[] used,List<Integer> p,List<List<Integer>> out) {
        if(p.size()==a.length) {out.add(new ArrayList<>(p));return;}
        for(int i=0;i<a.length;i++) if(!used[i]) {
            used[i]=true; p.add(a[i]); dfs(a,used,p,out);
            p.remove(p.size()-1); used[i]=false;
        }
    }
}''','nums = [4, 9]','[]~Start with no chosen values.|4~Choose 4 first.|4,9~Choose 9; record [4,9].|9~Backtrack, then choose 9 first.|9,4~Choose 4; record [9,4].','What makes permutations factorial?','There are n choices for the first position, n-1 for the next, and so on.','Leaving used set to true after returning from recursion.')
add(347,'Top K Frequent Elements','top-k-frequent-elements','Medium','Arrays|Hash Map|Heap','P2','Return k values with the highest occurrence counts.','Count occurrences in a hash map.|Maintain a min heap of size at most k ordered by frequency.|Remove the least frequent entry whenever the heap exceeds k.','O(n + u log k)','O(u + k)', '''from collections import Counter
import heapq
class Solution:
    def topKFrequent(self, nums, k):
        heap = []
        for x,f in Counter(nums).items():
            heapq.heappush(heap,(f,x))
            if len(heap)>k: heapq.heappop(heap)
        return [x for f,x in heap]''','''import java.util.*;
class Solution {
    public int[] topKFrequent(int[] nums,int k) {
        Map<Integer,Integer> f=new HashMap<>();
        for(int x:nums) f.merge(x,1,Integer::sum);
        PriorityQueue<Integer> pq=new PriorityQueue<>(Comparator.comparingInt(f::get));
        for(int x:f.keySet()) {
            pq.add(x); if(pq.size()>k) pq.poll();
        }
        int[] out=new int[k];
        for(int i=0;i<k;i++) out[i]=pq.remove();
        return out;
    }
}''','nums = [6,6,6,4,4,8], k = 2','6:3,4:2,8:1~Count frequencies.|6:3~Insert 6.|4:2,6:3~Insert 4.|8:1,4:2,6:3~Insert 8, then pop lowest frequency.|4:2,6:3~Return 4 and 6; order not important.','Why use a min heap rather than max heap?','A bounded min heap exposes the weakest retained candidate so it can be removed in O(log k).','Comparing values instead of their frequencies.')
add(155,'Min Stack','min-stack','Medium','OOP|Stack|Design','P1','Design a stack supporting push, pop, top, and minimum lookup in constant time.','Store each pushed value together with the minimum at that moment.|When pushing, compare against the previous minimum.|Popping automatically restores the previous minimum.','O(1) per operation','O(n)', '''class MinStack:
    def __init__(self):
        self.stack = []
    def push(self, val):
        m = min(val,self.stack[-1][1]) if self.stack else val
        self.stack.append((val,m))
    def pop(self):
        self.stack.pop()
    def top(self):
        return self.stack[-1][0]
    def getMin(self):
        return self.stack[-1][1]''','''import java.util.*;
class MinStack {
    private final Deque<int[]> st=new ArrayDeque<>();
    public MinStack() {}
    public void push(int val) {
        int m=st.isEmpty()?val:Math.min(val,st.peek()[1]);
        st.push(new int[]{val,m});
    }
    public void pop(){st.pop();}
    public int top(){return st.peek()[0];}
    public int getMin(){return st.peek()[1];}
}''','push(5), push(2), push(7), pop(), pop()','5:5~Push value 5, minimum 5.|5:5,2:2~Push 2, minimum 2.|5:5,2:2,7:2~Push 7, minimum remains 2.|5:5,2:2~Pop 7. Minimum 2.|5:5~Pop 2; restored minimum 5.','How does this demonstrate encapsulation?','The class hides its internal representation and exposes only a small stack interface that preserves the invariant.','Tracking only one global minimum without restoring older minimums.')
add(136,'Single Number','single-number','Easy','Arrays|Bit Manipulation','P2','In a list where every number except one occurs twice, return the unique value.','Initialize an XOR accumulator to zero.|XOR every number into it.|Equal values cancel because x XOR x = 0.','O(n)','O(1)', '''class Solution:
    def singleNumber(self, nums):
        ans = 0
        for x in nums:
            ans ^= x
        return ans''','''class Solution {
    public int singleNumber(int[] nums) {
        int ans=0;
        for(int x:nums) ans^=x;
        return ans;
    }
}''','nums = [6, 3, 6]','0~Accumulator begins at zero.|6~0 XOR 6 = 6.|5~6 XOR 3 = 5.|3~5 XOR 6 = 3.','Which XOR properties matter?','Associativity, commutativity, identity with zero and self-cancellation allow equal pairs to disappear.','Applying XOR to a problem with arbitrary repetition counts.')
add(238,'Product of Array Except Self','product-of-array-except-self','Medium','Arrays|Prefix Sum','P1','For each position, compute the product of all other entries without division.','Fill output with products strictly to the left.|Scan from right while tracking the product strictly to the right.|Multiply each output entry by the right product.','O(n)','O(1) auxiliary excluding output', '''class Solution:
    def productExceptSelf(self, nums):
        out = [1]*len(nums)
        left = 1
        for i,x in enumerate(nums):
            out[i] = left
            left *= x
        right = 1
        for i in range(len(nums)-1,-1,-1):
            out[i] *= right
            right *= nums[i]
        return out''','''class Solution {
    public int[] productExceptSelf(int[] nums) {
        int n=nums.length; int[] out=new int[n]; int left=1,right=1;
        for(int i=0;i<n;i++){out[i]=left;left*=nums[i];}
        for(int i=n-1;i>=0;i--){out[i]*=right;right*=nums[i];}
        return out;
    }
}''','nums = [2, 3, 4]','1,1,1~Initialize output.|1,2,6~Prefix products before each position.|1,2,6~At index 2 multiply by right=1.|1,8,6~At index 1 multiply by right=4.|12,8,6~At index 0 multiply by right=12.','How does this handle zero values?','Products are built directly without division, so one zero or multiple zeros naturally yield correct results.','Including the current element in its own prefix or suffix product.')
add(74,'Search a 2D Matrix','search-a-2d-matrix','Medium','Matrix|Binary Search','P1','Search a matrix whose rows and consecutive row boundaries are sorted.','Treat the matrix as one sorted array of length rows × cols.|Map virtual index i to row i // cols and col i % cols.|Apply binary search without flattening the matrix.','O(log(rows × cols))','O(1)', '''class Solution:
    def searchMatrix(self, matrix, target):
        m,n=len(matrix),len(matrix[0])
        lo,hi=0,m*n-1
        while lo<=hi:
            mid=lo+(hi-lo)//2
            x=matrix[mid//n][mid%n]
            if x==target: return True
            if x<target: lo=mid+1
            else: hi=mid-1
        return False''','''class Solution {
    public boolean searchMatrix(int[][] m,int target) {
        int n=m[0].length,lo=0,hi=m.length*n-1;
        while(lo<=hi) {
            int mid=lo+(hi-lo)/2,x=m[mid/n][mid%n];
            if(x==target) return true;
            if(x<target) lo=mid+1; else hi=mid-1;
        }
        return false;
    }
}''','matrix = [[1,4,6],[9,12,15]], target = 12','1,4,6,9,12,15~Virtual indices 0 to 5.|6~mid=2 maps to [0,2]; too low.|9,12,15~Search indices 3 through 5.|12~mid=4 maps to [1,1]; found.','What assumption enables virtual binary search?','The first value in a row is greater than the last value of the preceding row, so the row-major order is globally sorted.','Applying this approach to matrices that are sorted only by row and column independently.')
add(207,'Course Schedule','course-schedule','Medium','Graphs|Topological Sort|BFS','P1','Determine whether prerequisite constraints permit completion of every course.','Build directed edges from prerequisite to dependent and count incoming edges.|Queue courses with zero prerequisites.|Remove their outgoing edges, enqueueing newly available courses. A cycle exists if any courses remain.','O(V+E)','O(V+E)', '''from collections import deque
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
        return done==numCourses''','''import java.util.*;
class Solution {
    public boolean canFinish(int n,int[][] pre) {
        List<List<Integer>> g=new ArrayList<>();
        for(int i=0;i<n;i++) g.add(new ArrayList<>());
        int[] d=new int[n];
        for(int[] p:pre){g.get(p[1]).add(p[0]);d[p[0]]++;}
        Queue<Integer> q=new ArrayDeque<>();
        for(int i=0;i<n;i++) if(d[i]==0) q.add(i);
        int done=0;
        while(!q.isEmpty()) {
            int b=q.remove(); done++;
            for(int a:g.get(b)) if(--d[a]==0) q.add(a);
        }
        return done==n;
    }
}''','n=4, prerequisites=[[1,0],[2,0],[3,1],[3,2]]','0,1,1,2~Indegrees; queue course 0.|0,0,0,2~Complete 0; courses 1 and 2 available.|0,0,0,1~Complete 1; course 3 still waits.|0,0,0,0~Complete 2; course 3 available.|done=4~Complete 3; all possible.','How can this relate to research pipelines?','Workflow tasks with dependencies form directed graphs; topological order identifies a valid execution sequence.','Reversing prerequisite edges or forgetting isolated courses.')
add(42,'Trapping Rain Water','trapping-rain-water','Hard','Arrays|Two Pointers','P3','Compute the amount of water held between elevation bars.','Track the maximum height from each side.|Process the side with the smaller known maximum because the other side guarantees a boundary.|Add max-so-far minus current height; move inward.','O(n)','O(1)', '''class Solution:
    def trap(self, height):
        l,r=0,len(height)-1
        lm=rm=water=0
        while l<=r:
            if lm<=rm:
                lm=max(lm,height[l]); water+=lm-height[l]; l+=1
            else:
                rm=max(rm,height[r]); water+=rm-height[r]; r-=1
        return water''','''class Solution {
    public int trap(int[] h) {
        int l=0,r=h.length-1,lm=0,rm=0,water=0;
        while(l<=r) {
            if(lm<=rm) {lm=Math.max(lm,h[l]);water+=lm-h[l++];}
            else {rm=Math.max(rm,h[r]);water+=rm-h[r--];}
        }
        return water;
    }
}''','heights = [4, 1, 0, 3]','4,1,0,3~Start with boundaries 0.|4,1,0,3~Record left max 4 and right max 3.|4,1,0,3~Right side limits height to 3; interior 0 holds 3.|4,1,0,3~Interior 1 holds 2. Total 5.','Why process the smaller maximum?','The opposing side is at least as high, so the smaller maximum already determines the water level for the processed position.','Using the current height as the water level instead of the smaller boundary maximum.')
add(128,'Longest Consecutive Sequence','longest-consecutive-sequence','Medium','Arrays|Hash Set','P1','Find the longest run of consecutive integer values, regardless of original order.','Insert values into a set.|Start counting only at values with no predecessor in the set.|Walk forward until the consecutive run ends and track maximum length.','O(n) average','O(n)', '''class Solution:
    def longestConsecutive(self, nums):
        values=set(nums)
        best=0
        for x in values:
            if x-1 not in values:
                y=x
                while y in values: y+=1
                best=max(best,y-x)
        return best''','''import java.util.*;
class Solution {
    public int longestConsecutive(int[] nums) {
        Set<Integer> s=new HashSet<>(); for(int x:nums)s.add(x);
        int best=0;
        for(int x:s) if(!s.contains(x-1)) {
            int y=x; while(s.contains(y)) y++;
            best=Math.max(best,y-x);
        }
        return best;
    }
}''','nums = [9, 3, 1, 4, 2]','1,2,3,4,9~Build set.|1,2,3,4~Start at 1 because 0 absent; length 4.|9~Start at 9; length 1.|best=4~Return 4.','Why is the nested while loop still linear on average?','Every consecutive run is expanded only from its smallest element, so each distinct element is visited at most once in an expansion.','Starting expansion from every number makes long runs quadratic.')
add(49,'Group Anagrams','group-anagrams','Medium','Strings|Hash Map|Sorting','P1','Collect words that consist of identical character multisets into groups.','Sort each word to create a canonical key.|Store each word in a map keyed by the sorted characters.|Return the groups.','O(n × k log k)','O(n × k) including output', '''from collections import defaultdict
class Solution:
    def groupAnagrams(self, strs):
        groups=defaultdict(list)
        for s in strs:
            groups[''.join(sorted(s))].append(s)
        return list(groups.values())''','''import java.util.*;
class Solution {
    public List<List<String>> groupAnagrams(String[] strs) {
        Map<String,List<String>> g=new HashMap<>();
        for(String s:strs) {
            char[] a=s.toCharArray(); Arrays.sort(a);
            g.computeIfAbsent(new String(a),k->new ArrayList<>()).add(s);
        }
        return new ArrayList<>(g.values());
    }
}''','words = ["tea", "eat", "bat", "tab"]','tea~Key aet creates first group.|tea,eat~eat has same key aet.|bat~Key abt creates second group.|bat,tab~tab shares key abt.','Can a frequency array replace sorting?','Yes, a fixed-alphabet count vector provides an O(k) canonical signature for each word.','Using a mutable array as a Java hash map key without content-based equality.')
if __name__=='__main__':
 Path('dist/assets/problems.json').write_text(json.dumps(P,ensure_ascii=False,indent=2))
 print(len(P))
