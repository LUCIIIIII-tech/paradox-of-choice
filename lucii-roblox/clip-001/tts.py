import asyncio, json, edge_tts
T="What if Roblox deleted one player every day? You're next."
async def main():
    c=edge_tts.Communicate(T,'en-US-BrianNeural',rate='+12%',pitch='+4Hz',boundary='WordBoundary')
    w=[]
    with open('voice.mp3','wb') as f:
        async for ch in c.stream():
            if ch['type']=='audio': f.write(ch['data'])
            elif ch['type']=='WordBoundary': w.append([ch['text'],round(ch['offset']/1e7,3),round((ch['offset']+ch['duration'])/1e7,3)])
    json.dump(w,open('words.json','w')); print(w)
asyncio.run(main())
