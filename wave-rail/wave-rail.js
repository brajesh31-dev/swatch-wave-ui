// Copyright (c) 2026 Brajesh Kumar. MIT licensed.
export const swatches = [
['F4EFE4','Rice Paper'],['E5E2D9','Chalk Paper'],['D8CCBD','Soft Sand'],['D0CDC0','Bone Archive'],['CBB7A0','Dune Sheet'],['B1927E','Clay Dust'],['925E50','Clay Index'],['8C392D','Brick Red'],['B43A29','Tomato Ink'],['C04D39','Poppy Dust'],['BC352D','Fire Seal'],['9C2539','Crimson Tape'],['9F3048','Carmine'],['742546','Mulberry Ink'],['CC7B96','Rose Linen'],['E49FB5','Petal Vellum'],['D38DB5','Orchid Wash'],['B987A9','Mauve Glaze'],['88627F','Violet Paper'],['6D548E','Iris Plate'],['64499F','Violet Glass'],['4D348B','Plum Carbon'],['4B438E','Ultramarine'],['294489','Cobalt Index'],['365396','Blueprint'],['4265A5','Lake Ink'],['4686B2','Denim Wash'],['5C9ABC','Harbour'],['6EB3C2','Ice Cyan'],['3C9AAD','Tidal Blue'],['278A99','Blue Lagoon'],['388B87','Lagoon Tile'],['38A285','Sea Glass'],['1F735F','Pine Ink'],['438B79','Glazed Teal'],['63A996','Field Mint'],['8EBCAB','Celadon'],['A5C7B9','Pale Jade'],['82A995','Juniper'],['589872','Moss Paper'],['518056','Forest Press'],['6D9462','Fern Index'],['789659','Olive Wet'],['A1A85D','Olive Chalk'],['AFCA72','Spring Stem'],['D1D76E','Chartreuse Dust'],['E2DA70','Pollen Wash'],['DDD06C','Citron Ink'],['D8BD56','Mustard Chalk'],['D2A044','Ochre Tape'],['C78237','Marigold'],['AE6532','Burnt Orange'],['A24931','Terra Wax'],['813A2F','Brick Glaze'],['6A4338','Rosewood'],['624A45','Truffle'],['4B433C','Coffee Index'],['473E39','Iron Oxide'],['343837','Carbon Copy'],['292C2C','Ink Black'],['393F40','Coal'],['515859','Graphite'],['767F7F','Fossil'],['8D9693','Slate'],['A8ACA3','Pewter'],['D1D0C5','Limestone'],['E8E5D8','Parchment'],['F2F0E6','Porcelain'],['F4F3EB','Salt Paper']
].map(([hex,name])=>Object.freeze({hex:'#'+hex,name}));
Object.freeze(swatches);
const items=swatches.map(({hex,name})=>[hex.slice(1),name]);
const clamp=x=>Math.min(1,Math.max(0,x));
export class SwatchWaveRail extends HTMLElement {
  #chosen=[]; #life;
  constructor(){
    super();this.attachShadow({mode:'open'}).innerHTML=`<style>
:host{display:block;position:relative;height:clamp(240px,45vw,390px);background:radial-gradient(ellipse,#f9f8f0 0,#efede1 100%);color:#303227;overflow:hidden;font-family:monospace}
*{box-sizing:border-box}button:focus-visible{outline:2px solid #3a5348}
.sr{position:absolute;width:1px;height:1px;clip-path:inset(50%);overflow:hidden;white-space:nowrap}
.base-shadow{position:absolute;bottom:4.4%;left:10%;width:80%;height:17%;background:#a6aa9a44;clip-path:polygon(4% 60%,88% 45%,99% 100%,2% 100%);filter:blur(1px)}
.deck{position:absolute;inset:0;clip-path:inset(0);touch-action:pan-y}
.scene{position:absolute;inset:0;perspective:850px;perspective-origin:50% 76%;pointer-events:none}
.base-shadow{position:absolute;bottom:4.4%;left:10%;width:80%;height:17%;background:linear-gradient(140deg,#b3b3a37d,#d2d2c858);clip-path:polygon(4% 60%,88% 45%,99% 100%,2% 100%);filter:blur(1px);pointer-events:none}
.card,.cast{position:absolute;left:50%;bottom:12%;width:var(--w,56px);height:var(--h,154px);transform-origin:center bottom;pointer-events:none}
.card{padding:var(--pad,4px);display:flex;flex-direction:column;align-items:stretch;justify-content:start;text-align:left;appearance:none;cursor:pointer;box-shadow:0 1px 1px #3334,inset 0 0 0 1px #fff8,inset -1px 0 1px #aaa69b8c;border:0;border-radius:3px 3px 1px 1px;background:linear-gradient(153deg,#fdfcf6,#efede2);overflow:hidden}
.card:focus-visible{outline-offset:-2px}.card[aria-pressed=true]{box-shadow:inset 0 0 0 1.5px #393e32,0 1px 1px #3335}.area{height:72%;flex:none;border-radius:1px;background:var(--sw);box-shadow:inset 0 1px 2px #0002,inset 0 0 0 1px #0000000a}.card strong,.card small{overflow:hidden;white-space:nowrap;text-overflow:ellipsis}
.card strong{margin-top:6%;font:700 var(--cardfont,7px)/1 system-ui,sans-serif;text-transform:uppercase;letter-spacing:-.02em}.card small{margin-top:8%;font-size:calc(var(--cardfont,7px)*.76);opacity:.63}.stripe{height:6%;margin-top:auto;background:var(--sw);opacity:.82}
.cast{background:#44483c42;filter:blur(1px);clip-path:polygon(0 0,88% 0,100% 100%,0 100%);will-change:transform,opacity}
</style><div class="base-shadow" aria-hidden="true"></div><div class="deck" role="group" aria-label="Color swatches" aria-describedby="instructions"><div class="scene"></div></div><p class="sr" id="instructions">Use arrow keys to preview swatches. Press Enter or Space to add or remove a selected anchor.</p>`;
  }
  get anchors(){return [...this.#chosen];}
  set anchors(values){
    this.#chosen=[...new Set(Array.isArray(values)?values.map(x=>String(x).toUpperCase()):[])].filter(x=>/^#[A-F0-9]{6}$/.test(x)).slice(0,3);
    this.shadowRoot.querySelectorAll('.card').forEach(el=>el.setAttribute('aria-pressed',String(this.#chosen.includes(swatches[Number(el.dataset.index)].hex))));
  }
  connectedCallback(){
    this.#life?.();const ac=new AbortController(),{signal}=ac;
    const scene=this.shadowRoot.querySelector('.scene'),deck=this.shadowRoot.querySelector('.deck');
    const motion=matchMedia('(prefers-reduced-motion: reduce)'),n=items.length,hero=34;
    const q=items.map(()=>({a:0,v:0})),cards=[],shadows=[];
    let focus=-1,cursor=-1,frame=0,last=0,keyboard=false,announced=-2;
    scene.replaceChildren();
    const toggle=i=>{
      const {hex,name}=swatches[i], selected=this.anchors.includes(hex);
      if(!selected&&this.anchors.length>=3){this.dispatchEvent(new CustomEvent('wave-limit',{bubbles:true,composed:true,detail:{max:3}}));return;}
      this.anchors=selected?this.anchors.filter(x=>x!==hex):[...this.anchors,hex];
      this.dispatchEvent(new CustomEvent('wave-anchor-change',{bubbles:true,composed:true,detail:{anchors:this.anchors,hex,name,selected:!selected}}));
    };
    this.addEventListener('keydown',()=>keyboard=true,{signal});
for(const [i,[c,name]] of items.entries()){
 const shade=document.createElement('div');shade.className='cast';shade.setAttribute('aria-hidden','true');scene.append(shade);shadows.push(shade);
 const b=document.createElement('button');b.type='button';b.className='card';b.tabIndex=i===hero?0:-1;b.dataset.index=i;b.style.setProperty('--sw','#'+c);
 b.setAttribute('aria-label',name+' #'+c);b.setAttribute('aria-pressed','false');b.innerHTML='<span class="area"></span><strong>'+name+'</strong><small>#'+c+'</small><span class="stripe"></span>';
 b.addEventListener('focus',()=>{cursor=-1;focus=i;setRoving(i);wake()});
 b.addEventListener('click',e=>{if(e.detail===0){toggle(i);return;}if(e.detail===1){focus=i;cursor=i;toggle(i);wake();}});
 b.addEventListener('keydown',e=>{const jump={ArrowLeft:-1,ArrowRight:1,ArrowUp:-1,ArrowDown:1}[e.key];if(jump!=null||e.key==='Home'||e.key==='End'){e.preventDefault();keyboard=true;let j=e.key==='Home'?0:e.key==='End'?n-1:Math.max(0,Math.min(n-1,i+jump));setRoving(j);cards[j].focus({preventScroll:true});}else if(e.key==='Escape'){e.preventDefault();focus=cursor=-1;wake();}});
 scene.append(b);cards.push(b);
}
function setRoving(j){for(const [i,b] of cards.entries())b.tabIndex=i===j?0:-1}
function indexAt(x){const r=deck.getBoundingClientRect(),span=r.width*widthRatio;return Math.max(0,Math.min(n-1,Math.round((x-r.left-(r.width-span)/2)/span*(n-1))))}
let widthRatio=.82,w=0,h=0,gap=0,idleBottom=0;
function size(){const r=deck.getBoundingClientRect();widthRatio=r.width<620?.88:.73;gap=r.width*widthRatio/(n-1);w=Math.max(47,Math.min(r.width*.081,140));h=Math.min(r.height*.64,w*2.05);idleBottom=r.height*.12;scene.style.setProperty('--w',w+'px');scene.style.setProperty('--h',h+'px');scene.style.setProperty('--pad',Math.max(3,w*.057)+'px');scene.style.setProperty('--cardfont',Math.max(6,w*.076)+'px');wake()}
deck.addEventListener('pointermove',e=>{if(e.pointerType==='touch')return;const r=deck.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;if(y<r.height*.35||y>r.height*.99||x<r.width*.025||x>r.width*.975){if(focus!==-1){focus=cursor=-1;wake()}return}keyboard=false;const i=indexAt(e.clientX);if(i!==cursor){cursor=i;focus=i;wake()}},{signal});
deck.addEventListener('pointerleave',()=>{if(!keyboard){focus=cursor=-1;wake()}},{signal});
deck.addEventListener('pointercancel',()=>{if(!keyboard){focus=cursor=-1;wake()}},{signal});
deck.addEventListener('click',e=>{if(e.target.closest('.card'))return;const r=deck.getBoundingClientRect(),y=e.clientY-r.top;if(y<r.height*.42||y>r.height*.96)return;const i=focus>=0&&!keyboard&&matchMedia('(hover:hover)').matches?focus:indexAt(e.clientX);cursor=focus=i;setRoving(i);toggle(i);wake()},{signal});
deck.addEventListener('focusout',e=>{if(!this.shadowRoot.contains(e.relatedTarget)&&keyboard){focus=cursor=-1;wake()}},{signal});

    function wake(){if(!frame){last=0;frame=requestAnimationFrame(tick);}}
    const announce=()=>{
      if(focus===announced)return;
      announced=focus;
      this.dispatchEvent(new CustomEvent('wave-preview',{bubbles:true,composed:true,detail:focus<0?{hex:null,name:null}:swatches[focus]}));
    };
    function tick(t){
      frame=0;const dt=last?Math.max(.004,Math.min(.032,(t-last)/1000)):.016;last=t;
      let moving=false,prev=0,offset=0;const positions=[];
 for(let i=0;i<n;i++){
  const distance=i-focus,target=focus<0?0:Math.exp(-.5*(distance/2.1)**2);
  const o=q[i];if(motion.matches){o.a=target;o.v=0}else{o.v+=((target-o.a)*112-o.v*17)*dt;o.a+=o.v*dt;if(Math.abs(target-o.a)<.0008&&Math.abs(o.v)<.004){o.a=target;o.v=0}else moving=true}
  const a=clamp(o.a);if(i>0)offset+=gap+(w*.53-gap)*(Math.max(prev,a));positions.push(offset);prev=a;
 }
 const grow=positions[n-1]-(n-1)*gap;
 const growAt=focus>=0?positions[focus]-focus*gap:grow*.5;
 const bounded=Math.max(grow*.21,Math.min(grow*.79,growAt));const center=(n-1)*gap/2+bounded;
 for(let i=0;i<n;i++){
  const a=clamp(q[i].a),special=i===hero?.3*(1-a):0,d=i-focus,x=positions[i]-center;
  const tilt=57-a*54-special*2;
  const s=.91+special*.14+a*.16;
  const y=-a*h*.035,lean=focus<0?0:Math.max(-13,Math.min(13,d*-4.5))*a;
  cards[i].style.transform='translate3d('+ (x-w*.5).toFixed(2)+'px,'+y.toFixed(2)+'px,0px) rotateZ('+lean.toFixed(2)+'deg) rotateX('+tilt.toFixed(2)+'deg) scale('+s.toFixed(3)+')';
  cards[i].style.zIndex=String(20+Math.round(a*60)+(i===hero?1:0));cards[i].style.pointerEvents=a>.69?'auto':'none';
  shadows[i].style.opacity=(a*.67).toFixed(2);
  shadows[i].style.transform='translate3d('+(x-w*.5).toFixed(2)+'px,'+(idleBottom*.44).toFixed(2)+'px,0) skewX(-31deg) scaleY('+(a*.33).toFixed(2)+')';shadows[i].style.zIndex='1';
 }

      announce();if(!document.hidden&&moving)frame=requestAnimationFrame(tick);
    }
    const ro=new ResizeObserver(size);ro.observe(deck);
    motion.addEventListener('change',wake,{signal});
    document.addEventListener('visibilitychange',()=>{if(!document.hidden)wake()},{signal});
    this.#life=()=>{ac.abort();ro.disconnect();cancelAnimationFrame(frame);scene.replaceChildren();};
    this.anchors=this.anchors;size();
  }
  disconnectedCallback(){this.#life?.();this.#life=undefined;}
}
if(!customElements.get('swatch-wave-rail'))customElements.define('swatch-wave-rail',SwatchWaveRail);
