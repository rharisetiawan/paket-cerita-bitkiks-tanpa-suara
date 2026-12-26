# suara2.py daftar.json keluar.wav [tambahan.json mulai] : merangkai efek suara dari daftar "bunyi" tiap cerita
import sys,json,re
src=open(__file__.rsplit('/',1)[0]+'/suara.py').read(); a=src.split('# hujan')[0]
J=json.load(open(sys.argv[1])); E=[list(e) for e in J['bunyi']]; D=J['dur']
if len(sys.argv)>3:
    P=json.load(open(sys.argv[3])); 
    for e in P['bunyi']:
        e=list(e); e[1]+=D
        if e[0] in('langkah','getar') and e[0]=='langkah': e[2]+=D
        E.append(e)
    D+=P['dur']
exec(a.replace('D=40.0','D=%f'%D))
derau=lambda n:rg.normal(size=n)
def plung():
    t=T(.55); x=np.sin(fase(150+520*np.minimum(1,t/.16)**2))*np.exp(-t*9)*np.minimum(1,t*400)*.9; b=byur()[:len(t)]*.55*np.exp(-t*5); return x+b
def glub():
    t=T(.2); return np.sin(fase(190+430*(t/.2)**1.5+rg.random()*70))*np.sin(np.pi*t/.2)**.8
def remas():
    d=.3; t=T(d); g=pita(derau(len(t)),180,1300)*(.5+.5*np.sin(2*np.pi*(26+20*t/d)*t))*np.sin(np.pi*t/d); return g*1.1+np.pad(tap(.75),(0,max(0,len(t)-len(tap(.75)))))[:len(t)]*.6
def kcicak():
    x=np.zeros(int(SR*.62))
    for i in range(5):
        t=T(.045); y=np.sin(fase(2500+900*np.sin(np.pi*t/.045)))*np.exp(-t*55)*np.minimum(1,t*2000)+.3*pita(derau(len(t)),2500,7000)*np.exp(-t*120); k=int(i*.115*SR); x[k:k+len(y)]+=y
    return x
def krak():
    t=T(.09); return pita(derau(len(t)),700,4500)*np.exp(-t*70)*1.6+np.sin(fase(420*np.exp(-t*20)+140))*np.exp(-t*50)
def gaung():     # auman mainan, lucu bukan seram
    d=.75; t=T(d); f=np.interp(t/d,[0,.2,1],[120,165,85])*(1+.05*np.sin(2*np.pi*27*t)); p=fase(f); x=sum(np.sin(p*h)/h**.8*np.exp(-((f*h-520)/600)**2) for h in range(1,14)); return (x+.5*pita(derau(len(t)),200,1500))*np.interp(t/d,[0,.12,.6,1],[0,1,.8,0])
def seru_():
    t=T(.32); return (np.sin(fase(620+0*t))*(t<.11)+np.sin(fase(930+0*t))*(t>=.11))*np.exp(-np.where(t<.11,t,t-.11)*9)*np.minimum(1,t*600)*.7
def klontang():
    t=T(.6); return sum(v*np.sin(2*np.pi*f*t)*np.exp(-t*k) for f,v,k in((523,.4,9),(871,.35,11),(1427,.3,13),(2310,.2,18),(3190,.12,24)))*np.minimum(1,t*2000)+.4*pita(derau(len(t)),1500,6000)*np.exp(-t*90)
def pluk():
    t=T(.16); return np.sin(fase(260+900*(t/.16)**2))*np.exp(-t*13)*np.minimum(1,t*500)*np.minimum(1,(.16-t)*200)
def huff():
    d=.5; t=T(d); return pita(derau(len(t)),350,2400)*np.interp(t/d,[0,.12,1],[0,1,0])**1.3
def burung():
    x=np.zeros(int(SR*1.3))
    for k,s in enumerate((0,.17,.34,.8,.95)):
        t=T(.11); y=np.sin(fase(2700+(k%3)*350+900*np.sin(np.pi*t/.11*1.3)))*np.sin(np.pi*t/.11); i=int(s*SR); x[i:i+len(y)]+=y
    return x
