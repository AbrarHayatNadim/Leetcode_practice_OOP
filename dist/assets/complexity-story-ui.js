'use strict';
// A separate player state per lesson; replay and step buttons do not redraw the lesson.
const cxStoryProgress=Object.create(null);
let cxStoryTimer=null,cxStoryPlaying=false;
function cxStoryStop(){
 clearInterval(cxStoryTimer);cxStoryTimer=null;cxStoryPlaying=false;
 const b=document.querySelector('#cx-story-play');
 if(b){b.textContent='▶ চালান';b.setAttribute('aria-pressed','false')}
}
function cxStoryFrameHTML(l,s,index){
 const fr=s.frames[index],n=s.frames.length-1;
 const stateName={waiting:'অপেক্ষায়',active:'এখন দেখছি',done:'গণনা হয়েছে',discarded:'বাদ'};
 const rows=fr.rows.map(r=>'<div class="cx-story-row"><div class="cx-story-row-label">'+esc(r.label)+'</div><div class="cx-story-tiles">'+r.items.map(t=>'<span class="cx-story-tile '+esc(t.state)+'" aria-label="'+esc(t.label+' — '+(stateName[t.state]||'')+(t.sub?' — '+t.sub:''))+'"><b>'+esc(t.label)+'</b>'+(t.sub?'<small>'+esc(t.sub)+'</small>':'')+'</span>').join('')+'</div></div>').join('');
 return '<div class="cx-story-status"><span>ধাপ '+(index+1)+' / '+(n+1)+'</span><span class="cx-story-progress" role="progressbar" aria-label="গল্পের অগ্রগতি" aria-valuemin="0" aria-valuemax="'+n+'" aria-valuenow="'+index+'"><span style="width:'+(100*index/Math.max(1,n))+'%"></span></span></div><div class="cx-story-frame cx-story-frame-'+esc(l.id)+'"><div class="cx-story-frame-head"><div><h4>'+esc(fr.title)+'</h4><p>'+esc(fr.desc)+'</p></div><div class="cx-story-count"><span>'+esc(s.unit)+'</span><strong lang="en">'+esc(fr.count)+'</strong></div></div><div class="cx-story-board">'+rows+'</div><div class="cx-story-math"><span>এই ধাপের হিসাব</span><strong lang="en">'+esc(fr.math)+'</strong></div></div>';
}
function cxStoryHTML(l){
 const s=cxStories[l.id],index=Math.min(cxStoryProgress[l.id]||0,s.frames.length-1);
 return '<section class="cx-story" aria-labelledby="cx-story-title"><div class="cx-story-kicker">সহজ গল্পে শেখা</div><h3 id="cx-story-title">'+esc(s.title)+'</h3><p>'+esc(s.intro)+'</p><div class="cx-story-input"><strong>n কী?</strong> '+esc(s.n)+'</div><div id="cx-story-frame" aria-live="polite">'+cxStoryFrameHTML(l,s,index)+'</div><div class="cx-story-legend"><span><i class="active"></i> এখন দেখছি</span><span><i class="done"></i> গণনা/শেষ</span><span><i class="waiting"></i> বাকি</span><span><i class="discarded"></i> বাদ</span></div><div class="cx-story-controls"><button class="secondary" id="cx-story-reset">আবার শুরু</button><button class="secondary" id="cx-story-prev" '+(index===0?'disabled':'')+'>আগের ধাপ</button><button class="primary" id="cx-story-next" '+(index===s.frames.length-1?'disabled':'')+'>পরের ধাপ</button><button class="secondary" id="cx-story-play" aria-pressed="false">▶ চালান</button><label class="cx-story-speed">গতি<select id="cx-story-speed" aria-label="Animation speed"><option value="2200" selected>ধীরে</option><option value="1300">মাঝারি</option><option value="750">দ্রুত</option></select></label></div></section>';
}
function cxStoryBind(l){
 const s=cxStories[l.id],frame=document.querySelector('#cx-story-frame');
 if(!frame)return;
 let index=Math.min(cxStoryProgress[l.id]||0,s.frames.length-1);
 const prev=document.querySelector('#cx-story-prev'),next=document.querySelector('#cx-story-next'),play=document.querySelector('#cx-story-play'),speed=document.querySelector('#cx-story-speed');
 function update(){
   cxStoryProgress[l.id]=index;frame.innerHTML=cxStoryFrameHTML(l,s,index);
   prev.disabled=index===0;next.disabled=index===s.frames.length-1;
   if(index===s.frames.length-1&&cxStoryPlaying)cxStoryStop();
 }
 function advance(){if(index<s.frames.length-1){index++;update()}else cxStoryStop()}
 function start(){
   if(index===s.frames.length-1){index=0;update()}
   cxStoryPlaying=true;play.textContent='⏸ বিরতি';play.setAttribute('aria-pressed','true');
   cxStoryTimer=setInterval(()=>{if(!frame.isConnected){cxStoryStop();return}advance()},Number(speed.value));
 }
 prev.onclick=()=>{cxStoryStop();if(index>0){index--;update()}};
 next.onclick=()=>{cxStoryStop();advance()};
 document.querySelector('#cx-story-reset').onclick=()=>{cxStoryStop();index=0;update()};
 play.onclick=()=>{if(cxStoryPlaying)cxStoryStop();else start()};
 speed.onchange=()=>{if(cxStoryPlaying){cxStoryStop();start()}};
}
