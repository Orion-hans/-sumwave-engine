/* 입체 하늘(2027-01-02 형 "너무 2d 같고 딱딱해, 부드럽고 몽환적이면"): 빛을 받는 구름바다와 속이 비치는 달을 그래픽 칩으로 그림. 안 되는 기기는 전에 쓰던 언덕 그림으로 */
const SKY3=(function(){ let gl=null, cv=null, pr=null, U={}, sc=1, W=0, H=0, slow=0, lastT=0, ok=false, lvl=0, acc=0;
  const VS='attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';
  const FS=`precision highp float;
uniform vec2 res,orb; uniform float R,T,br,nt,on,wx; uniform vec3 c0,c1,c2,c3,dp,ms,o1,o2,o3; uniform sampler2D tx;
float n2(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*f*(f*(f*6.-15.)+10.); return texture2D(tx,(i+f+.5)/256.).r; }
float fb(vec2 p){ float s=0.,a=.5; for(int i=0;i<4;i++){ s+=a*n2(p); p=mat2(1.6,1.2,-1.2,1.6)*p+3.7; a*=.5; } return s; }
vec3 sc(vec3 a,vec3 b){ return 1.-(1.-min(a,1.))*(1.-clamp(b,0.,1.)); }
float f2(vec2 p){ return .6*n2(p)+.3*n2(p*2.1+5.3); }
void main(){
  float as=res.x/res.y; vec2 v=gl_FragCoord.xy/res; vec2 p=vec2((v.x-.5)*as,v.y); vec2 o=vec2((orb.x-.5)*as,orb.y); float y=1.-v.y;
  vec3 c=mix(c0,c1,smoothstep(-.05,.34,y)); c=mix(c,c2,smoothstep(.26,.56,y)); c=mix(c,c3,smoothstep(.48,.74,y));
  vec2 d=(p-o)/R; float r=length(d); float glow=exp(-max(r-.9,0.)*(1.15-.35*br));
  /* 높은 데 엷은 구름 */
  vec2 q=vec2(p.x*1.3+T*.006,p.y*2.6); float w=f2(q*1.2+T*.01); float hi=smoothstep(.42,.86,fb(q+w*1.3+vec2(0.,T*.004)));
  c=mix(c,sc(mix(c,c3,.5),o1*.10*glow),hi*.55*smoothstep(0.,.3,y)); float dk=.55+.45*nt;
  c=sc(c,o1*(.34+.22*br)*glow*glow*(.5+.5*on)*dk); c=sc(c,mix(o3,o1,.3)*.26*glow*dk);
  /* 달 */
  float e=smoothstep(1.03,.90,r); if(r<1.06){ float z=sqrt(max(0.,1.-min(r,1.)*min(r,1.))); vec3 n=vec3(d,z);
    vec2 s=d*(.95+.35*(1.-z)); float a=T*.05; s=mat2(cos(a),-sin(a),sin(a),cos(a))*s; float k=f2(s*.8+T*.03+2.), m=f2(s*1.05+k*1.5-T*.022);
    vec3 b=mix(o2,o3,smoothstep(.12,.92,m)); b=mix(b,o1,.34+.42*smoothstep(.2,.8,k)*z);
    float li=dot(n,normalize(vec3(-.42,.62,.66))); b=mix(b,b*mix(c1,o2,.55)*1.12,smoothstep(.55,-.35,li)*.62); b*=.94+.10*li; float fr=pow(1.-z,2.4);
    vec3 film=.5+.5*cos(6.283*(vec3(0.,.16,.33)+fr*.55+d.y*.18+T*.01)); b=mix(b,mix(o1,film*.30+.76,.40),fr*.60);
    b=sc(b,vec3(.34)*pow(max(0.,dot(n,normalize(vec3(-.38,.66,.65)))),7.)); b=sc(b,o1*(.10+.18*br)*z); b=sc(b,mix(c3,o3,.4)*pow(max(0.,dot(n,normalize(vec3(.30,-.80,.42)))),3.)*.30); b=mix(b,c,fr*.24); c=mix(c,b,e*.96); }
  /* 숨 고리: 선이 아니라 번지는 빛 */
  float rg=(r-1.10-.62*br)/.20; c=sc(c,o1*.10*exp(-rg*rg)*on*(.3+.7*br)*dk);
  /* 구름바다: 먼 것부터 가까운 것. 달 쪽을 한 번 더 재서 밝은 등과 그늘을 만듦 */
  for(int i=0;i<5;i++){ float f=float(i), u=f/4.; float S=2.6-1.75*u, h=.415-.082*f+.014*br*(1.-u); vec2 a=vec2(p.x*S+f*7.3+T*(.008+.012*u), (p.y-h)*S*1.55-f*3.1); float wv=f2(a*.8+T*.012);
    float l0=fb(a+wv*.55); vec2 L=normalize(vec2(o.x-p.x,o.y-p.y)+1e-4)*.16; float l1=fb(a+L+wv*.55);
    float top=h+(l0-.5)*(.20+.10*u); float den=smoothstep(-.045-.03*(1.-u),.075+.03*u,top-p.y);
    float lit=smoothstep(0.,1.,.46+(l0-l1)*4.6); float dist=length(p-o); float near=exp(-dist*(2.3-.5*br));
    vec3 base=mix(ms,dp,.10+.78*u); vec3 shd=mix(base,mix(c1,dp,.25+.6*u),.62)*(.84+.06*u); base=mix(base,mix(c1,c2,.6)*.92,.30*u*(1.-.5*u)); vec3 cl=mix(shd,mix(base,ms,.70*(1.-.50*u)),lit);
    cl=sc(cl,mix(o3,o1,.45)*near*(.10+.85*lit)*(.75+.5*br)*(.6+.4*on)*(1.-.40*u)*dk);
    float edge=exp(-pow((top-p.y-.03)/.05,2.)); cl=sc(cl,mix(c3,o1,.5)*edge*lit*(.18+.30*near)*(1.-.5*u)*dk);
    c=mix(c,cl,den*(.66+.30*u)); }
  /* 달 앞을 지나는 엷은 안개 */
  float vl=smoothstep(.46,.9,fb(vec2(p.x*1.1-T*.014,p.y*2.2+T*.005)+4.))*smoothstep(.80,.30,p.y)*.30; c=mix(c,mix(ms,o1,.35)*(1.-.35*nt),vl*(1.-.55*e));
  c=mix(c,vec3(dot(c,vec3(.3,.5,.2)))*vec3(.96,1.,1.02),wx*.25);
  float g=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))); gl_FragColor=vec4(c+(g-.5)/255.,1.); }`;
  const sh=function(t,s){ const x=gl.createShader(t); gl.shaderSource(x,s); gl.compileShader(x); if(!gl.getShaderParameter(x,gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(x)); return x; };
  function make(){ pr=gl.createProgram(); gl.attachShader(pr,sh(gl.VERTEX_SHADER,VS)); gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,FS)); gl.linkProgram(pr); if(!gl.getProgramParameter(pr,gl.LINK_STATUS)) throw new Error('link'); gl.useProgram(pr); const b=gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER,b); gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW); const a=gl.getAttribLocation(pr,'a'); gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a,2,gl.FLOAT,false,0,0);
    U={}; 'res orb R T br nt on wx c0 c1 c2 c3 dp ms o1 o2 o3 tx'.split(' ').forEach(function(k){ U[k]=gl.getUniformLocation(pr,k); }); const N=256, d=new Uint8Array(N*N); let s=20270102; for(let i=0;i<d.length;i++){ s=(s*1664525+1013904223)>>>0; d[i]=s>>>24; } gl.bindTexture(gl.TEXTURE_2D,gl.createTexture()); gl.pixelStorei(gl.UNPACK_ALIGNMENT,1); gl.texImage2D(gl.TEXTURE_2D,0,gl.LUMINANCE,N,N,0,gl.LUMINANCE,gl.UNSIGNED_BYTE,d); [[gl.TEXTURE_WRAP_S,gl.REPEAT],[gl.TEXTURE_WRAP_T,gl.REPEAT],[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR]].forEach(function(x){ gl.texParameteri(gl.TEXTURE_2D,x[0],x[1]); }); gl.uniform1i(U.tx,0); }
  const off=function(){ ok=false; document.body.classList.remove('gl'); };
  function init(c){ cv=c; if(window.__nogl || /[?&]gl=0/.test(location.search)) return false; try{ gl=cv.getContext('webgl',{alpha:false, antialias:false, depth:false, stencil:false, powerPreference:'low-power'}); if(!gl) return false; make(); ok=true; document.body.classList.add('gl'); cv.addEventListener('webglcontextlost', function(e){ e.preventDefault(); off(); }); cv.addEventListener('webglcontextrestored', function(){ try{ make(); W=0; ok=true; document.body.classList.add('gl'); }catch(err){} }); }catch(err){ ENG.errs=(ENG.errs||[]).concat(['하늘 '+err]).slice(-10); off(); } return ok; }
  /* 화면이 느린 기기에서는 점을 줄이고, 그래도 느리면 옛 그림으로 */
  const PX=[300000,150000,70000];
  function size(w,h){ W=w; H=h; sc=Math.min(1.5, Math.sqrt(PX[lvl]/Math.max(1,w*h))); cv.width=Math.max(2,Math.round(w*sc)); cv.height=Math.max(2,Math.round(h*sc)); gl.viewport(0,0,cv.width,cv.height); }
  function draw(t, gap, q){ if(!ok || t-lastT<gap-4) return; const dt=t-lastT; lastT=t; if(q.w!==W || q.h!==H) size(q.w,q.h); if(gap<60 && dt<1500){ slow=slow*0.96+(dt>gap*2.2?1:0)*0.04; if(slow>0.6){ slow=0; if(lvl<PX.length-1){ lvl++; size(W,H); } else { off(); return; } } } acc+=Math.min(0.12, dt/1000);
    gl.uniform2f(U.res,cv.width,cv.height); gl.uniform2f(U.orb,q.x/W,1-q.y/H); gl.uniform1f(U.R,q.R/H); gl.uniform1f(U.T,(20+acc)%7200); gl.uniform1f(U.br,q.br); gl.uniform1f(U.nt,q.nt); gl.uniform1f(U.on,q.on); gl.uniform1f(U.wx,q.wx); for(const k in q.c) gl.uniform3f(U[k],q.c[k][0]/255,q.c[k][1]/255,q.c[k][2]/255); gl.drawArrays(gl.TRIANGLES,0,3); }
  return {init:init, draw:draw, get ok(){ return ok; }, get lvl(){ return lvl; }}; })();