def tuang(d=2):          # menuang: gemericik yang nadanya makin naik saat gelas penuh
    t=T(d); x=pita(derau(len(t)),500,3200)*(.35+.25*np.sin(2*np.pi*7*t+2*np.sin(2*np.pi*2.3*t)))*.6
    for i in range(int(d*17)):
        s=rg.random()*(d-.1); u=T(.06); f=380+700*(s/d)+rg.random()*160; k=int(s*SR); x[k:k+len(u)]+=np.sin(fase(f*(1+u*5)+0*u))*np.exp(-u*45)*np.minimum(1,u*800)*.5
    return x*np.interp(t,[0,.12,d-.15,d],[0,1,1,0])
def siram(d=2):
    t=T(d); x=pita(derau(len(t)),1800,7000)*.35
    for i in range(int(d*26)):
        s=rg.random()*(d-.1); u=T(.04); k=int(s*SR); x[k:k+len(u)]+=np.sin(fase((1100+rg.random()*1500)*(1+u*4)))*np.exp(-u*80)*.45
    return x*np.interp(t,[0,.15,d-.25,d],[0,1,1,0])
def gosok(d=2.8):
    t=T(d); return pita(derau(len(t)),900,5200)*np.abs(np.sin(2*np.pi*2.05*t))**1.4*np.interp(t,[0,.1,d-.2,d],[0,1,1,0])*.9
def kecipak(d=2.3):
    x=np.zeros(int(SR*(d+.5)))
    for s in np.arange(0,d,.36):
        y=byur()[:int(SR*.3)]; y=y*np.exp(-np.arange(len(y))/SR*11)*(.5+.4*rg.random()); k=int((s+rg.random()*.06)*SR); x[k:k+len(y)]+=y
    return x
def dengkur():
    d=.95; t=T(d); f=np.interp(t/d,[0,.5,1],[95,120,80]); x=sum(np.sin(fase(f*h))/h for h in (1,2,3,4))*(.6+.4*np.sin(2*np.pi*24*t)); return (x*.5+pita(derau(len(t)),200,900)*.5)*np.sin(np.pi*t/d)**1.2
def tumbuh(d=2):
    t=T(d); f=np.interp(t/d,[0,1],[330,990])*(1+.02*np.sin(2*np.pi*7*t)); return np.sin(fase(f))*np.sin(np.pi*t/d)**.7*.6
def terbit():
    d=2.6; t=T(d); x=np.zeros(len(t))
    for i,f in enumerate((392,494,587,784)):
        s=i*.42; u=np.maximum(0,t-s); x+=np.sin(2*np.pi*f*u)*np.minimum(1,u*5)*np.exp(-u*1.5)*.4
    return x
def jangkrik():
    d=2.6; t=T(d); return np.sin(2*np.pi*4300*t)*(np.sin(2*np.pi*28*t)>0)*(np.sin(2*np.pi*1.5*t)>.1)*np.interp(t,[0,.3,d-.4,d],[0,1,1,0])*.5
def kokok():             # ku-ku-ru-yuuuk
    x=np.zeros(int(SR*1.35))
    for s,d,f0,f1,f2 in((0,.13,520,700,640),(.17,.13,560,760,680),(.34,.16,640,900,820),(.52,.72,820,1010,560)):
        t=T(d); f=np.interp(t/d,[0,.3,1],[f0,f1,f2])*(1+.018*np.sin(2*np.pi*31*t)); p=fase(f); y=sum(np.sin(p*h)*a for h,a in((1,1),(2,.7),(3,.45),(4,.22),(5,.1)))*np.interp(t/d,[0,.08,.7,1],[0,1,.85,0]); k=int(s*SR); x[k:k+len(y)]+=y*.5
    return x
def kepak():
    x=np.zeros(int(SR*.95))
    for i in range(8): y=pita(derau(int(SR*.08)),250,2600)*np.sin(np.pi*np.arange(int(SR*.08))/(SR*.08)); k=int(i*.11*SR); x[k:k+len(y)]+=y
    return x
def robotS():
    x=np.zeros(int(SR*.62))
    for i,f in enumerate((880,1175,740,1320,988)): t=T(.085); y=np.sign(np.sin(2*np.pi*f*t))*.25+np.sin(2*np.pi*f*t)*.5; y*=np.minimum(1,t*300)*np.minimum(1,(.085-t)*300); k=int(i*.11*SR); x[k:k+len(y)]+=y
    return x
