/* eslint-disable */
// The welcome page: the garden in front of the building. The sky, clouds, stars and birds are drawn live; the building is a picture,
// and scrolling plays the walk through the glass doors. It follows the visitor's own time of day.
import {garden} from './garden-sound.js';
const clamp=(x,a,b)=>Math.min(b,Math.max(a,x)),mix=(a,b,t)=>a+(b-a)*t,sm=(a,b,x)=>{const t=clamp((x-a)/(b-a),0,1);return t*t*(3-2*t)};
export const LIGHTS=['morning','day','evening','night'];
const at_=h=>h>=5.5&&h<9.5?'morning':h>=9.5&&h<16.75?'day':h>=16.75&&h<19.25?'evening':'night';
// the time comes from the web server, so a wrong clock does not matter; the place comes from the visitor's time zone
const q=typeof location==='undefined'?null:new URLSearchParams(location.search).get('sky');      // ?sky=night shows one of the four on purpose
export async function light(){if(LIGHTS.includes(q))return q;let t=Date.now();
 try{const c=new AbortController(),k=setTimeout(()=>c.abort(),1200),r=await fetch('/world/entry.json?now',{method:'HEAD',cache:'no-store',signal:c.signal});clearTimeout(k);const d=Date.parse(r.headers.get('date')||'');if(d)t=d}catch{}
 const d=new Date(t);return at_(d.getHours()+d.getMinutes()/60)}
// colours of the sky as they appear on the screen: at the horizon, in the middle, high up, the clouds, the glow and where it stands (degrees from the right)
const SKY={morning:[[.99,.86,.70],[.73,.81,.89],[.40,.59,.82],[1,.95,.89],[1,.80,.52],62,.62],day:[[.80,.88,.94],[.49,.68,.88],[.22,.44,.74],[1,1,1],[1,.98,.92],62,.12],
 evening:[[.98,.66,.46],[.66,.51,.60],[.25,.29,.48],[1,.68,.56],[1,.66,.34],62,.75],night:[[.12,.18,.30],[.068,.108,.215],[.03,.05,.125],[.17,.21,.31],[.2,.24,.36],62,.2]};
