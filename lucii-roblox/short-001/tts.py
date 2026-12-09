# Records every line, then writes timeline.json with exact start times and word timings.
import asyncio, json, subprocess, edge_tts
N=('en-US-BrianNeural','+12%','+3Hz'); G=('en-GB-SoniaNeural','-6%','-8Hz')
L=[(N,"What if you lost to your grandma almost a million times before you found out why?",.1),
(N,"She's the top player on all of Roblox. And she can't even find the power button.",.2),
(N,"So you challenge her.",.2),
(N,"Round one. Speed race.",.4),
(N,"You sprint. She sips her tea.",.15),
(N,"Then she takes one step, and she's already at the finish.",.2),
(N,"Round two. Sword fight.",.5),
(N,"You swing. She swings her purse.",.15),
(N,"Round three. The whole server attacks. One thousand players.",.65),
(G,"Who wants cookies?",.25),
(N,"Every single one of them sits down.",.2),
(N,"Subscribe, and she'll save you one.",.25),
(N,"Final round. You finally land the hit.",.5),
(N,"Her health doesn't move.",.45),
(N,"So you follow the cable behind her chair.",.35),
(N,"It was never plugged in.",.5),
(G,"Oh, sweetie. I made this game.",.55),
(N,"Comment cookie if you'd still challenge her.",.45),
(G,"Ready to lose again?",.3)]
async def one(i,v,t):
    c=edge_tts.Communicate(t,v[0],rate=v[1],pitch=v[2],boundary='WordBoundary'); w=[]
    with open(f'voice/{i:02d}.mp3','wb') as f:
        async for ch in c.stream():
            if ch['type']=='audio': f.write(ch['data'])
            elif ch['type']=='WordBoundary': w.append([ch['text'],ch['offset']/1e7,(ch['offset']+ch['duration'])/1e7])
    return w
async def main():
    T=[]; pos=0.0
    for i,(v,t,g) in enumerate(L):
        w=await one(i,v,t)
        pos+=g
        end=w[-1][2]
        T.append(dict(i=i,who='G' if v is G else 'N',text=t,start=round(pos,3),end=round(pos+end,3),words=[[a,round(pos+b,3),round(pos+c,3)] for a,b,c in w]))
        pos+=end+.04
    json.dump(T,open('timeline.json','w'),indent=0)
    for l in T: print(l['i'],l['who'],l['start'],l['end'],l['text'][:48])
asyncio.run(main())
