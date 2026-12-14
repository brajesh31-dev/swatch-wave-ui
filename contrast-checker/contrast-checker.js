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
export class SwatchWaveContrastChecker extends HTMLElement {

  constructor(){
    super();const r=this.attachShadow({mode:'open'});r.innerHTML="<style>:host{display:block;box-sizing:border-box;color:#303227;font:14px/1.45 system-ui,sans-serif}*{box-sizing:border-box}section{border:1px solid #a6a79791;border-radius:12px;padding:14px;background:#f5f3e9}h2{font:700 12px/1.3 'Courier New',monospace;margin:0 0 8px;letter-spacing:.12em;text-transform:uppercase}p{margin:9px 0 0}button,input,select{font:inherit;min-height:38px;color:inherit}button{cursor:pointer;border:1px solid #a6a797;border-radius:7px;padding:6px 12px;background:#faf8ef}button:disabled{opacity:.5;cursor:default}:is(button,input,select):focus-visible{outline:2px solid #365249;outline-offset:2px}input[type=color]{width:43px;padding:2px;border:1px solid #a6a797;border-radius:7px;background:#faf8ef}input[type=range]{width:100%;accent-color:#395f51}form,.row,.chips{display:flex;flex-wrap:wrap;gap:8px;align-items:center}.chip{min-height:40px;background:var(--sw);color:var(--fg);font-family:monospace;flex:1 1 70px}.chip:focus-visible{outline-offset:2px}.quiet{font-size:12px;color:#53594f}.block{display:block;margin:8px 0 4px}.status{min-height:1.45em}.demo{min-height:96px;border-radius:8px;border:1px solid #a6a797;display:grid;place-items:center;text-align:center;padding:14px;font-weight:700}</style><section><h2>Contrast checker</h2><div class=\"row\"><label>Text <input class=\"text\" type=\"color\" value=\"#303227\"></label><label>Background <input class=\"back\" type=\"color\" value=\"#F2F0E6\"></label><button type=\"button\">Swap colors</button></div><div class=\"demo\" style=\"margin-top:8px\">The quick brown fox jumps.</div><p role=\"status\"></p></section>";
    r.querySelectorAll('input').forEach(el=>el.oninput=()=>this.#paint(true));
    r.querySelector('button').onclick=()=>{const {foreground,background}=this.colors;this.colors={foreground:background,background:foreground};this.#paint(true);};this.#paint();
  }
  get colors(){const r=this.shadowRoot;return {foreground:norm(r.querySelector('.text').value),background:norm(r.querySelector('.back').value)};}
  set colors({foreground,background}={}){const r=this.shadowRoot;if(norm(foreground))r.querySelector('.text').value=foreground;if(norm(background))r.querySelector('.back').value=background;this.#paint();}
  #paint(change=false){
    const r=this.shadowRoot,{foreground,background}=this.colors;const a=lum(foreground),b=lum(background),ratio=(Math.max(a,b)+.05)/(Math.min(a,b)+.05);
    Object.assign(r.querySelector('.demo').style,{color:foreground,background});
    const normal=ratio>=4.5,large=ratio>=3,enhanced=ratio>=7;
    r.querySelector('[role=status]').textContent=ratio.toFixed(2)+':1 — AA normal '+(normal?'passes':'fails')+' · AA large '+(large?'passes':'fails')+' · AAA normal '+(enhanced?'passes':'fails');
    if(change)emit(this,'wave-contrast',{ratio,normal,large,enhanced,foreground,background});
  }
}
if(!customElements.get('swatch-wave-contrast-checker'))customElements.define('swatch-wave-contrast-checker',SwatchWaveContrastChecker);
