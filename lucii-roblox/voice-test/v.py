import asyncio, edge_tts, subprocess
T="What if you had one hour to escape the biggest obby in Roblox? And every second, the floor disappears!"
V=[('a-andrew','en-US-AndrewNeural','+30%','+10Hz'),('b-eric','en-US-EricNeural','+32%','+14Hz'),('c-brian-hype','en-US-BrianNeural','+34%','+14Hz')]
async def main():
    for n,v,r,p in V:
        await edge_tts.Communicate(T,v,rate=r,pitch=p).save(n+'-raw.mp3')
        subprocess.run(['ffmpeg','-y','-v','error','-i',n+'-raw.mp3','-af','highpass=f=85,equalizer=f=3200:t=q:w=1.2:g=3,acompressor=threshold=-22dB:ratio=3.5:attack=6:release=90:makeup=4,aresample=48000:resampler=soxr','-ac','2','-b:a','256k',n+'.mp3'],check=True)
asyncio.run(main())
