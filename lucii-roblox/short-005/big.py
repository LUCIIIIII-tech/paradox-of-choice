# Larger check frames at the times given.
import os,sys,math,multiprocessing as mp
import skia
from PIL import Image
import short
from short import E
def one(a):
    i,t=a
    im=Image.fromarray(E.render(t).toarray(colorType=skia.kRGBA_8888_ColorType)).convert('RGB').resize((432,768),Image.LANCZOS)
    im.save(f'thumbs/b{i:03d}.png')
if __name__=='__main__':
    ts=[float(x) for x in sys.argv[1:]]
    with mp.Pool(8) as p: list(p.imap_unordered(one,enumerate(ts)))
    cols=4
    s=Image.new('RGB',(432*cols,768*math.ceil(len(ts)/cols)))
    for i in range(len(ts)):
        s.paste(Image.open(f'thumbs/b{i:03d}.png'),((i%cols)*432,(i//cols)*768))
    s.save('big.png'); print('ok')
