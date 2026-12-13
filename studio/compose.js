function marks(){
 for(let a of [300,510,720,930,1140]){
   let k=a%60==0?ink:red
   for(let y of [topEdge+7,H-7]){
     start(a,y,0,1,y<850?1:-1)
     box(-5,-1,10,12,'#fbecc7')
     if(k==ink)shape('M-4 0 L0 8 L4 0Z',k)
     else shape('M-4 8 L0 0 L4 8Z',k)
     end()
   }
 }
}
const folds=(t)=>[sm(10.00,10.79,t)**1.24,sm(11.32,12.18,t)**1.24]
function drawFolded(full,t){
  // parallel creases. perspective near each valley. Paper tabs never stretch.
  let [a,b]=folds(t)
  let L=H-topEdge,ss=full.width/W
  box(0,topEdge,W,L,ink)
  let x0=210*(a+b)
  const part=(src,w,x)=>c.drawImage(full,src*ss,0,w*ss,L*ss,x,topEdge,w,L)
  part(0,300,x0)
  function segment(xi,xo,di,v){
   if(v==0){part(xi,210,xo);return}
   if(v>=1)return
   let len=210*(1-v), dep=Math.sin(Math.acos(1-v))
   let n=Math.ceil(len*1.6)
   for(let i=0;i<n;i++){
     let frac=(i+.5)/n,depth=(di>0?frac:1-frac)*dep
     let xx=xo+i*len/n,ww=len/n+0.66
     let off=depth*29
     c.drawImage(full,(xi+i*210/n)*ss,0,210/n*ss,L*ss,xx,topEdge+off,ww,L-off*2)
   }
   start()
   c.beginPath()
   let off=dep*29,lo=di>0?0:off,ro=off-lo
   c.moveTo(xo,topEdge+lo);c.lineTo(xo+len,topEdge+ro);c.lineTo(xo+len,H-ro);c.lineTo(xo,H-lo);c.closePath(); c.clip()
   let g=c.createLinearGradient(xo,0,xo+len,0)
   if(di>0){g.addColorStop(0,'rgba(46,20,23,'+(.12*dep)+')');g.addColorStop(1,'rgba(28,10,20,'+(.73*dep)+')')}
   else{g.addColorStop(0,'rgba(30,18,18,'+(.49*dep)+')');g.addColorStop(.55,'rgba(244,134,45,'+(.03*dep)+')');g.addColorStop(1,'rgba(255,255,246,'+(.35*dep)+')')}
   c.fillStyle=g;c.fillRect(xo,topEdge,len+.1,L)
   end()
  }
  let x1=x0+300, x2=x1+420*(1-a), x3=x2+420*(1-b)
  segment(300,x1,1,a)
  segment(510,x1+210*(1-a),-1,a)
  segment(720,x2,1,b)
  segment(930,x2+210*(1-b),-1,b)
  part(1140,300,x3)
  for(let [x,v] of [[x1,a],[x2,max(a,b)],[x3,b]]){
   if(v<=0)continue
   box(x-1.2,topEdge,1.45,L,'rgba(253,248,214,'+v*.52+')')
   box(x,topEdge,.79,L,'rgba(63,28,7,'+v*.55+')')
  }
}
