import numpy as np
from PIL import Image,ImageDraw,ImageFilter
import sys
M=sys.argv[1]
C={'dawn':dict(sky=[(0,(18,34,84)),(.3,(40,74,140)),(.55,(104,128,182)),(.74,(206,164,176)),(.88,(255,198,160)),(1,(255,228,178))],sun=(1330,1010-34),glow=[255,236,190],ca=[86,104,160],cb=[255,206,186],l1=(150,142,184),l2=(88,96,152),l3=(30,42,92),lit=.05,star=.25,deep=(14,24,62)),
'night':dict(sky=[(0,(5,8,28)),(.35,(11,18,54)),(.65,(24,38,92)),(.88,(48,66,128)),(1,(84,96,156))],sun=(640,300),glow=[226,234,255],ca=[26,36,84],cb=[92,110,172],l1=(52,62,118),l2=(30,38,84),l3=(12,15,42),lit=.46,star=1.25,deep=(6,9,30))}[M]
rng=np.random.default_rng({'dawn':21,'night':5}[M]);W,H=2600,1560;HZ=1010
def lerp(stops,t):
    t=np.clip(t,0,1);x=[s[0] for s in stops];return np.stack([np.interp(t,x,[s[1][i] for s in stops]) for i in range(3)],-1)
def noise(w,h,sx,sy,o=5):
    a=np.zeros((h,w));amp=1;tot=0
    for k in range(o):
        gw,gh=max(2,int(w/sx*2**k)),max(2,int(h/sy*2**k))
        g=Image.fromarray((rng.random((gh,gw))*255).astype('uint8')).resize((w,h),Image.BICUBIC);a+=amp*np.asarray(g)/255.;tot+=amp;amp*=.52
    return a/tot
y=np.arange(HZ)/HZ;xx=np.arange(W)/W
sky=lerp(C['sky'],y)[:,None,:].repeat(W,1)
X,Y=np.meshgrid(np.arange(W),np.arange(HZ));sx,sy=C['sun']
d=np.sqrt(((X-sx)/1.7)**2+(Y-sy)**2);
if M=='night':
    d=np.sqrt((X-sx)**2+(Y-sy)**2);g=np.exp(-d/120)[...,None]*.42;sky=sky+(np.array(C['glow'])-sky)*g
    disc=np.clip(47-d,0,1)[...,None];tex=(noise(W,HZ,60,60,3)[...,None]-.5)*26;sky=sky+(np.array([240,240,250])+tex-sky)*disc
else:
    g=np.exp(-d/250)[...,None];sky=sky+(np.array(C['glow'])-sky)*np.clip(g*.95,0,1)
n=noise(W,HZ,900,150);band=np.exp(-((Y/HZ-.66)/.2)**2);c=np.clip((n-.5)*5,0,1)*band
n2=np.roll(n,-16,0);edge=np.clip((n2-n)*14+.35,0,1)
cc=np.array(C['ca'])+(np.array(C['cb'])-np.array(C['ca']))*edge[...,None];sky=sky+(cc-sky)*(c*.62)[...,None]
st=np.zeros((HZ,W));
for _ in range(430):
    a,b=rng.integers(0,int(HZ*.5)),rng.integers(0,W);st[a,b]=rng.random()**2*(1-a/(HZ*.5))
