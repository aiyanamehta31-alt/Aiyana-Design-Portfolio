# Shrinks STL print files into the small .bin meshes js/widgets/model-viewer.js reads.
# Usage: python3 tools/stl-to-bin.py <folder of .stl> assets/models/<set> 60000
# (the last number is the triangle budget per model). Vertex clustering, numpy only.
import numpy as np, os, sys, struct
D=sys.argv[1]; OUT=sys.argv[2]; TARGET=int(sys.argv[3])
os.makedirs(OUT,exist_ok=True)
def load(f):
    b=open(f,'rb').read(); n=int.from_bytes(b[80:84],'little')
    t=np.frombuffer(b[84:84+n*50],dtype=np.dtype([('n','<f4',3),('v','<f4',(3,3)),('a','<u2')]))
    return t['v'].astype(np.float64)
def cluster(V,cell):
    pts=V.reshape(-1,3)
    key=np.floor(pts/cell).astype(np.int64)
    uk,inv=np.unique(key,axis=0,return_inverse=True)
    inv=inv.reshape(-1)
    # representative = mean of members
    cnt=np.bincount(inv); verts=np.stack([np.bincount(inv,pts[:,i])/cnt for i in range(3)],1)
    F=inv.reshape(-1,3)
    ok=(F[:,0]!=F[:,1])&(F[:,1]!=F[:,2])&(F[:,0]!=F[:,2])
    F=F[ok]
    s=np.sort(F,1); _,first=np.unique(s,axis=0,return_index=True); F=F[np.sort(first)]
    used=np.unique(F); remap=-np.ones(len(verts),np.int64); remap[used]=np.arange(len(used))
    return verts[used],remap[F]
for f in sorted(os.listdir(D)):
    if not f.endswith('.stl'): continue
    V=load(os.path.join(D,f))
    lo,hi=0.02,1.0
    for _ in range(18):
        mid=(lo*hi)**0.5; v,F=cluster(V,mid)
        if len(F)>TARGET: lo=mid
        else: hi=mid
    v,F=cluster(V,hi)
    mn=v.min(0); ext=(v.max(0)-mn); sc=ext/65535.0; sc[sc==0]=1
    q=np.round((v-mn)/sc).astype('<u2')
    idx=F.astype('<u2' if len(v)<65536 else '<u4')
    hdr=struct.pack('<4sII6f',b'WLD1',len(v),len(F),*mn,*sc)
    name=f[:-4].replace('_','-')+'.bin'
    data=hdr+q.tobytes()+idx.tobytes()
    open(os.path.join(OUT,name),'wb').write(data)
    print(name,len(F),'tris',len(v),'verts',round(hi,3),'mm',round(len(data)/1024),'KB')
