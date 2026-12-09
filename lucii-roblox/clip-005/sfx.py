# Synthesized music bed and effects: no third-party audio.
import numpy as np, wave
R=44100; N=int(R*5); a=np.zeros(N); rng=np.random.default_rng(5)
def add(t,s,g=1):
    i=int(t*R); n=min(len(s),N-i)
    if n>0: a[i:i+n]+=g*s[:n]
def tone(f,d,dec=6):
    n=int(d*R); x=np.arange(n)/R; f=np.full(n,float(f)) if np.isscalar(f) else f
    return np.sin(2*np.pi*np.cumsum(f)/R)*np.exp(-x*dec)
def pad(fs,d):
    n=int(d*R); x=np.arange(n)/R; e=np.minimum(1,x/.25)*np.minimum(1,(d-x)/.3)
    return sum(np.sin(2*np.pi*f*x)+.3*np.sin(4*np.pi*f*x) for f in fs)*e/len(fs)
def noise(d,dec): 
    n=int(d*R); return rng.standard_normal(n)*np.exp(-np.arange(n)/R*dec)
add(0,pad([261.6,329.6,392,523.3],2.45),.13)
for i,f in enumerate([784,988,1175,988,784,988,1319,988]):
    add(.1+i*.27,tone(f,.3,10),.05)
for t in (1.05,1.38,1.71,2.04): add(t,tone(np.linspace(170,70,int(.1*R)),.1,30),.34); add(t,noise(.04,90),.05)
for t,g in ((1.0,.1),(2.2,.1),(3.1,.14),(3.6,.14),(4.2,.18)):
    n=int(.2*R); add(t-.1,rng.standard_normal(n)*np.sin(np.linspace(0,np.pi,n)),g)
add(2.56,tone(1046.5,.35,9),.2); add(2.66,tone(1568,.5,8),.18)
add(2.6,pad([55,58.3,110,116.5],2.26),.28)
for t in (3.12,3.42,3.72,3.98,4.22,4.44,4.64): add(t,tone(np.linspace(90,48,int(.16*R)),.16,14),.62); add(t+.12,tone(np.linspace(76,44,int(.13*R)),.13,16),.4)
n=int(.9*R); add(3.86,tone(np.linspace(1400,1500,n),.9,3)+tone(np.linspace(1480,1600,n),.9,3),.05)
add(4.86,tone(np.linspace(120,34,int(.14*R)),.14,8),.8); add(4.86,noise(.1,40),.2)
a=np.clip(a,-1,1); a[-1500:]*=np.linspace(1,0,1500)
w=wave.open('sfx.wav','wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(R); w.writeframes((a*32000).astype('<i2').tobytes()); w.close()
