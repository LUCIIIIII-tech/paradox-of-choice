# Synthesized arena music, crowd and effects: no third-party audio.
import numpy as np, wave
R=44100; N=int(R*5); a=np.zeros(N); rng=np.random.default_rng(7)
def add(t,s,g=1):
    i=int(t*R); n=min(len(s),N-i)
    if n>0: a[i:i+n]+=g*s[:n]
def tone(f,d,dec=6,saw=False):
    n=int(d*R); x=np.arange(n)/R; f=np.full(n,float(f)) if np.isscalar(f) else f
    ph=np.cumsum(f)/R
    w=2*(ph%1)-1 if saw else np.sin(2*np.pi*ph)
    return w*np.exp(-x*dec)
def lp(x,k):
    c=np.cumsum(np.insert(x,0,0)); y=(c[k:]-c[:-k])/k
    return np.pad(y,(0,len(x)-len(y)))
beat=60/128
env=np.ones(N); tt=np.arange(N)/R
env*=1-.8*np.clip((tt-1.9)/.2,0,1)*(tt<3.0)
crowd=lp(rng.standard_normal(N),9)-lp(rng.standard_normal(N),60)*.6
cheer=(.35+.65*(tt>3.0)*np.exp(-np.maximum(tt-3.0,0)*.7)+.4*(tt>4.14)*np.exp(-np.maximum(tt-4.14,0)*1.2))
a+=crowd*env*cheer*1.1
kick=lambda: tone(np.linspace(150,44,int(.18*R)),.18,14)
hat=lambda: rng.standard_normal(int(.04*R))*np.exp(-np.arange(int(.04*R))/R*110)
ch=[(220,277.2,329.6),(174.6,220,261.6),(261.6,329.6,392),(196,246.9,293.7)]
for i in range(int(5/beat*2)):
    t=i*beat/2
    quiet=1.9<t<3.0
    if i%2==0:
        add(t,kick(),.3 if quiet else .62)
    add(t+beat/4,hat(),.03 if quiet else .1)
    if not quiet:
        c=ch[(i//4)%4]
        for f in c: add(t,tone(f,.2,9,True),.034)
        add(t,tone(c[0]/2,.22,6,True),.1)
n=int(.9*R); add(2.0,tone(np.linspace(180,1400,n),.9,0,True)*np.linspace(0,1,n)**2,.1)
n=int(.9*R); add(2.1,rng.standard_normal(n)*np.linspace(0,1,n)**3,.16)
for t,g in ((.86,.1),(1.84,.12),(3.5,.14),(4.1,.16)):
    n=int(.18*R); add(t-.09,rng.standard_normal(n)*np.sin(np.linspace(0,np.pi,n)),g)
add(1.18,tone(np.linspace(700,1400,int(.1*R)),.1,12),.2); add(1.3,tone(1568,.42,8),.2); add(1.36,tone(2093,.42,8),.16)
add(2.1,tone(np.linspace(120,50,int(.24*R)),.24,7),.6); add(2.1,rng.standard_normal(int(.08*R))*np.exp(-np.arange(int(.08*R))/R*40),.2)
add(2.82,rng.standard_normal(int(.22*R))*np.sin(np.linspace(0,np.pi,int(.22*R))),.2)
for t in (3.0,4.14):
    add(t,tone(np.linspace(110,32,int(.7*R)),.7,3.2),.85); add(t,rng.standard_normal(int(.5*R))*np.exp(-np.arange(int(.5*R))/R*7),.3)
for t,f in ((3.34,1760),(3.42,2349),(3.5,2637)): add(t,tone(f,.3,9),.12)
add(3.86,tone(2637,.34,9),.12); add(3.92,tone(3136,.42,8),.12)
for t in (3.02,3.16,3.34,4.14,4.3,4.48): add(t+.2,rng.standard_normal(int(.3*R))*np.exp(-np.arange(int(.3*R))/R*16),.14)
a=np.tanh(a*1.05); a[-2500:]*=np.linspace(1,0,2500)
w=wave.open('sfx.wav','wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(R); w.writeframes((a*30000).astype('<i2').tobytes()); w.close()
