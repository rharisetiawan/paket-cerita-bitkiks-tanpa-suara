# cek_gambar.py [--daftar] folder... : cari gambar yang rusak saat render.
# Lantai bagian bawah dan langit/dinding paling atas selalu diam, jadi kalau berkedip satu gambar saja, gambar itu rusak.
import sys,glob,subprocess,numpy as np
from concurrent.futures import ThreadPoolExecutor as X
W,H=54,96
def baca(d):
    b=subprocess.run(['ffmpeg','-v','error','-threads','1','-framerate','12','-i',d+'/f%04d.jpg','-vf',f'scale={W}:{H}:flags=area','-f','rawvideo','-pix_fmt','rgb24','-'],capture_output=True).stdout
    return np.frombuffer(b,np.uint8).reshape(-1,H,W,3).astype(float)
def cari(a):
    f=[]
    for i in range(len(a)):
        L=a[max(0,i-1)]; R=a[min(len(a)-1,i+1)]
        if i==0: L=R; R=a[min(2,len(a)-1)]
        if i==len(a)-1: R=L; L=a[max(0,i-2)]
        for nm,r in(('bawah',slice(76,96)),('atas',slice(0,10))):
            k=(np.abs(a[i][r]-L[r]).max(2)>5)&(np.abs(a[i][r]-R[r]).max(2)>5)&(np.abs(L[r]-R[r]).max(2)<4)
            if k.mean()>.12: f.append((i,nm,round(float(k.mean()),2)))
    return f
if __name__=='__main__':
    A=sys.argv[1:]; q=A[0]=='--daftar'; A=A[q:]
    with X(4) as x:
        for d,f in zip(A,x.map(lambda d:cari(baca(d)),A)): print(' '.join(str(i) for i in sorted({e[0] for e in f})) if q else f"{d.rsplit('/',1)[1]}: {f or 'bersih'}")
