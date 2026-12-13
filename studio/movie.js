const {loadImage}=require('@napi-rs/canvas')
;(async()=>{
const ss=+process.argv[2]||1, w=W*ss,h=H*ss
const stages=plates(ss)
const [plate,full]=await Promise.all(['negative.png','exposed.png'].map(k=>loadImage(k)))
const dest=createCanvas(w,h),ct=dest.getContext('2d')
let last=0, start=Date.now()
for(let i=+process.argv[3],m=0;i<+process.argv[4];i+=(+process.argv[5]||1)){
 let t=i/30
 c=ct; c.save();c.scale(ss,ss)
 c.drawImage(stages[0],0,0,W,topEdge);signs(Math.min(10,t));c.drawImage(stages[1],0,0,W,topEdge)
 snout=nose(t);if(snout)bow(t)
 if(t<=9.9) register(t,plate)
 else drawFolded(full,t)
 c.restore()
 if(process.argv[5])fs.writeFileSync('fr'+i+'.png',dest.toBuffer('image/png'))
 else {let out=dest.data(),j=0;while(j<out.length)j+=fs.writeSync(1,out,j,out.length-j)}
 m++
 if((m%30)==0)console.error(i,Date.now()-start,process.memoryUsage().rss/1000000)
 if(m%5===0){await new Promise(r=>setImmediate(r));if(global.gc)global.gc()}
}
})()
