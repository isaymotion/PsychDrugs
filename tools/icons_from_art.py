import sys
from PIL import Image, ImageDraw
src, root = sys.argv[1], sys.argv[2]
NAVY=(37,46,113); FRAME=(106,145,238)
im=Image.open(src).convert('RGBA')
W=im.size[0]
# mark the black outer corners: flood fill from each corner with a sentinel
mask=im.convert('RGB')
for c in [(0,0),(W-1,0),(0,W-1),(W-1,W-1)]:
    ImageDraw.floodfill(mask,c,(255,0,255),thresh=40)
px=mask.load(); a=im.load()
cut=im.copy(); cp=cut.load()
full=im.copy(); fp=full.load()
for y in range(W):
    for x in range(W):
        if px[x,y]==(255,0,255):
            cp[x,y]=(0,0,0,0); fp[x,y]=FRAME+(255,)
def q(img): return img.convert('RGB').quantize(256,method=Image.Quantize.FASTOCTREE)
full.convert('RGB').resize((1024,1024),Image.LANCZOS).save(f'{root}/build/assets/icon-only.png')
fg=Image.new('RGBA',(1024,1024),(0,0,0,0)); fg.alpha_composite(cut.resize((700,700),Image.LANCZOS),(162,162)); fg.save(f'{root}/build/assets/icon-foreground.png')
for n in ['splash.png','splash-dark.png']:
    s=Image.new('RGBA',(2732,2732),NAVY+(255,)); s.alpha_composite(cut.resize((900,900),Image.LANCZOS),(916,916)); s.convert('RGB').save(f'{root}/build/assets/{n}')
m=Image.new('RGBA',(512,512),NAVY+(255,)); m.alpha_composite(cut.resize((410,410),Image.LANCZOS),(51,51)); q(m).save(f'{root}/icons/icon-maskable-512.png')
for n,s in [('icon-512.png',512),('icon-192.png',192),('apple-touch-icon.png',180)]:
    q(full.resize((s,s),Image.LANCZOS)).save(f'{root}/icons/{n}')
for n,s in [('favicon-32.png',32),('favicon-64.png',64)]:
    cut.resize((s,s),Image.LANCZOS).save(f'{root}/icons/{n}')
cut.resize((64,64),Image.LANCZOS).save(f'{root}/icons/favicon.ico',sizes=[(16,16),(32,32),(48,48),(64,64)])
