import os, math, fitz
from reportlab.pdfgen.canvas import Canvas
from reportlab.lib.colors import HexColor
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.pdfbase import pdfmetrics
from reportlab.lib.utils import simpleSplit
from PIL import Image
import numpy as np
dest='out/Photo-finish.pdf'
c=Canvas(dest,pagesize=(792,612),pageCompression=1)
c.setTitle("The Rest of the Field  /  The finish strip")
c.setAuthor('Astra')
ink='#151929';red='#d33419';ochre='#ffb60a'
x=50.4
w=691.2
h=502*.48
y=191
right=x+w
def pen(color): c.setFillColor(HexColor(color))
def rule(x1,y1,x2,y2,l=.6,color=ink):
    c.setLineWidth(l);c.setStrokeColor(HexColor(color));c.line(x1,y1,x2,y2)
def lettering(a,b,txt,size,font='Helvetica',color=ink,align='left',track=0,scale=1):
    pen(color)
    wid=c.stringWidth(txt,font,size)+track*(len(txt)-1)
    c.saveState();c.translate(a,b);c.scale(scale,1)
    obj=c.beginText((-wid if align=='right' else -wid*.5 if align=='center' else 0),0)
    obj.setCharSpace(track);obj.setFont(font,size);obj.textOut(txt);c.drawText(obj);c.restoreState()
def path(coords,color):
    p=c.beginPath()
    for j,a in enumerate(coords):
        if j==0:p.moveTo(*a)
        elif len(a)==2:p.lineTo(*a)
        else:p.curveTo(*a)
    p.close();pen(color);c.drawPath(p,stroke=0,fill=1)
def bug(bx,by,sz):
    c.saveState();c.translate(bx,by);c.rotate(-23);c.scale(sz,sz)
    for u in [1,-1]:
        c.saveState();c.scale(u,1)
        path([(0,0),(3,13,15,21,20,19),(22,17,21,10,16,4),(23,-9,8,-11,0,-2)],ink)
        path([(2,2),(4,8,14,17,18,16),(19,11,14,5,2,2)],ochre)
        path([(2,0),(16,7,18,-6,11,-5),(7,-5,5,-2,2,0)],red)
        pen('#ffffff');c.circle(12,10,1.45,stroke=0,fill=1)
        rule(0,7,5,19,1);pen(ink);c.circle(5,19,1,stroke=0,fill=1);c.restoreState()
    pen(ink);c.ellipse(-1.8,-8,1.8,10,fill=1,stroke=0);c.restoreState()
def checks(a,b,nx,ny,s):
    for i in range(nx):
        for j in range(ny):
            if (i+j)%2==0:pen(ink);c.rect(a+i*s,b+j*s,s,s,fill=1,stroke=0)
checks(x,554,8,3,3.5)
lettering(x+37,555,'PHOTO FINISH',9,'Helvetica-Bold',track=1.2)
lettering(right,555,'ASTRA   /   2026',9,'Helvetica-Bold',align='right',track=1.3)
rule(x,545,right,545,1.25)
lettering(x-2,484,'The Rest of the Field',57,'Times-BoldItalic',track=-1.4)
bug(right-40,493,1.64)
c.drawImage('exposed.png',x,y,width=w,height=h,mask='auto')
for a,sgn in [(x,-1),(right,1)]:
    for b,j in [(y,-1),(y+h,1)]:
        rule(a+sgn*3,b,a+sgn*13,b)
        rule(a,b+j*3,a,b+j*13)
for j, (head,txt) in enumerate([('Cut','Trim the strip at the four corner marks. Lay it face up.'),('Crease','Crease between paired triangles. Fold black toward you and red away from you.'),('Close','Bring the three black creases together. Let the two pleats fall behind the strip.')]):
    a=x+238*j
    rule(a,142,a+214,142,1.2)
    lettering(a,119,head,17,'Times-BoldItalic')
    lettering(a+212,120,'%02d'%(j+1),10,'Helvetica-Bold',red,align='right')
    for k,line in enumerate(simpleSplit(txt,'Helvetica',11,202)):
        lettering(a,99-14.7*k,line,11)
c.showPage();c.save()
pdf=fitz.open(dest);pp=pdf[0]
pp.get_pixmap(matrix=fitz.Matrix(1.48,1.48)).save('page.png')
im=pp.get_pixmap(matrix=fitz.Matrix(300/72,300/72),clip=fitz.Rect(x,612-h-y,x+w,612-y))
print(im.width,im.height)
arr=np.frombuffer(im.samples,dtype='uint8').reshape(im.height,im.width,3)
Image.fromarray(np.concatenate([arr[:,:600],arr[:,-600:]],1)).resize((600,502)).save('result.png')
print([list(np.flatnonzero(np.diff((arr[676:830,i,1]>=151).astype('i')))) for i in [599,2280]])
def edges(col):
    return np.flatnonzero(np.diff((arr[676:830,col,1] >= 151).astype('i')))
left, right = edges(599), edges(2280)
assert len(left)>=9 and np.array_equal(left, right), 'Jersey seam mismatch'
outside = np.concatenate([arr[45:587, :600], arr[45:587, -600:]],axis=1)
assert outside[:,:,1].min() >= 120, 'Rival still visible'
print('Checked the fold at 300 dpi.')
