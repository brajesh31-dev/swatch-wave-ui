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
export class SwatchWaveGradientEditor extends HTMLElement {

  #stops=['#5B6687','#B88FAB','#F4D7AE'];
  constructor(){
    super();const r=this.attachShadow({mode:'open'});r.innerHTML="<style>:host{display:block;box-sizing:border-box;color:#303227;font:14px/1.45 system-ui,sans-serif}*{box-sizing:border-box}section{border:1px solid #a6a79791;border-radius:12px;padding:14px;background:#f5f3e9}h2{font:700 12px/1.3 'Courier New',monospace;margin:0 0 8px;letter-spacing:.12em;text-transform:uppercase}p{margin:9px 0 0}button,input,select{font:inherit;min-height:38px;color:inherit}button{cursor:pointer;border:1px solid #a6a797;border-radius:7px;padding:6px 12px;background:#faf8ef}button:disabled{opacity:.5;cursor:default}:is(button,input,select):focus-visible{outline:2px solid #365249;outline-offset:2px}input[type=color]{width:43px;padding:2px;border:1px solid #a6a797;border-radius:7px;background:#faf8ef}input[type=range]{width:100%;accent-color:#395f51}form,.row,.chips{display:flex;flex-wrap:wrap;gap:8px;align-items:center}.chip{min-height:40px;background:var(--sw);color:var(--fg);font-family:monospace;flex:1 1 70px}.chip:focus-visible{outline-offset:2px}.quiet{font-size:12px;color:#53594f}.block{display:block;margin:8px 0 4px}.status{min-height:1.45em}.demo{min-height:96px;border-radius:8px;border:1px solid #a6a797;display:grid;place-items:center;text-align:center;padding:14px;font-weight:700}</style><style>pre{white-space:pre-wrap;overflow-wrap:anywhere;font-size:13px}.stops label{margin:4px 8px 0 0}.gradient{min-height:105px}</style><section><h2>Gradient editor</h2><div class=\"demo gradient\" aria-hidden=\"true\"></div><label class=\"block\" for=\"angle\">Angle <output class=\"angle\">105°</output></label><input type=\"range\" id=\"angle\" aria-label=\"Gradient angle in degrees\" min=\"0\" max=\"360\" value=\"105\"><div class=\"row stops\"></div><pre></pre><button class=\"copy\" type=\"button\">Copy CSS</button><p class=\"quiet\" role=\"status\"></p></section>";
    r.querySelector('#angle').oninput=()=>this.#paint();r.querySelector('#angle').onchange=()=>this.#notify();
    r.querySelector('.copy').onclick=async()=>{r.querySelector('[role=status]').textContent=await clip(this.css)?'Copied CSS.':'Select the CSS to copy.';};this.#paint(true);
  }
  get stops(){return [...this.#stops];}
  set stops(values){if(!Array.isArray(values))return;const next=values.map(norm).filter(Boolean).slice(0,5);if(next.length>=2){this.#stops=next;this.#paint(true);}}
  get angle(){return Number(this.shadowRoot.querySelector('#angle').value);}
  get css(){return 'linear-gradient('+this.angle+'deg, '+this.#stops.join(', ')+')';}
  #notify(){emit(this,'wave-gradient',{angle:this.angle,stops:this.stops,css:this.css});}
  #paint(rebuild=false){
    const r=this.shadowRoot;r.querySelector('.gradient').style.background=this.css;r.querySelector('.angle').value=this.angle+'°';r.querySelector('pre').textContent=this.css;
    if(rebuild)r.querySelector('.stops').replaceChildren(...this.#stops.map((hex,i)=>{
      const label=document.createElement('label'),el=Object.assign(document.createElement('input'),{type:'color',value:hex});label.textContent='Stop '+(i+1)+' ';label.append(el);
      el.oninput=()=>{this.#stops[i]=norm(el.value);this.#paint();};el.onchange=()=>this.#notify();return label;
    }));
  }
}
if(!customElements.get('swatch-wave-gradient-editor'))customElements.define('swatch-wave-gradient-editor',SwatchWaveGradientEditor);
