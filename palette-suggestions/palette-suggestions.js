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
function mix(a,b,t){const y=rgb(b);return '#'+rgb(a).map((v,i)=>Math.round(v+(y[i]-v)*t).toString(16).padStart(2,'0')).join('').toUpperCase();}
export class SwatchWavePaletteSuggestions extends HTMLElement {

  #anchors=[];#colors=[];#alternate=null;
  constructor(){
    super();const r=this.attachShadow({mode:'open'});r.innerHTML="<style>:host{display:block;box-sizing:border-box;color:#303227;font:14px/1.45 system-ui,sans-serif}*{box-sizing:border-box}section{border:1px solid #a6a79791;border-radius:12px;padding:14px;background:#f5f3e9}h2{font:700 12px/1.3 'Courier New',monospace;margin:0 0 8px;letter-spacing:.12em;text-transform:uppercase}p{margin:9px 0 0}button,input,select{font:inherit;min-height:38px;color:inherit}button{cursor:pointer;border:1px solid #a6a797;border-radius:7px;padding:6px 12px;background:#faf8ef}button:disabled{opacity:.5;cursor:default}:is(button,input,select):focus-visible{outline:2px solid #365249;outline-offset:2px}input[type=color]{width:43px;padding:2px;border:1px solid #a6a797;border-radius:7px;background:#faf8ef}input[type=range]{width:100%;accent-color:#395f51}form,.row,.chips{display:flex;flex-wrap:wrap;gap:8px;align-items:center}.chip{min-height:40px;background:var(--sw);color:var(--fg);font-family:monospace;flex:1 1 70px}.chip:focus-visible{outline-offset:2px}.quiet{font-size:12px;color:#53594f}.block{display:block;margin:8px 0 4px}.status{min-height:1.45em}.demo{min-height:96px;border-radius:8px;border:1px solid #a6a797;display:grid;place-items:center;text-align:center;padding:14px;font-weight:700}</style><section><h2>Suggested palettes</h2><div class=\"chips\" aria-label=\"Suggested colors\"></div><p class=\"quiet status\" role=\"status\"></p><button type=\"button\" class=\"copy\">Copy palette</button></section>";
    r.querySelector('.copy').onclick=()=>this.#copy(this.#colors.join(', '));
    this.#render();
  }
  get anchors(){return [...this.#anchors];}
  set anchors(values){this.#anchors=[...new Set(Array.isArray(values)?values.map(norm).filter(Boolean):[])].slice(0,3);this.#render();}
  get alternate(){return this.#alternate;}
  set alternate(value){this.#alternate=norm(value);this.#render();}
  get colors(){return [...this.#colors];}
  async #copy(value){if(!value)return;this.shadowRoot.querySelector('[role=status]').textContent=await clip(value)?'Copied.':'Copy from the color labels.';emit(this,'wave-export',{text:value});}
  #render(){
    const [a,b0,c]=this.#anchors,r=this.shadowRoot;
    const b=b0??this.#alternate??(a?mix(a,'#EEE3CF',.56):null);
    this.#colors=!a?[]:c?[mix(a,'#141814',.6),a,b,c,mix(c,'#F4F0E5',.65)]:[mix(a,'#18221C',.65),a,mix(a,b,.5),b,mix(b,'#F8F5EC',.7)];
    r.querySelector('.chips').replaceChildren(...this.#colors.map(hex=>{
      const el=setSwatch(Object.assign(document.createElement('button'),{type:'button',className:'chip',textContent:hex}),hex);el.setAttribute('aria-label','Copy '+hex);el.onclick=()=>this.#copy(hex);return el;
    }));
    r.querySelector('.copy').disabled=!a;
    r.querySelector('[role=status]').textContent=a?'Select a chip to copy it.':'Add an anchor to suggest a palette.';
  }
}
if(!customElements.get('swatch-wave-palette-suggestions'))customElements.define('swatch-wave-palette-suggestions',SwatchWavePaletteSuggestions);
