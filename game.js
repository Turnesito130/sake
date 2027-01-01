(()=>{"use strict";
const canvas=document.getElementById("game"),gl=canvas.getContext("webgl",{antialias:true,alpha:false});
if(!gl){document.getElementById("toast").textContent="Este navegador no permite WebGL.";document.getElementById("toast").style.opacity=1;return;}
const vs=`attribute vec3 p;attribute vec3 n;uniform mat4 mvp;uniform mat4 model;varying vec3 normal;varying vec3 worldPos;void main(){vec4 w=model*vec4(p,1.);worldPos=w.xyz;vec3 bx=normalize(model[0].xyz);vec3 by=normalize(model[1].xyz);vec3 bz=normalize(model[2].xyz);normal=mat3(bx,by,bz)*n;gl_Position=mvp*vec4(p,1.);}`;
const fs=`precision mediump float;uniform vec3 tint;uniform vec3 lightDir;uniform vec3 lightColor;uniform vec3 cameraPos;varying vec3 normal;varying vec3 worldPos;
float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.0-2.0);return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),mix(hash(i+vec2(0.,1.)),hash(i+vec2(1.,1.)),f.x),f.y);}
void main(){
 vec3 N=normalize(normal),L=normalize(lightDir),V=normalize(cameraPos-worldPos),H=normalize(L+V);
 float ndl=max(dot(N,L),0.0),hemi=.27+.43*max(N.y,0.0);
 float road=1.0-step(.075,distance(tint,vec3(.15,.19,.20)));
 float concrete=1.0-step(.09,distance(tint,vec3(.47,.53,.52)));
 float glass=1.0-step(.09,distance(tint,vec3(.20,.37,.42)));
 float asphaltNoise=noise(worldPos.xz*3.8)*.10+noise(worldPos.xz*17.0)*.035;
 float stoneNoise=noise(worldPos.xz*5.5)*.045+noise(worldPos.xz*22.0)*.018;
 float grain=mix(.985+asphaltNoise,mix(.98+stoneNoise,.99+noise(worldPos.xz*2.0)*.025,concrete),1.0-road);
 float roughness=mix(.22,.82,road+concrete*.55);
 float spec=pow(max(dot(N,H),0.0),mix(72.0,12.0,roughness))*(.035+glass*.42);
 float fresnel=pow(1.0-max(dot(N,V),0.0),4.0)*glass*.22;
 vec3 col=tint*(hemi+ndl*.82*lightColor)*grain+vec3(spec+fresnel);
 float edge=pow(1.0-max(dot(N,V),0.0),3.0)*.055;
 col+=vec3(edge);
 // Contraste tonal suave para evitar que las superficies se laven.
 col=col/(vec3(1.0)+col*.18);
 col=pow(max(col,vec3(0.0)),vec3(.94));
 float fog=smoothstep(52.0,126.0,length(worldPos.xz));
 col=mix(col,vec3(.52,.66,.68),fog*.78);
 gl_FragColor=vec4(col,1.0);
}`;
function shader(type,src){let s=gl.createShader(type);gl.shaderSource(s,src);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));return s}
const prog=gl.createProgram();gl.attachShader(prog,shader(gl.VERTEX_SHADER,vs));gl.attachShader(prog,shader(gl.FRAGMENT_SHADER,fs));gl.linkProgram(prog);if(!gl.getProgramParameter(prog,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(prog));gl.useProgram(prog);
const loc={p:gl.getAttribLocation(prog,"p"),n:gl.getAttribLocation(prog,"n"),mvp:gl.getUniformLocation(prog,"mvp"),model:gl.getUniformLocation(prog,"model"),tint:gl.getUniformLocation(prog,"tint"),light:gl.getUniformLocation(prog,"lightDir"),lightColor:gl.getUniformLocation(prog,"lightColor"),camera:gl.getUniformLocation(prog,"cameraPos")};
function mesh(data){let b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(data),gl.STATIC_DRAW);return {b,count:data.length/6}}
function cube(){let faces=[[[0,0,1],[-.5,-.5,.5],[.5,-.5,.5],[.5,.5,.5],[-.5,.5,.5]],[[0,0,-1],[.5,-.5,-.5],[-.5,-.5,-.5],[-.5,.5,-.5],[.5,.5,-.5]],[[1,0,0],[.5,-.5,.5],[.5,-.5,-.5],[.5,.5,-.5],[.5,.5,.5]],[[-1,0,0],[-.5,-.5,-.5],[-.5,-.5,.5],[-.5,.5,.5],[-.5,.5,-.5]],[[0,1,0],[-.5,.5,.5],[.5,.5,.5],[.5,.5,-.5],[-.5,.5,-.5]],[[0,-1,0],[-.5,-.5,-.5],[.5,-.5,-.5],[.5,-.5,.5],[-.5,-.5,.5]]];let a=[];for(let f of faces){let v=[f[1],f[2],f[3],f[1],f[3],f[4]];for(let q of v)a.push(...q,...f[0]);}return mesh(a)}
function sphere(){let a=[],lat=10,lon=14;for(let y=0;y<lat;y++){let t1=y*Math.PI/lat,t2=(y+1)*Math.PI/lat;for(let x=0;x<lon;x++){let p1=x*2*Math.PI/lon,p2=(x+1)*2*Math.PI/lon;let v=[[Math.sin(t1)*Math.cos(p1),Math.cos(t1),Math.sin(t1)*Math.sin(p1)],[Math.sin(t2)*Math.cos(p1),Math.cos(t2),Math.sin(t2)*Math.sin(p1)],[Math.sin(t2)*Math.cos(p2),Math.cos(t2),Math.sin(t2)*Math.sin(p2)],[Math.sin(t1)*Math.cos(p2),Math.cos(t1),Math.sin(t1)*Math.sin(p2)]];for(let q of [v[0],v[1],v[2],v[0],v[2],v[3]])a.push(...q,...q)}}return mesh(a)}
const C=cube(),S=sphere();
function cylinderY(segments=16){let a=[];for(let i=0;i<segments;i++){let p=i/segments*Math.PI*2,q=(i+1)/segments*Math.PI*2;let n0=[Math.cos(p),0,Math.sin(p)],n1=[Math.cos(q),0,Math.sin(q)];let v0=[n0[0],-1,n0[2]],v1=[n1[0],-1,n1[2]],v2=[n1[0],1,n1[2]],v3=[n0[0],1,n0[2]];for(let [v,n] of [[v0,n0],[v1,n1],[v2,n1],[v0,n0],[v2,n1],[v3,n0]])a.push(...v,...n)}return mesh(a)}
const railTube=cylinderY(20);
function skateboardDeck(){const a=[],o=[[-.12,-.49],[.12,-.49],[.16,-.36],[.16,.36],[.12,.49],[-.12,.49],[-.16,.36],[-.16,-.36]],push=(p,n)=>a.push(p[0],p[1],p[2],n[0],n[1],n[2]),c=[0,.035,0];for(let k=0;k<o.length;k++){const p=o[k],q=o[(k+1)%o.length];push(c,[0,1,0]);push([p[0],.035,p[1]],[0,1,0]);push([q[0],.035,q[1]],[0,1,0]);push([p[0],-.035,p[1]],[0,-1,0]);push(c,[0,-1,0]);push([q[0],-.035,q[1]],[0,-1,0]);const dx=q[0]-p[0],dz=q[1]-p[1],l=Math.hypot(dx,dz)||1,n=[dz/l,0,-dx/l];push([p[0],-.035,p[1]],n);push([q[0],-.035,q[1]],n);push([q[0],.035,q[1]],n);push([p[0],-.035,p[1]],n);push([q[0],.035,q[1]],n);push([p[0],.035,p[1]],n);}return mesh(a)}const deckMesh=skateboardDeck();
function matMul(a,b){let o=new Float32Array(16);for(let r=0;r<4;r++)for(let c=0;c<4;c++)o[c*4+r]=a[r]*b[c*4]+a[4+r]*b[c*4+1]+a[8+r]*b[c*4+2]+a[12+r]*b[c*4+3];return o}
function model(x,y,z,sx,sy,sz,ry=0,rx=0){let c=Math.cos(ry),s=Math.sin(ry),cr=Math.cos(rx),sr=Math.sin(rx);return new Float32Array([c*sx,0,-s*sx,0,s*sr*sy,cr*sy,c*sr*sy,0,s*cr*sz,-sr*sz,c*cr*sz,0,x,y,z,1])}
function perspective(f,a,n,f2){let t=1/Math.tan(f/2);return new Float32Array([t/a,0,0,0,0,t,0,0,0,0,(f2+n)/(n-f2),-1,0,0,2*f2*n/(n-f2),0])}
function look(eye,at){let z=norm(sub(eye,at)),x=norm(cross([0,1,0],z)),y=cross(z,x);return new Float32Array([x[0],y[0],z[0],0,x[1],y[1],z[1],0,x[2],y[2],z[2],0,-dot(x,eye),-dot(y,eye),-dot(z,eye),1])}
const add=(a,b)=>a.map((v,i)=>v+b[i]),sub=(a,b)=>a.map((v,i)=>v-b[i]),mul=(a,k)=>a.map(v=>v*k),dot=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],norm=a=>mul(a,1/(Math.hypot(...a)||1));
function draw(m,color,kind=C){gl.bindBuffer(gl.ARRAY_BUFFER,kind.b);gl.enableVertexAttribArray(loc.p);gl.vertexAttribPointer(loc.p,3,gl.FLOAT,false,24,0);gl.enableVertexAttribArray(loc.n);gl.vertexAttribPointer(loc.n,3,gl.FLOAT,false,24,12);let vp=matMul(proj,view);gl.uniformMatrix4fv(loc.model,false,m);gl.uniformMatrix4fv(loc.mvp,false,matMul(vp,m));gl.uniform3fv(loc.tint,color);gl.uniform3fv(loc.camera,cameraPos);gl.drawArrays(gl.TRIANGLES,0,kind.count)}
let proj,view,keys={},mouseDown=false,lastX=0,yaw=0,pitch=.2,paused=false,started=false,cameraPos=[0,4,15],renderScale=1.25;
const qualityModes={performance:.85,balanced:1.25,high:1.7};
function setQuality(mode){if(!qualityModes[mode])return;renderScale=qualityModes[mode];resize();const el=document.getElementById("qualityLabel");if(el)el.textContent=mode==="performance"?"RENDIMIENTO":mode==="high"?"ALTO":"EQUILIBRADO";}
const player={x:0,z:8,y:0,vx:0,vz:0,vy:0,rot:0,onGround:true,board:true,score:0,combo:0,trick:0,trickT:0,pendingTrick:0,manual:0,manualTime:0,balance:0,grind:null,grindTime:0};
let grindPressed=false;
const board={x:0,z:8,y:.18,rot:0,tilt:0,vx:0,vz:0};
const colors={ground:[.23,.31,.29],road:[.15,.19,.2],concrete:[.47,.53,.52],dark:[.09,.13,.15],lime:[.68,.92,.35],blue:[.16,.43,.54],brick:[.38,.29,.25],glass:[.2,.37,.42],skin:[.77,.57,.4],shirt:[.78,.87,.82],pants:[.13,.19,.23],wheel:[.035,.04,.04],white:[.78,.81,.76],metal:[.22,.27,.28],wood:[.39,.25,.15],leaf:[.16,.31,.2],accent:[.88,.48,.22],shoe:[.12,.15,.17]};
const objects=[];
function box(x,y,z,sx,sy,sz,col,ry=0,rx=0){objects.push({m:model(x,y,z,sx,sy,sz,ry,rx),c:col})}
function ellipsoid(x,y,z,sx,sy,sz,col){objects.push({m:model(x,y,z,sx,sy,sz),c:col,k:S})}