const VS=`#version 300 es
in vec2 p;out vec2 s;void main(){s=p*.5+.5;gl_Position=vec4(p,0.,1.);}`;
const HEAD=`#version 300 es
precision highp float;in vec2 s;out vec4 o;uniform vec4 crop;uniform float t;`;
const SKYF=HEAD+`uniform vec3 D,X,Y,hz,md,tp,cl,gw;uniform vec2 h,g;uniform float star;
float H(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float N(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*f*(f*(f*6.-15.)+10.);return mix(mix(H(i),H(i+vec2(1,0)),f.x),mix(H(i+vec2(0,1)),H(i+vec2(1,1)),f.x),f.y);}
float F(vec2 p){float a=.5,v=0.;mat2 m=mat2(1.6,1.2,-1.2,1.6);for(int i=0;i<6;i++){v+=a*N(p);p=m*p+3.1;a*=.5;}return v;}
void main(){vec2 u=((s-.5)*crop.xy+crop.zw)*2.;vec3 n=normalize(D+X*u.x*h.x+Y*u.y*h.y);float z=max(n.z,0.);
vec3 c=mix(mix(hz,md,smoothstep(.06,.40,z)),tp,smoothstep(.30,.80,z));float k=pow(max(dot(normalize(n.xy+1e-5),g),0.),3.)*(1.-smoothstep(.05,.62,z));c=mix(c,gw,k*star_g);
vec2 p=n.xy/(z+.13);p=mat2(.88,.47,-.47,.88)*p*vec2(.62,1.25);p+=vec2(t*.0125,t*.0035);vec2 w=vec2(F(p*1.3+t*.004),F(p*1.3+9.2-t*.003));float d=F(p*1.15+w*1.15+4.);float lo=F(p*.42+1.7);
float m=smoothstep(.46,.80,d*.72+lo*.42)*smoothstep(.02,.16,z);float e=F(p*1.15+w*1.15+4.+vec2(.07,.05));vec3 cc=cl*mix(.86,1.03,clamp(.5+(d-e)*5.,0.,1.));c=mix(c,cc,m*cov);
c+=(H(gl_FragCoord.xy+fract(t))-.5)/255.;o=vec4(c,1.);}`.replace('uniform float star;','uniform float star_g,cov;');
const COPY=HEAD+`uniform sampler2D sky;uniform vec3 D,X,Y;uniform vec2 h;uniform float star;float H(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
void main(){vec3 c=texture(sky,s).rgb;if(star>.01){vec2 u=((s-.5)*crop.xy+crop.zw)*2.;vec3 n=normalize(D+X*u.x*h.x+Y*u.y*h.y);float z=max(n.z,0.);float dim=1.-smoothstep(.10,.24,c.b-.10*(1.-z));vec2 q=vec2(atan(n.y,n.x),asin(z))*90.;vec2 i=floor(q);float r=H(i);vec2 f=fract(q)-.5-(vec2(H(i+7.),H(i+13.))-.5)*.7;float b=smoothstep(.10+.13*H(i+3.),.0,length(f))*step(.86,r)*(.35+.65*pow(H(i+3.),2.));c+=vec3(.85,.9,1.)*b*star*max(dim,.25)*(.72+.28*sin(t*(1.+3.*H(i+5.))+r*60.));}c+=(H(gl_FragCoord.xy+fract(t))-.5)/255.;o=vec4(c,1.);}`;
// the building. big = the large first picture, film = colour above and its see-through mask below
const BLD=HEAD+`uniform sampler2D big,film,line,leaf,ord;uniform float hasF,hasL,wind,plan,bright;
vec4 mv(vec2 u){vec3 c=texture(film,vec2(u.x,(1.+2.*clamp(u.y,.0012,.9988))/3.)).rgb;float a=texture(film,vec2(u.x,clamp(u.y,.003,.997)/3.)).r;return vec4(c,smoothstep(.02,.97,a));}
void main(){vec2 u=(s-.5)*crop.xy+.5+crop.zw;vec4 c;
if(hasF<.999){vec2 q=u;if(wind>.001){float m=texture(leaf,u).r*wind;float a=sin(t*1.10+u.x*7.)+.6*sin(t*1.93+u.x*17.+u.y*9.),b=sin(t*2.7+u.x*61.+u.y*47.)+.7*sin(t*3.9-u.x*83.+u.y*71.);q+=vec2(a*.00085+b*.00030,b*.00036)*m;}c=texture(big,q);if(c.a>0.)c.rgb=c.rgb/c.a;}
if(hasF>.001){vec4 f=mv(u);c=hasF>.999?f:mix(c,f,hasF);}
c.rgb*=bright;if(plan<1.){vec3 K=texture(ord,u).rgb;float T=K.r,G=K.g,B=K.b,P=plan*1.50-.26;bool sky=T>.985;float a=P-T-G*.045;
// the drawing runs ahead of the skin
float ln=texture(line,u).r*smoothstep(-.34,-.20,P-T);vec2 g=abs(fract(u*vec2(48.,27.))-.5);float gr=smoothstep(.485,.5,max(g.x,g.y))*.08;vec3 pl=mix(vec3(.070,.200,.375)+gr,vec3(.90,.96,1.),ln);
if(!sky){vec3 real=c.a>.02?c.rgb:vec3(.3);
// dark metal cells: each one grows from its middle, catches the light, then melts into the real surface
vec2 e=vec2(dFdx(B),dFdy(B));float L=dot(real,vec3(.3,.5,.2));vec3 n=normalize(vec3(-e*5.,1.));float sp=pow(max(dot(n,normalize(vec3(-.45,.60,.66))),0.),22.),rim=pow(max(dot(n,normalize(vec3(.70,-.35,.35))),0.),9.);
vec3 me=vec3(.050,.060,.074)*(.55+1.5*L)+vec3(.60,.70,.80)*sp*.75+vec3(.16,.30,.46)*rim*.55;me*=.70+.55*G;me=mix(me*.35,me,smoothstep(.04,.26,B));
float grow=step(1.-smoothstep(0.,.045,a),B+.02)*step(0.,a),hot=exp(-max(a,0.)*46.)*step(0.,a);me+=vec3(.45,.80,1.)*(hot*.95+exp(-max(a,0.)*13.)*.55*(1.-smoothstep(.02,.20,B)));
float mt=smoothstep(.115+G*.05,.185+G*.05,a);float sheen=exp(-pow((a-.20)*22.,2.));vec3 re=real*(1.+sheen*.28)+vec3(.35,.5,.6)*sheen*.10;
vec3 v=mix(pl,mix(me,re,mt),grow);c=vec4(v,mix(1.,c.a,mt*grow));if(c.a<.02)c=vec4(pl,1.-smoothstep(.85,1.02,P));}
else{pl=mix(pl,vec3(.070,.200,.375)+gr,smoothstep(.45,.75,P));float k=smoothstep(.72,1.12,P-.25*(1.-u.y));c.rgb=mix(pl,c.rgb,k*step(.02,c.a)+0.);c.a=mix(1.,c.a,k);}}
o=vec4(c.rgb*c.a,c.a);}`;
const BV=`#version 300 es
in vec3 v;uniform vec3 at,E,D,X,Y;uniform vec4 crop;uniform vec2 h;uniform float yaw,up,sz,bank;out float q;
void main(){vec3 p=v;float s=sign(p.y),a=abs(p.y);if(v.z>-.5&&a>.03){float e=.11;float in_=min(a,e),ou=max(a-e,0.);float u1=up,u2=up*.55-.18*(1.-abs(up));p.y=s*(in_*cos(u1)+ou*cos(u2));p.z=in_*sin(u1)+ou*sin(u2);}
p.yz=mat2(cos(bank),sin(bank),-sin(bank),cos(bank))*p.yz;p.xy=mat2(cos(yaw),sin(yaw),-sin(yaw),cos(yaw))*p.xy;vec3 w=at+p*sz-E;float z=dot(w,D);vec2 n=vec2(dot(w,X)/h.x,dot(w,Y)/h.y)/z;gl_Position=vec4((n*.5-crop.zw)/crop.xy*2.,0.,z>.3?1.:-1.);q=p.z;}`;
const BF=`#version 300 es
precision highp float;in float q;out vec4 o;uniform vec4 col;void main(){o=vec4(col.rgb*(1.+q*.8),1.)*col.a;}`;
// a small bird from above: body, tail, and wings with a bend and pointed ends
const BIRD=(()=>{const T=[],t=(...a)=>T.push(...a.flat());const B=[[.13,0,.004],[.085,.017,.0],[.0,.024,0],[-.075,.012,0],[-.155,.026,0],[-.150,0,0]];for(let i=0;i<5;i++)for(const s of[1,-1]){const a=B[i],b=B[i+1];t([a[0],s*a[1],a[2]],[b[0],s*b[1],b[2]],[-.02,0,.006])}
 const W=[[.062,.012,-.040],[.078,.06,-.034],[.082,.11,-.022],[.060,.17,-.022],[.022,.23,-.030],[-.034,.30,-.050]];for(const s of[1,-1])for(let i=0;i<5;i++){const[a,y,b]=W[i],[c,z,d]=W[i+1];t([a,s*y,0],[b,s*y,0],[c,s*z,0]);t([c,s*z,0],[b,s*y,0],[d,s*z,0])}return new Float32Array(T)})();
