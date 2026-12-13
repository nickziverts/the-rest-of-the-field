# The Rest of the Field. Original sound negative. No samples.
import numpy as np
import scipy.signal as sig
import scipy.io.wavfile as wav
R=48000
rng=np.random.default_rng(991)
N=14*R
S=np.zeros((N,2)); Crowd=S.copy()
un=rng.uniform
def tap(d): return np.arange(round(d*R))/R
def bp(v,f,g,order=2):
    return sig.sosfilt(sig.butter(order,(f,g),'bandpass',fs=R,output='sos'),v)
def sound(t,f,g):
    u=bp(rng.standard_normal(len(t)),f,g);return u/(np.std(u)+1e-8)
def arc(t,d):
    return np.sin(np.pi*np.minimum(1,t/d))**1.2
def mix(a,x,volume,p=0,dest=S):
    i=round(a*R)
    if i>=N or i+len(x)<=0:return
    dest[max(i,0):min(N,i+len(x)),:]+=x[max(0,-i):min(len(x),N-i),None]*np.sqrt([(1-p)/2,(1+p)/2])*volume
def tone(t,hz):
    return np.sin((2*np.pi/R)*np.cumsum(hz+0*t))
def strike(a,p=0,v=1):
    t=tap(.145)
    w=un(.9,1.2)
    mix(a,((1-np.exp(-900*t))*np.exp(-26*t)*(tone(t,w*(66+135*np.exp(-69*t)))+.35*tone(t,w*216)+.24*sound(t,64,386))+.23*sound(t,800,2400)*np.exp(-94*t)+.08*sound(t,2850,7000)*np.exp(-48*t)),v,p)
    mix(a-.006,tone(t,936*w)*np.exp(-211*t),.24*v,p)
# Back row, front row. Thin out the crowd until the folds.
for n in range(2):
    t=tap(10)
    mix(0,sound(t,262,420)+sound(t,507,1043)*.62+sound(t,1119,1471)*.28+sound(t,1420,4800)*.12,.024,n*2-1,Crowd)
for i in range(190):
    d=un(.32,1.75)
    t=tap(d)
    freq=un(174,433)*np.interp(t,[0,d*.18,d*.5,d*.87,d],[.73,.91,1,.9,.69])+5*np.sin(6.283*t*un(3,7)+un(0,5))
    mix(un(-1,9.5),arc(t,d)*(tone(t,freq)+tone(t,2*freq)*.88+tone(t,3*freq)*.43+tone(t,4*freq)*.21+tone(t,6*freq)*.11),un(.003,.018),un(-.99,.99),Crowd)
for i in range(66):
    dt=un(.18,.45);pan=un(-1,1)
    for j in np.arange(un(-.2,6),un(6.3,10.05),dt):
        t=tap(.058)
        mix(j+un(0,.055),(sound(t,625,1385)*.59+sound(t,1510,4500)*.5+sound(t,4470,8720)*.13)*np.exp(-t*74),un(.008,.055),pan,Crowd)
for a,hz,p in [(.65,1415,.81),(1.04,1250,-.72),(2.3,1523,-.24),(6.1,1800,.61),(7.84,1322,-.47)]:
    t=tap(.72)
    mix(a,arc(t,.72)*tone(t,hz*(.97-.19*np.cos(9*t)+.005*np.sin(175*t)))*(.64+.3*np.sin(124*t)),.061,p,Crowd)