def boing():
    t=T(.75); f=170+150*np.exp(-t*3)*np.abs(np.sin(2*np.pi*6.5*t)); p=fase(f); return (np.sin(p)+.45*np.sin(2*p)+.2*np.sin(3*p))*np.exp(-t*4.2)*np.minimum(1,t*300)*.8
def derit():             # kayu/engsel berderit
    d=.55; t=T(d); f=np.interp(t/d,[0,.4,1],[360,520,410])*(1+.03*np.sin(2*np.pi*23*t)); p=fase(f); return sum(np.sin(p*h)/h for h in(1,2,3,5))*(np.sin(2*np.pi*31*t)>-.3)*np.sin(np.pi*t/d)*.4
def kring():
    x=np.zeros(int(SR*1.1))
    for s in(0,.09,.18,.42,.51,.6): t=T(.45); y=(np.sin(2*np.pi*2350*t)+.6*np.sin(2*np.pi*3720*t)+.3*np.sin(2*np.pi*5100*t))*np.exp(-t*13)*np.minimum(1,t*3000)*.4; k=int(s*SR); x[k:k+len(y)]+=y
    return x
def rem():
    d=.4; t=T(d); return (np.sin(fase(np.interp(t/d,[0,1],[1500,1050])*(1+.02*np.sin(2*np.pi*60*t))))*.4+pita(derau(len(t)),1500,5000)*.4)*np.sin(np.pi*t/d)**.6
def belah():             # semangka pecah: krak + cipratan basah
    t=T(.5); x=pita(derau(len(t)),250,2200)*np.exp(-t*13)*1.3; k=krak(); x[:len(k)]+=k*1.1; b=byur()[:len(t)]; x[:len(b)]+=b*.5*np.exp(-T(len(b)/SR)[:len(b)]*6); return x
def balon(d=1.7):        # karet meregang
    t=T(d); f=np.interp(t/d,[0,1],[180,620])*(1+.05*np.sin(2*np.pi*11*t)); p=fase(f); return (np.sin(p)+.4*np.sin(2*p)+.25*np.sin(3*p))*(.6+.4*np.sin(2*np.pi*11*t+1))*np.interp(t/d,[0,.08,.9,1],[0,1,1,0])*.45
def kempis(d=1.3):
    t=T(d); f=np.interp(t/d,[0,1],[520,230])*(1+.03*np.sin(2*np.pi*17*t)); p=fase(f); return (np.sin(p)+.4*np.sin(2*p))*np.sin(np.pi*t/d)**.6*.45
def uapS():
    d=.5; t=T(d); return pita(derau(len(t)),2500,9000)*np.interp(t/d,[0,.08,1],[0,1,0])*.9
def napas(d=1.6):
    t=T(d); u=t/d; return (pita(derau(len(t)),700,2200)*(1-u)+pita(derau(len(t)),1500,4200)*u)*np.interp(u,[0,.75,1],[0,1,0])*.9
def tiup(d=1.4):
    t=T(d); return pita(derau(len(t)),500,2600)*np.interp(t/d,[0,.1,.75,1],[0,1,.7,0])*(1+.15*np.sin(2*np.pi*9*t))
def klik():
    x=np.zeros(int(SR*.12))
    for s,v in((0,1),(.055,.6)): t=T(.03); y=(pita(derau(len(t)),1800,8000)+np.sin(2*np.pi*2100*t)*.6)*np.exp(-t*190)*v; k=int(s*SR); x[k:k+len(y)]+=y
    return x
def putar(d=3.4):        # bola dunia berputar pelan
    t=T(d); return (np.sin(fase(np.interp(t/d,[0,.5,1],[240,420,300])))*.35+pita(derau(len(t)),300,1100)*.35)*np.sin(np.pi*t/d)*(.75+.25*np.sin(2*np.pi*3*t))
def gajahS():            # terompet gajah kecil
    d=.95; t=T(d); f=np.interp(t/d,[0,.12,.5,.8,1],[380,620,760,700,470])*(1+.025*np.sin(2*np.pi*26*t)); p=fase(f); return (sum(np.sin(p*h)*a for h,a in((1,.8),(2,1),(3,.8),(4,.5),(5,.35),(6,.2)))*.32+pita(derau(len(t)),900,3500)*.12)*np.interp(t/d,[0,.06,.75,1],[0,1,.85,0])