function curvedRamp(width,radius,baseZ,segments=32){
 const data=[];
 for(let i=0;i<segments;i++){
  const a=i/segments*Math.PI/2,b=(i+1)/segments*Math.PI/2;
  const point=(x,t)=>[x,radius*(1-Math.cos(t)),baseZ-radius*Math.sin(t)];
  const normal=t=>[0,Math.cos(t),Math.sin(t)];
  const p00=point(-width/2,a),p10=point(width/2,a),p11=point(width/2,b),p01=point(-width/2,b);
  const n0=normal(a),n1=normal(b);
  for(const [p,n] of [[p00,n0],[p10,n0],[p11,n1],[p00,n0],[p11,n1],[p01,n1]])data.push(...p,...n);
 }
 return mesh(data);
}
// Transición curva de quarter-pipe: malla suave en lugar de una caja inclinada.
const quarter=curvedRamp(10,4,38,36);
objects.push({m:model(0,0,0,1,1,1),c:[.43,.49,.48],k:quarter});
box(-5.18,1.9,36, .28,3.8,4.2,colors.concrete);
box(5.18,1.9,36, .28,3.8,4.2,colors.concrete);
box(0,4.02,34,10.15,.12,.16,colors.metal);
for(let x of [-4.6,-3.1,-1.6,0,1.6,3.1,4.6])box(x,.035,38.2,.035,.025,.5,colors.white);
box(0,-.25,0,130,.5,130,colors.ground);box(0,-.03,0,12,.08,120,colors.road);
for(let i=-5;i<=5;i++){box(-6,.015,i*10,.12,.02,3,[.75,.78,.67]);box(6,.015,i*10,.12,.02,3,[.75,.78,.67])}
for(let i=0;i<18;i++){let x=(i%6-3)*13-10,z=Math.floor(i/6)*-24-24,h=8+(i*7%13);box(x,h/2,z,8,h,9,i%3===0?colors.glass:i%3===1?colors.brick:colors.blue,(i%2)*.08);box(x,h+.12,z,8.2,.25,9,[.11,.16,.18])}

