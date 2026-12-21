'use strict';
// Original Bengali study material. Code examples use simplified operation-count models.
const complexityLessons = [
{
 id:'start',section:'ভিত্তি', title:'Complexity কী? প্রথমে n বুঝুন', formula:'T(n) এবং S(n)', level:'শুরু',
 intro:'Algorithm কত দ্রুত চলে বা কত memory লাগে, তা input বড় হলে কীভাবে বাড়ে—এই পরিবর্তনের হারই Complexity। এটি সেকেন্ডের হিসাব নয়। একই algorithm ভিন্ন কম্পিউটারে ভিন্ন সময় নিতে পারে, কিন্তু growth rate একই থাকতে পারে।',
 example:'ধরুন আপনার কাছে ৪টি ছবির নাম আছে। প্রতিটি নাম একবার পড়ে গণনা করলে ৪টি কাজ। ৮টি হলে ৮টি। Input দ্বিগুণ হলে কাজও দ্বিগুণ। এখানে n = ছবির সংখ্যা।',
 py:'def count_images(images):\n    count = 0\n    for image in images:\n        count += 1\n    return count',
 java:'static int countImages(String[] images) {\n    int count = 0;\n    for (String image : images) {\n        count++;\n    }\n    return count;\n}',
 steps:['Input size নির্ধারণ: n = images.length (Python-এ len(images))।','কোন কাজ গুনব? count += 1 / count++ একবার।','Loop body n বার চলে। Initialization, condition ও return ধরলে মোট খরচ a·n + b, যেখানে a,b ধ্রুবক।','n বড় হলে n-নির্ভর অংশ প্রাধান্য পায়। Time = Θ(n), extra variable count মাত্র একটি: auxiliary space = Θ(1)।'],
 result:'n=4 → 4 increment; n=8 → 8 increment; n=16 → 16 increment।',
 tip:'Time complexity আর space complexity আলাদা করে বলবেন। Input array-এর আগে থেকেই থাকা memory সাধারণত auxiliary space-এ ধরা হয় না।'
},
{
 id:'notation',section:'ভিত্তি',title:'Big-O, Ω, Θ — একই জিনিস নয়',formula:'O(f) · Ω(f) · Θ(f)',level:'অবশ্যই বুঝুন',
 intro:'Big-O হল asymptotic upper bound (সর্বোচ্চ growth-এর সীমা), Big-Omega হল lower bound (সর্বনিম্ন growth-এর সীমা), Big-Theta হল tight bound (দুই দিকের সীমা একসঙ্গে)। এগুলো worst/best/average case-এর সমার্থক নয়; যে case-এর T(n) নিয়ে কথা বলছি তার bound আলাদাভাবে দিই।',
 example:'T(n)=3n²+5n+20। বড় n-এ n² অংশটিই প্রাধান্য পায়। এটি Θ(n²), এবং তাই O(n²) ও Ω(n²)। O(n³)-ও সত্য, কিন্তু n² অধিক নির্দিষ্ট।',
 steps:['T(n) = 3n² + 5n + 20 লিখুন।','বড় n-এর জন্য 3n²-এর তুলনায় 5n ও 20-এর অনুপাত কমে যায়।','ধ্রুবক 3 বাদ দিন। Tight bound Θ(n²); upper bound O(n²); lower bound Ω(n²)।','o(f) অর্থ strictly slower growth; যেমন n = o(n²)। ω(f) অর্থ strictly faster; যেমন n² = ω(n)।'],
 result:'T(10) = 370; T(100) = 30,520। n দশ গুণ হলেও dominant অংশ প্রায় 100 গুণ।',
 tip:'Interview-এ সাধারণত Big-O বললেই worst-case upper bound বোঝাতে অনেকে ব্যবহার করেন; সঠিকভাবে case ও tightness স্পষ্ট করুন।'
},
{
 id:'constant',section:'Growth rates',title:'O(1) — Constant time',formula:'Θ(1)',level:'অবশ্যই বুঝুন',
 intro:'Input কত বড় তা নির্বিশেষে নির্দিষ্ট সংখ্যক কাজ হলে Constant complexity। মানে ঠিক একটিমাত্র instruction নয়; ২, ১০ বা ১০০টি স্থির কাজও O(1)।',
 example:'একটি nonempty array থেকে প্রথম ও শেষ element যোগ করি। n=5 বা n=50,000 হলেও দুটো index access ও একটি যোগ।',
 py:'def first_last(a):\n    return a[0] + a[-1]  # a must be nonempty',
 java:'static int firstLast(int[] a) {\n    return a[0] + a[a.length - 1];\n}',
 steps:['n = array length।','a[0] পড়া এবং শেষ index পড়া: ২টি access।','একটি addition: ১টি কাজ (fixed-width integer ধরছি)।','মোট ৩টি মূল operation, n নেই। Time Θ(1), extra space Θ(1)।'],
 result:'n=5 → 3; n=100 → 3; n=1,000 → 3 মূল operation।',
 tip:'Python list indexing ও Java array indexing O(1)। কিন্তু linked list-এর k-th node পেতে traversal লাগে; একই notation দেখে ভুল করবেন না।'
},
{
 id:'log',section:'Growth rates',title:'O(log n) — Logarithmic time',formula:'Θ(log₂ n)',level:'অবশ্যই বুঝুন',
 intro:'প্রতিবার problem size অর্ধেক হলে, বা counter দ্বিগুণ হলে, linear-এর চেয়ে অনেক কম step লাগে। Binary search-এর মূল কারণ এটি। log₂(n) মানে 2 কে কতবার গুণ করলে n হয়।',
 example:'n=16, counter 1 → 2 → 4 → 8 → 16। Loop body ৪ বার চলে। n=32 হলে ৫ বার।',
 py:'def doubling(n):\n    i = 1\n    while i < n:\n        i *= 2',
 java:'static void doubling(int n) {\n    long i = 1;\n    while (i < n) {\n        i *= 2;\n    }\n}',
 steps:['প্রথমে i=1।','k বার পর i=2ᵏ।','Loop থামবে যখন 2ᵏ ≥ n। তাই k = ceil(log₂ n) (n≥1)।','Condition ও multiplication প্রতি iteration-এ constant। Time Θ(log n) for large n; auxiliary space Θ(1)।'],
 result:'n=8 → 3; n=10 → 4; n=1024 → 10 iterations।',
 tip:'log-এর base 2, 10 বা e পরিবর্তন করলে শুধু constant factor বদলায়। Binary search-এর জন্য sorted data বা monotonic predicate প্রয়োজন।'
},
{
 id:'loglog',section:'Growth rates',title:'O(log log n) — Double logarithm',formula:'Θ(log log n)',level:'Advanced',
 intro:'যদি প্রতি step-এ counter শুধু দ্বিগুণ না হয়ে square হয়, তাহলে দ্বিগুণ করার চেয়েও দ্রুত বাড়ে। এ ধরনের double-exponential growth-এর inverse হল log log n।',
 example:'i=2 → 4 → 16 → 256 → 65,536। n=65,536 পৌঁছাতে ৪ বার square।',
 py:'def square_growth(n):\n    i = 2\n    while i < n:\n        i *= i',
 java:'static void squareGrowth(int n) {\n    long i = 2;\n    while (i < n) {\n        i *= i; // int n; long is sufficient\n    }\n}',
 steps:['শুরু i=2 = 2^(2⁰)।','k বার square করলে i = 2^(2ᵏ)।','2^(2ᵏ) ≥ n → 2ᵏ ≥ log₂ n → k ≥ log₂(log₂ n)।','n>2 হলে iteration ceil(log₂ log₂ n)। Unit-cost bounded arithmetic ধরে Time Θ(log log n); বড় arbitrary-precision সংখ্যার arithmetic cost আলাদা।'],
 result:'n=16 → 2; n=256 → 3; n=65,536 → 4 iterations।',
 tip:'সাধারণ interview-এ কম আসে; binary search-এর log n আগে আয়ত্ত করুন।'
},
{
 id:'sqrt',section:'Growth rates',title:'O(√n) — Square-root time',formula:'Θ(√n)',level:'প্রয়োজনীয়',
 intro:'Loop যদি i² ≤ n পর্যন্ত চলে, তবে i সর্বোচ্চ √n। Prime পরীক্ষা ও factor খোঁজায় এই bound দেখা যায়। এখানে n সংখ্যার মান, তার digit count নয়।',
 example:'n=25, i=1,2,3,4,5 — মোট পাঁচটি iteration। 6²=36 বেশি, তাই থামবে।',
 py:'def count_candidates(n):\n    i, count = 1, 0\n    while i * i <= n:\n        count += 1\n        i += 1\n    return count',
 java:'static int countCandidates(int n) {\n    int count = 0;\n    for (long i = 1; i * i <= n; i++) {\n        count++;\n    }\n    return count;\n}',
 steps:['i শুরু 1 থেকে, প্রতি iteration-এ i বাড়ে 1।','Condition i² ≤ n মানে i ≤ √n।','ঠিক floor(√n) iterations (n≥1)।','Time Θ(√n), extra space Θ(1)।'],
 result:'n=10 → 3; n=25 → 5; n=100 → 10 iterations।',
 tip:'Prime test-এ divisor পাওয়া গেলে আগে return হতে পারে, কিন্তু worst case-এ √n পর্যন্ত পরীক্ষা করতে হয়।'
},
{
 id:'linear',section:'Growth rates',title:'O(n) — Linear time',formula:'Θ(n)',level:'অবশ্যই বুঝুন',
 intro:'Input-এর প্রতিটি element একটি স্থির সংখ্যক বার দেখা হলে কাজ input-এর সমানুপাতিক। Unsorted data scan, sum ও maximum এর উদাহরণ।',
 example:'[3, 7, 2, 9] এর যোগফল: 0→3→10→12→21। ৪টি addition।',
 py:'def total(a):\n    s = 0\n    for x in a:\n        s += x\n    return s',
 java:'static long total(int[] a) {\n    long s = 0;\n    for (int x : a) {\n        s += x;\n    }\n    return s;\n}',
 steps:['n = number of elements।','প্রতি element-এ একটি addition এবং constant loop overhead।','Body n বার চলে; T(n)=an+b।','ধ্রুবক বাদ দিয়ে Θ(n); sum variable একটিই, auxiliary space Θ(1)।'],
 result:'n=4 → 4 add; n=8 → 8 add; n=1,000 → 1,000 add।',
 tip:'একই array-তে পরপর দুটি n-বার loop হলে n+n=2n → O(n), n² নয়।'
},
{
 id:'linearithmic',section:'Growth rates',title:'O(n log n) — Linearithmic time',formula:'Θ(n log n)',level:'অবশ্যই বুঝুন',
 intro:'nটি element-এর প্রতিটির জন্য log n কাজ হলে গুণ হয় n × log n। Efficient comparison sorting-এ যেমন merge sort-এ এই complexity দেখা যায়।',
 example:'n=8, outer loop ৮বার। inner counter 1,2,4 — ৩বার করে। মোট 8×3=24টি body execution।',
 py:'def work(n):\n    count = 0\n    for _ in range(n):\n        j = 1\n        while j < n:\n            count += 1\n            j *= 2\n    return count',
 java:'static long work(int n) {\n    long count = 0;\n    for (int i = 0; i < n; i++) {\n        long j = 1;\n        while (j < n) {\n            count++; j *= 2;\n        }\n    }\n    return count;\n}',
 steps:['Outer loop n বার।','প্রতি outer iteration-এ j আবার 1 থেকে শুরু হয়। Inner loop ceil(log₂ n) বার।','Nested হওয়ায় মোট count = n × ceil(log₂ n)।','Time Θ(n log n); variable কয়েকটি মাত্র তাই auxiliary space Θ(1)। Merge sort-এ per-level O(n) × log n levels; standard merge sort-এর extra array O(n)।'],
 result:'n=4 → 8; n=8 → 24; n=16 → 64।',
 tip:'n log n মানেই recursion নয়। এখানে loop দিয়েই তৈরি হয়েছে।'
},
{
 id:'quadratic',section:'Growth rates',title:'O(n²) — Quadratic time',formula:'Θ(n²)',level:'অবশ্যই বুঝুন',
 intro:'প্রতিটি element-এর জন্য আবার সব nটি element পরীক্ষা করলে n×n কাজ। এখানে দুটো independent nested loop।',
 example:'n=3 হলে pairs (0,0),(0,1),(0,2),(1,0),(1,1),(1,2),(2,0),(2,1),(2,2)—৯টি pair।',
 py:'def count_pairs(n):\n    count = 0\n    for i in range(n):\n        for j in range(n):\n            count += 1\n    return count',
 java:'static long countPairs(int n) {\n    long count = 0;\n    for (int i = 0; i < n; i++) {\n        for (int j = 0; j < n; j++) {\n            count++;\n        }\n    }\n    return count;\n}',
 steps:['Outer loop: n বার।','Inner loop: প্রতিটি i-এর জন্য n বার।','T(n) = n+n+... (nটি terms) = n² body operations।','Time Θ(n²); কোনো pair সংরক্ষণ না করলে auxiliary space Θ(1)।'],
 result:'n=3 → 9; n=5 → 25; n=10 → 100।',
 tip:'Nested loop দেখেই O(n²) বলবেন না। Inner loop কতবার চলে এবং outer-এর সঙ্গে কীভাবে পরিবর্তিত হয় তার হিসাব জরুরি।'
},
{
 id:'triangular',section:'Growth rates',title:'O(n²) হলেও কাজ অর্ধেক — Dependent loop',formula:'n(n−1)/2 = Θ(n²)',level:'অবশ্যই বুঝুন',
 intro:'Inner loop যদি i+1 থেকে শুরু হয়, প্রত্যেক outer iteration-এ inner count বদলে যায়। সব count যোগ করতে হবে।',
 example:'n=5: i=0 → 4টি pair, i=1 → 3, i=2 → 2, i=3 → 1, i=4 → 0। মোট 4+3+2+1=10টি unordered distinct pair।',
 py:'def distinct_pairs(n):\n    count = 0\n    for i in range(n):\n        for j in range(i + 1, n):\n            count += 1\n    return count',
 java:'static long distinctPairs(int n) {\n    long count = 0;\n    for (int i = 0; i < n; i++) {\n        for (int j = i + 1; j < n; j++) {\n            count++;\n        }\n    }\n    return count;\n}',
 steps:['i=0: inner n−1 বার; i=1: n−2 বার; শেষ i=n−1: 0 বার।','যোগফল = (n−1)+(n−2)+...+1+0।','Arithmetic series = n(n−1)/2 = 0.5n²−0.5n।','Dominant term n²। Time Θ(n²); extra space Θ(1)।'],
 result:'n=4 → 6; n=5 → 10; n=10 → 45।',
 tip:'অর্ধেক operation বাস্তবে সুবিধা দিতে পারে, কিন্তু constant factor বাদ দিলে asymptotic growth বদলায় না।'
},
{
 id:'cubic',section:'Growth rates',title:'O(n³) এবং O(nᵏ) — Polynomial time',formula:'Θ(n³) · Θ(nᵏ)',level:'প্রয়োজনীয়',
 intro:'তিনটি independent n-বার nested loop হলে n×n×n = n³। k একটি fixed constant হলে nᵏ polynomial complexity।',
 example:'n=3 হলে তিনটি loop প্রতিটি ৩বার -> 3×3×3=27। সাধারণ square matrix multiplication-এ row × column × shared dimension = n³।',
 py:'def count_triples(n):\n    count = 0\n    for i in range(n):\n        for j in range(n):\n            for k in range(n):\n                count += 1\n    return count',
 java:'static long countTriples(int n) {\n    long count = 0;\n    for (int i = 0; i < n; i++)\n        for (int j = 0; j < n; j++)\n            for (int k = 0; k < n; k++)\n                count++;\n    return count;\n}',
 steps:['i loop n; প্রত্যেক i-এর জন্য j loop n; প্রত্যেক i,j-এর জন্য k loop n।','Total body count = n·n·n = n³।','n দ্বিগুণ হলে count 2³=8 গুণ।','Time Θ(n³); count রাখা ছাড়া extra storage নেই। k fixed nested dimension হলে Θ(nᵏ)।'],
 result:'n=2 → 8; n=3 → 27; n=10 → 1,000।',
 tip:'n² ও n³ polynomial, কিন্তু 2ⁿ exponential। Exponent fixed নাকি input n নিজেই exponent তা খেয়াল করুন।'
},
{
 id:'exponential',section:'Growth rates',title:'O(2ⁿ) এবং O(bⁿ) — Exponential time',formula:'Θ(2ⁿ)',level:'অবশ্যই বুঝুন',
 intro:'প্রতিটি item-এর জন্য দুইটি choice (নিব, নিব না) এবং nটি decision থাকলে সম্ভাবনা 2ⁿ। Recursion tree-তে প্রতিটি level-এ node দ্বিগুণ।',
 example:'A,B,C তিনটি জিনিসের subset = {}, {A}, {B}, {C}, {A,B}, {A,C}, {B,C}, {A,B,C}। 2³=8টি leaf।',
 py:'def count_leaves(n):\n    if n == 0:\n        return 1\n    return count_leaves(n - 1) + count_leaves(n - 1)',
 java:'static long countLeaves(int n) {\n    if (n == 0) return 1;\n    return countLeaves(n - 1) + countLeaves(n - 1);\n}',
 steps:['Root একবার, তারপর 2, 4, 8, ...; level d-তে 2ᵈ nodes।','Depth n, leaf = 2ⁿ। Total calls = 1+2+...+2ⁿ = 2^(n+1)−1।','প্রতিটি call-এ constant কাজ (ছোট bounded সংখ্যা ধরে), তাই Time Θ(2ⁿ)।','একসঙ্গে এক branch-এর n+1 call frame থাকে: auxiliary space Θ(n), সব node একসঙ্গে memory-তে থাকে না।'],
 result:'n=3 → 8 leaves, 15 calls; n=4 → 16 leaves, 31 calls।',
 tip:'প্রতিটি subset copy করে output দিলে output cost worst-case Θ(n·2ⁿ)। bটি choice হলে bⁿ leaves (fixed b>1)। Demo ছোট n-এই চালাবেন।'
},
{
 id:'factorial',section:'Growth rates',title:'O(n!) — Factorial time',formula:'Θ(n!) leaves',level:'প্রয়োজনীয়',
 intro:'nটি distinct item-এর সব permutation-এর জন্য প্রথম স্থানে nটি choice, দ্বিতীয় স্থানে n−1, এভাবে একটিতে শেষ। তাই leaf count n!।',
 example:'A,B,C → ABC, ACB, BAC, BCA, CAB, CBA। 3×2×1 = 6। n=4 হলে 24।',
 py:'def count_perms(a, i=0):\n    if i == len(a):\n        return 1\n    total = 0\n    for j in range(i, len(a)):\n        a[i], a[j] = a[j], a[i]\n        total += count_perms(a, i + 1)\n        a[i], a[j] = a[j], a[i]\n    return total',
 java:'static long countPerms(int[] a, int i) {\n    if (i == a.length) return 1;\n    long total = 0;\n    for (int j = i; j < a.length; j++) {\n        swap(a, i, j);\n        total += countPerms(a, i + 1);\n        swap(a, i, j);\n    }\n    return total;\n}\nstatic void swap(int[] a, int i, int j) {\n    int t = a[i]; a[i] = a[j]; a[j] = t;\n}',
 steps:['Depth 0-তে n choices; depth 1-তে n−1; তারপর n−2...।','Leaves = n(n−1)...1 = n!। Total recursion nodes = n! × (1/0!+1/1!+...+1/n!), যা Θ(n!)।','Per edge constant swap ও per node constant কাজ ধরে Time Θ(n!)।','Auxiliary space Θ(n) recursion frames; সব permutation-এর n-length copy চাইলে output time/space Θ(n·n!)।'],
 result:'n=3 → 6 leaves; n=5 → 120; n=10 → 3,628,800।',
 tip:'Factorial খুব দ্রুত বাড়ে। n=10 থেকেও কয়েক মিলিয়ন সম্ভাবনা; count-only demo-তে Java long overflow-এর সীমা রয়েছে।'
},
{
 id:'power',section:'Growth rates',title:'O(nⁿ) — প্রতি অবস্থানে n choices',formula:'Θ(nⁿ) leaves',level:'Advanced',
 intro:'nটি position-এর প্রতিটিতে যদি একই nটি choice থেকে নিতে পারি (repetition allowed), তাহলে n × n × ... (nটি factors) = nⁿ। এটি permutation নয়।',
 example:'n=3, alphabet {A,B,C}; AAA, AAB, AAC, ABA, ... CCC। মোট 3³=27টি string।',
 py:'def count_sequences(n, depth=0):\n    if depth == n:\n        return 1\n    total = 0\n    for _ in range(n):\n        total += count_sequences(n, depth + 1)\n    return total',
 java:'static long countSequences(int n, int depth) {\n    if (depth == n) return 1;\n    long total = 0;\n    for (int j = 0; j < n; j++)\n        total += countSequences(n, depth + 1);\n    return total;\n}',
 steps:['n positions, প্রতিটি position-এ স্বাধীন n choices।','Leaves = nⁿ। n≥2 হলে total tree nodes = 1+n+...+nⁿ = Θ(nⁿ)।','প্রতি call/edge constant কাজ ধরে time Θ(nⁿ)।','Recursion depth n → extra space Θ(n); সব sequence output করলে length n-এর cost আলাদা যোগ হবে।'],
 result:'n=2 → 4; n=3 → 27; n=5 → 3,125।',
 tip:'nᵏ (k fixed) আর nⁿ (exponent input-এর সঙ্গে বাড়ে) এক নয়।'
},
{
 id:'sequential',section:'কোড থেকে হিসাব',title:'পরপর loop, nested loop ও hidden cost',formula:'যোগ বনাম গুণ',level:'অবশ্যই বুঝুন',
 intro:'একটির পরে আরেকটি কাজ হলে cost যোগ হয়; independent nested কাজ হলে count-গুলি গুণ হয়। কিন্তু iteration-এর ভিতরে function call, slice বা copy থাকলে সেটির cost-ও হিসাব করতে হবে।',
 example:'প্রথম loop n বার, পরের nested loop n² বার। মোট n+n², n বড় হলে n² dominate করে।',
 py:'def work(a):\n    count = 0\n    for x in a:\n        count += 1\n    for x in a:\n        for y in a:\n            count += 1\n    return count',
 java:'static long work(int[] a) {\n    long count = 0;\n    for (int x : a) count++;\n    for (int x : a)\n        for (int y : a) count++;\n    return count;\n}',
 steps:['প্রথম loop: n।','দ্বিতীয় nested অংশ: n²।','T(n)=n+n² body executions; n² বড় term।','Θ(n²)। যদি প্রতি iteration-এ n-length slice/copy করা হয়, loop-এর ভিতরের O(n) cost-ও গুণ হবে।'],
 result:'n=4 → 4+16=20; n=10 → 10+100=110।',
 tip:'Python: len(a), list indexing O(1); a[:k] O(k) copy; x in list O(n), x in set expected O(1)। Java ArrayList.contains O(n), HashSet.contains সাধারণত expected O(1)।'
},
{
 id:'multi',section:'কোড থেকে হিসাব',title:'একাধিক input: O(n+m), O(nm), O(V+E)',formula:'স্বাধীন variable আলাদা রাখুন',level:'অবশ্যই বুঝুন',
 intro:'দুটি আলাদা input হলে n ও m এক নয়। n=m ধরে নেওয়ার দরকার নেই। Graph traversal-এ vertices V ও edges E; matrix-এ rows R ও columns C।',
 example:'a-তে 3 items, b-তে 5 items। পরপর scan = 3+5=8; প্রতিটি a-এর সঙ্গে প্রতিটি b জুড়লে = 3×5=15।',
 py:'def scan(a, b):\n    count = 0\n    for x in a:\n        count += 1\n    for y in b:\n        count += 1\n    return count',
 java:'static long scan(int[] a, int[] b) {\n    long count = 0;\n    for (int x : a) count++;\n    for (int y : b) count++;\n    return count;\n}',
 steps:['len(a)=n, len(b)=m। প্রথম loop n, পরেরটি m।','Total Θ(n+m); যদি দ্বিতীয় loop প্রথমটির ভিতরে হয় Θ(nm)।','Adjacency list-এ BFS/DFS: প্রতিটি V vertex একবার, মোট adjacency entries directed E (undirected 2E), তাই Θ(V+E)।','R×C image matrix-এর প্রতিটি pixel একবার দেখলে Θ(RC); V বা R,C কে অকারণে এক variable করবেন না।'],
 result:'n=3,m=5 → 8 বা 15; V=10,E=20 → growth V+E=30 units।',
 tip:'যখন relation দেওয়া আছে, যেমন m=n, তখনই n+m → O(n)।'
},
{
 id:'amortized',section:'কোড থেকে হিসাব',title:'Best, worst, average ও amortized case',formula:'একই algorithm, একাধিক case',level:'অবশ্যই বুঝুন',
 intro:'Worst case = size n-এর সব input-এর মধ্যে সর্বোচ্চ cost। Best case সর্বনিম্ন। Average case পেতে input-এর probability distribution জানতে হয়। Amortized cost হল operation-এর sequence-এ মোট cost ভাগ করে প্রতি operation-এর bound; এটি random input ধরে না।',
 example:'Unsorted array-তে target খোঁজা। প্রথমে পেলেই ১ comparison; শেষের index বা absent হলে n। সফল search-এর অবস্থান uniformly distributed হলে average (n+1)/2।',
 py:'def find(a, target):\n    for i, x in enumerate(a):\n        if x == target:\n            return i\n    return -1',
 java:'static int find(int[] a, int target) {\n    for (int i = 0; i < a.length; i++) {\n        if (a[i] == target) return i;\n    }\n    return -1;\n}',
 steps:['Best Θ(1): first value target।','Worst Θ(n): last position বা absent।','Uniform successful case: (1+2+...+n)/n=(n+1)/2 → Θ(n)। Other distributions may differ.','Dynamic array append: resize-এ O(n) copy হতে পারে, কিন্তু capacity doubling-এ n appends-এর মোট copy 1+2+4+... < 2n; তাই amortized Θ(1) append।'],
 result:'n=5: best=1, worst=5, uniform successful average=3 comparisons।',
 tip:'Hash table lookup expected O(1) ভালো distribution ধরে; pathological collision-এ worst case O(n) হতে পারে।'
},
{
 id:'space',section:'Memory ও recursion',title:'Space complexity — input, output ও auxiliary',formula:'O(1), O(n), O(n²)',level:'অবশ্যই বুঝুন',
 intro:'Time মানে মোট operation, auxiliary space মানে এক সময়ে maximum additional memory। Input-এর storage আলাদা; output অন্তর্ভুক্ত নাকি বাদ তা বলবেন।',
 example:'n=4 হলে total function একটি sum variable রাখে—O(1); copy function নতুন ৪টি slot রাখে—O(n) output; n×n matrix বানালে 16 slots—O(n²)।',
 py:'def copy_array(a):\n    out = []\n    for x in a:\n        out.append(x)\n    return out',
 java:'static int[] copyArray(int[] a) {\n    int[] out = new int[a.length];\n    for (int i = 0; i < a.length; i++)\n        out[i] = a[i];\n    return out;\n}',
 steps:['Input a-তে n elements আছে (input space Θ(n))।','নতুন out n elements রাখে (output space Θ(n))।','এই function-এ out বাদ দিলে extra loop variables Θ(1); output-সহ extra space Θ(n)।','Temporary list, hash map, recursion stack, copied slices সব peak memory-তে গণনা করুন। একটির পরে একটি memory reuse হলে সব allocation যোগ করবেন না।'],
 result:'n=4 → out 4 slots; n=8 → 8 slots। Matrix n×n → n² slots।',
 tip:'In-place algorithm সাধারণত O(1) auxiliary memory দাবি করে; recursion থাকলে call stack ভুলে যাবেন না।'
},
{
 id:'recursion',section:'Memory ও recursion',title:'Recursion stack ও recurrence',formula:'T(n)=T(n−1)+Θ(1)',level:'অবশ্যই বুঝুন',
 intro:'Recursive call-এর cost equation-কে recurrence বলে। প্রতিটি call নিজে কাজ করে এবং ছোট problem সমাধান করে। Time = total calls-এর কাজ; space = deepest active call chain।',
 example:'sum_to(4): sum_to(4)→3→2→1→0। ৫টি call। ফেরত আসার সময় 1+2+3+4=10।',
 py:'def sum_to(n):\n    if n == 0:\n        return 0\n    return n + sum_to(n - 1)',
 java:'static long sumTo(int n) {\n    if (n == 0) return 0;\n    return n + sumTo(n - 1);\n}',
 steps:['Base T(0)=Θ(1)। n>0 হলে এক recursive call n−1, plus constant।','Expand: T(n)=T(n−2)+2c=...=T(0)+nc।','Total calls n+1, Time Θ(n)।','ফেরা শুরু না হওয়া পর্যন্ত n+1 frames সক্রিয় → auxiliary space Θ(n)। Iterative sum করলে Θ(1) extra space।'],
 result:'n=4 → 5 calls; max depth 5; additions 4।',
 tip:'Recursion-এর time complexity মোট node, space complexity depth (প্রতি frame constant হলে)। Python/Java-তে recursion limit/stack overflow হতে পারে।'
},
{
 id:'master',section:'Memory ও recursion',title:'Divide & Conquer এবং Master Theorem',formula:'T(n)=aT(n/b)+f(n)',level:'প্রয়োজনীয়',
 intro:'a = subproblem-এর সংখ্যা, b = কত ভাগে size কমে, f(n) = ভাগ/merge বা অন্য কাজ। n power of b ধরে tree দিয়ে শুরু করি। সাধারণ Master Theorem সমান আকারে ভাগ করা recurrence-এর জন্য, সব recurrence-এর জন্য নয়।',
 example:'Merge sort: T(n)=2T(n/2)+Θ(n)। n=8 হলে level 0:8, level 1:2×4=8, level 2:4×2=8, leaf level 3:8×1=8।',
 steps:['Height log₂(n)। প্রতিটি level-এ n কাজ। মোট Θ(n log n)।','Compare f(n) with n^(log_b a): যদি f(n) polynomially smaller হয়, T(n)=Θ(n^(log_b a))।','যদি f(n)=Θ(n^(log_b a)), T(n)=Θ(n^(log_b a) log n)।','যদি f(n) polynomially larger হয় এবং regularity condition a f(n/b) ≤ c f(n) (c<1) ধরে, T(n)=Θ(f(n))।'],
 result:'T(n)=T(n/2)+1 → Θ(log n); 2T(n/2)+n → Θ(n log n); 2T(n/2)+1 → Θ(n); 2T(n/2)+n² → Θ(n²)।',
 tip:'T(n)=T(n−1)+n Master Theorem-এর এই form নয়। Expand করে n+(n−1)+...+1 = Θ(n²)।'
},
{
 id:'pseudo',section:'সঠিক বিশ্লেষণ',title:'Pseudo-polynomial ও output-sensitive cost',formula:'Input length বনাম value',level:'Advanced',
 intro:'Input integer-এর value n আর তার bit length L≈log₂ n আলাদা। Target amount W পর্যন্ত DP করলে O(W) numeric value-তে polynomial মনে হলেও binary encoding-এর length L-এ exponential হতে পারে। Output size-ও অনেক ক্ষেত্রে lower bound।',
 example:'W=1024 binary representation 10000000000 (11 bits)। W+1 entries-এর DP table বানালে 1025 slots লাগে, যদিও value লেখার জন্য মাত্র 11 bits।',
 steps:['Input size কোন এককে নির্ধারণ করছেন? item count, bit length, pixels বা graph vertices?','DP যদি n items এবং capacity W নিয়ে n×W states করে: O(nW) time (constant transition ধরে)।','W-এর binary length L = floor(log₂W)+1। W সর্বোচ্চ 2ᴸ−1; তাই bit length-এ O(nW) exponential হতে পারে।','যদি kটি output generate করা হয়, অন্তত Ω(k) output operations লাগে; length n-copy হলে total output size Ω(nk)।'],
 result:'Knapsack DP O(nW) pseudo-polynomial in numeric capacity W; enumerate permutations output Θ(n·n!)।',
 tip:'Python arbitrary-precision integers-এ add/multiply-এর cost bit length-এর সঙ্গে বাড়ে। Beginner examples-এ fixed-size/unit-cost arithmetic ধরে নেওয়া হয়েছে।'
},
{
 id:'correctness',section:'সঠিক বিশ্লেষণ',title:'Correctness — সঠিক algorithm প্রমাণ করবেন কীভাবে?',formula:'Invariant + termination',level:'অবশ্যই বুঝুন',
 intro:'Complexity কম হলেও algorithm ভুল হলে লাভ নেই। Correctness মানে প্রতিটি valid input-এর জন্য specification অনুযায়ী output। Loop invariant হল এমন property যা loop-এর আগে এবং প্রতিটি iteration-এর পর সত্য থাকে।',
 example:'[3,1,7,2] থেকে maximum বের করা। প্রথম element 3 ধরে শুরু; 1 দেখলে 3; 7 দেখলে 7; 2 দেখলে 7।',
 py:'def maximum(a):\n    # precondition: nonempty array\n    best = a[0]\n    for i in range(1, len(a)):\n        if a[i] > best:\n            best = a[i]\n    return best',
 java:'static int maximum(int[] a) {\n    // precondition: nonempty array\n    int best = a[0];\n    for (int i = 1; i < a.length; i++)\n        if (a[i] > best) best = a[i];\n    return best;\n}',
 steps:['Precondition: a nonempty; Postcondition: return value array-এর maximum।','Initialization: প্রথম element পড়ার পর best=a[0], তাই processed prefix-এর maximum।','Maintenance: পরের x best-এর চেয়ে বড় হলে update, না হলে আগের best রাখি। এখন নতুন prefix-এর maximum।','Termination: i শেষ পর্যন্ত পৌঁছায়, সব element processed। Invariant থেকে সম্পূর্ণ array-এর maximum। Comparisons n−1, Time Θ(n), space Θ(1)।'],
 result:'n=4 → 3 comparisons, best: 3 → 3 → 7 → 7।',
 tip:'Edge cases: n=1, সব negative, duplicates, ascending/descending, empty input-এর contract। Invariant আর termination দুটোই প্রমাণ করুন।'
},
{
 id:'binary-proof',section:'সঠিক বিশ্লেষণ',title:'Binary search-এর correctness ও complexity একসঙ্গে',formula:'Θ(log n) worst case',level:'অবশ্যই বুঝুন',
 intro:'Sorted array-তে left ও right-এর মধ্যে target থাকলে অবশ্যই সেই range-এ থাকবে—এটাই invariant। Mid-এর তুলনা ব্যবহার করে অসম্ভব অর্ধেক বাদ দেওয়া যায়।',
 example:'a=[2,5,8,12,16,23,38], target=23। lo=0,hi=6 → mid=3,value12 ছোট → lo=4; mid=5,value23 → success।',
 py:'def binary_search(a, target):\n    lo, hi = 0, len(a) - 1\n    while lo <= hi:\n        mid = lo + (hi - lo) // 2\n        if a[mid] == target:\n            return mid\n        if a[mid] < target:\n            lo = mid + 1\n        else:\n            hi = mid - 1\n    return -1',
 java:'static int binarySearch(int[] a, int target) {\n    int lo = 0, hi = a.length - 1;\n    while (lo <= hi) {\n        int mid = lo + (hi - lo) / 2;\n        if (a[mid] == target) return mid;\n        if (a[mid] < target) lo = mid + 1;\n        else hi = mid - 1;\n    }\n    return -1;\n}',
 steps:['Initialization: পুরো array lo..hi, target থাকলে range-এ আছে।','Maintenance: mid value ছোট হলে sorted order-এর কারণে mid বা তার বামদিকে target নেই; lo=mid+1। বড় হলে hi=mid−1।','Termination: প্রতিবার interval ছোট হয়; empty হলে target নেই, -1 সঠিক।','Worst case প্রতি step-এ interval প্রায় অর্ধেক, n≥1 হলে সর্বোচ্চ floor(log₂ n)+1 midpoint checks। Best Θ(1); worst Θ(log n), auxiliary Θ(1)।'],
 result:'৭টি sorted value-তে target 23 → 2 midpoint checks; target absent হলেও search range শূন্য হবে।',
 tip:'Sorted precondition বাদ দিয়ে binary search চালালে invariant মিথ্যা হতে পারে। mid+1 বা mid−1 না দিলে interval আটকে যেতে পারে।'
}
];

