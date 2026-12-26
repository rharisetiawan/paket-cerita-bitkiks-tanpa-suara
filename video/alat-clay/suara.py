# Efek suara untuk Payung Bocor (dibuat sendiri dengan rumus, bebas dipakai). Tanpa musik, tanpa suara orang.
import numpy as np, wave, sys
SR=48000; D=40.0; n=int(SR*D); L=np.zeros(n); R=np.zeros(n); rg=np.random.default_rng(7)
def pasang(t,x,v=1,pan=0):
    i=int(t*SR); 
    if i>=n: return
    x=x[:n-i]*v; a=(pan+1)*np.pi/4; L[i:i+len(x)]+=x*np.cos(a)*1.3; R[i:i+len(x)]+=x*np.sin(a)*1.3
def T(d): return np.arange(int(SR*d))/SR
def pita(x,lo,hi):
    F=np.fft.rfft(x); f=np.fft.rfftfreq(len(x),1/SR); m=1/(1+(f/hi)**6)*(1-1/(1+(f/max(lo,1))**6)); return np.fft.irfft(F*m,len(x))
def fase(f): return 2*np.pi*np.cumsum(f)/SR
def tik(p=1.0):   # tetes air: nada naik cepat
    t=T(.22); f=p*(780+1500*(1-np.exp(-t*38))); return np.sin(fase(f))*np.exp(-t*24)*np.minimum(1,t*900)+.25*pita(rg.normal(size=len(t)),2500,9000)*np.exp(-t*160)
def ting(f0):     # gelas
    t=T(.7); return sum(a*np.sin(2*np.pi*f0*m*t)*np.exp(-t*d) for m,a,d in((1,.6,7),(2.76,.28,12),(5.4,.12,22)))*np.minimum(1,t*1500)
def tap(p=1):     # langkah kaki kecil
    t=T(.12); return np.sin(fase(p*(210*np.exp(-t*22)+90)))*np.exp(-t*42)+.35*pita(rg.normal(size=len(t)),300,1800)*np.exp(-t*85)
def pop():
    t=T(.13); return np.sin(fase(320+900*t/.13))*np.exp(-t*30)*np.minimum(1,t*700)
def sret(d=.4,lo=500,hi=3500):
    t=T(d); return pita(rg.normal(size=len(t)),lo,hi)*np.sin(np.pi*t/d)**1.6
def byur():
    t=T(1.7); a=pita(rg.normal(size=len(t)),250,5200)*(np.minimum(1,t*28)*np.exp(-t*3.3)); b=pita(rg.normal(size=len(t)),60,420)*np.exp(-t*7)*1.8; x=a+b
    for k in range(26):
        s=.12+rg.random()**1.4*1.3; y=tik(.55+rg.random()*.9)*.26*np.exp(-s*1.1); i=int(s*SR); y=y[:len(x)-i]; x[i:i+len(y)]+=y
    return x
def lonceng(f):
    t=T(1.1); return sum(a*np.sin(2*np.pi*f*m*t)*np.exp(-t*d) for m,a,d in((1,.55,4.5),(2,.25,7),(3.01,.13,10),(4.2,.07,14)))*np.minimum(1,t*1200)
def plek():
    t=T(.16); return pita(rg.normal(size=len(t)),500,4200)*np.exp(-t*60)*1.5+np.sin(fase(260*np.exp(-t*18)+110))*np.exp(-t*36)
def meong():      # kucing: gergaji lewat formant yang bergerak
    d=.62; t=T(d); u=t/d; f=np.interp(u,[0,.22,.6,1],[560,790,720,500])*(1+.008*np.sin(2*np.pi*7*t)); ph=fase(f); e=np.interp(u,[0,.1,.5,1],[0,1,.8,0]); x=np.zeros(len(t)); f1=np.interp(u,[0,.35,1],[700,1500,800]); f2=np.interp(u,[0,.35,1],[2100,2700,1900])
    for h in range(1,12): fh=f*h; x+=np.sin(ph*h)/h**.55*(np.exp(-((fh-f1)/420)**2)+.55*np.exp(-((fh-f2)/520)**2)+.05)
    return x*e