// Fachadas urbanas: huecos visuales, marcos, dinteles, escaparates y cornisas.
for(let i=0;i<18;i++){
 const x=(i%6-3)*13-10,z=Math.floor(i/6)*-24-24,h=8+(i*7%13),front=z-4.58;
 const floors=Math.min(3,Math.floor((h-1.5)/3));
 // Zócalo y cornisa frontal.
 box(x,.34,front-.08,7.85,.68,.22,i%2?colors.dark:colors.concrete);
 box(x,h-.12,front-.12,8.18,.24,.34,colors.white);
 for(let floor=0;floor<floors;floor++){
  const wy=1.9+floor*2.65;
  for(let col=-1;col<=1;col++){
   const wx=x+col*2.35;
   box(wx,wy,front-.15,1.62,1.72,.18,colors.dark);
   box(wx,wy,front-.255,1.38,1.46,.055,colors.glass);
   box(wx,wy,front-.3,.075,1.5,.07,colors.white);
   box(wx,wy,front-.3,1.48,.075,.07,colors.white);
   box(wx,wy-.88,front-.31,1.78,.13,.32,colors.concrete);
   box(wx,wy+.89,front-.3,1.78,.12,.28,colors.dark);
   box(wx,wy,front-.34,.055,1.4,.035,colors.metal);
  }
 }
 // Planta baja con entrada y marquesina en algunos locales.
 box(x-2.45,1.12,front-.18,1.35,2.15,.22,colors.dark);
 box(x-2.45,1.12,front-.315,1.08,1.87,.05,colors.glass);
 box(x-2.45,1.12,front-.36,.07,1.86,.04,colors.metal);
 box(x+1.05,1.18,front-.18,2.05,2.25,.2,colors.dark);
 box(x+1.05,1.18,front-.31,1.78,1.96,.05,i%2?colors.blue:colors.glass);
 if(i%3===0){
  box(x+.65,2.48,front-.55,4.2,.16,1.05,colors.accent);
  box(x+.65,2.37,front-.98,4.2,.12,.12,colors.white);
 }
 // Bandas verticales y bajantes para dar escala a la fachada.
 for(let side of [-1,1])box(x+side*3.92,h*.48,front-.08,.12,h*.94,.22,colors.dark);
}
for(let x of [-18,18])for(let z of [-14,0,14]){box(x,1.6,z,8,3.2,8,colors.concrete);box(x,3.3,z,8.2,.2,8.2,colors.dark)}

// Detalle urbano procedural: fachadas, ventanas, aceras, farolas, árboles y mobiliario.
for(let row=0;row<3;row++)for(let col=0;col<4;col++){
 const x=-49+col*13+(row%2)*2,z=-42-row*15;
 box(x,1.2,z,7.5,2.4,.18,colors.dark);
 for(let wx=-2;wx<=2;wx+=2)for(let wy=0;wy<2;wy++)box(x+wx,1.0+wy*.82,z-.12,1.05,.62,.08,(wx+wy)%2?colors.glass:colors.blue);
 box(x,2.55,z-.15,7.7,.16,.3,colors.white);
}
for(let side of [-1,1])for(let i=0;i<8;i++){
 const x=side*10.5,z=-48+i*13;
 box(x,.08,z,3,.16,10,colors.concrete);
 box(x,.18,z+4.6,3,.12,.35,colors.white);
 // Farola con brazo y luminaria.
 box(side*9.5,2.8,z, .12,5.6,.12,colors.metal);
 box(side*9,5.55,z,.9,.12,.12,colors.metal);
 box(side*8.55,5.48,z,.42,.18,.42,colors.white);
 // Árboles con tronco y copa geométrica.
 box(side*14,1.15,z, .35,2.3,.35,colors.wood);
 ellipsoid(side*14,2.8,z,1.15,1.35,1.15,colors.leaf);
 ellipsoid(side*13.55,3.35,z+.18,.78,.9,.82,[.19,.36,.23]);
 ellipsoid(side*14.35,3.22,z-.2,.72,.82,.76,[.2,.38,.24]);
}
for(let i=0;i<12;i++){
 const x=-5.5+(i%4)*3.7,z=18+Math.floor(i/4)*3.2;
 box(x,.42,z,2.6,.12,.62,colors.wood);
 box(x,.72,z-.22,2.6,.55,.12,colors.wood);
 for(let leg of [-1,1])box(x+leg*1.05,.2,z,.12,.42,.12,colors.metal);
}
for(let i=0;i<14;i++){
 const z=-28+i*4.2;
 box(-.9,.012,z,.12,.025,1.9,colors.white);
 box(.9,.012,z,.12,.025,1.9,colors.white);
}

