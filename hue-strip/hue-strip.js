// Copyright (c) 2026 Brajesh Kumar. MIT licensed.
const norm=value=>typeof value==='string'&&/^#[a-f\d]{6}$/i.test(value)?value.toUpperCase():null;
const rgb=hex=>[1,3,5].map(i=>Number.parseInt(hex.slice(i,i+2),16));
const lum=c=>rgb(c).map(v=>v/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4).reduce((x,v,i)=>x+v*[.2126,.7152,.0722][i],0);
const fg=c=>lum(c)>.179?'#000000':'#FFFFFF';
const emit=(el,name,detail)=>el.dispatchEvent(new CustomEvent(name,{bubbles:true,composed:true,detail}));
const setSwatch=(el,hex)=>{el.style.setProperty('--sw',hex);el.style.setProperty('--fg',fg(hex));return el;};
async function clip(value){
  try{await navigator.clipboard.writeText(value);return true;}catch{
    const input=Object.assign(document.createElement('textarea'),{value});input.style.cssText='position:fixed;left:-9999px;top:0';const active=document.activeElement?.shadowRoot?.activeElement??document.activeElement;
    document.body.append(input);input.select();let copied=false;try{copied=document.execCommand('copy');}catch{}input.remove();active?.focus({preventScroll:true});return copied;
  }
}
export class SwatchWaveHueStrip extends HTMLElement {

  #hex='#000000';
  constructor(){
    super();const r=this.attachShadow({mode:'open'});r.innerHTML="<style>:host{display:block;box-sizing:border-box;color:#303227;font:14px/1.45 system-ui,sans-serif}*{box-sizing:border-box}section{border:1px solid #a6a79791;border-radius:12px;padding:14px;background:#f5f3e9}h2{font:700 12px/1.3 'Courier New',monospace;margin:0 0 8px;letter-spacing:.12em;text-transform:uppercase}p{margin:9px 0 0}button,input,select{font:inherit;min-height:38px;color:inherit}button{cursor:pointer;border:1px solid #a6a797;border-radius:7px;padding:6px 12px;background:#faf8ef}button:disabled{opacity:.5;cursor:default}:is(button,input,select):focus-visible{outline:2px solid #365249;outline-offset:2px}input[type=color]{width:43px;padding:2px;border:1px solid #a6a797;border-radius:7px;background:#faf8ef}input[type=range]{width:100%;accent-color:#395f51}form,.row,.chips{display:flex;flex-wrap:wrap;gap:8px;align-items:center}.chip{min-height:40px;background:var(--sw);color:var(--fg);font-family:monospace;flex:1 1 70px}.chip:focus-visible{outline-offset:2px}.quiet{font-size:12px;color:#53594f}.block{display:block;margin:8px 0 4px}.status{min-height:1.45em}.demo{min-height:96px;border-radius:8px;border:1px solid #a6a797;display:grid;place-items:center;text-align:center;padding:14px;font-weight:700}</style><style>.hue{height:28px;border-radius:6px;position:relative;background:linear-gradient(90deg,#e34747,#e3e347,#47e347,#47e3e3,#4747e3,#e347e3,#e34747)}.hue:after{content:'';position:absolute;left:var(--mark);top:0;bottom:0;border-left:2px solid white;filter:drop-shadow(0 0 2px #000)}</style><section><h2>Hue strip</h2><div class=\"hue\"></div><label class=\"block\" for=\"hue\">Hue <output class=\"angle\">155°</output></label><input id=\"hue\" aria-label=\"Hue in degrees\" type=\"range\" min=\"0\" max=\"359\" value=\"155\"><label class=\"block\" for=\"light\">Lightness <output class=\"light\">50%</output></label><input id=\"light\" aria-label=\"Lightness percent\" type=\"range\" min=\"10\" max=\"90\" value=\"50\"><div class=\"row\"><button class=\"chip\" type=\"button\">#000000</button><p class=\"quiet\" role=\"status\"></p></div></section>";r.querySelectorAll('input').forEach(el=>{el.oninput=()=>this.#paint();el.onchange=()=>emit(this,'wave-color',{hex:this.color});});
    r.querySelector('button').onclick=async()=>{r.querySelector('[role=status]').textContent=(await clip(this.color)?'Copied ':'Selected ')+this.color;emit(this,'wave-color',{hex:this.color});};this.#paint();
  }
  get color(){return this.#hex;}
  get hue(){return Number(this.shadowRoot.querySelector('#hue').value);}
  set hue(value){if(Number.isFinite(+value)){this.shadowRoot.querySelector('#hue').value=String(+value);this.#paint();}}
  #paint(){
    const r=this.shadowRoot,h=this.hue,l=Number(r.querySelector('#light').value),s=.54;
    const a=s*Math.min(l/100,1-l/100),c=n=>{const k=(n+h/30)%12;return Math.round(255*(l/100-a*Math.max(-1,Math.min(k-3,9-k,1)))).toString(16).padStart(2,'0');};
    this.#hex=('#'+c(0)+c(8)+c(4)).toUpperCase();
    r.querySelector('.angle').value=h+'°';r.querySelector('.light').value=l+'%';
    const b=r.querySelector('button');b.textContent=this.color;b.setAttribute('aria-label','Copy '+this.color);setSwatch(b,this.color);r.querySelector('.hue').style.setProperty('--mark',(100*h/359)+'%');
  }
}
if(!customElements.get('swatch-wave-hue-strip'))customElements.define('swatch-wave-hue-strip',SwatchWaveHueStrip);
