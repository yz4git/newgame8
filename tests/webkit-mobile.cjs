const {webkit,devices}=require('playwright');
const assert=require('node:assert/strict');
const http=require('node:http');
const fs=require('node:fs');
const server=http.createServer((req,res)=>{
 if(new URL(req.url,'http://localhost').pathname!=='/'){res.writeHead(404);return res.end()}
 res.writeHead(200,{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store'});res.end(fs.readFileSync('index.html'));
});
(async()=>{
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 let browser;
 try{
  browser=await webkit.launch();
  const page=await browser.newPage({...devices['iPhone 13'],viewport:{width:844,height:390},screen:{width:844,height:390}});
  const errors=[];page.on('pageerror',e=>errors.push(String(e)));
  // Deliberate 2D mode isolates the input path from CI GPU limitations.
  await page.goto('http://127.0.0.1:'+server.address().port+'/?2d=1');
  await page.locator('#sprint').tap();
  await page.locator('#go').tap();
  await page.waitForFunction(()=>window.VESPER.state().mode==='play');
  // Test DOM TouchEvent delivery in WebKit. This is not physical iPhone multitouch.
  const checks=await page.evaluate(()=>{
   const S=document.querySelector('#stick'),A=document.querySelector('#atk'),D=document.querySelector('#dash');
   const make=(target,identifier,x,y)=>({target,identifier,clientX:x,clientY:y});
   const r=S.getBoundingClientRect(),a=make(S,1,r.right-5,r.top+r.height/2),b=make(A,2,0,0),c=make(D,3,0,0);
   function dispatch(type,target,touches,changedTouches){
    const ev=new Event(type,{bubbles:true,cancelable:true});
    Object.defineProperties(ev,{touches:{value:touches},changedTouches:{value:changedTouches}});
    target.dispatchEvent(ev);return ev.defaultPrevented;
   }
   const state=()=>window.VESPER.state().input;
   const checks=[];
   checks.push(dispatch('touchstart',S,[a,b],[a,b])&&state().x>.8&&state().held);
   checks.push(dispatch('touchend',A,[a],[b])&&state().x>.8&&!state().held);
   dispatch('touchstart',D,[a,c],[c]);checks.push(state().owners.dash==='t:3'&&state().owners.stick==='t:1');
   dispatch('touchcancel',S,[c],[a]);checks.push(state().x===0&&state().owners.dash==='t:3');
   dispatch('touchend',D,[],[c]);checks.push(Object.values(state().owners).every(x=>x===null));
   for(let type of ['gesturestart','gesturechange','gestureend','dblclick','contextmenu']){
    const ev=new Event(type,{bubbles:true,cancelable:true});document.dispatchEvent(ev);checks.push(ev.defaultPrevented);
   }
   dispatch('touchstart',S,[a],[a]);window.dispatchEvent(new Event('blur'));checks.push(state().x===0);
   checks.push(window.VESPER.state().cameraZoom===1,window.visualViewport.scale===1);
   return checks;
  });
  assert(checks.every(Boolean),JSON.stringify(checks));
  await page.locator('#mute').tap();assert.equal(await page.locator('#mute').textContent(),'×♪');
  await page.locator('#mute').tap();assert.equal(await page.locator('#mute').textContent(),'♪');
  await page.locator('#pause').tap();await page.waitForFunction(()=>window.VESPER.state().mode==='pause');
  await page.locator('#go').tap();await page.waitForFunction(()=>window.VESPER.state().mode==='play');
  await page.setViewportSize({width:390,height:844});
  await page.waitForFunction(()=>window.VESPER.state().input.x===0);
  fs.mkdirSync('qa',{recursive:true});await page.screenshot({path:'qa/webkit-portrait.png'});
  await page.setViewportSize({width:844,height:390});
  await page.screenshot({path:'qa/webkit-landscape.png'});
  assert.deepEqual(errors,[]);
  console.log('WebKit synthetic DOM input checks:',checks.length,'+ native single taps and resize');
 }finally{if(browser)await browser.close();server.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