// Espacio público: paso de peatones, paradas, jardineras y mobiliario urbano.
for(let stripe=-4;stripe<=4;stripe++)box(stripe*1.12,.025,-18,.62,.035,3.1,colors.white);
for(let side of [-1,1]){
 const sx=side*12.2;
 // Jardineras bajas con vegetación.
 for(let z of [-8,8,24]){
  box(sx,.28,z,3.2,.56,2.4,colors.concrete);
  box(sx,.59,z,2.85,.12,2.05,colors.wood);
  box(sx,.92,z,1.05,.72,.92,colors.leaf);
  ellipsoid(sx-.35,1.2,z+.12,.62,.58,.58,[.2,.39,.24]);
  ellipsoid(sx+.4,1.16,z-.18,.58,.52,.56,[.18,.34,.21]);
 }
 // Señales de calle sobre postes metálicos.
 box(side*7.2,2.15,-20,.09,4.3,.09,colors.metal);
 box(side*7.2,3.75,-20,.9,.72,.12,colors.blue);
 box(side*7.2,3.75,-20.09,.72,.52,.035,colors.white);
}
// Marquesina sencilla de parada: techo, panel trasero y banco.
box(-15,2.35,-31,5.4,.18,2.1,colors.dark);
box(-17.55,1.35,-30.05,.12,2.1,.12,colors.metal);
box(-12.45,1.35,-30.05,.12,2.1,.12,colors.metal);
box(-15,1.45,-31.92,5.1,1.9,.09,colors.glass);
box(-15,.62,-29.85,3.3,.14,.62,colors.wood);
for(let x of [-16.3,-13.7])box(x,.32,-29.85,.1,.6,.1,colors.metal);
// Bancos adicionales y bolardos para dar escala a las aceras.
for(let z of [-22,2,26]){
 box(9.8,.48,z,2.4,.14,.62,colors.wood);
 for(let x of [8.85,10.75])box(x,.24,z,.12,.48,.12,colors.metal);
 for(let x of [-8.8,-7.6,7.6,8.8])ellipsoid(x,.42,z+1.5,.16,.42,.16,colors.metal);
}
// Distrito urbano adicional: manzanas laterales, escaparates, balcones y arbolado.
for(let side of [-1,1]){for(let row=0;row<3;row++){const x=side*(23+(row%2)*2),z=-4+row*25,h=12+(row*7+(side>0?3:0))%10,w=10+(row%2)*2,face=side*(23+(row%2)*2-w/2-.08);box(x,h/2,z,w,h,13,row%3===0?[.34,.40,.42]:row%3===1?[.43,.37,.31]:[.30,.39,.42]);box(face,1.35,z,.16,2.7,10,colors.dark);for(let win=-1;win<=1;win++){const wz=z+win*3.1;box(face-side*.1,1.45,wz,.07,1.85,2.25,colors.glass);box(face-side*.15,1.45,wz,.045,1.98,.075,colors.metal);box(face-side*.15,1.45,wz,.045,.075,2.3,colors.metal);if(row>0)for(let floor=0;floor<Math.floor((h-3)/3.2);floor++){const wy=3.5+floor*3;box(face-side*.12,wy,wz,.065,1.45,1.75,colors.glass);box(face-side*.2,wy-.8,wz,.18,.12,2,colors.concrete);}}box(x,h+.12,z,w+.35,.24,13.3,colors.dark);if(row!==0)for(let win of [-1,1]){const wz=z+win*3.1;box(face-side*.35,4,wz,.42,.09,2,colors.metal);box(face-side*.55,4.22,wz,.07,.42,2,colors.metal);}box(side*15.1,.12,z,3.2,.24,15,colors.concrete);box(side*15.1,.27,z,2.7,.12,14.4,colors.white);}for(let row=0;row<5;row++){const z=-8+row*14,x=side*12.7;box(x,.08,z,1.25,.16,1.25,colors.concrete);box(x,.2,z,.22,.24,.22,colors.wood);ellipsoid(x,.85,z,.72,.82,.72,colors.leaf);ellipsoid(x-.35,1.05,z+.12,.48,.55,.5,[.20,.38,.23]);box(side*10.4,3.1,z,.12,6.2,.12,colors.metal);box(side*9.65,6.1,z,.95,.1,.12,colors.metal);box(side*9.2,6,z,.42,.18,.34,[.91,.84,.62]);}}
for(let z=-20;z<65;z+=8){box(-5.65,.018,z,.055,.025,3.2,[.83,.82,.69]);box(5.65,.018,z,.055,.025,3.2,[.83,.82,.69]);}

