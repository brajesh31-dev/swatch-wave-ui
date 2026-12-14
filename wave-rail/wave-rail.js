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
.deck{position:absolute;inset:0;clip-path:inset(0);touch-action:pan-y}
.scene{position:absolute;inset:0;perspective:850px;perspective-origin:50% 76%;pointer-events:none}
.base-shadow{position:absolute;bottom:4.4%;left:10%;width:80%;height:17%;background:linear-gradient(140deg,#b3b3a37d,#d2d2c858);clip-path:polygon(4% 60%,88% 45%,99% 100%,2% 100%);filter:blur(1px);pointer-events:none}.contact{position:absolute;bottom:9%;left:8%;width:84%;height:6%;background:radial-gradient(ellipse,#4c514d38,transparent 71%);filter:blur(1px);pointer-events:none}@media(max-width:620px){.base-shadow,.contact{left:3%;width:94%}}
.card,.cast{position:absolute;left:50%;bottom:12%;width:var(--w,56px);height:var(--h,154px);transform-origin:center bottom;pointer-events:none}
.card{padding:var(--pad,4px);display:flex;flex-direction:column;align-items:stretch;justify-content:start;text-align:left;appearance:none;cursor:pointer;box-shadow:0 1px 1px #3334,inset 0 0 0 1px #fff8,inset -1px 0 1px #aaa69b8c;border:0;border-radius:3px 3px 1px 1px;background:linear-gradient(153deg,#fdfcf6,#efede2);overflow:hidden}
.card:focus-visible{outline-offset:-2px}.card[aria-pressed=true]{box-shadow:inset 0 0 0 1.5px #393e32,0 1px 1px #3335}.area{height:72%;flex:none;border-radius:1px;background:var(--sw);box-shadow:inset 0 1px 2px #0002,inset 0 0 0 1px #0000000a}.card strong,.card small{overflow:hidden;white-space:nowrap;text-overflow:ellipsis}
.card strong{margin-top:6%;font:700 var(--cardfont,7px)/1 system-ui,sans-serif;text-transform:uppercase;letter-spacing:-.02em}.card small{margin-top:8%;font-size:calc(var(--cardfont,7px)*.76);opacity:.63}.stripe{height:6%;margin-top:auto;background:var(--sw);opacity:.82}
.cast{background:linear-gradient(170deg,#343a302e 2%,#44483c76 42%,#44483c18 100%);filter:blur(1.35px);clip-path:polygon(0 0,90% 5%,100% 100%,8% 94%);will-change:transform,opacity}
</style><div class="base-shadow" aria-hidden="true"></div><div class="contact" aria-hidden="true"></div><div class="deck" role="group" aria-label="Color swatches" aria-describedby="instructions"><div class="scene"></div></div><p class="sr" id="instructions">Swipe across the rail to preview, or tap to pin a swatch. Use arrow keys to preview and Enter or Space to add or remove a selected anchor.</p>`;
  }
  get anchors(){return [...this.#chosen];}
  set anchors(values){
    this.#chosen=[...new Set(Array.isArray(values)?values.map(x=>String(x).toUpperCase()):[])].filter(x=>/^#[A-F0-9]{6}$/.test(x)).slice(0,3);
    this.shadowRoot.querySelectorAll('.card').forEach(el=>el.setAttribute('aria-pressed',String(this.#chosen.includes(swatches[Number(el.dataset.index)].hex))));
  }
  connectedCallback(){
    this.#life?.();
    const life=new AbortController(),{signal}=life;
    const scene=this.shadowRoot.querySelector('.scene'),deck=this.shadowRoot.querySelector('.deck');
    const motion=matchMedia('(prefers-reduced-motion: reduce)'),n=items.length,hero=34;
    const q=items.map(()=>({a:0,v:0,drive:0})),cards=[],shadows=[];
    let center=-1, focus=-1, railFocus=hero, keyboard=false, frame=0, last=0, announced=-2;
    let widthRatio=.82,w=0,h=0,gap=0,idleBottom=0,touch=null,suppressClickUntil=0;
    scene.replaceChildren();
    const wake=()=>{if(!frame&&!document.hidden){last=0;frame=requestAnimationFrame(tick);}};
    const setPreview=position=>{
      if(center===position)return;
      center=position;focus=position<0?-1:Math.round(position);
      if(focus!==announced){
        announced=focus;
        this.dispatchEvent(new CustomEvent('wave-preview',{bubbles:true,composed:true,detail:focus<0?{hex:null,name:null}:swatches[focus]}));
      }
      wake();
    };
    const setRoving=index=>{
      if(cards[railFocus])cards[railFocus].tabIndex=-1;
      railFocus=index;cards[index].tabIndex=0;
    };
    const toggle=index=>{
      const {hex,name}=swatches[index],selected=this.anchors.includes(hex);
      if(!selected&&this.anchors.length>=3){
        this.dispatchEvent(new CustomEvent('wave-limit',{bubbles:true,composed:true,detail:{max:3}}));return;
      }
      this.anchors=selected?this.anchors.filter(x=>x!==hex):[...this.anchors,hex];
      this.dispatchEvent(new CustomEvent('wave-anchor-change',{bubbles:true,composed:true,detail:{anchors:this.anchors,hex,name,selected:!selected}}));
    };
    const positionAt=x=>{
      const r=deck.getBoundingClientRect(),span=r.width*widthRatio;
      return span?clamp((x-r.left-(r.width-span)/2)/span)*(n-1):hero;
    };
    const activeZone=(x,y,cut=.35)=>{
      const r=deck.getBoundingClientRect();
      return x>=r.left+r.width*.025&&x<=r.right-r.width*.025&&y>=r.top+r.height*cut&&y<=r.bottom-r.height*.01;
    };
    for(const [index,[hex,name]] of items.entries()){
      const shade=Object.assign(document.createElement('div'),{className:'cast'});shade.setAttribute('aria-hidden','true');
      const card=Object.assign(document.createElement('button'),{type:'button',className:'card',tabIndex:index===hero?0:-1});
      card.dataset.index=index;card.style.setProperty('--sw','#'+hex);
      card.setAttribute('aria-label',name+' #'+hex);card.setAttribute('aria-pressed','false');
      card.innerHTML='<span class="area"></span><strong>'+name+'</strong><small>#'+hex+'</small><span class="stripe"></span>';
      card.addEventListener('focus',()=>{keyboard=card.matches(':focus-visible');setRoving(index);setPreview(index);},{signal});
      card.addEventListener('keydown',e=>{
        if(e.key==='Escape'){e.preventDefault();setPreview(-1);return;}
        const increment={ArrowLeft:-1,ArrowRight:1,ArrowUp:-1,ArrowDown:1}[e.key];
        if(increment===undefined&&!['Home','End'].includes(e.key))return;
        e.preventDefault();keyboard=true;
        const next=e.key==='Home'?0:e.key==='End'?n-1:Math.max(0,Math.min(n-1,index+increment));
        setRoving(next);setPreview(next);cards[next].focus({preventScroll:true});
      },{signal});
      scene.append(shade,card);cards.push(card);shadows.push(shade);
    }
    deck.addEventListener('pointermove',e=>{
      if(e.pointerType!=='touch'){
        if(!activeZone(e.clientX,e.clientY)){if(!keyboard)setPreview(-1);return;}
        keyboard=false;setPreview(positionAt(e.clientX));return;
      }
      const drag=touch;
      if(!drag||e.pointerId!==drag.id)return;
      if(!drag.scrub){
        const dx=Math.abs(e.clientX-drag.x),dy=Math.abs(e.clientY-drag.y);
        if(dy>9&&dy>dx){touch=null;return;}
        if(dx<8||dx<=dy*1.25)return;
        drag.scrub=true;deck.setPointerCapture(e.pointerId);
      }
      setPreview(positionAt(e.clientX));
    },{signal});
    deck.addEventListener('pointerdown',e=>{
      if(e.pointerType!=='touch'||!e.isPrimary||!activeZone(e.clientX,e.clientY,.42))return;
      keyboard=false;touch={id:e.pointerId,x:e.clientX,y:e.clientY,initial:center,scrub:false};
    },{signal});
    deck.addEventListener('pointerup',e=>{
      if(touch?.id!==e.pointerId)return;
      const drag=touch;touch=null;suppressClickUntil=performance.now()+420;
      if(drag.scrub){
        // Settle the moving crest exactly on the last card, but do not pin it.
        setPreview(Math.round(positionAt(e.clientX)));return;
      }
      if(activeZone(e.clientX,e.clientY,.42)&&Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<9){
        const index=Math.round(positionAt(e.clientX));
        setPreview(index);setRoving(index);toggle(index);
      }
    },{signal});
    function cancelTouch(e){
      if(touch?.id!==e.pointerId)return;
      const initial=touch.initial;touch=null;setPreview(initial);
    }
    deck.addEventListener('pointercancel',cancelTouch,{signal});
    deck.addEventListener('lostpointercapture',cancelTouch,{signal});
    deck.addEventListener('pointerleave',e=>{if(e.pointerType!=='touch'&&!keyboard)setPreview(-1);},{signal});
    deck.addEventListener('click',e=>{
      const actual=e.target.closest('.card');
      if(e.detail===0){
        if(actual){setPreview(Number(actual.dataset.index));toggle(Number(actual.dataset.index));}
        return;
      }
      if((e.pointerType==='touch'||e.sourceCapabilities?.firesTouchEvents)&&performance.now()<suppressClickUntil)return;
      if(!actual&&!activeZone(e.clientX,e.clientY,.42))return;
      const index=actual?Number(actual.dataset.index):Math.round(positionAt(e.clientX));
      keyboard=false;setPreview(index);setRoving(index);toggle(index);
    },{signal});
    deck.addEventListener('focusout',e=>{if(!this.shadowRoot.contains(e.relatedTarget)&&keyboard)setPreview(-1);},{signal});
    function size(){
      const bounds=deck.getBoundingClientRect();
      widthRatio=bounds.width<620?.88:.73;gap=bounds.width*widthRatio/(n-1);
      w=Math.max(44,Math.min(bounds.width*.081,140));h=Math.min(bounds.height*.64,w*2.05);idleBottom=bounds.height*.12;
      scene.style.setProperty('--w',w+'px');scene.style.setProperty('--h',h+'px');
      scene.style.setProperty('--pad',Math.max(3,w*.057)+'px');scene.style.setProperty('--cardfont',Math.max(6,w*.076)+'px');
      wake();
    }
    function tick(t){
      frame=0;
      const dt=last?Math.max(.004,Math.min(.036,(t-last)/1000)):.016;last=t;
      let moving=false,prev=0,offset=0;
      const positions=[];
      for(let i=0;i<n;i++){
        const distance=center<0?0:Math.abs(i-center);
        const target=center<0?0:Math.exp(-.5*(distance/2.18)**2);
        const o=q[i];
        if(motion.matches){o.a=target;o.v=0;o.drive=target;}
        else{
          // The center takes the direct input first. Its shoulders feed into the
          // spring more slowly; a falling card retains velocity as the next rises.
          const rate=target>o.drive?52/(1+distance*.58):18;
          o.drive+=(target-o.drive)*(1-Math.exp(-dt*rate));
          if(Math.abs(target-o.drive)<.0004)o.drive=target;
          const stiffness=145-Math.min(distance,5)*6;
          o.v+=((o.drive-o.a)*stiffness-o.v*(15+Math.min(distance,4)*.7))*dt;
          o.a+=o.v*dt;
          if(Math.abs(target-o.a)<.0008&&Math.abs(o.v)<.006&&o.drive===target){o.a=target;o.v=0;}
          else moving=true;
        }
        const a=clamp(o.a);
        if(i>0)offset+=gap+(w*.53-gap)*Math.max(prev,a);
        positions.push(offset);prev=a;
      }
      const grow=positions[n-1]-(n-1)*gap;
      const left=Math.max(0,Math.floor(center)),right=Math.min(n-1,left+1);
      const growAt=center>=0?positions[left]+(positions[right]-positions[left])*(center-left)-center*gap:grow*.5;
      const middle=(n-1)*gap/2+Math.max(grow*.21,Math.min(grow*.79,growAt));
      for(let i=0;i<n;i++){
        const a=clamp(q[i].a),special=i===hero?.3*(1-a):0,d=i-center,x=positions[i]-middle;
        const tilt=57-a*54-special*2,scale=.91+special*.14+a*.16;
        const y=-a*h*.035,lean=center<0?0:Math.max(-13,Math.min(13,-d*4.5))*a;
        const tx=(x-w*.5).toFixed(2);
        cards[i].style.transform='translate3d('+tx+'px,'+y.toFixed(2)+'px,0) rotateZ('+lean.toFixed(2)+'deg) rotateX('+tilt.toFixed(2)+'deg) scale('+scale.toFixed(3)+')';
        cards[i].style.zIndex=String(20+Math.round(a*60)+(i===hero?1:0));
        cards[i].style.pointerEvents=a>.69?'auto':'none';
        const mobile=widthRatio>.8, directional=mobile?-24:-32;
        shadows[i].style.opacity=(a*(mobile?.48:.63)).toFixed(2);
        shadows[i].style.transform='translate3d('+(Number(tx)+a*w*(mobile?.10:.17)).toFixed(2)+'px,'+(idleBottom*(mobile?.54:.46)).toFixed(2)+'px,0) skewX('+directional+'deg) scaleY('+(a*(mobile?.28:.35)).toFixed(2)+')';
        shadows[i].style.zIndex='1';
      }
      if(!document.hidden&&moving)frame=requestAnimationFrame(tick);
    }
    const observer=new ResizeObserver(size);observer.observe(deck);
    motion.addEventListener('change',wake,{signal});
    document.addEventListener('visibilitychange',()=>{if(document.hidden){cancelAnimationFrame(frame);frame=0;}else wake();},{signal});
    this.#life=()=>{life.abort();observer.disconnect();cancelAnimationFrame(frame);scene.replaceChildren();};
    this.anchors=this.anchors;size();
  }
  disconnectedCallback(){this.#life?.();this.#life=undefined;}
}
if(!customElements.get('swatch-wave-rail'))customElements.define('swatch-wave-rail',SwatchWaveRail);
