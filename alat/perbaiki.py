# Memberi ID unik pada penanda (bookmark) di file utama
import zipfile,re,shutil,os
f=os.path.dirname(os.path.abspath(__file__))+'/../80 Cerita BitKids Tanpa Suara.docx';t=f+'.tmp'
with zipfile.ZipFile(f) as a,zipfile.ZipFile(t,'w',zipfile.ZIP_DEFLATED) as b:
    for i in a.infolist():
        if i.is_dir(): continue
        d=a.read(i)
        if i.filename=='word/document.xml':
            s=d.decode();n=[100];m=[100]
            def g(x):
                n[0]+=1;return re.sub(r'w:id="\d+"',f'w:id="{n[0]}"',x.group(0))
            def h(x):
                m[0]+=1;return re.sub(r'w:id="\d+"',f'w:id="{m[0]}"',x.group(0))
            s=re.sub(r'<w:bookmarkStart[^>]*>',g,s);s=re.sub(r'<w:bookmarkEnd[^>]*>',h,s);assert n==m;print(n[0]-100,'penanda');d=s.encode()
        b.writestr(i.filename,d)
shutil.move(t,f)