// Skatepark obstacles: banks, quarter pipes, ledges and rails
box(-7,.65,1,7,1.3,2,colors.concrete,0,-.24);box(8,.55,-4,6,1.1,2,colors.concrete,0,.2);
box(0,.35,-9,5,.7,1.2,colors.concrete);box(0,.75,-9,5.1,.12,1.3,colors.lime);
box(-3,.5,7,4,1,1.2,colors.concrete);box(-3,1.04,7,4.1,.08,1.3,colors.lime);
for(let x of [-8,8]){box(x,.65,-1,.16,1.3,.16,colors.dark);box(x,.65,2,.16,1.3,.16,colors.dark);objects.push({m:model(x,.65,.5,.075,1.6,.075,0,Math.PI/2),c:colors.metal,k:railTube})}
for(let i=0;i<24;i++){let x=-34+(i%8)*10,z=30+Math.floor(i/8)*10;box(x,1.5,z,6,3,6,colors.brick);box(x,3.1,z,6.3,.2,6.3,colors.dark)}
// Colisiones físicas sencillas: cajas sólidas del skatepark (coordenadas del mundo).
const solids=[
{x:0,z:-9,hx:2.5,hz:.6,height:.82},
{x:-3,z:7,hx:2,hz:.6,height:1.16},
{x:-8,z:-1,hx:.18,hz:.18,height:1.3},
{x:-8,z:2,hx:.18,hz:.18,height:1.3},
{x:8,z:-1,hx:.18,hz:.18,height:1.3},
{x:8,z:2,hx:.18,hz:.18,height:1.3}
];
// Altura aproximada de la superficie superior de las dos rampas inclinadas.
// La pendiente coincide con la rotación X usada al dibujar cada banco.
const rideableRamps=[{x:-7,z:1,hx:3.5,hz:1,center:1.3,rx:-.24},{x:8,z:-4,hx:3,hz:1,center:1.1,rx:.2},{x:0,z:36,hx:5,hz:2,curve:true}];
function rampAt(){return rideableRamps.find(r=>Math.abs(player.x-r.x)<=r.hx&&Math.abs(player.z-r.z)<=r.hz)||null}
function groundHeight(){
 let h=0;
 const r=rampAt();if(r){const surface=r.curve?4-Math.sqrt(Math.max(0,16-Math.pow(38-player.z,2))):r.center-Math.tan(r.rx)*(player.z-r.z);h=Math.max(h,surface)}
 return h;
}
const grindRails=[{x:-8,z1:-1,z2:2},{x:8,z1:-1,z2:2}];
function tryStartGrind(){
 if(!player.board||player.onGround||player.grind)return false;
 for(const rail of grindRails){
  if(Math.abs(player.x-rail.x)<.72&&player.z>rail.z1-.15&&player.z<rail.z2+.15&&player.y>.32&&player.y<1.35&&Math.hypot(player.vx,player.vz)>2){
   player.grind=rail;player.grindTime=0;player.x=rail.x;player.y=.55;player.vy=0;player.onGround=false;player.vx=0;player.vz=Math.abs(player.vz)<2?(player.rot>=0?3:-3):player.vz;player.balance=0;player.manual=0;toast("GRIND · 50-50");return true;
  }
 }
 return false;
}
function resolveSolids(){
 const radius=player.board?.38:.28;
 for(const o of solids){
  if(player.y>o.height+.15)continue;
  const px=Math.max(o.x-o.hx,Math.min(player.x,o.x+o.hx));
  const pz=Math.max(o.z-o.hz,Math.min(player.z,o.z+o.hz));
  let dx=player.x-px,dz=player.z-pz,d2=dx*dx+dz*dz;
  if(d2<radius*radius){
   if(d2<1e-8){
    const ox=o.hx+radius-Math.abs(player.x-o.x),oz=o.hz+radius-Math.abs(player.z-o.z);
    if(ox<oz)player.x=o.x+(player.x<o.x?-1:1)*(o.hx+radius);
    else player.z=o.z+(player.z<o.z?-1:1)*(o.hz+radius);
   }else{
    const d=Math.sqrt(d2),push=(radius-d)/d;
    player.x+=dx*push;player.z+=dz*push;
   }
   if(Math.abs(player.vx)>Math.abs(player.vz))player.vx=0;else player.vz=0;
  }
 }
}
function drawBoard(x,y,z,rot,tilt=0){draw(model(x,y-.052,z,.34,.045,1.02,rot,tilt),[.055,.065,.067],deckMesh);draw(model(x,y,z,.34,.07,1.02,rot,tilt),[.13,.16,.17],deckMesh);draw(model(x,y+.045,z,.31,.012,.96,rot,tilt),[.72,.38,.16],deckMesh);draw(model(x,y+.054,z,.255,.008,.78,rot,tilt),[.17,.20,.19],deckMesh);draw(model(x,y+.061,z,.035,.006,.56,rot,tilt),colors.lime,deckMesh);for(let end of [-1,1]){const tx=x-Math.sin(rot)*end*.34,tz=z+Math.cos(rot)*end*.34;draw(model(tx,y-.105,tz,.29,.045,.075,rot),colors.metal);for(let side of [-1,1]){const wx=tx+Math.cos(rot)*side*.205,wz=tz-Math.sin(rot)*side*.205;draw(model(wx,y-.17,wz,.105,.105,.105,rot),colors.wheel,S);draw(model(wx,y-.17,wz,.045,.045,.045,rot),colors.white,S);draw(model(wx,y-.17,wz,.018,.048,.048,rot),colors.accent,S);}}}
function drawSkater(){
 const x=player.x,y=player.y,z=player.z,r=player.rot;
 const speed=Math.hypot(player.vx,player.vz),moving=player.board?Math.min(1,speed/7):.25;
 const phase=performance.now()*.009*(1+moving*2),stride=Math.sin(phase)*moving;
 const airborne=!player.onGround&&!player.grind;
 const crouch=player.grind?.28:player.manual?.3:airborne?-.12:.035;
 const limb=(px,py,pz,sx,sy,sz,color,rx=0,ry=r)=>draw(model(px,py,pz,sx,sy,sz,ry,rx),color,S);
 const sidePoint=(side,forward,up)=>[x+Math.sin(r)*side+Math.sin(r+Math.PI/2)*forward,y+up,z+Math.cos(r)*side+Math.cos(r+Math.PI/2)*forward];
 // Silueta de la cabeza y casco: volúmenes suaves, no cubos.
 limb(x,y+1.67+crouch,z,.235,.285,.225,colors.skin);
 limb(x,y+1.84+crouch,z-.015,.265,.145,.255,colors.dark);
 limb(x,y+1.91+crouch,z-.005,.24,.105,.23,colors.accent);
 limb(x,y+1.70+crouch,z+.19,.075,.065,.055,colors.skin);
 // Cuello, torso y cadera con volúmenes anatómicos redondeados.
 limb(x,y+1.35+crouch,z,.16,.19,.16,colors.skin);
 limb(x,y+1.05+crouch,z,.355,.49,.245,colors.shirt,-.08);
 limb(x,y+.76+crouch,z,.31,.19,.22,colors.pants);
 // Costuras/zonas de color de la sudadera para romper la superficie plana.
 limb(x,y+1.13+crouch,z+.205,.205,.055,.018,[.91,.94,.88],-.08);
 for(let side of [-1,1]){
  const swing=player.board?stride*side*.2:stride*side*.48;
  const kneeBend=airborne?.42:player.grind?.48:player.manual?.28:.12+Math.max(0,swing)*.22;
  const hip=sidePoint(side*.19,0,.72+crouch*.2);
  const knee=sidePoint(side*.205+swing*.12,0,.43+crouch*.15);
  const ankle=sidePoint(side*.22+swing*.22,0,.16);
  // Muslo y pantorrilla independientes para una pose de skate más legible.
  const upperX=hip[0],upperZ=hip[2],upperY=(hip[1]+knee[1])*.5;
  limb(upperX,upperY,upperZ,.155,.29,.16,colors.pants,kneeBend*.38);
  limb(knee[0],knee[1],knee[2],.105,.115,.115,colors.pants);
  limb(knee[0],(knee[1]+ankle[1])*.5,knee[2],.115,.245,.12,colors.pants,-kneeBend*.48);
  limb(ankle[0],ankle[1],ankle[2]+.055,.19,.105,.29,colors.shoe,-.04);
  limb(ankle[0],ankle[1]+.045,ankle[2]+.12,.15,.035,.16,colors.white,-.04);
  // Brazos separados en hombro, brazo, antebrazo y mano.
  const armSwing=-stride*side*.42+(airborne?side*.25:0)+(player.grind?side*.42:0);
  const shoulder=sidePoint(side*.39,0,1.42+crouch*.45);
  const elbow=sidePoint(side*(.54+armSwing*.12),armSwing*.12,1.14+crouch*.28);
  const wrist=sidePoint(side*(.64+armSwing*.2),armSwing*.2,.91+crouch*.18);
  limb(shoulder[0],shoulder[1],shoulder[2],.16,.17,.16,colors.shirt);
  limb((shoulder[0]+elbow[0])*.5,(shoulder[1]+elbow[1])*.5,(shoulder[2]+elbow[2])*.5,.115,.245,.12,colors.shirt,armSwing*.55);
  limb(elbow[0],elbow[1],elbow[2],.105,.105,.105,colors.skin);
  limb((elbow[0]+wrist[0])*.5,(elbow[1]+wrist[1])*.5,(elbow[2]+wrist[2])*.5,.085,.23,.09,colors.skin,armSwing*.7);
  limb(wrist[0],wrist[1]-.12,wrist[2],.09,.105,.085,colors.skin);
 }
}
function world(){
 for(let o of objects)draw(o.m,o.c,o.k||C);
 // Sombras de contacto sencillas para anclar visualmente tabla y skater al suelo.
 draw(model(board.x,.014,board.z,.78,.012,.43,board.rot),[.055,.065,.067],S);
 draw(model(player.x,.016,player.z,.62,.013,.38,player.rot),[.065,.073,.073],S);
 drawBoard(board.x,board.y,board.z,board.rot,board.tilt);
 drawSkater();
}
function resize(){let d=Math.min(devicePixelRatio||1,1.5)*renderScale;canvas.width=Math.max(1,Math.floor(innerWidth*d));canvas.height=Math.max(1,Math.floor(innerHeight*d));gl.viewport(0,0,canvas.width,canvas.height);proj=perspective(1.05,canvas.width/canvas.height,.1,180)}addEventListener("resize",resize);resize();
const qualitySelect=document.getElementById("quality");if(qualitySelect){qualitySelect.addEventListener("change",()=>setQuality(qualitySelect.value));setQuality(qualitySelect.value);}
function toast(t){let el=document.getElementById("toast");el.textContent=t;el.style.opacity=1;clearTimeout(toast.timer);toast.timer=setTimeout(()=>el.style.opacity=0,1300)}