t=tap(14)
S+=Crowd*np.interp(t,[0,.17,1.8,2.35,2.8,3.39,4.1,5.47,6.2,6.83,7.86,8.62,9.9,10.75,11.9,12.18,14],[.22,.54,.84,1.14,.23,.12,.24,.13,.14,.84,.91,.53,.46,.19,.15,0,0])[:,None]
# feet and small collar strikes
for v,s,ctr,offset,loud in [(265,.94,5.66,.657,.41),(269,.96,3.74,.735,.55),(265,1,2.74,.747,.87),(265,1,6.66,.655,.87)]:
    for contact in [.81,.92,.57,.70]:
        for k in range(-5,5):
            z=contact+k-offset
            a=ctr+338*s*z/v
            if loud>.7:
                if ctr<4 and z>0 or ctr>4 and z<0:continue
                a=ctr+np.sign(z)*(.012+(abs(z)*1.28/.46 if abs(z)*1.28<.575*.46 else abs(z)*1.28+.575*.54))
            if abs(a-ctr)>3.04 or a<0 or a>10:continue
            pan=np.clip((a-ctr)*v/760,-.94,.94);power=loud*(1-pan**2*.87)
            if loud>.7 and abs(a-ctr)<.31:continue
            strike(a,pan,.38*power)
            if contact==.7:
                tt=tap(.26)
                for f in [2791,3351,5518]:
                    mix(a+un(.02,.039),np.exp(-tt*26)*tone(tt,f*un(.96,1.02)),.026*power,pan)
# skidding to a halt
for a in [2.438,2.568,2.672,2.75,6.45,6.734,6.86]:strike(a,.03,.32)
t=tap(.4)
mix(2.39,(sound(t,205,830)+.33*sound(t,1540,4500))*arc(t,.4)**.5,.09,.04)
for j in range(23):
    a=un(2.5,2.88);tt=tap(.05)
    mix(a,sound(tt,610,4509)*np.exp(-tt*99),un(.012,.075),un(-.27,.12))
# fast shutter
for a in [2.147,3.183,5.112]:
    t=tap(.10)
    for k in [0,.028,.044]:
        mix(a+k,(.72*sound(t,1730,6180)+.56*sound(t,620,1273)+tone(t,1154+103*k)*.4)*np.exp(-t*111),.105 if k==0 else .055,-.04)
# sniffs and fluttering wings
for a in [3.42,3.69,5.47,5.72]:
    t=tap(.162)
    env=arc(t,.162)**1.38
    mix(a-.112,(.55*sound(t,373,641)+.87*sound(t,1362,2330)+.23*sound(t,3455,6597)+tone(t,770+320*env)*.16)*env,.104, .21)
for a,d in [(1.34,2.42),(5.99,2.09)]:
    t=tap(d);beat=(.5+.5*np.cos(2*np.pi*6*(a+t)))**4
    mix(a,(.52*sound(t,5280,8440)+sound(t,1843,3518))*beat*arc(t,d)**.45,.044,.46)
for a,hz in [(3.716,1553),(6.032,1990)]:
    t=tap(.60)
    mix(a,(1.-np.exp(-280*t))*np.exp(-t*7.3)*(tone(t,hz)+.34*tone(t,hz*2.76)+.19*tone(t,hz*4.51)),.087,.2)
# paper crimp & squash
for a,d,p in [(10.0,.79,-.39),(11.32,.86,.33)]:
    t=tap(d)
    env=(.54+.45*np.sin(10.4*t+.37))*arc(t,d)**.5
    mix(a,env*(sound(t,2250,8592)*.5+sound(t,850,1760)+sound(t,240,565)*.72),.074,p)
    for j in range(57):
        tt=tap(.11)
        mix(a+un(.051,d),np.exp(-tt*un(52,227))*sound(tt,602,un(1452,5900)),un(.02,.083),p)
    t=tap(.30)
    mix(a+d-.14,(sound(t,685,3350)+.6*sound(t,193,605)+.4*sound(t,4002,7700))*arc(t,.3)**4,.092,p)
    mix(a+d,(tone(t,192+161*np.exp(-60*t))+.45*sound(t,131,885)+.41*sound(t,2854,9012))*np.exp(-t*44),.28,p)
# final
out=S.copy()
for ch in range(2):
    t=tap(.84)
    ir=bp(rng.standard_normal(t.shape)*np.exp(-t*9)*(t>.017),150,5600)
    ir/=np.linalg.norm(ir)
    out[:,ch]+=.28*sig.fftconvolve(S[:,ch],ir)[:N]
out*=np.minimum(1,np.arange(N)[:,None]/1240)
out=.89*np.tanh(out*1.42)
wav.write('sound.wav',R,(out*32766).astype('<i2'))
print('peak %.2f rms %.2f'%(abs(out).max(),np.mean(out**2)**.5))