def hatsyi():            # bersin lucu: desis meledak lalu nada turun
    d=.55; t=T(d); x=pita(derau(len(t)),900,7000)*np.interp(t/d,[0,.03,.25,1],[0,1,.45,0])*1.2; f=np.interp(t/d,[0,.15,1],[520,430,210]); p=fase(f); return x+(np.sin(p)+.5*np.sin(2*p)+.3*np.sin(3*p))*np.interp(t/d,[0,.05,.35,1],[0,.7,.35,0])*.6
def decit(d=.5):         # balon karet digosok
    t=T(d); f=np.interp(t/d,[0,.45,1],[640,1080,760])*(1+.04*np.sin(2*np.pi*37*t)); p=fase(f); return (np.sin(p)+.5*np.sin(2*p)+.3*np.sin(3*p))*(np.sin(2*np.pi*52*t)>-.4)*np.sin(np.pi*t/d)**.7*.4+pita(derau(len(t)),1500,5000)*np.sin(np.pi*t/d)*.2
def setrum(d=1):
    x=np.zeros(int(SR*(d+.05)))
    for i in range(int(d*34)): t=T(.012); y=pita(derau(len(t)),2500,9500)*np.exp(-t*420)*(.4+rg.random()*.9); k=int(rg.random()*d*SR); x[k:k+len(y)]+=y
    return x*1.5
def kunyah():
    x=np.zeros(int(SR*.5))
    for s in(0,.13,.26): t=T(.09); y=pita(derau(len(t)),500,3200)*np.exp(-t*42)*1.2+np.sin(fase(300-900*t))*np.exp(-t*60)*.5; k=int(s*SR); x[k:k+len(y)]+=y
    return x
F=dict(hatsyi=hatsyi,decit=decit,setrum=setrum,kunyah=kunyah,boing=boing,derit=derit,kring=kring,rem=rem,belah=belah,balon=balon,kempis=kempis,uap=uapS,napas=napas,tiup=tiup,klik=klik,putar=putar,gajah=gajahS,byur=byur,tuang=tuang,siram=siram,gosok=gosok,kecipak=kecipak,dengkur=dengkur,tumbuh=tumbuh,terbit=terbit,jangkrik=jangkrik,kokok=kokok,kepak=kepak,robot=robotS,pop=pop,wus=lambda:sret(.45,400,3000),plung=plung,glub=glub,tap=lambda p=1:tap(p),remas=remas,ting=lambda f=1200:ting(f),lonceng=lambda f=1046.5:lonceng(f),tetes=lambda:tik(.85),sret=lambda:sret(.32,800,5000),plek=plek,meong=meong,hop=hop,cicak=kcicak,krak=krak,gaung=gaung,seru=seru_,klontang=klontang,pluk=pluk,huff=huff,burung=burung)
for e in E:
    nm,s=e[0],e[1]
    if nm=='langkah':
        _,s,b,w,v,p,p0,p1=e; k=int(s*w/np.pi)+1
        while k*np.pi/w<=b:
            u=k*np.pi/w; pasang(u,tap(p*(1+.12*(k%2))),v,np.interp(u,[s,b],[p0,p1])); k+=1
    elif nm=='getar':
        _,s,d,v=e
        for i in range(int(d*13)): pasang(s+i/13+rg.random()*.02,tap(2.6)[:2600],v,rg.random()*.8-.4)
    else: pasang(s,F[nm](*e[3:4]),e[2]*{'glub':.55,'gaung':.7,'robot':.55,'kokok':.75,'tumbuh':.5,'gosok':.8,'gajah':.8,'kring':.8,'balon':.7,'kempis':.7,'decit':.7}.get(nm,1.05),rg.random()*.3-.15)
x=np.stack([L,R],1); 
def rata(x): 
    b=int(.4*SR); e=np.array([np.mean(x[i:i+b]**2) for i in range(0,len(x)-b,b//4)]); e=e[e>1e-6]; return np.sqrt(e.mean())
x*=.105/rata(x); x=np.tanh(x*1.2)/1.2; x*=min(1,.86/np.abs(x).max())
w=wave.open(sys.argv[2],'wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((x*32767).astype('<i2').tobytes()); w.close()