// Motor de audio procedural: no necesita archivos ni conexión a Internet.
const audioState={ctx:null,master:null,ambience:null,wind:null,roll:null,rollGain:null,rollFilter:null,enabled:true,lastBird:0,lastSpeed:0,wasGrounded:true,wasGrinding:false};
function audioInit(){
 if(!audioState.enabled)return;
 const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;
 if(!audioState.ctx){
  const c=audioState.ctx=new AC(),master=audioState.master=c.createGain();master.gain.value=.72;master.connect(c.destination);
  const buffer=c.createBuffer(1,c.sampleRate*2,c.sampleRate),data=buffer.getChannelData(0);
  for(let i=0;i<data.length;i++)data[i]=Math.random()*2-1;
  audioState.noise=buffer;
  const wind=c.createBufferSource();wind.buffer=buffer;wind.loop=true;
  const windFilter=c.createBiquadFilter();windFilter.type="lowpass";windFilter.frequency.value=360;
  const windGain=c.createGain();windGain.gain.value=0;
  wind.connect(windFilter);windFilter.connect(windGain);windGain.connect(master);wind.start();
  audioState.wind=windGain;
  const roll=c.createBufferSource();roll.buffer=buffer;roll.loop=true;
  const rollFilter=c.createBiquadFilter();rollFilter.type="lowpass";rollFilter.frequency.value=420;
  const rollGain=c.createGain();rollGain.gain.value=0;
  roll.connect(rollFilter);rollFilter.connect(rollGain);rollGain.connect(master);roll.start();
  audioState.roll=roll;audioState.rollGain=rollGain;audioState.rollFilter=rollFilter;
 }
 if(audioState.ctx.state==="suspended")audioState.ctx.resume();
}
function sound(type){
 if(!audioState.enabled)return;audioInit();const c=audioState.ctx;if(!c)return;
 const now=c.currentTime, out=c.createGain();out.gain.setValueAtTime(.0001,now);out.gain.exponentialRampToValueAtTime(.22,now+.012);out.gain.exponentialRampToValueAtTime(.0001,now+.42);out.connect(audioState.master);
 const osc=(freq,end,typeName="sine",vol=1)=>{const o=c.createOscillator(),g=c.createGain();o.type=typeName;o.frequency.setValueAtTime(freq,now);o.frequency.exponentialRampToValueAtTime(Math.max(30,end),now+.22);g.gain.value=vol;o.connect(g);g.connect(out);o.start(now);o.stop(now+.44)};
 if(type==="push"){osc(115,65,"triangle",.8);osc(680,150,"sine",.16)}
 else if(type==="pop"){osc(155,48,"triangle",1.4);osc(920,180,"sine",.28)}
 else if(type==="land"){osc(92,42,"triangle",1.2);osc(210,90,"sine",.38)}
 else if(type==="trick"){osc(720,320,"triangle",.48);osc(1080,620,"sine",.2)}
 else if(type==="grind"){const src=c.createBufferSource();src.buffer=audioState.noise;const fl=c.createBiquadFilter();fl.type="bandpass";fl.frequency.value=1500;const g=c.createGain();g.gain.value=.32;src.connect(fl);fl.connect(g);g.connect(out);src.start(now);src.stop(now+.32)}
 else if(type==="fall"){osc(120,35,"sawtooth",.8);osc(65,32,"triangle",.9)}
 else if(type==="pickup"){osc(420,760,"sine",.45);osc(620,980,"sine",.25)}
 else if(type==="pause"){osc(520,360,"sine",.3)}
 else if(type==="manual"){osc(360,620,"triangle",.32)}
 else if(type==="bird"){osc(1900,2600,"sine",.13);osc(2500,1800,"sine",.1)}
 else if(type==="ui"){osc(560,740,"sine",.25)}
}
function soundTick(speed,grounded,grinding){
 if(!audioState.enabled||!audioState.ctx)return;const c=audioState.ctx,t=c.currentTime;
 const moving=grounded&&!grinding?Math.min(1,Math.max(0,(speed-1.1)/10)):0;
 audioState.rollGain.gain.setTargetAtTime(moving*.20,t,.12);
 audioState.rollFilter.frequency.setTargetAtTime(260+Math.min(speed,18)*105,t,.12);
 audioState.wind.gain.setTargetAtTime(Math.min(.075,speed*.0035),t,.3);
 if(grinding&&!audioState.wasGrinding)sound("grind");
 if(!grounded&&audioState.wasGrounded)sound("pop");
 if(grounded&&!audioState.wasGrounded)sound("land");
 if(t>audioState.lastBird+11+Math.random()*10){sound("bird");audioState.lastBird=t}
 audioState.wasGrounded=grounded;audioState.wasGrinding=grinding;audioState.lastSpeed=speed;
}
function toggleSound(){
 audioState.enabled=!audioState.enabled;
 const b=document.getElementById("soundToggle");if(b)b.textContent=audioState.enabled?"SONIDO: ON":"SONIDO: OFF";
 if(audioState.enabled){audioInit();sound("ui")}else if(audioState.ctx){audioState.master.gain.setTargetAtTime(0,audioState.ctx.currentTime,.04)}
 if(audioState.enabled&&audioState.master)audioState.master.gain.setTargetAtTime(.72,audioState.ctx.currentTime,.05);
}
const soundButton=document.getElementById("soundToggle");if(soundButton)soundButton.addEventListener("click",toggleSound);
function trick(n){if(!player.board||player.onGround||player.trickT>0)return;sound("trick");player.trick=n;player.trickT=.62;player.combo=Math.max(1,player.combo);player.pendingTrick=n;toast(n===1?"KICKFLIP":n===2?"POP SHOVE-IT":"HEELFLIP")}
function update(dt){if(paused||!started)return;let forward=(keys.KeyW?1:0)-(keys.KeyS?1:0),side=(keys.KeyD?1:0)-(keys.KeyA?1:0);let speed=Math.hypot(player.vx,player.vz),boost=keys.ShiftLeft||keys.ShiftRight?1.55:1;
if(player.grind){player.vx=0}else if(player.board){const accelerating=keys.ShiftLeft||keys.ShiftRight;const accel=accelerating?13:8;if(forward>0){player.vx+=Math.sin(player.rot)*accel*dt;player.vz+=Math.cos(player.rot)*accel*dt}else if(forward<0){if(speed>.65){const brake=Math.max(0,1-15*dt);player.vx*=brake;player.vz*=brake}else{player.vx-=Math.sin(player.rot)*5*dt;player.vz-=Math.cos(player.rot)*5*dt}}player.rot+=side*dt*(1.15+Math.min(speed,10)*.16);const ramp=rampAt();if(player.onGround&&ramp){if(ramp.curve){const delta=38-player.z,slope=delta/Math.max(.35,Math.sqrt(Math.max(.12,16-delta*delta)));player.vz+=Math.max(-12,Math.min(12,9.8*slope))*dt}else player.vz+=17*Math.sin(ramp.rx)*dt;}let drag=Math.pow(.992,dt*60);player.vx*=drag;player.vz*=drag;let max=accelerating?18:13;let current=Math.hypot(player.vx,player.vz);if(current>max){player.vx*=max/current;player.vz*=max/current}player.x+=player.vx*dt;player.z+=player.vz*dt;
}else{player.x+=(Math.sin(player.rot)*forward+Math.cos(player.rot)*side)*4*dt;player.z+=(Math.cos(player.rot)*forward-Math.sin(player.rot)*side)*4*dt;player.vx=player.vz=0}
resolveSolids();

const floor=groundHeight();if(player.grind){player.grindTime+=dt;player.x=player.grind.x;player.y=.55;player.vy=0;player.onGround=false;player.z+=player.vz*dt;player.balance+=side*dt*1.05-player.balance*dt*.22;if(Math.abs(player.balance)>1.05){player.grind=null;player.board=false;board.x=player.x;board.z=player.z;player.vx=0;player.vz=0;sound("fall");toast("CAÍDA · pierde el equilibrio")}else if(player.z<player.grind.z1||player.z>player.grind.z2){const grindPoints=Math.min(300,Math.round(player.grindTime*90));player.score+=grindPoints;player.grind=null;player.grindTime=0;player.y=0;player.onGround=true;player.balance=0;sound("land");toast("GRIND LIMPIO +"+grindPoints)}}else if(player.onGround){player.y=floor;player.vy=0}else{player.y+=player.vy*dt;player.vy-=17*dt}if(grindPressed){tryStartGrind();grindPressed=false}if(player.y< -8){player.y=0;player.vy=0;player.x=0;player.z=8;player.vx=player.vz=0;player.onGround=true;player.pendingTrick=0;player.trick=0;player.trickT=0;player.combo=0;toast("Recolocado en el skatepark")}if(player.y<=floor){if(!player.onGround){if(player.pendingTrick){const pts=player.pendingTrick===1?120:player.pendingTrick===2?100:140;const earned=pts*Math.max(1,player.combo);player.score+=earned;toast("ATERRIZAJE LIMPIO  +"+earned);player.pendingTrick=0}else if(player.combo>0){toast("ATERRIZAJE · OLLIE")}}player.y=floor;player.vy=0;player.onGround=true;player.combo=0;player.trick=0;player.trickT=0;}
if(player.trickT>0)player.trickT=Math.max(0,player.trickT-dt);
if(!player.grind&&player.board&&player.onGround&&keys.KeyC&&Math.hypot(player.vx,player.vz)>2.2){player.manual=1;player.manualTime+=dt;player.balance+=side*dt*1.35-player.balance*dt*.18;if(Math.abs(player.balance)>1.0){player.manual=0;player.manualTime=0;player.board=false;board.x=player.x;board.z=player.z;player.vx=player.vz=0;player.balance=0;sound("fall");toast("CAÍDA · manual perdido")}}else if(player.manual){if(player.manualTime>.45){const earned=Math.min(250,Math.round(player.manualTime*45));player.score+=earned;sound("manual");toast("MANUAL LIMPIO +"+earned)}player.manual=0;player.manualTime=0;player.balance=0}
if(player.board){board.x=player.x;board.z=player.z;board.y=.18+player.y+(player.trickT>0?.12:0);const progress=player.trickT>0?1-player.trickT/.62:0;board.rot=player.rot+(player.trick===2?progress*Math.PI*2:0);board.tilt=player.manual ? .18 : player.trick===1?Math.sin(progress*Math.PI*2)*.9:player.trick===3?Math.sin(progress*Math.PI*2)*-.9:0}
else{board.x+=board.vx*dt;board.z+=board.vz*dt;board.vx*=.96;board.vz*=.96}
if(player.x>62)player.x=62;if(player.x< -62)player.x=-62;if(player.z>60)player.z=60;if(player.z< -60)player.z=-60;
soundTick(Math.hypot(player.vx,player.vz),player.onGround,!!player.grind);let el=document.getElementById("score");el.textContent=player.score.toLocaleString("es-ES");document.getElementById("speed").textContent="PUNTOS · "+Math.round(Math.hypot(player.vx,player.vz)*3.6)+" KM/H";document.getElementById("status").textContent=player.grind?"GRIND · EQUILIBRIO "+Math.round((1-Math.abs(player.balance))*100)+"%":player.manual?"MANUAL · EQUILIBRIO "+Math.round((1-Math.abs(player.balance))*100)+"%":"TABLA: "+(player.board?"MONTADO":"EN EL SUELO");
}
function render(){gl.clearColor(.48,.64,.66,1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.enable(gl.DEPTH_TEST);gl.uniform3f(loc.light,.36,.88,.30);gl.uniform3f(loc.lightColor,1.0,.96,.89);const speed=Math.hypot(player.vx,player.vz),lead=Math.min(3.2,speed*.18),forward=[Math.sin(player.rot),Math.cos(player.rot)];let target=[player.x+forward[0]*lead,player.y+1.05,player.z+forward[1]*lead];let dist=player.board?7.4:8.2;let desired=[player.x-Math.sin(yaw)*dist+forward[0]*lead*.35,player.y+3.9+pitch*4,player.z-Math.cos(yaw)*dist+forward[1]*lead*.35];cameraPos=add(cameraPos,mul(sub(desired,cameraPos),.105));view=look(cameraPos,target);world()}
let last=0,accumulator=0;const FIXED_STEP=1/120;function frame(t){let elapsed=Math.min((t-last)/1000||0,.05);last=t;accumulator=Math.min(accumulator+elapsed,.1);while(accumulator>=FIXED_STEP){update(FIXED_STEP);accumulator-=FIXED_STEP}render();requestAnimationFrame(frame)}requestAnimationFrame(frame);
addEventListener("keydown",e=>{if(["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(e.code))e.preventDefault();keys[e.code]=true;if(e.repeat)return;if((e.code==="KeyW"||e.code==="ShiftLeft"||e.code==="ShiftRight")&&player.board&&Math.hypot(player.vx,player.vz)<3)sound("push");if(e.code==="KeyE"){if(player.board){player.board=false;board.x=player.x;board.z=player.z;board.vx=player.vx*.2;board.vz=player.vz*.2;player.vx=player.vz=0;sound("pickup");toast("Has dejado la tabla")}else if(Math.hypot(player.x-board.x,player.z-board.z)<2.5){player.board=true;player.vx=board.vx;player.vz=board.vz;sound("pickup");toast("¡A patinar!")}else toast("Acércate a tu tabla para recogerla")}
if(e.code==="KeyR"&&!player.board){board.x=player.x;board.z=player.z;board.vx=board.vz=0;player.board=true;sound("pickup");toast("Tabla recuperada")}
if(e.code==="Space"&&player.grind){player.grind=null;player.vy=4.8;player.onGround=false;sound("pop");toast("SALIDA DE GRIND")}else if(e.code==="Space"&&player.board&&player.onGround){player.vy=6.7;player.onGround=false;player.combo=0;player.pendingTrick=0;player.trick=0;player.trickT=0;sound("pop");toast("OLLIE")}
if(e.code==="KeyG")grindPressed=true;
if(e.code==="Digit1")trick(1);if(e.code==="Digit2")trick(2);if(e.code==="Digit3")trick(3);if(e.code==="Escape"){paused=!paused;sound("pause");toast(paused?"PAUSA":"CONTINUAR")}});addEventListener("keyup",e=>keys[e.code]=false);
canvas.addEventListener("mousedown",e=>{mouseDown=true;lastX=e.clientX});addEventListener("mouseup",()=>mouseDown=false);addEventListener("mousemove",e=>{if(mouseDown){yaw-=(e.clientX-lastX)*.006;lastX=e.clientX;pitch=Math.max(-.1,Math.min(.8,pitch+e.movementY*.001))}});
document.getElementById("play").onclick=()=>{audioInit();sound("ui");started=true;document.getElementById("start").style.display="none";canvas.requestPointerLock?.()};
document.addEventListener("pointerlockchange",()=>{if(document.pointerLockElement===canvas){canvas.onmousemove=e=>{yaw-=e.movementX*.003;pitch=Math.max(-.1,Math.min(.8,pitch+e.movementY*.002))}}});
})();