const PV=`#version 300 es
in vec4 r;uniform sampler2D skin;uniform vec4 crop;uniform float plan,px,t;out vec3 c;out float al;
void main(){gl_Position=vec4(0.,0.,2.,1.);gl_PointSize=1.;c=vec3(0.);al=0.;vec2 u=r.xy;float T=textureLod(skin,u,0.).r;if(T>.98)return;float P=plan*1.50-.26,D=.13+.10*r.w,q=(P-(T-D))/D;if(q<=0.||q>=1.12)return;
vec2 e=vec2(.022,.030);vec2 g=vec2(textureLod(skin,u+vec2(e.x,0.),0.).r-textureLod(skin,u-vec2(e.x,0.),0.).r,textureLod(skin,u+vec2(0.,e.y),0.).r-textureLod(skin,u-vec2(0.,e.y),0.).r);
vec2 o=vec2(.518,.655)-u;vec2 d=normalize(mix(-g*vec2(1.,.6),o,.35)+1e-4);float far=.10+.17*r.z;vec2 s=u+d*min(far,length(o)*.92);float k=clamp(q,0.,1.);k=k*k*(3.-2.*k);vec2 w=mix(s,u,k);vec2 nn=vec2(-d.y,d.x);float h=sin(k*3.1416);
w+=nn*h*.040*sin(r.w*6.3+s.x*24.+s.y*17.)+vec2(sin(t*3.+r.w*40.),cos(t*2.6+r.z*37.))*.004*h;w.y+=h*.022*r.w;
vec2 v=(w-.5-crop.zw)/crop.xy*2.;gl_Position=vec4(v,0.,1.);gl_PointSize=px*(1.1+1.9*r.z*r.z)*(1.+1.5*h);float gl=pow(max(0.,sin(t*9.*(.5+r.z)+r.w*50.)),12.);c=mix(vec3(.10,.125,.155),vec3(.34,.42,.50),r.z*r.z)+vec3(.65,.85,1.)*(gl*.9+.55*smoothstep(.86,1.,q));al=smoothstep(0.,.14,q)*(1.-smoothstep(1.,1.12,q));}`;
const PF=`#version 300 es
precision highp float;in vec3 c;in float al;out vec4 o;void main(){vec2 p=gl_PointCoord*2.-1.;float d=max(abs(p.x)*.866+abs(p.y)*.5,abs(p.y));float a=(1.-smoothstep(.72,1.,d))*al;vec3 k=c*(1.05-.45*(p.x*.5+p.y*.8));o=vec4(k*a,a);}`;
export class Arrival{
 constructor(box){this.box=box;this.cv=box.querySelector('canvas');this.p=0;this.want=0;this.plan=1;this.on=false;this.run=null;this.lw=0;this.dir=1;this.film=0;this.t0=performance.now();this.snd=garden()}
 async load(l){this.l=l;this.box.dataset.sky=l;const g=this.gl=this.cv.getContext('webgl2',{alpha:false,antialias:true,powerPreference:'high-performance'});if(!g)return false;
  this.cv.addEventListener('webglcontextlost',e=>{e.preventDefault();this.lost=true;this.on=false});
  const pr=(v,f)=>{const P=g.createProgram();for(const[k,s]of[[g.VERTEX_SHADER,v],[g.FRAGMENT_SHADER,f]]){const S=g.createShader(k);g.shaderSource(S,s);g.compileShader(S);if(!g.getShaderParameter(S,g.COMPILE_STATUS))throw Error(g.getShaderInfoLog(S));g.attachShader(P,S)}g.bindAttribLocation(P,0,v===BV?'v':v===PV?'r':'p');g.linkProgram(P);const U={};for(let i=0;i<g.getProgramParameter(P,g.ACTIVE_UNIFORMS);i++){const n=g.getActiveUniform(P,i).name;U[n]=g.getUniformLocation(P,n)}return{P,U}};
  this.S=pr(VS,SKYF);this.K=pr(VS,COPY);this.fb=g.createFramebuffer();this.M=pr(PV,PF);this.B=pr(VS,BLD);this.W=pr(BV,BF);const bf=d=>{const b=g.createBuffer();g.bindBuffer(g.ARRAY_BUFFER,b);g.bufferData(g.ARRAY_BUFFER,d,g.STATIC_DRAW);return b};this.q=bf(new Float32Array([-1,-1,3,-1,-1,3]));this.b=bf(BIRD);this.n=this.box.clientWidth<800?9000:20000;{const a=new Float32Array(this.n*4);for(let i=0;i<a.length;i++)a[i]=Math.random();this.m=bf(a)}
  this.skin=()=>this.sk??=img('g-skin.png').then(i=>{this.tx[4]=tex(i)});
  const img=async n=>{const i=new Image;i.src='/world/'+n;await i.decode();return i},tex=(i,pm)=>{const t=g.createTexture();g.bindTexture(g.TEXTURE_2D,t);g.pixelStorei(g.UNPACK_FLIP_Y_WEBGL,true);g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!!pm);for(const[a,b]of[[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE],[g.TEXTURE_MIN_FILTER,pm?g.LINEAR_MIPMAP_LINEAR:g.LINEAR],[g.TEXTURE_MAG_FILTER,g.LINEAR]])g.texParameteri(g.TEXTURE_2D,a,b);if(i){g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,i);if(pm)g.generateMipmap(g.TEXTURE_2D)}else g.texImage2D(g.TEXTURE_2D,0,g.RGBA,1,1,0,g.RGBA,g.UNSIGNED_BYTE,new Uint8Array([0,0,0,255]));return t};
  const[J,a,b,c]=await Promise.all([fetch('/world/entry.json').then(r=>r.json()),img(`g-${l}.webp`),img('g-line.jpg'),img('g-leaf.jpg')]);this.J=J;this.tx=[tex(a,true),tex(null),tex(b),tex(c),tex(null)];
  const v=this.v=document.createElement('video');v.muted=v.playsInline=true;v.preload='auto';v.src=`/world/walk-${l}.mp4`;v.addEventListener('seeked',()=>{this.fresh=true});v.addEventListener('loadeddata',()=>{this.fresh=true});if(v.requestVideoFrameCallback){const f=(_,m)=>{this.mt=m.mediaTime;this.fresh=true;v.requestVideoFrameCallback(f)};v.requestVideoFrameCallback(f)}v.load();
  // three loose groups of birds, each on its own wide circle
  const r=(()=>{let s=7;return()=>(s=(s*16807)%2147483647)/2147483647})();this.birds=[];if(l!=='night')for(const[n,cx,cy,z,R,w,o]of[[6,3,15,12.5,12,.13,2.2],[4,10,24,19,15,-.10,.6],[3,-2,10,10,8,.12,4.6]])for(let i=0;i<n;i++)this.birds.push({cx,cy,z:z+(r()-.5)*2.4,R:R+(r()-.5)*4,w,o:o-i*.085*Math.sign(w)-(r()-.5)*.09,f:7.5+r()*2.5,k:r()*7,s:1.25+r()*.4});
  return true}
 size(){const d=Math.min(devicePixelRatio||1,this.box.clientWidth<800?2:1.5),w=Math.round(this.box.clientWidth*d),h=Math.round(this.box.clientHeight*d);if(this.cv.width!==w||this.cv.height!==h){this.cv.width=w;this.cv.height=h}}
 pose(){const J=this.J,x=this.p<=0?0:clamp(this.film-.5,0,J.n-1),i=Math.min(J.n-2,Math.floor(x)),f=x-i,a=J.p[i],b=J.p[i+1],q=a.map((v,k)=>mix(v,b[k],f)),D=q.slice(3,6),l=Math.hypot(...D);D.forEach((v,k)=>D[k]=v/l);const m=Math.hypot(D[0],D[1]),X=[D[1]/m,-D[0]/m,0],Y=[X[1]*D[2]-X[2]*D[1],X[2]*D[0]-X[0]*D[2],X[0]*D[1]-X[1]*D[0]],h=Math.tan(q[6]*Math.PI/360);return{E:q.slice(0,3),D,X,Y,h:[h,h*9/16],x}}
 // brings the newest film picture in, and notes which one it is
 pull(){const g=this.gl,v=this.v,fr=clamp(Math.round(this.p*(this.J.n-1)),0,this.J.n-1);if(this.p>0&&!this.playing&&v.readyState>=2&&!v.seeking){const w=(fr+.5)/24;if(Math.abs(v.currentTime-w)>.02)v.currentTime=w}
  if((this.fresh||this.playing&&!v.requestVideoFrameCallback)&&v.readyState>=2){g.activeTexture(g.TEXTURE1);g.bindTexture(g.TEXTURE_2D,this.tx[1]);g.pixelStorei(g.UNPACK_FLIP_Y_WEBGL,true);g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,v);this.fresh=false;this.film=(v.requestVideoFrameCallback&&this.mt!=null?this.mt+.5/24:v.currentTime)*24}}
 draw(now){const g=this.gl,W=this.cv.width,H=this.cv.height,t=(now-this.t0)/1000,a=W/H,s=SKY[this.l];
  this.pull();const C=this.pose(),mid=mix(.565,.5,sm(.12,.6,C.x/(this.J.n-1)));const cw=Math.min(1,a*9/16),ch=Math.min(1,16/9/a),ox=clamp(mid-.5,-(1-cw)/2,(1-cw)/2),crop=[cw,ch,cw<1?ox:0,ch<1?.0:0];
  g.viewport(0,0,W,H);
  const hasF=this.p<=0||!this.film?0:sm(.4,5,this.film);g.disable(g.BLEND);g.bindBuffer(g.ARRAY_BUFFER,this.q);g.enableVertexAttribArray(0);g.vertexAttribPointer(0,2,g.FLOAT,false,0,0);
  if(this.film<92){const sw=Math.ceil(W/2),sh=Math.ceil(H/2);g.activeTexture(g.TEXTURE4);if(this.sw!==sw||this.sh!==sh){this.st??=g.createTexture();g.bindTexture(g.TEXTURE_2D,this.st);g.texImage2D(g.TEXTURE_2D,0,g.RGBA8,sw,sh,0,g.RGBA,g.UNSIGNED_BYTE,null);for(const[a,b]of[[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE],[g.TEXTURE_MIN_FILTER,g.LINEAR],[g.TEXTURE_MAG_FILTER,g.LINEAR]])g.texParameteri(g.TEXTURE_2D,a,b);g.bindFramebuffer(g.FRAMEBUFFER,this.fb);g.framebufferTexture2D(g.FRAMEBUFFER,g.COLOR_ATTACHMENT0,g.TEXTURE_2D,this.st,0);this.sw=sw;this.sh=sh}
   g.bindTexture(g.TEXTURE_2D,null);g.bindFramebuffer(g.FRAMEBUFFER,this.fb);g.viewport(0,0,sw,sh);let P=this.S;g.useProgram(P.P);let u=P.U;const A=s[5]*Math.PI/180;g.uniform4f(u.crop,...crop);g.uniform1f(u.t,t+40);for(const[k,q]of[['D',C.D],['X',C.X],['Y',C.Y],['hz',s[0]],['md',s[1]],['tp',s[2]],['cl',s[3]],['gw',s[4]]])g.uniform3f(u[k],...q);g.uniform2f(u.h,...C.h);g.uniform2f(u.g,Math.cos(A),Math.sin(A));g.uniform1f(u.star_g,s[6]);g.uniform1f(u.cov,this.l==='night'?.55:.92);g.drawArrays(g.TRIANGLES,0,3);
   g.bindFramebuffer(g.FRAMEBUFFER,null);g.viewport(0,0,W,H);g.bindTexture(g.TEXTURE_2D,this.st);P=this.K;g.useProgram(P.P);u=P.U;g.uniform1i(u.sky,4);g.uniform4f(u.crop,...crop);g.uniform1f(u.t,t+40);g.uniform1f(u.star,this.l==='night'?1:0);for(const[k,q]of[['D',C.D],['X',C.X],['Y',C.Y]])g.uniform3f(u[k],...q);g.uniform2f(u.h,...C.h);g.drawArrays(g.TRIANGLES,0,3);
   if(this.birds.length&&this.plan>=.93){P=this.W;g.useProgram(P.P);const w=P.U;g.bindBuffer(g.ARRAY_BUFFER,this.b);g.vertexAttribPointer(0,3,g.FLOAT,false,0,0);g.uniform4f(w.crop,...crop);g.uniform2f(w.h,...C.h);for(const[k,q]of[['E',C.E],['D',C.D],['X',C.X],['Y',C.Y]])g.uniform3f(w[k],...q);const c=this.l==='evening'?[.13,.10,.12]:[.17,.17,.18];g.uniform4f(w.col,...c,1);
    for(const b of this.birds){const e=b.o+t*b.w,q=Math.sin(e*2.3+b.k)*.10,R=b.R*(1+q),gl=sm(-.25,.45,Math.sin(t*.55+b.k)),up=mix(.18,Math.sin(t*b.f+b.k)*.85+.12,gl);g.uniform3f(w.at,b.cx+Math.cos(e)*R*1.35,b.cy+Math.sin(e)*R*.55,b.z+Math.sin(e*1.7+b.k)*.7);g.uniform1f(w.yaw,Math.atan2(Math.cos(e)*.55*b.w,-Math.sin(e)*1.35*b.w));g.uniform1f(w.up,up);g.uniform1f(w.bank,.30*Math.sign(b.w));g.uniform1f(w.sz,b.s);g.drawArrays(g.TRIANGLES,0,BIRD.length/3)}
    g.bindBuffer(g.ARRAY_BUFFER,this.q);g.vertexAttribPointer(0,2,g.FLOAT,false,0,0)}}
  g.enable(g.BLEND);g.blendFunc(g.ONE,g.ONE_MINUS_SRC_ALPHA);const P=this.B,u=P.U;g.useProgram(P.P);['big','film','line','leaf','ord'].forEach((n,i)=>{g.activeTexture(g.TEXTURE0+i);g.bindTexture(g.TEXTURE_2D,this.tx[i]);g.uniform1i(u[n],i)});g.uniform4f(u.crop,...crop);g.uniform1f(u.t,t);g.uniform1f(u.hasF,hasF);g.uniform1f(u.wind,(1-hasF)*(this.l==='day'?1:.75)*(this.calm?0:1));g.uniform1f(u.plan,this.plan);g.uniform1f(u.bright,1);g.drawArrays(g.TRIANGLES,0,3);
  if(this.plan<1){const P=this.M,u=P.U;g.useProgram(P.P);g.bindBuffer(g.ARRAY_BUFFER,this.m);g.vertexAttribPointer(0,4,g.FLOAT,false,0,0);g.uniform1i(u.skin,4);g.uniform4f(u.crop,...crop);g.uniform1f(u.plan,this.plan);g.uniform1f(u.t,t);g.uniform1f(u.px,Math.max(1.5,H/crop[1]/900*1.75));g.drawArrays(g.POINTS,0,this.n)}}
 // shows the garden. drawn: the building appears as a drawing first. Resolves when the visitor has walked in
 open({drawn=false,calm=false,from=0}={}){this.calm=calm;this.p=this.want=from;this.film=0;this.fresh=true;this.playing=false;this.go=0;this.acc=0;this.push=0;this.going=0;this.quick=false;this.plan=drawn&&!calm?0:1;this.on=true;this.fast=false;this.last=performance.now();this.t1=this.last;this.box.classList.toggle('ready',this.plan===1&&!from);if(from){this.dir=-1;this.lw=performance.now();this.want=.97}
  return new Promise(done=>{this.done=()=>{if(!this.on)return;this.on=false;this.v.pause();done()};const f=t=>{if(!this.on)return;requestAnimationFrame(f);const dt=Math.min(.05,Math.max(0,(t-this.last)/1000));this.last=t;this.size();
   if(this.plan<1){this.plan=clamp((t-this.t1-150)/5200,0,1);if(this.plan>=.9)this.box.classList.add('ready');if(this.go===1){this.t1-=dt*1600;if(this.plan>=1){this.go=0;this.walk()}}}
   const far=!this.playing&&this.film>0&&this.v.seeking&&Math.abs(this.p*(this.J.n-1)-this.film)>8;if(far){}else if(!this.playing){if((this.p>0||this.want>0)&&t-this.lw>600)this.want=clamp(this.want+this.dir*dt*.24,0,1);const m=.62;this.p=clamp(this.p+clamp((this.want-this.p)*6,-m,m)*dt,0,1);if(this.want>=1&&this.p>.985)this.p=1;if(this.want<=0&&this.p<.004){this.p=0;if(this.plan>=.8)this.box.classList.add('ready')}}
   else{const v=this.v;this.p=clamp(v.currentTime*24/(this.J.n-1),0,1);this.push*=Math.exp(-dt*1.6);const k=this.quick?2.4:clamp(1+this.push,1,2.4);if(Math.abs(v.playbackRate-k)>.06)v.playbackRate=k;if(v.currentTime!==this.ct){this.ct=v.currentTime;this.cs=t}else if(!v.ended&&t-this.cs>5000)return this.done()}
   this.box.classList.toggle('gone',this.p>.035);this.snd.at(this.p);this.draw(t);if(this.p>=.999&&(this.film>=this.J.n-3||t-this.end>900))this.done();if(this.p<.999)this.end=t};requestAnimationFrame(f)})}
 // scrolling down starts the walk and hurries it; a clear scroll up turns round. A touchpad's last small jerk does neither
 scroll(px){if(!this.on||!px)return;if(px*this.acc<0)this.acc=0;this.acc+=px;
  if(this.acc>=24){if(this.plan<1){this.go=1;if(this.plan>.12)this.t1-=px*4;return}this.push=Math.min(1.4,this.push+px*.0016);if(!this.going&&!this.playing)this.walk()}
  else if(this.acc<=-80){if(this.plan<1){this.go=0;return}if(this.quick)return;if(this.playing||this.going){this.going=0;this.playing=false;this.v.pause();this.want=this.p}this.dir=-1;this.lw=performance.now();this.want=clamp(this.want+px*.0006,0,1)}}
 // walks in by itself. quick: on the way to something the visitor asked for
 async walk(quick){if(!this.on)return;this.plan=1;this.go=0;if(quick)this.quick=true;if(this.calm)return this.done();if(this.playing||this.going)return;const my=this.going={},v=this.v,note=this.box.querySelector('.og span');
  if(v.readyState<3){const k=setTimeout(()=>{if(note)note.textContent='One moment, the doors are opening'},350);await Promise.race([new Promise(r=>v.addEventListener('canplay',r,{once:true})),new Promise(r=>setTimeout(r,6000))]);clearTimeout(k);if(note)note.textContent='or scroll'}
  if(this.going!==my||!this.on)return;if(v.readyState<2)return this.done();
  v.currentTime=(this.p*(this.J.n-1)+.5)/24;v.playbackRate=this.quick?2.4:1;this.cs=performance.now();this.ct=-1;this.playing=true;await v.play().catch(()=>{if(this.playing&&this.going===my){this.playing=false;this.dir=1;this.want=1}});if(this.going===my)this.going=0}
}
