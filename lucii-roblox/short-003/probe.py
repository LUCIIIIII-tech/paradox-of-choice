# Test sheet: one frame per shot, or the times given. Each worker writes its own thumbnail.
import os,sys,time,math,multiprocessing as mp
import skia
from PIL import Image
import short
from short import S,E,END
def one(a):
    i,t=a
    try:
        im=Image.fromarray(E.render(t).toarray(colorType=skia.kRGBA_8888_ColorType)).convert('RGB').resize((216,384),Image.LANCZOS)
    except Exception as e:
        import traceback
        print('FAIL',i,round(t,2),S[i][1].__name__ if i<len(S) else '',traceback.format_exc().strip().splitlines()[-3:],flush=True)
        im=Image.new('RGB',(216,384),(255,0,0))
    im.save(f'thumbs/{i:03d}.png')
    return i
if __name__=='__main__':
    os.makedirs('thumbs',exist_ok=True)
    for f in os.listdir('thumbs'): os.remove('thumbs/'+f)
    ts=[float(x) for x in sys.argv[1:]] or [(S[i][0]+(S[i+1][0] if i+1<len(S) else END))/2 for i in range(len(S))]
    with mp.Pool(10) as p:
        list(p.imap_unordered(one,enumerate(ts)))
    n=len(ts); cols=9
    s=Image.new('RGB',(216*min(cols,n),384*math.ceil(n/cols)))
    for i in range(n):
        s.paste(Image.open(f'thumbs/{i:03d}.png'),((i%cols)*216,(i//cols)*384))
    s.save('sheet.png'); print('ok',n)
