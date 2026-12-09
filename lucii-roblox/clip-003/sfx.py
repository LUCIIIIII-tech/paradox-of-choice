# Synthesized music bed and effects: no third-party audio.
import numpy as np, wave
R=44100; N=int(R*5); a=np.zeros(N); rng=np.random.default_rng(3)
def add(t,s,g=1):
    i=int(t*R); n=min(len(s),N-i); a[i:i+n]+=g*s[:n]
def tone(f,d,dec=8,kind='sq'):
    n=int(d*R); x=np.arange(n)/R; f=np.full(n,f) if np.isscalar(f) else f
    ph=2*np.pi*np.cumsum(f)/R
    return (np.sign(np.sin(ph)) if kind=='sq' else np.sin(ph))*np.exp(-x*dec)
for i,n in enumerate([523,659,784,659,587,698,880,698,523,659,784,659]):
    if i*.25<3.0: add(i*.25,tone(n,.22,12),.05)
for t in [0,.5,1,1.5,2,2.5]: add(t,tone(130.8,.3,9,'s'),.15)
def zap(d=.36):
    n=int(d*R); return tone(np.linspace(1700,100,n),d,7)+.35*rng.standard_normal(n)*np.exp(-np.arange(n)/R*13)
def thud(): return tone(np.linspace(150,48,int(.3*R)),.3,10,'s')
def pop(): return tone(np.linspace(500,1500,int(.09*R)),.09,22)
for i,t in enumerate((1.05,2.05,2.25,2.45,2.65,2.82,2.98)):
    add(t,zap(),.2 if i else .26); add(t,thud(),.4); add(t+.17,pop(),.09)
add(.81,tone(np.linspace(600,1300,int(.24*R)),.24,2),.07)
for t in (3.55,3.68,3.81): add(t,tone(1320,.08,18),.12)
n=int(1.1*R); add(3.92,tone(np.linspace(92,62,n),1.1,2.2,'s')+.4*tone(np.linspace(185,124,n),1.1,2.5),.34)
n=int(.62*R); add(4.2,tone(np.linspace(200,1500,n),.62,0,'s'),.07)
add(4.82,zap(.18),.3); add(4.82,thud(),.55)
for t in (1.45,3.1):
    n=int(.2*R); add(t,rng.standard_normal(n)*np.linspace(.2,1,n)*np.exp(-np.arange(n)/R*5),.1); add(t+.3,thud(),.6); add(t+.3,zap(.14),.14)
for t in (.95,2.03,3.55): add(t,rng.standard_normal(int(.1*R))*np.exp(-np.arange(int(.1*R))/R*30),.12)
a=np.clip(a,-1,1); a[-1500:]*=np.linspace(1,0,1500)
w=wave.open('sfx.wav','wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(R); w.writeframes((a*32000).astype('<i2').tobytes()); w.close()
