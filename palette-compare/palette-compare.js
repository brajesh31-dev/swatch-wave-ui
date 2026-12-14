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
export class SwatchWavePaletteCompare extends HTMLElement {

  #a=['#303A39','#6C8F87','#C0CDBB','#F3EEE1'];#b=['#4F3758','#9C6585','#D394AB','#F6D3C3'];
  constructor(){super();const r=this.attachShadow({mode:'open'});r.innerHTML="<style>:host{display:block;box-sizing:border-box;color:#303227;font:14px/1.45 system-ui,sans-serif}*{box-sizing:border-box}section{border:1px solid #a6a79791;border-radius:12px;padding:14px;background:#f5f3e9}h2{font:700 12px/1.3 'Courier New',monospace;margin:0 0 8px;letter-spacing:.12em;text-transform:uppercase}p{margin:9px 0 0}button,input,select{font:inherit;min-height:38px;color:inherit}button{cursor:pointer;border:1px solid #a6a797;border-radius:7px;padding:6px 12px;background:#faf8ef}button:disabled{opacity:.5;cursor:default}:is(button,input,select):focus-visible{outline:2px solid #365249;outline-offset:2px}input[type=color]{width:43px;padding:2px;border:1px solid #a6a797;border-radius:7px;background:#faf8ef}input[type=range]{width:100%;accent-color:#395f51}form,.row,.chips{display:flex;flex-wrap:wrap;gap:8px;align-items:center}.chip{min-height:40px;background:var(--sw);color:var(--fg);font-family:monospace;flex:1 1 70px}.chip:focus-visible{outline-offset:2px}.quiet{font-size:12px;color:#53594f}.block{display:block;margin:8px 0 4px}.status{min-height:1.45em}.demo{min-height:96px;border-radius:8px;border:1px solid #a6a797;display:grid;place-items:center;text-align:center;padding:14px;font-weight:700}</style><style>.compare{position:relative;height:120px;overflow:hidden;padding:0}.layer{position:absolute;inset:0;display:flex}.layer span{flex:1;background:var(--sw)}.after{clip-path:inset(0 calc(100% - var(--reveal)) 0 0)}.edge{position:absolute;left:var(--reveal);height:100%;width:2px;background:#fff;box-shadow:0 0 2px #202020}</style><section><h2>Palette compare</h2><div class=\"demo compare\" aria-hidden=\"true\"><div class=\"layer before\"></div><div class=\"layer after\"></div><div class=\"edge\"></div></div><label class=\"block\" for=\"split\">Palette B reveal <output>50%</output></label><input id=\"split\" aria-label=\"Palette B reveal\" type=\"range\" min=\"0\" max=\"100\" value=\"50\"><p class=\"quiet\"></p></section>";r.querySelector('input').oninput=()=>{this.#paint();emit(this,'wave-compare',{split:this.split});};this.#paint();}
  get split(){return Number(this.shadowRoot.querySelector('input').value);}
  set split(value){if(Number.isFinite(+value)){this.shadowRoot.querySelector('input').value=String(+value);this.#paint();}}
  get palettes(){return [this.#a.slice(),this.#b.slice()];}
  set palettes(input){if(!Array.isArray(input))return;const sets=input.slice(0,2).map(s=>Array.isArray(s)?s.map(norm).filter(Boolean).slice(0,10):[]);if(sets.length===2&&sets.every(s=>s.length)){[this.#a,this.#b]=sets;this.#paint();}}
  #paint(){
    const r=this.shadowRoot;const make=colors=>colors.map(hex=>setSwatch(document.createElement('span'),hex));
    r.querySelector('.before').replaceChildren(...make(this.#a));r.querySelector('.after').replaceChildren(...make(this.#b));
    const val=this.split+'%';r.querySelector('.compare').style.setProperty('--reveal',val);r.querySelector('output').value=val;
    r.querySelector('.quiet').textContent='Palette A: '+this.#a.join(' · ')+' / Palette B: '+this.#b.join(' · ');
  }
}
if(!customElements.get('swatch-wave-palette-compare'))customElements.define('swatch-wave-palette-compare',SwatchWavePaletteCompare);
