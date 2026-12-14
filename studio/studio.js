import { swatches } from '../swatch-wave-ui.js';
const $=slug=>document.querySelector(slug==='wave-rail'?'swatch-wave-rail':'swatch-wave-'+slug);
const rail=$('wave-rail'),orb=$('color-orb'),tray=$('anchor-tray'),suggestions=$('palette-suggestions');
const comparison=$('palette-compare'),contrast=$('contrast-checker'),gradient=$('gradient-editor');
const status=document.querySelector('#studio-status');
const reference=comparison.palettes[0];
function sync(anchors){
  rail.anchors=anchors;tray.values=anchors;
  const swatchIndex=swatches.findIndex(s=>s.hex===anchors[0]);
  suggestions.alternate=swatchIndex<0?null:swatches[(swatchIndex+21)%swatches.length].hex;
  suggestions.anchors=anchors;
  if(anchors.length){
    comparison.palettes=[reference,suggestions.colors];
    const colors=suggestions.colors;
    contrast.colors={foreground:colors[0],background:colors[4]};
    gradient.stops=colors.length===5?[colors[1],colors[2],colors[3]]:gradient.stops;
  }
  status.textContent=anchors.length?anchors.length+' of 3 anchors. Related previews updated.':'Pin colors on the rail to build a palette.';
}
rail.addEventListener('wave-preview',e=>{orb.color=e.detail.hex;});
rail.addEventListener('wave-limit',()=>{status.textContent='Three anchors maximum. Remove an anchor before pinning another.';});
for(const element of [rail,tray]) element.addEventListener('wave-anchor-change',e=>sync(e.detail.anchors));
$('hue-strip').addEventListener('wave-color',e=>{orb.color=e.detail.hex;});
sync([]);
