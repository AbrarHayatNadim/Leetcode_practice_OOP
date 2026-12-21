'use strict';
// Everyday Bengali examples; each frame depicts a particular counted action or group of actions.
const cxTile=(label,state='waiting',sub='')=>({label:String(label),state,sub:String(sub)});
const cxRow=(label,items)=>({label,items});
const cxFrame=(title,desc,count,math,rows)=>({title,desc,count:String(count),math,rows});
const cxRange=(n,start=1)=>Array.from({length:n},(_,i)=>i+start);
const cxScan=(labels,done)=>labels.map((x,i)=>cxTile(x,i<done?'done':i===done?'active':'waiting'));
const cxList=(labels,active)=>labels.map((x,i)=>cxTile(x,active.includes(i)?'active':'waiting'));
const cxSortStatus=(labels,done)=>labels.map((x,i)=>cxTile(x,i<done?'done':'waiting'));
const cxStoryScan=(names,emoji,unit)=>cxRange(names.length+1,0).map(i=>cxFrame(i===0?'এখনো শুরু করিনি':i===names.length?'সব গোনা শেষ!':'একটি করে গুনুন',i===0?'সামনে '+names.length+'টি '+unit+' আছে। একবারে একটি হাতে নেব।':i+'টি '+unit+' গুনেছি।'+(i<names.length?' পরেরটি এখনও বাকি।':' আর কিছু বাকি নেই।'),i,i+' × 1 = '+i,[cxRow(unit,names.map((x,j)=>cxTile(emoji+' '+x,j<i?'done':j===i?'active':'waiting')))]));
const cxGuessFrames=()=>{
 const steps=[
 ['দাদি একটি সংখ্যা ভেবেছেন','১ থেকে ১৬-এর মধ্যে কোনটি, আমরা জানি না।',0,1,16,'16 possibilities'],
 ['সংখ্যাটি কি ৮-এর চেয়ে বড়?','দাদি বললেন হ্যাঁ। তাই ১–৮ বাদ।',1,9,16,'16 ÷ 2 = 8'],
 ['সংখ্যাটি কি ১২-এর চেয়ে বড়?','দাদি বললেন হ্যাঁ। তাই ৯–১২ বাদ।',2,13,16,'8 ÷ 2 = 4'],
 ['সংখ্যাটি কি ১৪-এর চেয়ে বড়?','দাদি বললেন না। তাই ১৫–১৬ বাদ।',3,13,14,'4 ÷ 2 = 2'],
 ['সংখ্যাটি কি ১৩-এর চেয়ে বড়?','দাদি বললেন না। এখন শুধু ১৩ বাকি। পেয়ে গেছি!',4,13,13,'2 ÷ 2 = 1']
 ];
 return steps.map(([title,desc,count,l,h,math])=>cxFrame(title,desc,count,math,[cxRow('সম্ভাব্য সংখ্যা ('+(h-l+1)+'টি বাকি)',cxRange(16).map(i=>cxTile(i,i<l||i>h?'discarded':l===h?'done':'active')))]));
};
const cxStories={
 start:{
 title:'ঝুড়িতে কমলা গুনি',n:'n = কমলার সংখ্যা (৪)',unit:'গুনেছি',intro:'দাদির সামনে চারটি কমলা। তিনি একে একে হাতে তুলে গুনছেন। যত বেশি কমলা, তত বেশি কাজ। কিন্তু কাউন্টার হিসেবে একটি সংখ্যাই মনে রাখছেন।',frames:cxStoryScan(['১','২','৩','৪'],'🍊','কমলা'),
 calc:['১টি কমলা = ১ বার গোনা। ৪টি = ৪ বার।','৮টি কমলা হলে ৮ বার; nটি হলে n বার।','Time Θ(n), extra memory Θ(1): শুধু মোট সংখ্যা মনে রাখি।'],
 bridge:'কমলা = array element। count += 1 হল একটি কমলা গোনার কাজ।',py:'def count_oranges(oranges):\n    count = 0\n    for orange in oranges:\n        count += 1\n    return count\n\ncount_oranges(["🍊"] * 4)  # 4',java:'static int countOranges(String[] oranges) {\n    int count = 0;\n    for (String orange : oranges) count++;\n    return count;\n}\n// 4 oranges -> 4'
 },
 notation:{
 title:'বিস্কুট সাজিয়ে বড় কাজটা চিনুন',n:'n = প্লেটের প্রতি সারি ও কলামে সংখ্যা (২, তারপর ৪)',unit:'মোট ছোট কাজ',intro:'দাদি n×n প্লেটে একটি করে বিস্কুট রাখেন, nটি সারির নাম লেখেন এবং শেষে ২টি স্থির কাজ করেন (টেবিল মুছা ও ঢাকনা দেওয়া)। কোন কাজটি বেশি দ্রুত বাড়ে?',frames:[
 cxFrame('২ × ২ প্লেট','এখন ৪টি প্লেট।',0,'2² = 4',[cxRow('প্লেট',cxRange(4).map(i=>cxTile('🍪 '+i)))]),
 cxFrame('৪টি বিস্কুট রাখা','প্রতি প্লেটে একটি করে বিস্কুট রাখলাম।',4,'2² = 4',[cxRow('বিস্কুট',cxRange(4).map(i=>cxTile('🍪 '+i,'done')))]),
 cxFrame('সারিতে নাম ও শেষের কাজ','২টি লেবেল এবং ২টি স্থির কাজ যোগ।',8,'4 + 2 + 2 = 8',[cxRow('কাজ',[cxTile('৪ বিস্কুট','done'),cxTile('২ লেবেল','done'),cxTile('২ স্থির কাজ','done')])]),
 cxFrame('৪ × ৪ প্লেট হলে','শুধু প্লেট বেড়ে ১৬, লেবেল ৪, শেষের কাজ এখনও ২।',22,'16 + 4 + 2 = 22',[cxRow('বিস্কুট',cxRange(16).map(i=>cxTile('🍪','done'))),cxRow('অন্য কাজ',[cxTile('৪ লেবেল','done'),cxTile('২ স্থির','done')])])
 ],calc:['T(n)=n²+n+2। n=2 হলে 8; n=4 হলে 22।','n দুই গুণ করলে n² চার গুণ, n দুই গুণ, 2 অপরিবর্তিত।','তাই tight bound Θ(n²), upper bound O(n²), lower bound Ω(n²)।'],
 bridge:'প্রতিটি count বাড়ানো গল্পের একেকটি কাজ। শেষ দুই কাজ স্থির; আর nested loop বেশি দ্রুত বাড়ে।',py:'def count_tasks(n):\n    count = 0\n    for row in range(n):\n        for col in range(n):\n            count += 1\n    for row in range(n):\n        count += 1\n    count += 2  # two fixed tasks\n    return count\n\ncount_tasks(4)  # 22',java:'static long countTasks(int n) {\n    long count = 0;\n    for (int r=0; r<n; r++)\n        for (int c=0; c<n; c++) count++;\n    for (int r=0; r<n; r++) count++;\n    count += 2;\n    return count;\n}'
 },
 constant:{
 title:'প্রথম কাপটা তুলে নিন',n:'n = সাজানো কাপের সংখ্যা',unit:'কাপ তুলেছি',intro:'টেবিলে সারি দিয়ে কাপ আছে। দাদি বললেন, “একদম প্রথম কাপটা দাও।” সামনে ৪টি কাপ থাকুক বা ১০টি, প্রথমটি তুলতে একবারই হাত বাড়াতে হবে।',frames:[
 cxFrame('৪টি কাপ','শুধু প্রথম কাপটি দরকার।',0,'n = 4',[cxRow('কাপ',cxRange(4).map(i=>cxTile('☕ '+i)))]),
 cxFrame('প্রথম কাপ তুলি','একবার হাত বাড়ালাম। অন্য কাপগুলোর দরকার নেই।',1,'1 access',[cxRow('কাপ',cxRange(4).map(i=>cxTile('☕ '+i,i===1?'done':'waiting')))]),
 cxFrame('এবার ১০টি কাপ','প্রথম কাপটি তুলতেই এখনও মাত্র একটি কাজ।',1,'n = 10 → 1',[cxRow('কাপ',cxRange(10).map(i=>cxTile('☕ '+i,i===1?'done':'waiting')))])
 ],calc:['৪ কাপ → ১ read। ১০ কাপ → ১ read।','n কাপ হলেও প্রথম index পড়ি একবার।','T(n)=1 → Θ(1)। Auxiliary space Θ(1)।'],
 bridge:'Python list বা Java array-তে a[0] পড়া মানে সরাসরি প্রথম index-এ পৌঁছানো। এটি nonempty array ধরে।',py:'def first_cup(cups):\n    return cups[0]\n\nfirst_cup(["tea", "milk", "water"])',java:'static String firstCup(String[] cups) {\n    return cups[0];\n}\n// Nonempty array'
 },
 log:{
 title:'দাদির সংখ্যা খোঁজার খেলা',n:'n = সম্ভাব্য সংখ্যা (১৬)',unit:'প্রশ্ন করেছি',intro:'দাদি ১ থেকে ১৬-এর মধ্যে ১৩ মনে মনে ঠিক করেছেন। আপনি জানেন না। একটার পর একটা জিজ্ঞেস না করে মাঝের সংখ্যা দিয়ে প্রশ্ন করুন: “এর চেয়ে বড় কি?” প্রতিবার অর্ধেক সম্ভাবনা বাদ পড়বে।',frames:cxGuessFrames(),
 calc:['১৬ → ৮ → ৪ → ২ → ১: ৪ বার অর্ধেক। এক এক করে ১ থেকে ১৩ খুঁজলে ১৩ বার, সবচেয়ে খারাপ ক্ষেত্রে ১৬ বার; অর্ধেক করলে মাত্র ৪টি প্রশ্ন।','16 ÷ 2 ÷ 2 ÷ 2 ÷ 2 = 1; 2⁴ = 16; log₂16 = 4।','৩২ হলে ৫ বার, ১,০২৪ হলে ১০ বার (একে একে খুঁজলে সর্বোচ্চ ১,০২৪ বার)। Balanced yes/no search-এর worst case Θ(log n)।'],
 bridge:'lo ও hi হল এখনও সম্ভাব্য সংখ্যার সীমা। mid-এর বেশি কিনা প্রশ্ন করলে উত্তর অনুযায়ী lo বা hi বদলায়। secret শুধু দাদির উত্তর simulate করছে।',py:'def guess_number(secret, n):\n    lo, hi = 1, n\n    questions = 0\n    while lo < hi:\n        mid = (lo + hi) // 2\n        questions += 1\n        if secret > mid:  # grandma says yes\n            lo = mid + 1\n        else:\n            hi = mid\n    return lo, questions\n\nguess_number(13, 16)  # (13, 4)',java:'static int[] guessNumber(int secret, int n) {\n    int lo = 1, hi = n, questions = 0;\n    while (lo < hi) {\n        int mid = lo + (hi-lo)/2;\n        questions++;\n        if (secret > mid) lo = mid+1;\n        else hi = mid;\n    }\n    return new int[]{lo, questions};\n}\n// guessNumber(13, 16) -> [13, 4]'
 },
 loglog:{
 title:'বাগানের জায়গা কত বড় করব?',n:'n = লক্ষ্য বীজের জায়গা (২৫৬)',unit:'পরিকল্পনা বদল',intro:'দাদি বীজ রাখার জন্য একটি কল্পিত ছক আঁকছেন। প্রথমে ২টি জায়গা। প্রতিবার আগের সংখ্যাকে নিজের সঙ্গে গুণ করে আরও বড় ছকের পরিকল্পনা করছেন। এখানে বীজ সত্যি লাগাচ্ছি না, শুধু পরিকল্পনা কয়বার বদলাল তা গুনছি।',frames:[
 cxFrame('প্রথম পরিকল্পনা','ক্ষমতা ২। লক্ষ্য ২৫৬।',0,'2',[cxRow('পরিকল্পনা',[cxTile('🌱 2','active'),cxTile('লক্ষ্য 256','waiting')])]),
 cxFrame('২ × ২','ক্ষমতা ৪ করলাম।',1,'2² = 4',[cxRow('পরিকল্পনা',[cxTile('2','done'),cxTile('4','active'),cxTile('256','waiting')])]),
 cxFrame('৪ × ৪','ক্ষমতা ১৬।',2,'4² = 16',[cxRow('পরিকল্পনা',[cxTile('2','done'),cxTile('4','done'),cxTile('16','active'),cxTile('256')])]),
 cxFrame('১৬ × ১৬','ক্ষমতা ২৫৬; লক্ষ্য পূর্ণ।',3,'16² = 256',[cxRow('পরিকল্পনা',[cxTile('2','done'),cxTile('4','done'),cxTile('16','done'),cxTile('256','done')])])
 ],calc:['2 → 4 → 16 → 256: ৩ বার square।','২ = 2^(2⁰); ২৫৬ = 2⁸ = 2^(2³)।','k বার পর i=2^(2ᵏ), তাই k ≈ log₂(log₂ n)। Θ(log log n) unit-cost arithmetic ধরে।'],
 bridge:'capacity *= capacity হল নতুন ছকের ক্ষমতার হিসাব, বাস্তবে সব বীজ লাগানোর কাজ নয়।',py:'def plan_changes(target):\n    capacity, changes = 2, 0\n    while capacity < target:\n        capacity *= capacity\n        changes += 1\n    return changes\n\nplan_changes(256)  # 3',java:'static int planChanges(int target) {\n    long capacity = 2;\n    int changes = 0;\n    while (capacity < target) {\n        capacity *= capacity;\n        changes++;\n    }\n    return changes;\n}'
 },
 sqrt:{
 title:'৩৬টি টালি দিয়ে বর্গ বানান',n:'n = টালির সংখ্যা (৩৬)',unit:'সম্ভাব্য বাহু পরীক্ষা',intro:'দাদি জানতে চান ৩৬টি টালি দিয়ে কত বড় বর্গ বানানো যাবে। ১ পাশে ১, ২ পাশে ৪, ৩ পাশে ৯...। যখন i×i বেশি হয়ে যাবে, আর পরীক্ষা করার দরকার নেই।',frames:cxRange(7,0).map(i=>cxFrame(i===0?'শুরু':i===6?'৬ × ৬ = ৩৬!':i+' পাশে '+i+' টালি',i===0?'৩৬টি টালি আছে। একে একে বাহুর দৈর্ঘ্য পরীক্ষা করি।':i+'×'+i+'='+i*i+'টি টালি লাগে।'+(i===6?' ৭×৭=৪৯ বেশি হবে, তাই থামি।':' এখনও আরও চেষ্টা করতে পারি।'),i,i===0?'0':i+'² = '+i*i,[cxRow('বর্গের টালি',cxRange(36).map(j=>cxTile('▧',Math.floor((j-1)/6)<i&&(j-1)%6<i?'done':'waiting')))])),
 calc:['i = 1,2,3,4,5,6: ৬ বার body। 7² > 36।','i² ≤ n ⇔ i ≤ √n।','floor(√n) বার পরীক্ষা; Time Θ(√n), extra space Θ(1)।'],
 bridge:'একটি loop-এর i*i গণনা করে দেখি টালির সংখ্যা ছাড়ায় কি না।',py:'def count_sides(tiles):\n    i = 1\n    tests = 0\n    while i * i <= tiles:\n        tests += 1\n        i += 1\n    return tests\n\ncount_sides(36)  # 6',java:'static int countSides(int tiles) {\n    int tests = 0;\n    for (long i=1; i*i<=tiles; i++) tests++;\n    return tests;\n}'
 },
 linear:{
 title:'ডিমের ঝুড়ি থেকে একে একে গুনুন',n:'n = ডিমের সংখ্যা (৫)',unit:'ডিম গোনা',intro:'দাদির কাছে পাঁচটি ডিম আছে। একটি ডিমও বাদ না দিয়ে প্রতিটি একবার গুনবেন। পাঁচটি হলে পাঁচবার, দশটি হলে দশবার।',frames:cxStoryScan(['১','২','৩','৪','৫'],'🥚','ডিম'),
 calc:['প্রতি ডিমে ১ increment; ৫টি → ৫ কাজ।','n ডিমে n কাজ; n দ্বিগুণ হলে কাজ দ্বিগুণ।','T(n)=n → Θ(n); accumulator একটি, extra space Θ(1)।'],
 bridge:'for loop প্রতিটি egg একবার দেখে। count += 1 একবার ডিম গোনার সমান।',py:'def count_eggs(eggs):\n    count = 0\n    for egg in eggs:\n        count += 1\n    return count\n\ncount_eggs([1,1,1,1,1])  # 5',java:'static int countEggs(int[] eggs) {\n    int count = 0;\n    for (int egg : eggs) count++;\n    return count;\n}'
 },
 linearithmic:{
 title:'চার নাতির চারটি লুকানো বাক্স',n:'n = নাতির সংখ্যা এবং প্রত্যেকের বাক্সের সংখ্যা (৪)',unit:'মোট হ্যাঁ/না প্রশ্ন',intro:'চারজন নাতির প্রত্যেকে ১–৪ নম্বর বাক্সের একটিতে খেলনা রেখেছে। দাদি প্রত্যেকের জন্য আগের সংখ্যা-খেলার মতো অর্ধেক করে প্রশ্ন করেন। একজনের ২ প্রশ্ন, চারজনের কত?',frames:cxRange(5,0).map(i=>cxFrame(i===0?'চারজন প্রস্তুত':i===4?'সবার বাক্স পাওয়া গেছে!':'নাতি '+i+'-এর বাক্স খুঁজে পেলাম',i===0?'প্রতি জনের চারটি সম্ভাব্য বাক্স।':'প্রতি জনে 4 → 2 → 1; ২ প্রশ্ন। '+i+' জন শেষ।',i*2,i+' × log₂4 = '+i*2,[cxRow('নাতি',cxRange(4).map(j=>cxTile('👦 '+j,j<=i?'done':j===i+1?'active':'waiting','২ প্রশ্ন'))),cxRow('একজনের অনুসন্ধান',[cxTile('4',i?'done':'active'),cxTile('2',i?'done':'waiting'),cxTile('1',i?'done':'waiting')])])),
 calc:['৪ বাক্সের জন্য log₂4=2 প্রশ্ন। ৪ নাতি × ২ = ৮।','৮ নাতি ও প্রত্যেকের ৮ বাক্স হলে 8×3=24।','n জন × log n প্রশ্ন → Θ(n log n) (worst case)।'],
 bridge:'বাইরের for প্রতিটি নাতি; ভেতরের while তার সম্ভাব্য বাক্সের range অর্ধেক করে।',py:'def total_questions(secrets):\n    n = len(secrets)\n    total = 0\n    for secret in secrets:\n        lo, hi = 1, n\n        while lo < hi:\n            mid = (lo+hi)//2\n            total += 1\n            if secret > mid: lo = mid+1\n            else: hi = mid\n    return total\n\ntotal_questions([1,4,2,3])  # 8',java:'static int totalQuestions(int[] secrets) {\n    int n = secrets.length, total = 0;\n    for (int secret : secrets) {\n        int lo = 1, hi = n;\n        while (lo < hi) {\n            int mid = lo + (hi-lo)/2;\n            total++;\n            if (secret > mid) lo = mid+1;\n            else hi = mid;\n        }\n    }\n    return total;\n}'
 },
 quadratic:{
 title:'রুটি ও জ্যামের সব জোড়া',n:'n = রুটির ধরন এবং জ্যামের ধরন (৩টি করে)',unit:'জোড়া তৈরি',intro:'দাদির কাছে ৩ রকম রুটি এবং ৩ রকম জ্যাম। তিনি প্রতিটি রুটির সঙ্গে প্রত্যেকটি জ্যাম মিলিয়ে দেখবেন। রুটি ১-এর সঙ্গে তিন, রুটি ২-এর সঙ্গে তিন, রুটি ৩-এর সঙ্গে তিন।',frames:cxRange(4,0).map(i=>cxFrame(i===0?'তিনটি রুটি × তিনটি জ্যাম':i===3?'৯টি জোড়া শেষ':'রুটি '+i+'-এর সব জ্যাম',i===0?'প্রতি রুটির সঙ্গে ৩টি পছন্দ।':i+'টি রুটির প্রতিটিতে তিনটি জ্যাম মিলিয়েছি।',3*i,i+' × 3 = '+3*i,cxRange(3).map(r=>cxRow('রুটি '+r,cxRange(3).map(j=>cxTile('🍞 + '+['🍓','🍊','🍇'][j-1],r<=i?'done':r===i+1?'active':'waiting')))))),
 calc:['৩ রুটি × ৩ জ্যাম = ৯টি জোড়া।','n রুটি ও n জ্যাম → n×n = n²।','Θ(n²); কেবল count রাখলে extra space Θ(1)। সংখ্যা আলাদা হলে Θ(nm)।'],
 bridge:'বাইরের for এক ধরনের রুটি বেছে নেয়; ভেতরের for সব জ্যাম ঘোরে।',py:'def count_pairs(breads, jams):\n    count = 0\n    for bread in breads:\n        for jam in jams:\n            count += 1\n    return count\n\ncount_pairs([1,2,3], [1,2,3])  # 9',java:'static long countPairs(String[] breads, String[] jams) {\n    long count = 0;\n    for (String bread : breads)\n        for (String jam : jams) count++;\n    return count;\n}'
 },
 triangular:{
 title:'পাঁচজন আত্মীয় একে অন্যকে সালাম দেয়',n:'n = পরিবারের লোক (৫)',unit:'ভিন্ন জোড়া',intro:'পরিবারে পাঁচজন। প্রত্যেকে অন্য প্রত্যেককে একবার করে সালাম দেন, কিন্তু একই দুই ব্যক্তির সালাম আবার গুনবেন না। প্রথমজনের ৪, দ্বিতীয়জনের বাকি ৩, তারপর ২, ১, ০।',frames:cxRange(6,0).map(i=>cxFrame(i===0?'পাঁচজন উপস্থিত':i===5?'কোনো জোড়া বাকি নেই':'ব্যক্তি '+i+'-এর বাকি জোড়াগুলো',i===0?'একই জোড়া দুবার নয়।':i+' নম্বর ব্যক্তির পরে '+Math.max(0,5-i)+' জন ছিল।',i*(9-i)/2,i===0?'0':cxRange(i).map(j=>5-j).join(' + ')+' = '+i*(9-i)/2,cxRange(5).map(r=>cxRow('ব্যক্তি '+r,cxRange(5).map(j=>cxTile(r+'–'+j,j<=r?'discarded':r<=i?'done':'waiting')))))),
 calc:['4+3+2+1+0=10 সালাম-জোড়া।','n হলে (n−1)+(n−2)+…+1+0 = n(n−1)/2।','0.5n²−0.5n; বড় term n² → Θ(n²)।'],
 bridge:'j শুরু i+1 থেকে। এতে (1,2) গুনলে (2,1) আর গোনা হয় না।',py:'def greeting_pairs(people):\n    count = 0\n    for i in range(len(people)):\n        for j in range(i+1, len(people)):\n            count += 1\n    return count\n\ngreeting_pairs([1,2,3,4,5])  # 10',java:'static long greetingPairs(String[] people) {\n    long count=0;\n    for (int i=0; i<people.length; i++)\n        for (int j=i+1; j<people.length; j++) count++;\n    return count;\n}'
 },
 cubic:{
 title:'জামা, প্যান্ট ও ওড়না মিলিয়ে সাজ',n:'n = প্রতিটি ধরনের পোশাকের সংখ্যা (২)',unit:'সাজের সম্ভাবনা',intro:'দাদির কাছে ২টি জামা, ২টি প্যান্ট আর ২টি ওড়না। একটি সম্পূর্ণ সাজে প্রতিটি থেকে একটি লাগে। সব সম্ভাবনা পরীক্ষা করলে তিনটি স্তর।',frames:[
 cxFrame('পোশাক সাজানো','প্রতি ধরনের ২টি পছন্দ।',0,'2 × 2 × 2',[cxRow('জামা',[cxTile('👕 1'),cxTile('👕 2')]),cxRow('প্যান্ট',[cxTile('👖 1'),cxTile('👖 2')]),cxRow('ওড়না',[cxTile('🧣 1'),cxTile('🧣 2')])]),
 ...cxRange(2).map(i=>cxFrame('জামা '+i+' দিয়ে সাজ','একটি জামার সঙ্গে ২টি প্যান্ট × ২টি ওড়না = ৪ সাজ।',4*i,i+' × (2 × 2) = '+4*i,cxRange(2).map(r=>cxRow('জামা '+r,cxRange(4).map(j=>cxTile('👕'+r+' 👖'+(Math.floor((j-1)/2)+1)+' 🧣'+((j-1)%2+1),r<=i?'done':'waiting'))))))
 ],calc:['2×2×2=8 সাজ।','প্রতিটি ধরনের n পছন্দ → n³। n দ্বিগুণ হলে ৮ গুণ।','Fixed k ধরনের পছন্দ হলে nᵏ; k স্থির হলে polynomial।'],
 bridge:'তিনটি nested for: জামা, তার ভিতরে প্যান্ট, তার ভিতরে ওড়না।',py:'def outfits(shirts, pants, scarves):\n    count = 0\n    for shirt in shirts:\n        for pant in pants:\n            for scarf in scarves:\n                count += 1\n    return count\n\noutfits([1,2],[1,2],[1,2])  # 8',java:'static long outfits(String[] shirts, String[] pants, String[] scarves) {\n    long count = 0;\n    for (String shirt : shirts)\n        for (String pant : pants)\n            for (String scarf : scarves) count++;\n    return count;\n}'
 },
 exponential:{
 title:'পিকনিকের ঝুড়িতে ফল নেব কি নেব না?',n:'n = ফলের ধরন (৩)',unit:'তৈরি হওয়া পূর্ণ ঝুড়ি',intro:'দাদি আপেল, কলা ও কমলা নিয়ে পিকনিকে যেতে পারেন। প্রতিটি ফলের জন্য দুই সিদ্ধান্ত: নেব বা নেব না। তিনটির সব সিদ্ধান্ত মিলিয়ে কতভাবে ঝুড়ি বানানো যায়?',frames:[
 cxFrame('খালি ঝুড়ি','এখনও কোনো ফলের সিদ্ধান্ত হয়নি।',0,'1 starting state',[cxRow('শুরু',[cxTile('🧺','active')])]),
 cxFrame('আপেল নেব?', 'দুটি পথ: না, হ্যাঁ।',0,'2¹ = 2 partial choices',[cxRow('সিদ্ধান্ত ১',[cxTile('🧺 খালি','active'),cxTile('🍎','active')])]),
 cxFrame('কলা নেব?', 'আগের প্রতিটি পথ থেকে আবার দুটি।',0,'2² = 4 partial choices',[cxRow('সিদ্ধান্ত ২',['খালি','🍌','🍎','🍎🍌'].map(x=>cxTile(x,'active')))]),
 cxFrame('কমলাও ঠিক করি','চারটি আগের পথ × ২; এখন সব ঝুড়ি সম্পূর্ণ।',8,'2³ = 8 leaves',[cxRow('সম্পূর্ণ ঝুড়ি',['খালি','🍊','🍌','🍌🍊','🍎','🍎🍊','🍎🍌','🍎🍌🍊'].map(x=>cxTile(x,'done')))])
 ],calc:['১→২→৪→৮ possibility; n সিদ্ধান্তে 2ⁿ leaf।','৩ ফল হলে 8 leaf, 1+2+4+8=15 recursive call।','Θ(2ⁿ) calls; stack Θ(n)। প্রতিটি পূর্ণ ঝুড়ি copy করলে output-এর খরচও ধরুন।'],
 bridge:'প্রতিটি recursive call দুইটি branch তৈরি করে — ফল না নেওয়া, ফল নেওয়া। Code কেবল leaf গোনে।',py:'def count_baskets(n):\n    if n == 0:\n        return 1\n    without = count_baskets(n-1)\n    with_fruit = count_baskets(n-1)\n    return without + with_fruit\n\ncount_baskets(3)  # 8',java:'static long countBaskets(int n) {\n    if (n == 0) return 1;\n    long without = countBaskets(n-1);\n    long withFruit = countBaskets(n-1);\n    return without + withFruit;\n}'
 },
 factorial:{
 title:'তিনটি বই কতভাবে তাকেতে সাজানো যায়?',n:'n = ভিন্ন বই (৩)',unit:'পূর্ণ সাজানো ক্রম',intro:'দাদির তিনটি বই A, B, C। প্রতিটি বই ঠিক একবার তাকেতে রাখতে হবে। প্রথম স্থানে তিনটি পছন্দ, তারপর বাকি দুটি, শেষে একটি।',frames:[
 cxFrame('তাক খালি','তিনটি বই সামনে আছে।',0,'3 starting choices',[cxRow('বই',[cxTile('📕 A'),cxTile('📗 B'),cxTile('📘 C')])]),
 cxFrame('প্রথম বই ঠিক করি','A, B অথবা C।',0,'3 choices',[cxRow('প্রথম স্থান',['A _ _','B _ _','C _ _'].map(x=>cxTile(x,'active')))]),
 cxFrame('দ্বিতীয় বই ঠিক করি','প্রথম বই আর নিতে পারব না; প্রতিটির বাকি ২টি।',0,'3 × 2 = 6 partial choices',[cxRow('দ্বিতীয় স্থান',['AB _','AC _','BA _','BC _','CA _','CB _'].map(x=>cxTile(x,'active')))]),
 cxFrame('শেষ বই বসাই','প্রতিটি ক্রমে একটি বই বাকি, ছয়টি ভিন্ন সাজ।',6,'3 × 2 × 1 = 6',[cxRow('সম্পূর্ণ ক্রম',['ABC','ACB','BAC','BCA','CAB','CBA'].map(x=>cxTile(x,'done')))])
 ],calc:['3×2×1 = 3! = 6।','৪টি হলে 4×3×2×1 = 24; n হলে n!।','Swap-based count-only traversal Θ(n!) time ও Θ(n) stack; সব n-length ক্রম copy করলে Θ(n·n!) output।'],
 bridge:'i-th স্থানে বাকি প্রতিটি বই এনে recursive call, ফিরে আবার swap করে রাখি।',py:'def count_book_orders(books, i=0):\n    if i == len(books):\n        return 1\n    count = 0\n    for j in range(i, len(books)):\n        books[i], books[j] = books[j], books[i]\n        count += count_book_orders(books, i+1)\n        books[i], books[j] = books[j], books[i]\n    return count\n\ncount_book_orders(["A","B","C"])  # 6',java:'static long countBookOrders(String[] a, int i) {\n    if (i == a.length) return 1;\n    long count = 0;\n    for (int j=i; j<a.length; j++) {\n        swapBook(a,i,j);\n        count += countBookOrders(a,i+1);\n        swapBook(a,i,j);\n    }\n    return count;\n}\nstatic void swapBook(String[] a, int i, int j) {\n    String t=a[i]; a[i]=a[j]; a[j]=t;\n}'
 },
 power:{
 title:'তিন রঙের পুঁতি দিয়ে মালা',n:'n = রঙের ধরন এবং পুঁতির স্থান (৩)',unit:'পূর্ণ মালার নকশা',intro:'দাদির কাছে লাল, নীল ও সবুজ পুঁতি আছে। তিনটি স্থানের প্রতিটিতে যে কোনো রঙ বসাতে পারবেন; একই রঙ বারবার চলবে। তাই বই সাজানোর মতো পছন্দ কমে না।',frames:[
 cxFrame('তিনটি খালি স্থান','প্রতিটি স্থানে তিন রঙের মধ্যে একটি।',0,'3 places, 3 choices',[cxRow('মালা',[cxTile('○'),cxTile('○'),cxTile('○')]),cxRow('রঙ',['🔴','🔵','🟢'].map(x=>cxTile(x,'active')))]),
 cxFrame('প্রথম স্থানে রঙ','৩টি পছন্দ।',0,'3¹ = 3 partial',[cxRow('প্রথম',['🔴','🔵','🟢'].map(x=>cxTile(x,'active')))]),
 cxFrame('দ্বিতীয় স্থানে রঙ','প্রতিটির আবার ৩টি পছন্দ।',0,'3² = 9 partial',[cxRow('দ্বিতীয়',['🔴','🔵','🟢'].flatMap(a=>['🔴','🔵','🟢'].map(b=>cxTile(a+b,'active'))))]),
 cxFrame('তৃতীয় স্থানে রঙ','৯টি partial নকশা × ৩; সব সম্পূর্ণ।',27,'3 × 3 × 3 = 27',[cxRow('২৭টি নকশা',['🔴','🔵','🟢'].flatMap(a=>['🔴','🔵','🟢'].flatMap(b=>['🔴','🔵','🟢'].map(c=>cxTile(a+b+c,'done')))))])
 ],calc:['৩ স্থানে ৩টি করে choice → 3³=27।','n স্থানে n choices → nⁿ; factorial নয়, পুনরাবৃত্তি চলবে।','n≥2 হলে recursive tree-এর total nodes Θ(nⁿ); stack Θ(n)।'],
 bridge:'প্রতিটি depth-এ n বার পরের recursive call। পুঁতি কমে না কারণ একই রঙ বারবার নেওয়া যায়।',py:'def count_necklaces(n, position=0):\n    if position == n:\n        return 1\n    count = 0\n    for color in range(n):\n        count += count_necklaces(n, position+1)\n    return count\n\ncount_necklaces(3)  # 27',java:'static long countNecklaces(int n, int position) {\n    if (position == n) return 1;\n    long count = 0;\n    for (int color=0; color<n; color++)\n        count += countNecklaces(n, position+1);\n    return count;\n}'
 },
 sequential:{
 title:'চায়ের কাপ গুনে তারপর সবার সঙ্গে প্লেট মিলাই',n:'n = কাপ ও প্লেটের সংখ্যা (৩টি করে)',unit:'মোট কাজ',intro:'প্রথমে দাদি তিনটি কাপ গুনলেন। তারপর প্রতিটি কাপের সঙ্গে তিনটি প্লেট মিলিয়ে দেখলেন। প্রথম কাজ শেষ করে দ্বিতীয় কাজ শুরু হলো: যোগ হবে, গুণ নয়।',frames:[
 cxFrame('তিনটি কাপ সামনে','প্রথম কাজ: কাপ গুনি।',0,'n = 3',[cxRow('কাপ',cxRange(3).map(i=>cxTile('☕ '+i)))]),
 cxFrame('কাপ গোনা শেষ','৩টি কাজ হয়ে গেছে।',3,'n = 3',[cxRow('কাপ',cxRange(3).map(i=>cxTile('☕ '+i,'done')))]),
 cxFrame('প্রতিটি কাপের সঙ্গে সব প্লেট','3×3 = 9 সম্ভাব্য জোড়া যোগ হলো।',12,'3 + (3 × 3) = 12',cxRange(3).map(r=>cxRow('কাপ '+r,cxRange(3).map(j=>cxTile('☕ + 🍽 '+j,'done')))))
 ],calc:['প্রথম loop = n; দ্বিতীয় nested অংশ = n²।','মোট n+n²; n=3 → 3+9=12।','n বড় হলে n² dominate করে, তাই Θ(n²)। পরপর দুটি single loop হলে Θ(n)।'],
 bridge:'প্রথম for শেষ, পরে আলাদা nested for শুরু। count মোট কাজ যোগ করে।',py:'def count_tea_tasks(cups, plates):\n    count = 0\n    for cup in cups:\n        count += 1\n    for cup in cups:\n        for plate in plates:\n            count += 1\n    return count\n\ncount_tea_tasks([1,2,3],[1,2,3])  # 12',java:'static long countTeaTasks(int[] cups, int[] plates) {\n    long count=0;\n    for (int cup : cups) count++;\n    for (int cup : cups)\n        for (int plate : plates) count++;\n    return count;\n}'
 },
 multi:{
 title:'দুটি ঝুড়ি ও গ্রামের রাস্তার হিসাব',n:'n=৩ আপেল, m=৫ কমলা; graph: V=৩ বাড়ি, E=২ একমুখী রাস্তা',unit:'এই অংশের কাজ',intro:'দাদির আপেলের ঝুড়ি এক রকম বড়, কমলারটি অন্য রকম। দুইটা size সমান ধরে নেওয়া ভুল। আলাদা গোনা ও সব জোড়া মিলানো আলাদা কাজ। আবার গ্রামের বাড়ি-রাস্তা দেখলে বাড়ি ও রাস্তা আলাদাভাবে গুনতে হয়।',frames:[
 cxFrame('দুটি আলাদা ঝুড়ি','৩ আপেল ও ৫ কমলা।',0,'n=3, m=5',[cxRow('প্রথম ঝুড়ি',cxRange(3).map(i=>cxTile('🍎 '+i))),cxRow('দ্বিতীয় ঝুড়ি',cxRange(5).map(i=>cxTile('🍊 '+i)))]),
 cxFrame('একটির পর অন্যটি গুনি','৩টি আপেল, তারপর ৫টি কমলা।',8,'3 + 5 = 8',[cxRow('আপেল',cxRange(3).map(i=>cxTile('🍎','done'))),cxRow('কমলা',cxRange(5).map(i=>cxTile('🍊','done')))]),
 cxFrame('প্রতি আপেলের সঙ্গে প্রতি কমলা','এটি আলাদা পরীক্ষা: তিন সারিতে পাঁচটি জোড়া।',15,'3 × 5 = 15',cxRange(3).map(r=>cxRow('আপেল '+r,cxRange(5).map(j=>cxTile('🍎+🍊','done'))))),
 cxFrame('গ্রামে বাড়ি থেকে বাড়ি','A থেকে B ও C-তে রাস্তা। সব বাড়ি একবার, প্রতিটি directed রাস্তা একবার দেখি।',5,'V + E = 3 + 2 = 5',[cxRow('বাড়ি',[cxTile('🏠 A','done'),cxTile('🏠 B','done'),cxTile('🏠 C','done')]),cxRow('একমুখী রাস্তা',[cxTile('A → B','done'),cxTile('A → C','done')])])
 ],calc:['দুটি ঝুড়ি আলাদা scan → Θ(n+m), all pairs → Θ(nm)।','BFS adjacency-list-এ reachable vertices ও edge entries একবার; পুরো graph coverage হলে Θ(V+E)।','ছবির R×C pixel একবার পড়লে Θ(RC)। independent sizes আলাদা রাখুন।'],
 bridge:'Scan ও nested loop ভিন্ন; graph-এ queue দিয়ে বাড়ি visit এবং neighbor entries পরীক্ষা করি।',py:'from collections import deque\ndef scans(a, b):\n    count = 0\n    for x in a: count += 1\n    for y in b: count += 1\n    return count\ndef pairs(a,b):\n    count = 0\n    for x in a:\n        for y in b: count += 1\n    return count\ndef visit_roads(adj):\n    seen, q = {0}, deque([0])\n    visits = edges = 0\n    while q:\n        u = q.popleft(); visits += 1\n        for v in adj[u]:\n            edges += 1\n            if v not in seen:\n                seen.add(v); q.append(v)\n    return visits + edges\n# visit_roads([[1,2],[],[]]) -> 5',java:'// import java.util.*;\nstatic int scans(int[] a,int[] b) {\n    int count=0;\n    for(int x:a) count++;\n    for(int y:b) count++;\n    return count;\n}\nstatic long pairs(int[] a,int[] b) {\n    long count=0;\n    for(int x:a) for(int y:b) count++;\n    return count;\n}\nstatic int visitRoads(int[][] adj) {\n    boolean[] seen = new boolean[adj.length];\n    java.util.ArrayDeque<Integer> q = new java.util.ArrayDeque<>();\n    seen[0]=true; q.add(0);\n    int count=0;\n    while(!q.isEmpty()) {\n        int u=q.remove(); count++;\n        for(int v:adj[u]) {\n            count++;\n            if(!seen[v]) {seen[v]=true; q.add(v);}\n        }\n    }\n    return count;\n}'
 },
 amortized:{
 title:'চাবি খোঁজা আর ছোট ঝুড়ি বদলানো',n:'n = পাঁচটি চাবি / পাঁচবার ফল রাখা',unit:'এই অংশের কাজ',intro:'দাদি পাঁচটি চাবি থেকে সঠিকটি খুঁজছেন। প্রথমটিতেই মিললে কম কাজ, শেষটিতে মিললে বেশি। আর ফলের ঝুড়ি পূর্ণ হলে মাঝে মাঝে বড় ঝুড়ি লাগলেও প্রতিদিন ফল রাখার কাজ গড়ে কম থাকে।',frames:[
 cxFrame('Best case','প্রথম চাবিই মিলে গেল! একটি পরীক্ষা।',1,'1 comparison',[cxRow('চাবি',cxRange(5).map(i=>cxTile('🔑 '+i,i===1?'done':'waiting')))]),
 cxFrame('Worst case','শেষ চাবি মেলে। সব পাঁচটি পরীক্ষা।',5,'5 comparisons',[cxRow('চাবি',cxRange(5).map(i=>cxTile('🔑 '+i,i===5?'done':'discarded')))]),
 cxFrame('Average successful case','প্রতিটি অবস্থানে সমান সম্ভাবনা হলে পাঁচজনের মোট ১৫ পরীক্ষা ভাগ ৫।',3,'(1+2+3+4+5)/5 = 3',[cxRow('পরীক্ষা সংখ্যা',cxRange(5).map(i=>cxTile(i,'done')))]),
 cxFrame('Amortized: ঝুড়ি ভরে গেলে দ্বিগুণ','১ থেকে ২, ২ থেকে ৪, ৪ থেকে ৮ জায়গা। পুরোনো ফল সরাই যথাক্রমে ১,২,৪ বার।',7,'1 + 2 + 4 = 7 moves',[cxRow('capacity',[cxTile('🧺 1','done'),cxTile('🧺 2','done'),cxTile('🧺 4','done'),cxTile('🧺 8','active')])]),
 cxFrame('৫টি নতুন ফলের মোট কাজ','৫টি নতুন ফল রাখা + পুরোনো ৭টি সরানো = ১২। পাঁচটি append-এ গড়ে ২.৪ কাজ।',12,'(5+7)/5 = 2.4',[cxRow('খরচ',[cxTile('5 নতুন','done'),cxTile('7 সরানো','done'),cxTile('12 মোট','done')])])
 ],calc:['Search: best 1→Θ(1); worst n→Θ(n); uniform successful average (n+1)/2→Θ(n)।','Resizing capacity double: copies 1+2+4+… < 2n; append writes n।','n বার append মোট Θ(n), প্রতি append amortized Θ(1); কোনো একটি resize O(n) হতে পারে।'],
 bridge:'Search return করলে loop থামে। capacity model-এ পূর্ণ হলে আগের size সংখ্যক copy গণনা করা হয়।',py:'def find_key(keys, target):\n    comparisons = 0\n    for key in keys:\n        comparisons += 1\n        if key == target: break\n    return comparisons\ndef basket_cost(n):\n    cap, size, cost = 1, 0, 0\n    for _ in range(n):\n        if size == cap:\n            cost += size\n            cap *= 2\n        size += 1; cost += 1\n    return cost\n\nbasket_cost(5)  # 12',java:'static int findKey(int[] keys,int target) {\n    int checks=0;\n    for(int key:keys) {\n        checks++; if(key==target) break;\n    }\n    return checks;\n}\nstatic long basketCost(int n) {\n    long cap=1,size=0,cost=0;\n    for(int i=0;i<n;i++) {\n        if(size==cap) {cost+=size;cap*=2;}\n        size++;cost++;\n    }\n    return cost;\n}'
 },
 space:{
 title:'মুদ্রা গোনা বনাম মুদ্রার আরেকটি ঝুড়ি বানানো',n:'n = মুদ্রার সংখ্যা (৪)',unit:'দৃষ্টান্তে রাখার জায়গা',intro:'দাদি চারটি মুদ্রা গুনছেন। শুধু মোট সংখ্যা মনে রাখলে একটি জায়গা লাগে। কিন্তু সব মুদ্রার আলাদা প্রতিলিপি রাখলে চারটি জায়গা। চার সারি ও চার কলামের ছক বানালে ১৬টি।',frames:[
 cxFrame('চারটি মুদ্রা','Input আগে থেকেই আছে, তার memory আলাদা।',0,'input = 4',[cxRow('মুদ্রা',[1,2,3,4].map(i=>cxTile('🪙 '+i)))]),
 cxFrame('শুধু মোট সংখ্যা মনে রাখি','সব দেখে count=4; একটিমাত্র গণনার ঘর।',1,'1 counter slot',[cxRow('Input',cxRange(4).map(i=>cxTile('🪙','done'))),cxRow('Extra',[cxTile('count = 4','done')])]),
 cxFrame('নতুন ঝুড়িতে প্রতিলিপি','প্রতিটি মুদ্রার জন্য output-এ একটি slot।',4,'n = 4 output slots',[cxRow('Input',cxRange(4).map(i=>cxTile('🪙'))),cxRow('Output',cxRange(4).map(i=>cxTile('🪙','done')))]),
 cxFrame('৪×৪ ছক','প্রতি সারিতে ৪টি, চারটি সারি: ১৬টি ঘর।',16,'n² = 16',cxRange(4).map(i=>cxRow('সারি '+i,cxRange(4).map(j=>cxTile('▧','done')))))
 ],calc:['Count variable একটি → Θ(1) auxiliary space।','n-length copy output Θ(n), output বাদ দিলে Θ(1) auxiliary।','n×n matrix output Θ(n²); memory-তে কতটা একই সময়ে আছে তা গুনুন।'],
 bridge:'count_coin শুধু scalar; copy_coins নতুন array; grid বানালে n×n slots।',py:'def count_coins(coins):\n    count = 0\n    for c in coins: count += 1\n    return count\ndef copy_coins(coins):\n    return list(coins)\ndef make_grid(n):\n    return [[0 for j in range(n)] for i in range(n)]',java:'static int countCoins(int[] coins) {\n    int count=0;\n    for(int c:coins) count++;\n    return count;\n}\nstatic int[] copyCoins(int[] coins) {\n    return java.util.Arrays.copyOf(coins,coins.length);\n}\nstatic int[][] makeGrid(int n) {\n    return new int[n][n];\n}'
 },
 recursion:{
 title:'একটির ভিতরে আরেকটি বাক্স',n:'n = বাক্স (৪)',unit:'এখন পর্যন্ত recursive calls',intro:'দাদি চারটি বাক্স একটির ভিতরে আরেকটি রেখেছেন। বাইরেরটি খুলে ভেতরেরটি, এভাবে শেষ পর্যন্ত যান। শেষ বাক্সে কিছু নেই, তারপর আগের কাজগুলো আবার ফেরত আসে।',frames:[
 cxFrame('শুরু — চারটি বাক্স','এখনও কোনো function call শুরু হয়নি।',0,'0 calls',[cxRow('বাইরের বাক্স',[cxTile('📦 4','waiting')])]),
 ...cxRange(5,0).map(i=>cxFrame(i===4?'খালি বাক্স, থামুন':'বাক্স '+(4-i)+' খুললাম',i===4?'Base case: আর কোনো বাক্স নেই।':'আগের বাক্সের কাজ শেষ হয়নি; ভেতরের বাক্স খুলি।',i+1,(i+1)+' active call frames',[cxRow('Call stack',cxRange(i+1,0).map(j=>cxTile(j===4?'খালি / 0':'📦 '+(4-j),j===i?'active':'waiting')))])),
 cxFrame('ফিরে এসে গুনলাম','0 ফিরে আসে, প্রতিটি বাক্সের জন্য 1 যোগ করে মোট 4। সক্রিয় stack খালি।',5,'1+1+1+1+0 = 4',[cxRow('ফেরত আসা',[cxTile('0','done'),cxTile('1','done'),cxTile('2','done'),cxTile('3','done'),cxTile('4','done')])])
 ],calc:['4,3,2,1,0 → n+1 calls; per call constant work।','T(n)=T(n−1)+Θ(1) → Θ(n)।','একই সময়ে n+1 call frame থাকে → Θ(n) auxiliary space।'],
 bridge:'n==0 মানে খালি বাক্স; 1+count_boxes(n−1) মানে ভিতরের বাক্স গুনে বাইরেরটি যোগ।',py:'def count_boxes(n):\n    if n == 0:\n        return 0\n    return 1 + count_boxes(n - 1)\n\ncount_boxes(4)  # 4',java:'static int countBoxes(int n) {\n    if(n==0) return 0;\n    return 1 + countBoxes(n-1);\n}'
 },
 master:{
 title:'বাজারের আটটি দামের কার্ড সাজানো',n:'n = দামের কার্ড (৮)',unit:'মার্জে লেখা কার্ড',intro:'দাদি ৮টি জিনিসের দাম ছোট থেকে বড় সাজাতে চান। পুরো স্তূপ একবারে না সাজিয়ে প্রথমে ছোট ছোট ভাগ করেন, তারপর দুইটি সাজানো দল মেলান। এটিই merge sort। এখানে শুধু merge-এর output-এ লেখা কার্ড গুনছি।',frames:[
 cxFrame('এলোমেলো ৮টি কার্ড','[7,2,8,3,6,1,5,4]।',0,'8 cards',[cxRow('দাম',['7','2','8','3','6','1','5','4'].map(x=>cxTile(x)))]),
 cxFrame('প্রতিবার অর্ধেক ভাগ','৮→২ দল ×৪→৪ দল ×২→৮ দল ×১। একক কার্ড নিজেই sorted।',0,'log₂8 = 3 split levels',[cxRow('১টি করে',cxRange(8).map(i=>cxTile([7,2,8,3,6,1,5,4][i-1],'active')))]),
 cxFrame('প্রথম merge level','২টি করে সাজানো চার দল। মোট ৮টি output write।',8,'4 × 2 = 8',[cxRow('চার দল',['2, 7','3, 8','1, 6','4, 5'].map(x=>cxTile(x,'done')))]),
 cxFrame('দ্বিতীয় merge level','৪টি করে সাজানো দুই দল। আবার ৮টি write।',16,'8 + 8 = 16',[cxRow('দুই দল',['2, 3, 7, 8','1, 4, 5, 6'].map(x=>cxTile(x,'done')))]),
 cxFrame('শেষ merge level','সব আটটি একসঙ্গে sorted! ৮টি write যোগ।',24,'8 + 8 + 8 = 24',[cxRow('sorted দাম',cxRange(8).map(i=>cxTile(i,'done')))])
 ],calc:['প্রতি merge level-এ মোট n output writes।','৩ level × ৮ = ২৪; সাধারণ n=2ᵏ হলে n×log₂n।','T(n)=2T(n/2)+Θ(n) → Θ(n log n)। Extra arrays Θ(n) peak এবং recursion Θ(log n)।'],
 bridge:'mergeSort দুই অর্ধেক recursively সাজায়। merge loop সব ক্রমানুসারে output-এ যোগ করে; অতিরিক্ত বাস্তব overhead থাকলেও growth একই।',py:'def merge_sort(a):\n    if len(a) <= 1:\n        return list(a)\n    mid = len(a)//2\n    left = merge_sort(a[:mid])\n    right = merge_sort(a[mid:])\n    i = j = 0\n    out = []\n    while i<len(left) and j<len(right):\n        if left[i] <= right[j]:\n            out.append(left[i]); i += 1\n        else:\n            out.append(right[j]); j += 1\n    out.extend(left[i:]); out.extend(right[j:])\n    return out\n\nmerge_sort([7,2,8,3,6,1,5,4])',java:'static int[] mergeSort(int[] a) {\n    if(a.length<=1) return a.clone();\n    int mid=a.length/2;\n    int[] l=mergeSort(java.util.Arrays.copyOfRange(a,0,mid));\n    int[] r=mergeSort(java.util.Arrays.copyOfRange(a,mid,a.length));\n    int[] out=new int[a.length];\n    int i=0,j=0,k=0;\n    while(i<l.length && j<r.length) {\n        if(l[i]<=r[j]) out[k++]=l[i++];\n        else out[k++]=r[j++];\n    }\n    while(i<l.length) out[k++]=l[i++];\n    while(j<r.length) out[k++]=r[j++];\n    return out;\n}'
 },
 pseudo:{
 title:'বাজেটের প্রতিটি টাকা লিখে রাখা',n:'W = টাকার পরিমাণ (৮), L = binary bit length (৪)',unit:'বাজেটের ঘর',intro:'দাদি আট টাকা পর্যন্ত কত টাকা আছে তার হিসাবের ছক চান: ০,১,২,...৮। মাত্র একটি সংখ্যা “৮” লিখতে অল্প জায়গা লাগে, কিন্তু প্রতিটি সম্ভব টাকার জন্য আলাদা ঘর বানাতে নয়টি লাগে।',frames:[
 cxFrame('লক্ষ্য ৮ টাকা','সংখ্যাটি লিখেছি; binary-তে 1000, চারটি bit।',0,'W = 8, L = 4',[cxRow('binary',['1','0','0','0'].map(x=>cxTile(x,'active')))]),
 cxFrame('০ থেকে ৮ পর্যন্ত ছক','প্রতিটি possible amount-এর জন্য একটি ঘর।',9,'W + 1 = 9',[cxRow('টাকার ঘর',cxRange(9,0).map(i=>cxTile('৳'+i,'done')))]),
 cxFrame('লক্ষ্য ১৬ টাকা','binary 10000 মাত্র ৫ bit, কিন্তু ১৭টি ঘর লাগে।',17,'W + 1 = 17; L = 5',[cxRow('টাকার ঘর',cxRange(17,0).map(i=>cxTile('৳'+i,'done')))])
 ],calc:['W value হলে W+1 cells → Θ(W)।','W লিখতে L=floor(log₂W)+1 bits; 2^(L−1) ≤ W ≤ 2ᴸ−1।','তাই value-তে linear হলেও bit length-এ exponential হতে পারে; n×W DP pseudo-polynomial। Output লিখলে output size-এর cost আলাদা।'],
 bridge:'range(budget+1) প্রতিটি amount-এর জন্য ঘর বানায়। এটি value-size model, bit complexity নয়।',py:'def budget_chart(W):\n    chart = []\n    for amount in range(W + 1):\n        chart.append(amount)\n    return chart\n\nlen(budget_chart(8))  # 9',java:'static int[] budgetChart(int W) {\n    int[] chart = new int[W+1];\n    for(int amount=0;amount<=W;amount++)\n        chart[amount]=amount;\n    return chart;\n}'
 },
 correctness:{
 title:'বাজারের সবচেয়ে দামি ফল কোনটি?',n:'n = ফলের দাম (৪)',unit:'তুলনা করেছি',intro:'দাদি চারটি ফলের দাম ৩, ১, ৭, ২ দেখছেন। প্রথম দামটিকে এখন পর্যন্ত সবচেয়ে বড় ধরে নেন। নতুন দাম দেখলেই বড়টি মনে রাখেন। আমরা প্রমাণ করব যে প্রতিবার মনে রাখা দামটি দেখা ফলগুলোর মধ্যে সবচেয়ে বড়।',frames:[
 cxFrame('প্রথম দাম ৩ মনে রাখি','শুধু প্রথম দাম দেখা হয়েছে, তাই এখন পর্যন্ত max ৩।',0,'best = 3',[cxRow('দাম',[3,1,7,2].map((x,i)=>cxTile('৳'+x,i===0?'done':'waiting'))),cxRow('মনে রাখা',[cxTile('3','active')])]),
 cxFrame('১-এর সঙ্গে তুলনা','১ ছোট; আগের ৩ রাখি। দেখা দুইটির max ৩।',1,'max(3,1)=3',[cxRow('দাম',[3,1,7,2].map((x,i)=>cxTile('৳'+x,i<2?'done':'waiting'))),cxRow('best',[cxTile(3,'active')])]),
 cxFrame('৭-এর সঙ্গে তুলনা','৭ বড়; best বদলে ৭। প্রথম তিনটির max ৭।',2,'max(3,7)=7',[cxRow('দাম',[3,1,7,2].map((x,i)=>cxTile('৳'+x,i<3?'done':'waiting'))),cxRow('best',[cxTile(7,'active')])]),
 cxFrame('২-এর সঙ্গে তুলনা','২ ছোট; best ৭। সব দেখা হয়েছে, তাই উত্তর ৭।',3,'max(7,2)=7',[cxRow('দাম',[3,1,7,2].map(x=>cxTile('৳'+x,'done'))),cxRow('সঠিক উত্তর',[cxTile(7,'done')])])
 ],calc:['Initialization: প্রথমটি max। Maintenance: নতুন দাম বড় হলে update।','Termination: শেষ হলে দেখা prefix = পুরো array, তাই best সত্যিই maximum।','n−1 comparisons; n=4 → 3। Time Θ(n), auxiliary Θ(1)।'],
 bridge:'best সবসময় processed prefix-এর maximum। Loop-এর প্রতিটি ধাপে invariant সত্য থাকে।',py:'def most_expensive(prices):\n    best = prices[0]  # nonempty\n    for i in range(1,len(prices)):\n        if prices[i] > best:\n            best = prices[i]\n    return best\n\nmost_expensive([3,1,7,2])  # 7',java:'static int mostExpensive(int[] prices) {\n    int best=prices[0]; // nonempty\n    for(int i=1;i<prices.length;i++)\n        if(prices[i]>best) best=prices[i];\n    return best;\n}'
 },
 'binary-proof':{
 title:'ক্রমে সাজানো রেসিপির পৃষ্ঠা খুঁজুন',n:'n = সাজানো পৃষ্ঠার সংখ্যা (৭)',unit:'মাঝের পৃষ্ঠা পরীক্ষা',intro:'দাদির রেসিপি ডায়েরিতে পৃষ্ঠা নম্বরের তালিকা ২,৫,৮,১২,১৬,২৩,৩৮। তিনি পৃষ্ঠা ২৩ খুঁজছেন। মাঝের নম্বরটি দেখেই বোঝা যায় কোন দিকে যেতে হবে। তালিকা সাজানো বলেই অন্য অর্ধেক নিরাপদে বাদ দেওয়া যায়।',frames:[
 cxFrame('সব পৃষ্ঠা সামনে','Target ২৩; পুরো range-এ আছে কি না খুঁজব।',0,'lo=0, hi=6',[cxRow('সাজানো পৃষ্ঠা',[2,5,8,12,16,23,38].map(x=>cxTile(x,'active')))]),
 cxFrame('মাঝের পৃষ্ঠা ১২','১২ < ২৩; সাজানো বলে ১২ ও আগের সব ছোট। তাদের বাদ দিয়ে ডান দিকে থাকি।',1,'mid=3; lo=4, hi=6',[cxRow('পৃষ্ঠা',[2,5,8,12,16,23,38].map((x,i)=>cxTile(x,i<4?'discarded':'active')))]),
 cxFrame('নতুন মাঝের পৃষ্ঠা ২৩','মিলে গেল! Index ৫। অন্য আর কোনো পৃষ্ঠা পরীক্ষা করতে হয়নি।',2,'mid=5; found 23',[cxRow('পৃষ্ঠা',[2,5,8,12,16,23,38].map((x,i)=>cxTile(x,i===5?'done':i<4?'discarded':'waiting')))])
 ],calc:['Invariant: target থাকলে lo..hi range-এ থাকবে।','ছোট হলে বাম বাদ, বড় হলে ডান বাদ; mid+1 বা mid−1 range ছোট করে।','এই উদাহরণে ২ midpoint checks। Worst case Θ(log n), best Θ(1), auxiliary Θ(1)।'],
 bridge:'Sorted precondition গুরুত্বপূর্ণ, কারণ বাদ দেওয়া অংশে target নেই তা এখান থেকেই প্রমাণ হয়।',py:'def find_recipe(pages, target):\n    lo, hi = 0, len(pages)-1\n    while lo <= hi:\n        mid = (lo+hi)//2\n        if pages[mid] == target: return mid\n        if pages[mid] < target: lo=mid+1\n        else: hi=mid-1\n    return -1\n\nfind_recipe([2,5,8,12,16,23,38],23)  # 5',java:'static int findRecipe(int[] pages,int target) {\n    int lo=0,hi=pages.length-1;\n    while(lo<=hi) {\n        int mid=lo+(hi-lo)/2;\n        if(pages[mid]==target) return mid;\n        if(pages[mid]<target) lo=mid+1;\n        else hi=mid-1;\n    }\n    return -1;\n}'
 }
};
