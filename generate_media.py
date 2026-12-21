from pathlib import Path
import json, math, re, subprocess, tempfile, textwrap, concurrent.futures
from reportlab.pdfgen import canvas
from reportlab.lib.colors import HexColor
from reportlab.lib.utils import simpleSplit
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from PIL import Image, ImageDraw, ImageFont
P=json.loads(Path("dist/assets/problems.json").read_text())
import fitz
D=Path('dist')
BG='#101b2d'; INK='#14243c'; ACC='#047a68'; LIGHT='#e7f6ef'; WHITE='#ffffff'; MUTED='#52657a'
font='/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf'
bold='/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'
pdfmetrics.registerFont(TTFont('StudySans',font))
pdfmetrics.registerFont(TTFont('StudyBold',bold))
pdfmetrics.registerFont(TTFont('StudyMono','/usr/share/fonts/truetype/dejavu/DejaVuSansMono.ttf'))
def pdf(p):
    w,h=960,540
    c=canvas.Canvas(str(D/'pdfs'/f"{p['id']}.pdf"),pagesize=(w,h))
    c.setTitle(p['title']+' - Python and Java')
    pg=0
    def box(x,y,ww,hh,color):
        c.setFillColor(HexColor(color));c.roundRect(x,y,ww,hh,12,stroke=0,fill=1)
    def txt(x,y,t,size=20,colour=INK,font='StudySans'):
        c.setFillColor(HexColor(colour));c.setFont(font,size);c.drawString(x,y,t)
    def wrap(x,y,t,width=850,size=20,colour=INK,font='StudySans',lead=None):
        t=str(t)
        lines=simpleSplit(t,font,size,width)
        for line in lines: txt(x,y,line,size,colour,font); y-=lead or size*1.35
        return y
    def head(label,title):
        nonlocal pg
        pg+=1
        c.setFillColor(HexColor('#f5f8fc'));c.rect(0,0,w,h,stroke=0,fill=1)
        txt(40,503,'NADIM / INTERVIEW LAB',13,ACC,'StudyBold')
        txt(40,473,label,17,MUTED)
        y=wrap(40,427,title,880,33,INK,'StudyBold',38)
        txt(40,21,f"LeetCode {p['id']}  /  {p['difficulty']}  /  {p['priority']}",11,MUTED)
        txt(883,21,str(pg),11,MUTED)
        return y-12
    y=head('Problem & approach',p['title'])
    y=wrap(40,y,p['statement'],880,21,INK)
    y-=16
    for i,a in enumerate(p['approach'],1):
        y=wrap(54,y,str(i)+'. '+a,850,19,INK)-8
    y-=16
    if y<72: raise ValueError((p['id'],'approach',y))
    y=wrap(40,y,'Time: '+p['time'],880,16,ACC,'StudyBold')
    y=wrap(40,y-8,'Space: '+p['space'],880,16,ACC)
    c.showPage()
    y=head('Worked example','Follow the algorithm')
    y=wrap(40,y,p['example'],880,19,MUTED)-15
    for i,s in enumerate(p['steps']):
        txt(40,y,f"{i+1:02d}",16,ACC,'StudyBold')
        y=wrap(80,y,s['state']+'  /  '+s['text'],825,17,INK,lead=21)-9
    if y<35: raise ValueError((p['id'],'trace',y))
    c.showPage()
    for lang in ['python','java']:
        code=p[lang].splitlines()
        # Use separate code pages for longer implementations rather than reducing readability.
        visual=[]
        for line in code:
            if len(line)<=105: visual.append(line)
            else: visual.extend(textwrap.wrap(line, width=105, subsequent_indent='    ', replace_whitespace=False, drop_whitespace=False, break_long_words=True))
        pages=math.ceil(len(visual)/18)
        perpage=math.ceil(len(visual)/pages)
        chunks=[visual[i:i+perpage] for i in range(0,len(visual),perpage)]
        for i,chunk in enumerate(chunks):
            y=head(lang.title()+' implementation',lang.title()+' solution'+ (f' ({i+1}/{len(chunks)})' if len(chunks)>1 else ''))
            box(38,47,884,350,BG)
            y=373
            for line in chunk:
                txt(60,y,line,13,'#e4f3ef','StudyMono');y-=17.4
            src=p.get('sources',{}).get(lang,'Original implementation for Interview Lab')
            txt(40,33,'Code: Peng-Yu Chen (walkccc), MIT license' if 'github.com' in src else 'Code: original Interview Lab implementation',10,MUTED)
            c.showPage()
    y=head('Oral interview practice','Explain the reasoning')
    y=wrap(40,y,p['question'],880,24,INK,'StudyBold')-15
    y=wrap(40,y,p['answer'],880,22,INK)-30
    txt(40,y,'Common mistake',19,ACC,'StudyBold')
    y=wrap(40,y-32,p['pitfall'],880,20,INK)
    c.linkURL(p['url'],(40,50,800,76));txt(40,60,'Open the original LeetCode problem',15,ACC)
    if any('github.com' in v for v in p.get('sources',{}).values()):
        c.linkURL('https://github.com/walkccc/LeetCode',(40,32,850,50));txt(40,42,'Code attribution: Peng-Yu Chen (walkccc/LeetCode); MIT license in study package.',11,MUTED)
    c.showPage();c.save()
    doc=fitz.open(D/'pdfs'/f"{p['id']}.pdf")
    assert len(doc)>=5 and all(page.get_text().strip() for page in doc)
    for page in doc:
        for b in page.get_text('blocks'):
            assert b[0]>=0 and b[1]>=0 and b[2]<=w+1 and b[3]<=h+1,(p['id'],b)
    doc.close()