st=np.maximum(st,np.asarray(Image.fromarray((st*255).astype('uint8')).filter(ImageFilter.GaussianBlur(1.1)))/255*2.2);sky+=(st*230*C['star'])[...,None]
im=Image.fromarray(np.clip(sky,0,255).astype('uint8'));S=2
def layer(col,seed,lo,hi,wmin,wmax,lit,alpha=255,hero=False):
    r=np.random.default_rng(seed);L=Image.new('RGBA',(W*S,HZ*S),(0,0,0,0));D=ImageDraw.Draw(L);x=-20
    col=(*col,alpha)
    while x<W:
        w=int(r.integers(wmin,wmax));env=.45+.55*np.exp(-((x-1750)/620)**2)+.25*np.exp(-((x-420)/380)**2);h=int(r.integers(lo,hi)*env);t=r.integers(0,6);x0,x1,y0=x*S,(x+w)*S,(HZ-h)*S
        D.rectangle([x0,y0,x1,HZ*S],fill=col)
        if t==0:D.polygon([(x0,y0),(x1,y0),(x1,y0-int(w*.5)*S)],fill=col)
        if t==1:D.rectangle([x0+w*S//4,y0-14*S,x1-w*S//4,y0],fill=col);D.line([(x0+x1)//2,y0-46*S,(x0+x1)//2,y0],fill=col,width=2*S)
        if t==2:D.pieslice([x0,y0-w*S//2,x1,y0+w*S//2],180,360,fill=col)
        if lit:
            for wy in range(HZ-h+9,HZ-8,9):
                for wx in range(x+5,x+w-5,7):
                    if r.random()<lit:D.rectangle([wx*S,wy*S,wx*S+3*S,wy*S+3*S],fill=(255,int(r.integers(190,226)),130,int(r.integers(110,235))))
        x+=w+int(r.integers(0,9))
    if hero:
        q=lambda p:[(a*S,b*S) for a,b in p]
        D.polygon(q([(1880,HZ),(1896,HZ-330),(1916,HZ-520),(1921,HZ-610),(1926,HZ-520),(1950,HZ-300),(1972,HZ)]),fill=col)
        for wy in range(HZ-470,HZ-8,9):
            hw=int(8+(wy-(HZ-520))*.06)
            for wx in range(1918-hw,1920+hw,7):
                if r.random()<C['lit']+.08:D.rectangle([wx*S,wy*S,wx*S+3*S,wy*S+3*S],fill=(255,214,150,220))
        # mosque: dome and two minarets
        D.rectangle([900*S,(HZ-62)*S,1090*S,HZ*S],fill=col);D.pieslice([938*S,(HZ-122)*S,1052*S,(HZ-8)*S],180,360,fill=col);D.line([995*S,(HZ-146)*S,995*S,(HZ-118)*S],fill=col,width=3*S)
        for mx in (888,1102):
            D.rectangle([(mx-6)*S,(HZ-170)*S,(mx+6)*S,HZ*S],fill=col);D.rectangle([(mx-10)*S,(HZ-132)*S,(mx+10)*S,(HZ-126)*S],fill=col);D.polygon(q([(mx-7,HZ-170),(mx+7,HZ-170),(mx,HZ-204)]),fill=col)
        for ax in range(912,1084,22):D.pieslice([ax*S,(HZ-44)*S,(ax+13)*S,(HZ-24)*S],180,360,fill=(255,205,140,230));D.rectangle([ax*S,(HZ-34)*S,(ax+13)*S,(HZ-12)*S],fill=(255,205,140,230))
    return L.resize((W,HZ),Image.LANCZOS)
im=im.convert('RGBA')
for a in [(C['l1'],3,50,190,26,64,0),(C['l2'],5,40,170,28,70,C['lit']*.25)]: im.alpha_composite(layer(*a))
im.alpha_composite(layer(C['l3'],11,26,215,30,78,C['lit'],hero=True))
# sea fountain
f=Image.new('L',(W,HZ),0);D=ImageDraw.Draw(f)
for i in range(2600):
    t=rng.random();h0=470*t;w0=2.5+26*t**2.2;px=560+rng.normal(0,w0)+34*t**2;D.ellipse([px-2.5,HZ-h0-2.5,px+2.5,HZ-h0+2.5+5*t],fill=int(230*(1-t**1.6)**.8+8))
for i in range(900):
    t=rng.random();px=600+rng.normal(0,14)+55*(1-t);D.line([px,HZ-430*t,px+3,HZ-430*t+14],fill=int(60*(1-t)),width=2)
f=f.filter(ImageFilter.GaussianBlur(2.4));im.paste(Image.new('RGBA',im.size,(255,226,205,255)),(0,0),f)
a=np.asarray(im.convert('RGB')).astype(float)
bl=np.asarray(im.convert('RGB').filter(ImageFilter.GaussianBlur(14))).astype(float);a=np.clip(a+np.clip(bl-120,0,255)*.18,0,255)
# water
hh=H-HZ;out=np.zeros((H,W,3));out[:HZ]=a
r1=noise(W,hh,120,9,4)-.5;r2=noise(W,hh,420,26,3)-.5
for j in range(hh):
    k=j/hh;sr=int(np.clip(HZ-1-j*1.75,0,HZ-1));sh=(r1[j]*(16+150*k)+r2[j]*(10+190*k));ix=np.clip(np.arange(W)+sh,0,W-1).astype(int);iy=np.clip(sr+(r1[j]*(14+190*k)),0,HZ-1).astype(int)
    row=a[iy,ix];out[HZ+j]=row*(.8-.45*k)+np.array(C['deep'])*(.18+.45*k)
gl=np.exp(-((np.arange(W)-sx)/np.linspace(60,330,hh)[:,None])**2)*np.clip((r1*9+r2*3)-.35,0,1);out[HZ:]+=gl[...,None]*np.array(C['glow'])*.8*np.linspace(.85,.25,hh)[:,None,None]
fade=np.clip((np.arange(H)-(H-430))/420,0,1)[:,None,None]**1.4;out=out*(1-fade)+np.array([11,13,36])*fade
out+=rng.normal(0,2.1,(H,W,1));o=Image.fromarray(np.clip(out,0,255).astype('uint8'))
o.save(M+'.png');o.save(f'assets/img/{M}.webp',quality=82,method=6);o.crop((900,0,1900,1560)).resize((900,1404)).save(f'assets/img/{M}-m.webp',quality=80,method=6);o.resize((1000,600)).save(M+'-s.png')
