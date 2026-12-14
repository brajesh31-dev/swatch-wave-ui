// Copyright (c) 2026 Brajesh Kumar. MIT licensed.
const rgb=hex=>[1,3,5].map(i=>Number.parseInt(hex.slice(i,i+2),16)/255);
const valid=x=>typeof x==='string'&&/^#[a-f\d]{6}$/i.test(x);
export class SwatchWaveColorOrb extends HTMLElement {
  #color=null;#wake;#dispose;
  static get observedAttributes(){return ['color'];}
  get color(){return this.#color;}
  set color(value){this.#color=valid(value)?value.toUpperCase():null;this.#wake?.();}
  attributeChangedCallback(_name,_old,value){this.color=value;}
  constructor(){
    super();this.attachShadow({mode:'open'}).innerHTML=`<style>:host{display:block;text-align:center;font:14px monospace;color:#303227}figure{margin:0;padding:8px}canvas{width:min(100%,240px);height:auto;filter:drop-shadow(0 0 14px #ffffffe6)}figcaption{margin-top:4px;font-weight:bold}</style><figure><canvas width="220" height="220" aria-hidden="true"></canvas><figcaption>Preview: <output>Unselected</output></figcaption></figure>`;
  }
  connectedCallback(){
    this.#dispose?.();
    const life=new AbortController(),{signal}=life;
    const canvas=this.shadowRoot.querySelector('canvas'),ctx=canvas.getContext('2d'),output=this.shadowRoot.querySelector('output');
    if(!ctx){this.#wake=()=>{output.textContent=this.color??'Unselected';};this.#wake();return;}
    const motion=matchMedia('(prefers-reduced-motion: reduce)');
    let color=[.8,.85,.92],saturation=0,frame=0,last=0,clock=0,visible=true;
const S=132;const img=ctx.createImageData(S,S),points=[];
for(let y=0;y<S;y++)for(let x=0;x<S;x++){const u=(x+.5-S/2)/(S/2),v=(y+.5-S/2)/(S/2);const d=u*u+v*v;if(d<1.01)points.push([(y*S+x)*4,u,v,d]);}
const renderSurface=document.createElement('canvas');renderSurface.width=renderSurface.height=S;const surf=renderSurface.getContext('2d');
const clamp=x=>Math.min(1,Math.max(0,x));
function drawOrb(t){
 const az=t*.69,da=img.data;
 for(const [i,u,v,d] of points){
  const ang=Math.atan2(v,u),rr=.963+.019*Math.sin(5*ang+az)+.017*Math.cos(3*ang-az*1.3);
  if(d>rr*rr){da[i+3]=0;continue}
  const z=Math.sqrt(Math.max(0,1-d/(rr*rr))),shine=Math.max(0,-.43*u-.63*v+.62*z),br=Math.pow(shine,19),rim=Math.pow(1-z,2.2);
  const wave=Math.sin(u*3.6+v*4.1+z*2.9+az*1.8+Math.sin(v*5.5-az)*.46);
  const cyan=clamp(.36-v*.35-u*.6+wave*.2),lilac=clamp(.42+u*.58+wave*.29),pink=clamp(.18+.44*wave);
  for(let j=0;j<3;j++){
   const pastel=[.72-.27*cyan+.21*pink+.09*lilac,.84+.15*cyan-.28*lilac-.14*pink,.94+.055*lilac+.045*pink][j];
   const dyed=(.34+.55*shine)*color[j]+.29+.055*wave;
   const val=pastel*(1-saturation)+dyed*saturation+br*.22+rim*.61;
   da[i+j]=Math.round(255*clamp(val));
  }
  da[i+3]=Math.round(255*clamp((rr*rr-d)*72));
 }
 surf.putImageData(img,0,0);ctx.clearRect(0,0,canvas.width,canvas.height);ctx.drawImage(renderSurface,0,0,canvas.width,canvas.height);
}

    const tick=t=>{
      frame=0;const dt=last?Math.max(.004,Math.min(.032,(t-last)/1000)):.016;last=t;
      const dest=rgb(this.color??'#CDE6EA'),aim=this.color?1:0,ease=motion.matches?1:1-Math.exp(-dt*9);
      color=color.map((x,i)=>x+(dest[i]-x)*ease);saturation+=(aim-saturation)*ease;
      if(!motion.matches)clock+=dt;drawOrb(clock);
      if(!motion.matches&&visible&&!document.hidden)frame=requestAnimationFrame(tick);
    };
    const wake=()=>{output.textContent=this.color??'Unselected';if(!frame&&visible&&!document.hidden){last=0;frame=requestAnimationFrame(tick);}};
    const io=new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;if(visible)wake();else{cancelAnimationFrame(frame);frame=0;}});
    io.observe(this);motion.addEventListener('change',wake,{signal});document.addEventListener('visibilitychange',wake,{signal});
    this.#wake=wake;this.#dispose=()=>{life.abort();io.disconnect();cancelAnimationFrame(frame);};
    wake();
  }
  disconnectedCallback(){this.#dispose?.();this.#dispose=undefined;this.#wake=undefined;}
}
if(!customElements.get('swatch-wave-color-orb'))customElements.define('swatch-wave-color-orb',SwatchWaveColorOrb);