def video(p):
    W,H=960,540
    def f(n,heavy=False): return ImageFont.truetype(bold if heavy else font,n)
    def lines(d,text,ft,width):
        result=[];line=''
        for word in text.split():
            trial=(line+' '+word).strip()
            if d.textlength(trial,font=ft)>width and line:
                result.append(line);line=word
            else:line=trial
        return result+[line]
    fps=2; secs=4; frames=fps*secs
    out=D/'videos'/f"{p['id']}.mp4"
    cmd=['ffmpeg','-loglevel','error','-y','-f','rawvideo','-pix_fmt','rgb24','-s',f'{W}x{H}','-r',str(fps),'-i','-','-vf','fps=12','-c:v','libx264','-threads','1','-preset','ultrafast','-crf','30','-pix_fmt','yuv420p','-movflags','+faststart',str(out)]
    proc=subprocess.Popen(cmd,stdin=subprocess.PIPE)
    try:
        for i,s in enumerate(p['steps']):
            base=Image.new('RGB',(W,H),BG); d=ImageDraw.Draw(base)
            d.text((38,25),'INTERVIEW LAB  /  ALGORITHM WALKTHROUGH',font=f(16,True),fill='#86e2c6')
            titlelines=lines(d,p['title'],f(30,True),880)
            for k,line in enumerate(titlelines): d.text((38,61+k*37),line,font=f(30,True),fill=WHITE)
            d.text((38,151),f"STEP {i+1} OF {len(p['steps'])}",font=f(18,True),fill='#86e2c6')
            values=[v.strip() for v in s['state'].split(',')]
            total=min(860,len(values)*112);tile=(total-8*(len(values)-1))/len(values)
            if len(values)>1 and all(d.textlength(v,font=f(22,True))<tile-12 for v in values):
                for k,v in enumerate(values):
                    x=(W-total)/2+k*(tile+8)
                    d.rounded_rectangle((x,223,x+tile,293),radius=10,fill='#236451',outline='#6cae9d',width=2)
                    d.text((x+tile/2,258),v,font=f(22,True),fill=WHITE,anchor='mm')
            else:
                d.rounded_rectangle((40,202,920,307),radius=12,fill='#263a50')
                state_lines=lines(d,s['state'],f(24,True),830)
                for k,line in enumerate(state_lines):d.text((480,250+(k-(len(state_lines)-1)/2)*30),line,font=f(24,True),fill='#86e2c6',anchor='mm')
            for k,line in enumerate(lines(d,s['text'],f(25),850)):d.text((40,337+k*34),line,font=f(25),fill=WHITE)
            for k,line in enumerate(lines(d,'Time: '+p['time']+'  /  '+p['tags'][0],f(17),870)):d.text((40,445+k*22),line,font=f(17),fill='#cbd5e1')
            for j in range(frames):
                im=base.copy(); d=ImageDraw.Draw(im)
                # Progressing step indicator is decorative; no arbitrary data element highlight.
                pulse=4+int(3*(1+math.sin(j/frames*math.tau)))
                d.ellipse((904-pulse,161-pulse,904+pulse,161+pulse),fill='#86e2c6')
                d.rounded_rectangle((40,497,920,507),radius=5,fill='#324861')
                edge=40+880*((i+(j+1)/frames)/len(p['steps']))
                d.rounded_rectangle((40,497,edge,507),radius=5,fill='#86e2c6')
                proc.stdin.write(im.tobytes())
    finally: proc.stdin.close()
    if proc.wait()!=0: raise RuntimeError(out)
def work(p):
    pdf(p); video(p)
    for lang,ext in [('python','py'),('java','java')]:
        (D/'solutions'/f"{p['id']}.{ext}").write_text(p[lang]+'\n')
    print(p['id'],p['title'],flush=True)
if __name__=='__main__':
    import sys
    selected=[p for p in P if not (D/'pdfs'/f"{p['id']}.pdf").exists() or not (D/'videos'/f"{p['id']}.mp4").exists()] if '--missing' in sys.argv else P
    with concurrent.futures.ProcessPoolExecutor(max_workers=6) as pool:
        list(pool.map(work,selected))
