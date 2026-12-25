/* Figura de pontos: uma família e uma pessoa em cadeira de rodas, nas cores da faixa do timbrado.
   Os pontos se juntam ao abrir e se afastam do ponteiro. Parada, não gasta processamento. */
window.FIGURA=(()=>{
const L=600,A=430,menos=matchMedia("(prefers-reduced-motion:reduce)"),calmo={get matches(){return menos.matches||!!document.documentElement.dataset.parado}},escuro=matchMedia("(prefers-color-scheme:dark)");
let base;
function pontos(){
  if(base)return base;
  const c=document.createElement("canvas");c.width=L;c.height=A;const x=c.getContext("2d",{willReadFrequently:true});x.lineCap=x.lineJoin="round";
  const cab=(a,b,r)=>{x.beginPath();x.arc(a,b,r,0,7);x.fill()},tr=(w,...p)=>{x.lineWidth=w;x.beginPath();p.forEach(([a,b],i)=>i?x.lineTo(a,b):x.moveTo(a,b));x.stroke()};
  // adulto
  cab(112,62,31);tr(56,[112,140],[112,222]);tr(24,[98,225],[96,400]);tr(24,[127,225],[129,400]);tr(18,[88,126],[62,228]);tr(18,[137,126],[176,232]);
  // criança
  cab(208,190,25);tr(38,[208,248],[208,300]);tr(18,[199,305],[198,402]);tr(18,[218,305],[219,402]);tr(14,[194,240],[176,232]);tr(14,[222,240],[248,226]);
  // adulta
  cab(318,76,30);x.beginPath();x.moveTo(302,122);x.lineTo(334,122);x.lineTo(368,286);x.lineTo(268,286);x.closePath();x.fill();tr(18,[302,122],[334,122]);tr(20,[303,288],[302,401]);tr(20,[333,288],[334,401]);tr(17,[297,130],[248,226]);tr(17,[340,130],[396,206]);
  // pessoa em cadeira de rodas
  cab(446,136,29);tr(40,[444,198],[448,268]);tr(28,[452,284],[520,288]);tr(22,[522,290],[540,372]);tr(14,[540,384],[566,384]);tr(15,[450,196],[500,240]);
  x.globalCompositeOperation="destination-out";tr(9,[424,300],[506,309]);x.beginPath();x.arc(446,338,66,0,7);x.lineWidth=26;x.stroke();x.globalCompositeOperation="source-over";
  x.beginPath();x.arc(446,338,64,0,7);x.lineWidth=13;x.stroke();cab(446,338,9);
  const d=x.getImageData(0,0,L,A).data,P=[],q=6.6;
  for(let j=0,y=4;y<A;y+=q*.866,j++)for(let a=(j%2)*q/2+2;a<L;a+=q)if(d[((y|0)*L+(a|0))*4+3]>130)P.push([a,y]);
  return base=P;
}
const CL=[[47,73,124],[8,96,168],[24,136,128],[40,117,63]],ES=[[122,150,214],[74,160,232],[64,190,178],[112,204,140]];
const cor=(t,l)=>{t=Math.min(.999,Math.max(0,t))*3;const i=t|0,f=t-i;return "rgb("+l[i].map((v,k)=>Math.round(v+(l[i+1][k]-v)*f))+")"};
return (cv,pos)=>{
  const x=cv.getContext("2d");let P=[],w=0,h=0,k=1,anda=0,mx=-1e4,my=-1e4,novo=true;
  const dark=()=>{const t=document.documentElement.dataset.theme;return t?t=="dark":escuro.matches};
  const monta=()=>{
    const r=cv.getBoundingClientRect();if(!r.width||!r.height)return;
    w=cv.clientWidth;h=cv.clientHeight;const dp=Math.min(2,(devicePixelRatio||1)*r.width/w);cv.width=w*dp;cv.height=h*dp;x.setTransform(dp,0,0,dp,0,0);
    const q=pos(w,h);k=q.larg/L;const l=dark()?ES:CL,ant=P;
    P=pontos().map(([a,b],i)=>{const X=q.x+a*k,Y=q.y+b*k,o=ant[i];return {X,Y,x:o?o.x:X+(Math.random()-.5)*w*.9,y:o?o.y:Y+(Math.random()-.5)*h*1.1,u:0,v:0,m:.045+Math.random()*.05,r:(2.05+Math.sin(a*.05+b*.03)*.55)*k,c:cor((a-60)/500,l)}});
    if(calmo.matches)for(const p of P){p.x=p.X;p.y=p.Y}
    desenha();vai();
  };
  const desenha=()=>{x.clearRect(0,0,w,h);for(const p of P){x.fillStyle=p.c;x.beginPath();x.arc(p.x,p.y,p.r,0,6.3);x.fill()}};
  const passo=()=>{
    anda=0;if(!cv.isConnected||document.hidden)return;let e=0;const R=62*Math.max(.7,k);
    for(const p of P){let a=p.X,b=p.Y;const dx=p.X-mx,dy=p.Y-my,d=Math.hypot(dx,dy);
      if(d<R&&d>.01){const f=(R-d)*.55/d;a+=dx*f;b+=dy*f}
      p.u=(p.u+(a-p.x)*p.m)*.78;p.v=(p.v+(b-p.y)*p.m)*.78;p.x+=p.u;p.y+=p.v;e=Math.max(e,Math.abs(p.u)+Math.abs(p.v))}
    desenha();if(e>.02)vai()};
  const vai=()=>{if(!anda&&!calmo.matches)anda=requestAnimationFrame(passo)};
  const dono=cv.parentElement;
  dono.addEventListener("pointermove",e=>{if(e.pointerType=="touch")return;const r=cv.getBoundingClientRect();const z=r.width/(w||r.width);mx=(e.clientX-r.left)/z;my=(e.clientY-r.top)/z;vai()});
  dono.addEventListener("pointerleave",()=>{mx=my=-1e4;vai()});
  const ob=new ResizeObserver(()=>{if(!cv.isConnected)return fim();monta()});ob.observe(cv);
  const tm=new MutationObserver(monta);tm.observe(document.documentElement,{attributes:true,attributeFilter:["data-theme"]});
  escuro.addEventListener("change",monta);const vis=()=>vai();document.addEventListener("visibilitychange",vis);
  const fim=()=>{ob.disconnect();tm.disconnect();escuro.removeEventListener("change",monta);document.removeEventListener("visibilitychange",vis)};
};
})();
