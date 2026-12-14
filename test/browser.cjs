const assert=require('node:assert/strict');
const {readFile,mkdtemp,readdir,rm}=require('node:fs/promises');
const {createServer}=require('node:http');
const {join,resolve,extname}=require('node:path');
const {tmpdir}=require('node:os');
const {execFileSync}=require('node:child_process');
const {chromium}=require('playwright');
const root=resolve(__dirname,'../dist');
const packagesRoot=resolve(__dirname,'../artifacts');
const tag=slug=>slug==='wave-rail'?'swatch-wave-rail':'swatch-wave-'+slug;
const mime={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.json':'application/json; charset=utf-8'};
(async()=>{
 const {components}=await import('../scripts/catalog.mjs');
 const installed=await mkdtemp(join(tmpdir(),'swatch-wave-install-'));
 let browser,server;
 try{
  const names=(await readdir(packagesRoot)).filter(f=>f.endsWith('.tgz'));
  assert.equal(names.length,9,'run npm run pack before browser checks');
  execFileSync('npm',['install','--offline','--ignore-scripts','--no-audit','--no-fund',...names.map(n=>join(packagesRoot,n))],{cwd:installed,env:{...process.env,npm_config_cache:join(installed,'cache')},stdio:'pipe'});
  server=createServer(async(req,res)=>{
    const url=new URL(req.url,'http://localhost');
    if(url.pathname.startsWith('/test-install/')){
      const slug=url.pathname.split('/')[2];
      if(slug!=='umbrella'&&!components.includes(slug)){res.writeHead(404).end();return;}
      const p=slug==='umbrella'?'swatch-wave-ui':'swatch-wave-ui-'+slug;
      const main=slug==='umbrella'?'swatch-wave-ui':slug;
      res.setHeader('Content-Type',mime['.html']);res.end('<!doctype html><script type="module" src="/installed/@brajesh31-dev/'+p+'/'+main+'.js"></script>');
      return;
    }
    const mount=url.pathname.startsWith('/installed/')?join(installed,'node_modules'):root;
    let pathname=decodeURIComponent(url.pathname.replace(/^\/installed\//,'/'));
    if(pathname.endsWith('/'))pathname+='index.html';
    const file=resolve(mount,'.'+pathname);
    if(!file.startsWith(mount+'/')){res.writeHead(403).end();return;}
    try{
      const data=await readFile(file);res.setHeader('Content-Type',mime[extname(file)]??'text/plain; charset=utf-8');res.end(data);
    }catch{res.writeHead(404).end();}
  });
  await new Promise(r=>server.listen(0,'127.0.0.1',r));
  const host='http://127.0.0.1:'+server.address().port;
  browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox']});
  const desktop=await browser.newContext({viewport:{width:1740,height:722},permissions:['clipboard-read','clipboard-write']});
  const page=await desktop.newPage(),errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  await page.goto(host+'/');await page.locator('.card').last().waitFor({state:'attached'});
  assert.equal(await page.locator('.card').count(),69);
  await page.mouse.move(642,463);
  await page.waitForFunction(()=>document.querySelector('#hex').textContent!=='#E5E2D9');
  const preview=await page.locator('#hex').textContent();await page.mouse.click(642,463);
  assert.equal(await page.locator('.anchor').first().textContent(),preview);
  assert.equal(await page.locator('.result').count(),5);
  await page.locator('#copy').click();await page.waitForFunction(()=>document.querySelector('#status').textContent==='Copied');
  await page.locator('#clear').click();assert.equal(await page.locator('.anchor').count(),0);
  await page.reload();await page.keyboard.press('Tab');assert.equal(await page.locator(':focus').getAttribute('data-index'),'34');
  await page.keyboard.press('ArrowRight');assert.equal(await page.locator(':focus').getAttribute('data-index'),'35');
  await page.keyboard.press('Space');assert.equal(await page.locator('.anchor').count(),1);
  await page.keyboard.press('Escape');await page.waitForFunction(()=>document.querySelector('#hex').textContent==='#E5E2D9');
  await page.goto(host+'/studio/');await page.waitForFunction(()=>customElements.get('swatch-wave-gradient-editor'));
  const cards=page.locator('swatch-wave-rail .card');
  const railBox=await page.locator('swatch-wave-rail .deck').boundingBox();
  const railX=index=>railBox.x+railBox.width*(.135+.73*index/68);
  const railY=railBox.y+railBox.height*.68;
  const captureAngles=async (indices,subject)=>{
    await page.evaluate(({indices,subject})=>{
      const rail=document.querySelector('swatch-wave-rail'), cards=rail.shadowRoot.querySelectorAll('.card');
      window.swatchFrameEvidence=null;
      rail.addEventListener('wave-preview',e=>{
        if(e.detail.hex!==subject)return;
        const frames=[];
        const record=()=>{
          frames.push(indices.map(i=>Number(cards[i].style.transform.match(/rotateX\(([-.\d]+)deg\)/)?.[1])));
          if(frames.length<24)requestAnimationFrame(record);else window.swatchFrameEvidence=frames;
        };
        requestAnimationFrame(record);
      },{once:true});
    },{indices,subject});
  };
  await page.mouse.move(2,2);
  await captureAngles([23,25],'#294489');
  await page.mouse.move(railX(23),railY);
  await page.waitForFunction(()=>window.swatchFrameEvidence);
  const opening=await page.evaluate(()=>window.swatchFrameEvidence);
  assert.ok(opening[0][0]>15&&opening.at(-1)[0]<8,'normal motion passes through an opening arc');
  assert.ok(opening.some(([center,side])=>center<22&&side>center+12),'side cards lag and open less than the crest');
  assert.ok(Number(await page.locator('swatch-wave-rail .cast').nth(23).evaluate(x=>x.style.opacity))>.45,'a tall crest casts a separate ground shadow');
  await captureAngles([23,48],'#D8BD56');
  await page.mouse.move(railX(48),railY);
  await page.waitForFunction(()=>window.swatchFrameEvidence);
  const crossfall=await page.evaluate(()=>window.swatchFrameEvidence);
  assert.ok(crossfall.some(([previous,next])=>previous>8&&previous<50&&next>8&&next<50),'old and new crests animate concurrently');
  assert.ok(crossfall.at(-1)[0]>50&&crossfall.at(-1)[1]<8,'old crest falls while next crest settles upright');
  await page.mouse.move(2,2);
  assert.equal(await cards.nth(34).locator('.area').evaluate(el=>getComputedStyle(el).backgroundColor),'rgb(67, 139, 121)','standalone rail retains the painted swatch fill');
  await cards.nth(34).focus();await page.keyboard.press('ArrowRight');await page.keyboard.press('Space');
  assert.equal(await page.locator('swatch-wave-anchor-tray .chip').count(),1);
  assert.equal(await page.locator('swatch-wave-palette-suggestions .chip').count(),5);
  await page.keyboard.press('ArrowRight');await page.keyboard.press('Space');await page.keyboard.press('ArrowRight');await page.keyboard.press('Enter');await page.keyboard.press('ArrowRight');await page.keyboard.press('Space');
  assert.equal(await page.locator('swatch-wave-anchor-tray .chip').count(),3);
  assert.match(await page.locator('#studio-status').textContent(),/maximum/);
  await page.locator('swatch-wave-anchor-tray .chip').first().click();
  assert.equal(await page.locator('swatch-wave-anchor-tray .chip').count(),2);
  await page.locator('swatch-wave-anchor-tray .clear').click();
  assert.equal(await page.locator('swatch-wave-palette-suggestions .chip').count(),0);
  const comparison=page.locator('swatch-wave-palette-compare input');
  await comparison.focus();await page.keyboard.press('End');
  assert.equal(await page.locator('swatch-wave-palette-compare output').textContent(),'100%');
  await page.evaluate(()=>document.querySelector('swatch-wave-contrast-checker').colors={foreground:'#000000',background:'#FFFFFF'});
  assert.match(await page.locator('swatch-wave-contrast-checker [role=status]').textContent(),/^21.00:1.*AAA normal passes/);
  await page.evaluate(()=>document.querySelector('swatch-wave-contrast-checker').colors={foreground:'#FFFFFF',background:'#FFFFFF'});
  assert.match(await page.locator('swatch-wave-contrast-checker [role=status]').textContent(),/^1.00:1.*AA normal fails/);
  await page.locator('swatch-wave-gradient-editor input[type=range]').focus();await page.keyboard.press('Home');
  assert.match(await page.locator('swatch-wave-gradient-editor pre').textContent(),/^linear-gradient\(0deg/);
  await page.locator('swatch-wave-gradient-editor .copy').click();
  assert.match(await page.evaluate(()=>navigator.clipboard.readText()),/^linear-gradient\(0deg/);
  await page.locator('swatch-wave-hue-strip #hue').focus();await page.keyboard.press('End');
  assert.equal(await page.locator('swatch-wave-hue-strip .angle').textContent(),'359°');
  await page.waitForFunction(()=>document.querySelector('swatch-wave-color-orb').color?.length===7);
  const phone=await (await browser.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true,reducedMotion:'reduce'})).newPage();
  phone.on('pageerror',e=>errors.push(e.message));
  await phone.goto(host+'/');await phone.touchscreen.tap(171,538);assert.equal(await phone.locator('.anchor').count(),1);
  for(const slug of [...components,'studio']){
    const response=await phone.goto(host+'/'+slug+'/');assert.equal(response.status(),200);
    const selector=tag(slug==='studio'?'wave-rail':slug);
    await phone.waitForFunction(t=>customElements.get(t),selector);
    assert.equal(await phone.evaluate(()=>document.documentElement.scrollWidth),390,slug+' overflows');
    if(slug==='color-orb'){
      const canvas=phone.locator('swatch-wave-color-orb canvas');
      await canvas.waitFor();await phone.waitForTimeout(50);
      const image=await canvas.evaluate(el=>el.toDataURL());
      await phone.waitForTimeout(70);assert.equal(await canvas.evaluate(el=>el.toDataURL()),image,'reduced-motion orb must be static');
    }
  }
  await phone.locator('swatch-wave-rail').scrollIntoViewIfNeeded();
  const deck=await phone.locator('swatch-wave-rail .deck').boundingBox();
  const fingers=await phone.context().newCDPSession(phone);
  const y=Math.round(deck.y+deck.height*.68),x=Math.round(deck.x+deck.width*.25);
  await fingers.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x,y}]});
  for(const f of [.33,.43,.55,.65,.72]){
    await fingers.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:Math.round(deck.x+deck.width*f),y}]});
  }
  await fingers.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
  assert.equal(await phone.locator('swatch-wave-anchor-tray .chip').count(),0,'horizontal thumb scrub previews without anchoring');
  await phone.waitForFunction(()=>document.querySelector('swatch-wave-color-orb').color==='#AE6532');
  const reduced=phone.locator('swatch-wave-rail .card').nth(51);
  await phone.waitForFunction(()=>{
    const pose=document.querySelector('swatch-wave-rail').shadowRoot.querySelectorAll('.card')[51].style.transform;
    return Number(pose.match(/rotateX\(([-.\d]+)deg\)/)?.[1])===3&&Number(pose.match(/rotateZ\(([-.\d]+)deg\)/)?.[1])===0;
  });
  const settled=await reduced.evaluate(el=>el.style.transform);await phone.waitForTimeout(90);
  assert.equal(await reduced.evaluate(el=>el.style.transform),settled,'reduced motion commits the rail pose with no follow-through');
  await phone.touchscreen.tap(deck.x+deck.width*.44,deck.y+deck.height*.68);
  assert.equal(await phone.locator('swatch-wave-anchor-tray .chip').count(),1,'a touch tap anchors once');
  for(const slug of [...components,'umbrella']){
    await page.goto(host+'/test-install/'+slug);
    await page.waitForFunction(t=>customElements.get(t),tag(slug==='umbrella'?'wave-rail':slug));
    const registered=await page.evaluate(tags=>tags.filter(t=>customElements.get(t)),components.map(tag));
    assert.deepEqual(registered,slug==='umbrella'?components.map(tag):[tag(slug)],slug+' register set');
  }
  assert.deepEqual(errors,[]);
  console.log('PASS: original root, staged rail opening/crossfall and cast shadows, normal keyboard, real mobile thumb scrub and tap, WCAG boundaries, Clipboard, 8 standalone routes at 390 px/reduced motion, and 9 offline install registration checks.');
 }finally{
  await browser?.close();
  if(server)await new Promise(r=>server.close(r));
  await rm(installed,{recursive:true,force:true});
 }
})().catch(error=>{console.error(error);process.exitCode=1;});
