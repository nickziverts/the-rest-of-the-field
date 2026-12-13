#include <cstdlib>
#include <cstdio>
#include <cmath>
#include <vector>
#include <algorithm>
#include <stdint.h>
using namespace std;
uint32_t state1=98467190;
float r(){state1^=state1<<13;state1^=state1>>17;state1^=state1<<5;return (float)(state1>>8)*(1.f/16777216.f);}
float norm(){return (r()+r()+r()-1.5f)*2.f;}
int main(int argc,char **argv){
  const int w=atoi(argv[1]),h=atoi(argv[2]),n=w*h;
  float level=argc<4?1:atof(argv[3]);
  vector<unsigned char> src(4*n),output(n*3);
  vector<int> grain(n),delta(n),delta2(n);
  vector<float> field(n);
  for(int k=3;k<=81;k*=3){
    vector<float> dust(n);
    for(int i=0;i<n;i++)dust[i]=norm();
    for(int y=0,i=0;y<h;y++)for(int x=0;x<w;x++,i++){
     float p=(x%k)/(float)k, q=(y%k)/(float)k;int u=(y/k)*w+x/k;
     field[i]+=((1-q)*(dust[u]*(1-p)+dust[u+1]*p)+q*(dust[u+w]*(1-p)+dust[u+w+1]*p))*(k==3?1.8:1.2);
    }
  }
  for(int y=0,i=0;y<h;y++) for(int x=0;x<w;x++,i++){
    int v=(int)((4.1*norm()+field[i])*level);
    if(r()<.013*level)v+=r()*33;
    grain[i]=v;
    int dx=x==0?1:x==w-1?-1:r()>.5?1:-1;
    int dy=y==0?w:y==h-1?-w:r()>.5?w:-w;
    delta[i]=4*(i+(r()>.55?dx:dy));
    delta2[i]=4*(i+dy+dx);
  }
  while(fread(src.data(),1,n*4,stdin)==n*4){
    for(int i=0;i<n;i++){
      int a=grain[i], b=delta[i], d=delta2[i];
      for(int j=0;j<3;j++){
       int v1=src[i*4+j],v2=src[b+j],v3=src[d+j];
       int v=(v1*13+v2*2+v3)>>4;
       v+=a;
       output[i*3+j]=min(255,max(0,v));
      }
    }
    fwrite(output.data(),1,n*3,stdout);
  }
}