const complexityQuestions=[
 ['একটি array থেকে প্রথম element read করলে, array nonempty ধরে time কত?', ['Θ(1)','Θ(n)','Θ(log n)','Θ(n²)'],0,'Random access-এ নির্দিষ্ট একটি index পড়া হয়; n-নির্ভর loop নেই।'],
 ['for i in range(n): x += 1 — body ঠিক কতবার চলে?', ['1','n','n²','log₂ n'],1,'range(n)-এ 0 থেকে n−1: nটি value।'],
 ['i=1; while i<n: i*=2; n=20 হলে কত iteration?', ['4','20','5','10'],2,'1→2→4→8→16→32; ২০ অতিক্রম করতে ৫বার। ceil(log₂20)=5।'],
 ['n=6, দুইটি আলাদা n-বার loop পরপর। Total body execution কত?', ['36','6','12','18'],2,'n+n=12। পরপর cost যোগ হয়, nested হলে গুণ হতে পারত।'],
 ['n=6, outer ও inner উভয় loop 6 বার করে। Total কত?', ['12','36','6','21'],1,'প্রতি outer iteration-এ 6 বার inner; 6×6=36।'],
 ['for i in range(n): for j in range(i+1,n): count+=1; n=6?', ['36','21','15','12'],2,'5+4+3+2+1+0=15। n(n−1)/2; Θ(n²)।'],
 ['n=16, nটি outer loop-এর প্রতি iteration-এ j=1 থেকে j*=2 যতক্ষণ j<n। Total কত?', ['32','16','256','64'],3,'Inner 4 বার, outer 16 বার; 16×4=64। Θ(n log n)।'],
 ['i=1 থেকে i*i<=49 পর্যন্ত i+=1 করলে কতবার?', ['49','7','6','14'],1,'i=1,2,3,4,5,6,7। floor(√49)=7।'],
 ['T(n)=7n²+2n+100। Tight bound?', ['Θ(n)','Θ(n³)','Θ(n²)','Θ(1)'],2,'n বড় হলে n² dominant term; coefficients বাদ যায়।'],
 ['Independent input a length n, b length m। পরপর দুটি সম্পূর্ণ scan-এর bound?', ['Θ(nm)','Θ(n+m)','Θ(n²)','Θ(m²)'],1,'প্রথম n, দ্বিতীয় m; স্বাধীন size আলাদা রাখুন।'],
 ['T(n)=2T(n/2)+Θ(n), tight time?', ['Θ(n²)','Θ(log n)','Θ(2ⁿ)','Θ(n log n)'],3,'প্রতি level Θ(n) কাজ, Θ(log n) levels।'],
 ['n=4 binary decisions-এর recursion tree-তে leaf ও total call কত?', ['4 ও 8','16 ও 31','16 ও 15','24 ও 60'],1,'Leaves 2⁴=16; total 1+2+4+8+16=31।'],
 ['4 distinct item-এর permutation কতটি?', ['16','24','8','256'],1,'4! = 4×3×2×1 = 24।'],
 ['n-length array sum করার জন্য শুধু sum variable রাখলে auxiliary space?', ['Θ(n)','Θ(n²)','Θ(1)','Θ(log n)'],2,'Input array আগে থেকেই আছে; একটিমাত্র accumulator ও loop variable।'],
 ['একটি recursive function n−1 করে একটি call করে n=0 পর্যন্ত। Maximum stack depth?', ['Θ(1)','Θ(log n)','Θ(n²)','Θ(n)'],3,'প্রতিটি nested call parent return হওয়ার আগে active; n+1 frames।'],
 ['Sorted array binary search-এর best ও worst case?', ['Θ(n), Θ(n²)','Θ(1), Θ(log n)','Θ(log n), Θ(1)','Θ(n), Θ(n)'],1,'প্রথম mid-এ target পাওয়া যায় best case; worst case logarithmic halving।'],
 ['Array append মাঝে মাঝে n items copy করে। Geometric growth-এ n append-এর amortized cost কত?', ['Θ(n) প্রতি append','Θ(log n) প্রতি append','Θ(1) প্রতি append','Θ(n²) প্রতি append'],2,'Resize copies-এর geom. sum O(n), তাই n operation-এ average amortized Θ(1)।'],
 ['Loop invariant প্রমাণের তিনটি মূল বিষয়?', ['Sort, search, return','Initialization, maintenance, termination','Input, hardware, compiler','Best, average, worst'],1,'শুরুতে property সত্য, প্রতিটি iteration-এর পর সত্য, শেষে specification প্রমাণ।'],
 ['Output-এ n! permutations each length n সংরক্ষণ করলে output space?', ['Θ(1)','Θ(n!)','Θ(n)','Θ(n·n!)'],3,'n! lists, প্রতিটিতে n entries; তাই n×n!।'],
 ['Hash table expected O(1) হলেও worst-case O(n) কেন হতে পারে?', ['সব key sorted থাকে','Hash collision অনেক হলে bucket/chain বড় হতে পারে','সব key double হয়','Hash table-এ loop নিষিদ্ধ'],1,'Hashing distribution ও collision resolution-এর assumptions গুরুত্বপূর্ণ।']
];
