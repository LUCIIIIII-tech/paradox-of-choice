# Synthesized music bed and effects: no third-party audio.
import numpy as np, wave
R=44100; N=int(R*5); a=np.zeros(N)
def add(t,s,g=1):
    i=int(t*R); n=min(len(s),N-i); a[i:i+n]+=g*s[:n]
def tone(f,d,dec=8,kind='sq'):
    x=np.arange(int(d*R))/R; ph=2*np.pi*np.cumsum(np.full(len(x),f) if np.isscalar(f) else f)/R
    w=np.sign(np.sin(ph)) if kind=='sq' else np.sin(ph)
    return w*np.exp(-x*dec)
for i,n in enumerate([523,659,784,659,587,698,880,698,523,659,784,659]):
    if i*.25<3.4: add(i*.25,tone(n,.22,12),.055)
for t in [0,.5,1,1.5,2,2.5,3]: add(t,tone(130.8,.3,9,'s'),.14)
def zap():
    d=.34; n=int(d*R); return tone(np.linspace(1500,110,n),d,7)+.3*np.random.randn(n)*np.exp(-np.arange(n)/R*14)
for t in (1.05,2.35,2.6,2.85): add(t,zap(),.2)
for t in (3.55,3.68,3.81): add(t,tone(1320,.08,18),.12)
d=1.1; n=int(d*R); add(3.92,tone(np.linspace(92,62,n),d,2.2,'s')+.4*tone(np.linspace(185,124,n),d,2.5),.34)
a=np.clip(a,-1,1); a[-2200:]*=np.linspace(1,0,2200)
w=wave.open('sfx.wav','wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(R); w.writeframes((a*32000).astype('<i2').tobytes()); w.close()
