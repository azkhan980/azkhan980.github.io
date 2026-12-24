// Clickjacking protection: if this page is loaded inside another site's frame, break out of it.
if(window.top!==window.self){try{window.top.location=window.self.location}catch(e){document.documentElement.style.display='none'}}
//--guard-end
{
const D=document,$=i=>D.getElementById(i),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
D.documentElement.classList.add('js');
// ---- 3D surface: a loss landscape, coloured by height; points roll down to its low places
let tx=0,ty=0;
addEventListener('pointermove',e=>{tx=e.clientX/innerWidth*2-1;ty=e.clientY/innerHeight*2-1});
const HS=`float H(vec2 p,float t){return .95*sin(p.x*.55+t*.22)*cos(p.y*.5-t*.16)+.5*sin(p.x*1.15-p.y*.8+t*.3)+.28*cos(p.x*2.1+p.y*1.7-t*.25)+1.7*exp(-.16*((p.x-3.6)*(p.x-3.6)+(p.y+3.)*(p.y+3.)))-1.3*exp(-.22*((p.x+.6)*(p.x+.6)+(p.y+1.2)*(p.y+1.2)));}`;
const H=(x,y,t)=>.95*Math.sin(x*.55+t*.22)*Math.cos(y*.5-t*.16)+.5*Math.sin(x*1.15-y*.8+t*.3)+.28*Math.cos(x*2.1+y*1.7-t*.25)+1.7*Math.exp(-.16*((x-3.6)**2+(y+3)**2))-1.3*Math.exp(-.22*((x+.6)**2+(y+1.2)**2));
const CAM=`uniform vec4 V;uniform vec2 M;vec4 cam(vec3 p){float a=.38+M.x*.16;float c=cos(a),s=sin(a);p.xz=mat2(c,-s,s,c)*p.xz;p.y-=3.7+V.w*1.6-M.y*.5;p.z-=7.4;float b=-.30-V.w*.22;c=cos(b);s=sin(b);p.yz=mat2(c,-s,s,c)*p.yz;float f=1.55;return vec4(p.x*f/V.y+ -p.z*V.z,p.y*f-p.z*.1,-p.z*1.002-.2,-p.z);}`;
function surface(cv,foot){const gl=cv.getContext('webgl',{antialias:true});if(!gl)return;let mx=0,my=0;
 gl.getExtension('OES_standard_derivatives');
 const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))console.error(gl.getShaderInfoLog(o));return o};
 const pr=(v,f)=>{const p=gl.createProgram();gl.attachShader(p,sh(gl.VERTEX_SHADER,v));gl.attachShader(p,sh(gl.FRAGMENT_SHADER,f));gl.linkProgram(p);return p};
 const S=pr(`precision highp float;attribute vec2 a;varying float h;varying vec2 q;varying float d;varying vec3 n;${CAM}${HS}void main(){float t=V.x;h=H(a,t);float e=.05;n=normalize(vec3(h-H(a+vec2(e,0),t),e,h-H(a+vec2(0,e),t)));q=a;vec4 o=cam(vec3(a.x,h,a.y));d=o.w;gl_Position=o;}`,
 `#extension GL_OES_standard_derivatives:enable
precision highp float;varying float h;varying vec2 q;varying float d;varying vec3 n;
vec3 mg(float t){t=clamp(t,0.,1.);vec3 a=vec3(.027,.039,.09),b=vec3(.20,.13,.55),c=vec3(.12,.36,.90),e=vec3(.13,.74,.95),f=vec3(.80,.96,1.);return t<.28?mix(a,b,t/.28):t<.55?mix(b,c,(t-.28)/.27):t<.8?mix(c,e,(t-.55)/.25):mix(e,f,(t-.8)/.2);}
float ln(float v,float w){float k=abs(fract(v-.5)-.5)/fwidth(v);return 1.-smoothstep(w,w+1.,k);}
void main(){float t=(h+2.1)/4.6;vec3 c=mg(t);float l=clamp(dot(n,normalize(vec3(-.5,.75,.45))),0.,1.);vec3 o=c*(.28+.62*l);float g=max(ln(q.x*2.4,.0),ln(q.y*2.4,.0))*smoothstep(16.,6.,d);o+=c*g*.55;o+=mg(t+.25)*ln(h*5.,.15)*.34;float r=pow(1.-clamp(n.y,0.,1.),2.);o+=vec3(.35,.6,1.)*r*.12;float fog=smoothstep(8.,19.,d);o=mix(o,vec3(.027,.039,.071),fog);gl_FragColor=vec4(o,1.);}`);
 const Q=pr(`precision highp float;attribute vec3 a;attribute float s;varying float k;${CAM}uniform float R;void main(){vec4 o=cam(a);k=s*smoothstep(17.,9.,o.w);gl_Position=o;gl_PointSize=R*s*150./o.w;}`,`precision highp float;varying float k;void main(){float r=length(gl_PointCoord-.5)*2.;float v=smoothstep(.3,.2,r)+.55*pow(max(0.,1.-r),2.2);gl_FragColor=vec4(vec3(.82,.95,1.)*v*k,v*k);}`);
 const nx=230,ny=190,v=[],ix=[];for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++)v.push(-13+26*i/nx,-13+19*j/ny);
 for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const k=j*(nx+1)+i;ix.push(k,k+1,k+nx+1,k+1,k+nx+2,k+nx+1)}
 const vb=gl.createBuffer(),ib=gl.createBuffer(),pb=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,vb);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(v),gl.STATIC_DRAW);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,ib);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(ix),gl.STATIC_DRAW);
 const TR=16,N=54,B=[];const born=b=>{b.x=-7+Math.random()*14;b.y=-9+Math.random()*12;b.l=0;b.m=260+Math.random()*320;b.h=[]};for(let i=0;i<N;i++){const b={};born(b);b.l=Math.random()*b.m|0;B.push(b)}
 const u=(p,n)=>gl.getUniformLocation(p,n);let vis=true,run=0;new IntersectionObserver(e=>{vis=e[0].isIntersecting;if(vis&&!run&&!calm)requestAnimationFrame(fr)}).observe(cv);
 const buf=new Float32Array(N*TR*4);
 const fr=now=>{run=0;const dp=Math.min(devicePixelRatio||1,1.75),w=cv.clientWidth*dp|0,h=cv.clientHeight*dp|0;if(cv.width!=w||cv.height!=h){cv.width=w;cv.height=h}gl.viewport(0,0,w,h);
  mx+=(tx-mx)*.05;my+=(ty-my)*.05;const t=now*.001,sc=foot?-.25:Math.min(1,scrollY/innerHeight),as=w/h,off=!foot&&as>1.1?.2:0;
  gl.clearColor(.027,.039,.071,1);gl.clear(16640);gl.enable(gl.DEPTH_TEST);gl.disable(gl.BLEND);gl.useProgram(S);gl.uniform4f(u(S,'V'),t,as,off,sc);gl.uniform2f(u(S,'M'),mx,my);
  gl.bindBuffer(gl.ARRAY_BUFFER,vb);let a=gl.getAttribLocation(S,'a');gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,2,gl.FLOAT,false,0,0);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,ib);gl.drawElements(gl.TRIANGLES,ix.length,gl.UNSIGNED_SHORT,0);
  let c=0;for(const b of B){const e=.04,gx=(H(b.x+e,b.y,t)-H(b.x-e,b.y,t))/(2*e),gy=(H(b.x,b.y+e,t)-H(b.x,b.y-e,t))/(2*e);b.x-=gx*.013;b.y-=gy*.013;if(!(b.l%3))b.h.unshift([b.x,b.y]),b.h.length>TR&&b.h.pop();if(++b.l>b.m)born(b);const f=Math.min(1,b.l/40,(b.m-b.l)/60);b.h.forEach((p,i)=>{buf.set([p[0],H(p[0],p[1],t)+.07,p[1],Math.max(0,f)*(i?.42*(1-i/TR):1)],c*4);c++})}
  gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE);gl.depthMask(false);gl.useProgram(Q);gl.uniform4f(u(Q,'V'),t,as,off,sc);gl.uniform2f(u(Q,'M'),mx,my);gl.uniform1f(u(Q,'R'),h/850);gl.bindBuffer(gl.ARRAY_BUFFER,pb);gl.bufferData(gl.ARRAY_BUFFER,buf.subarray(0,c*4),gl.DYNAMIC_DRAW);a=gl.getAttribLocation(Q,'a');const s=gl.getAttribLocation(Q,'s');gl.enableVertexAttribArray(a);gl.enableVertexAttribArray(s);gl.vertexAttribPointer(a,3,gl.FLOAT,false,16,0);gl.vertexAttribPointer(s,1,gl.FLOAT,false,16,12);gl.drawArrays(gl.POINTS,0,c);gl.depthMask(true);
  if(vis&&!calm){run=1;requestAnimationFrame(fr)}};
 calm?fr(9000):(run=1,requestAnimationFrame(fr));
}
surface($('gl'),0);surface($('gl2'),1);
// ---- header, photo and card tilt
const hd=$('hd'),onS=()=>hd.classList.toggle('on',scrollY>40);addEventListener('scroll',onS,{passive:true});onS();
if(!calm&&matchMedia('(hover:hover)').matches){
 const pic=$('pic');$('home').addEventListener('pointermove',e=>{const x=e.clientX/innerWidth-.5,y=e.clientY/innerHeight-.5;pic.style.transform=`rotateY(${-6+x*22}deg) rotateX(${2-y*14}deg)`});
 for(const c of D.querySelectorAll('[data-tilt]')){c.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;c.style.setProperty('--x',x*100+'%');c.style.setProperty('--y',y*100+'%');c.style.transform=`rotateY(${(x-.5)*7}deg) rotateX(${(.5-y)*7}deg) translateZ(14px)`});c.addEventListener('pointerleave',()=>c.style.transform='')}
}
// ---- turning ring of research areas
if(!calm){D.body.classList.remove('flat');
 const r=$('ring'),it=[...r.querySelectorAll('.ac')],n=it.length;let a=0,to=0,drag=null,hold=0,seen=true;new IntersectionObserver(e=>seen=e[0].isIntersecting).observe(r);
 const put=()=>{const w=r.clientWidth;if(w<700)return;const R=w<700?330:Math.min(560,w*.47);it.forEach((c,i)=>{const g=i/n*360+a,k=Math.cos(g*Math.PI/180);c.style.transform=`translateZ(${-R}px) rotateY(${g}deg) translateZ(${R}px)`;c.style.opacity=k<-.05?0:Math.min(1,.55+k*1.2);c.style.pointerEvents=k<.3?'none':''})};
 const go=()=>{if(seen){if(!drag&&!hold)to-=.09;a+=(to-a)*.09;put()}requestAnimationFrame(go)};put();go();
 const step=d=>{if(r.clientWidth<700)return r.firstElementChild.scrollBy({left:-d*300,behavior:'smooth'});hold=1;to=Math.round(to/45)*45+d*45;clearTimeout(step.t);step.t=setTimeout(()=>hold=0,6000)};$('pv').onclick=()=>step(1);$('nx').onclick=()=>step(-1);
 r.addEventListener('pointerdown',e=>{if(r.clientWidth<700)return;drag={x:e.clientX,a:to};r.classList.add('dr');r.setPointerCapture(e.pointerId)});r.addEventListener('pointermove',e=>{if(drag)to=drag.a+(e.clientX-drag.x)*.22});const up=()=>{if(drag){drag=null;r.classList.remove('dr');step(0)}};r.addEventListener('pointerup',up);r.addEventListener('pointercancel',up);
 r.addEventListener('pointerenter',()=>hold=1);r.addEventListener('pointerleave',()=>{if(!drag)hold=0});
}
// ---- timeline fills as you scroll past it
const tl=D.querySelector('.tl'),fl=tl.querySelector('.fl');const onT=()=>{const b=tl.getBoundingClientRect();fl.style.transform=`scaleY(${calm?1:Math.max(0,Math.min(1,(innerHeight*.62-b.top)/b.height))})`};addEventListener('scroll',onT,{passive:true});onT();
// ---- certificate rows: repeat each row once so the loop is seamless
if(!calm)for(const w of D.querySelectorAll('.rw'))for(const c of [...w.children]){const k=c.cloneNode(true);k.setAttribute('aria-hidden','true');w.append(k)}
// ---- certificate rows: each moves by itself and can be dragged on its own
if(!calm){const p=D.querySelector('.pl3');let seen=false,last=0;new IntersectionObserver(e=>seen=e[0].isIntersecting).observe(p);
 const R=[...p.querySelectorAll('.rw')].map((e,i)=>{const r={e,d:i%2?-1:1,x:0,s:0,to:0,drag:null,hold:0,v:1,g:1};
  e.addEventListener('pointerenter',v=>{if(v.pointerType==='mouse')r.g=.3});e.addEventListener('pointerleave',()=>r.g=1);
  e.addEventListener('pointerdown',v=>{if(v.button||p.parentNode.classList.contains('all'))return;r.drag={x:v.clientX,t:r.to};e.classList.add('dr');e.setPointerCapture(v.pointerId)});e.addEventListener('pointermove',v=>{if(r.drag)r.to=r.drag.t-(v.clientX-r.drag.x)*1.1});
  const up=()=>{if(!r.drag)return;r.drag=null;e.classList.remove('dr');r.hold=1;clearTimeout(r.k);r.k=setTimeout(()=>r.hold=0,2500)};e.addEventListener('pointerup',up);e.addEventListener('pointercancel',up);return r});
 const go=n=>{const dt=Math.min(60,n-last);last=n;if(seen&&!p.parentNode.classList.contains('all'))for(const r of R){const w=(r.e.scrollWidth+18)/2;r.s+=(r.to-r.s)*(1-Math.pow(.88,dt/16.7));r.v+=(r.g-r.v)*(1-Math.pow(.93,dt/16.7));if(!r.drag&&!r.hold)r.x+=r.d*r.v*w/60000*dt;r.e.style.transform=`translateX(${-(((r.x+r.s)%w+w)%w)}px)`}requestAnimationFrame(go)};requestAnimationFrame(go);
 const b=$('ca'),c=p.parentNode;b.onclick=()=>{const o=c.classList.toggle('all');b.setAttribute('aria-expanded',String(o));b.firstElementChild.textContent=o?'Show less':'Show all 16 certificates';if(o)for(const r of R)r.e.style.transform='';else c.scrollIntoView({block:'start',behavior:'smooth'})}}
// ---- phone menu
const mb=$('mb'),mm=$('mm'),men=o=>{mm.classList.toggle('open',o);mb.setAttribute('aria-expanded',String(o))};mb.onclick=()=>men(!mm.classList.contains('open'));mm.onclick=e=>{if(e.target.closest('a'))men(false)};addEventListener('keydown',e=>{if(e.key==='Escape'&&mm.classList.contains('open')){men(false);mb.focus()}});
$('year').textContent=new Date().getFullYear();
// ---- sections rise in as they arrive
if(!calm){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.remove('off');io.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px'});D.querySelectorAll('.rv').forEach(x=>{if(x.getBoundingClientRect().top>innerHeight){x.classList.add('off');io.observe(x)}})}
}