def hop():        # lompat: nada melenting naik
    t=T(.34); return np.sin(fase(240+620*(t/.34)**1.4))*np.sin(np.pi*np.minimum(1,t/.34))**.7*.8
def brr():
    d=1.05; t=T(d); return pita(rg.normal(size=len(t)),350,3800)*(.25+.75*np.abs(np.sin(2*np.pi*7.32*t)))*np.interp(t,[0,.12,.85,d],[0,1,1,0])
# hujan: desis lembut + rintik; meredam setelah payung ditambal
t=T(34.4); env=np.interp(t,[0,.6,33.4,34.4],[0,1,1,0]); h=pita(rg.normal(size=len(t)),700,6500)*.032+pita(rg.normal(size=len(t)),200,900)*.03
h2=pita(rg.normal(size=len(t)),700,6500)*.032+pita(rg.normal(size=len(t)),200,900)*.03; L[:len(t)]+=h*env; R[:len(t)]+=h2*env
for k in range(420): s=rg.random()*33.6; pasang(s,tik(.5+rg.random()*1.1)[:4000],.012+.022*rg.random(),rg.random()*2-1)
langkah=lambda a,b,w,v,p,pan0,pan1:[pasang(k*np.pi/w,tap(p*(1+.12*(k%2))),v,np.interp(k*np.pi/w,[a,b],[pan0,pan1])) for k in range(int(a*w/np.pi)+1,int(b*w/np.pi)+1)]
langkah(.4,2.75,11,.34,1,-.9,-.2); langkah(21.1,22.35,12,.32,1.35,-.9,-.3); langkah(28.2,29.05,12,.28,1.35,.7,.4)
for s in(.35,3.38,5.3,7.1,10.1,13.75,18.35,23.35,27.3,30.8): pasang(s,pop(),.16)
for s in(3.39,6.54,8.59): pasang(s,tik(1),.8,-.15)
for s in(5.35,7.15): pasang(s,sret(.5),.42,-.1); pasang(s+.52,tap(.9),.5,-.1)
for i,s in enumerate((10.9,11.55,12.1,12.55,12.95,13.3)): f=980*2**(i*2/12); pasang(s+.34,ting(f),.36,-.1); pasang(s+.34,tik(.9+i*.09),.4,-.1)
pasang(13.7,byur(),.62,-.05)
for s in(15.35,15.7): pasang(s,tik(.75),.32,-.1)
pasang(17.09,tik(1),.7,-.05); pasang(17.5,sret(.55,900,5000),.12); pasang(18.35,lonceng(1046.5),.36); pasang(18.5,lonceng(1568),.38)
for k in range(1,4): pasang(18.9+k*np.pi/7,tap(1.1),.3)
pasang(20.44,tik(1),.6); pasang(22.34,tik(1),.6,.05); pasang(22.55,sret(.6,700,3000),.16,-.2)
pasang(22.38,meong(),.13,-.4); pasang(22.94,hop(),.3,-.25); pasang(23.86,tap(.8),.55,-.3); pasang(23.3,plek(),.62); pasang(23.52,plek(),.3); pasang(23.72,plek(),.26)
for i,f in enumerate((1318.5,1568,2093)): pasang(23.38+i*.075,lonceng(f),.2,.1*i)
for k in range(1,3): pasang(25.7+k*np.pi/7,tap(1.1),.3); pasang(25.75+k*np.pi/7,tap(.85),.22,-.4)
pasang(29.25,meong(),.17,.45); pasang(30.2,brr(),.5,.45)
for k in range(15): pasang(30.55+k*.075+rg.random()*.03,tik(.8+rg.random()*.7),.24,rg.random()*.9-.3)
pasang(30.78,tap(.8),.35)
for k in range(1,5): pasang(32+k*np.pi/7.5,tap(1.1),.24)
pasang(33.75,sret(.6,300,3000),.3); pasang(34.55,pop(),.3); pasang(35.0,pop(),.26); pasang(35.1,lonceng(1318.5),.14); pasang(35.22,lonceng(1760),.14)
x=np.stack([L,R],1); x=np.tanh(x*1.5)/np.tanh(1.5); x*=.84/np.abs(x).max()
w=wave.open(sys.argv[1],'wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((x*32767).astype('<i2').tobytes()); w.close()
