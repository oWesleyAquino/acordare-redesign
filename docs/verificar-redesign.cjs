const fs=require('node:fs'),path=require('node:path'),{spawn}=require('node:child_process');
const out=path.join(__dirname,'evidencias-2026-11-21');fs.mkdirSync(out,{recursive:true});
const tests=[],errors=[],failed=[];let ws,chrome,id=0;const pending=new Map(),delay=ms=>new Promise(r=>setTimeout(r,ms));
function check(name,value,detail){tests.push({name,passed:!!value,detail});}
function send(method,params={}){return new Promise((resolve,reject)=>{const n=++id;const timer=setTimeout(()=>{pending.delete(n);reject(Error(method))},15000);pending.set(n,{resolve,reject,timer});ws.send(JSON.stringify({id:n,method,params}))})}
async function ev(expression){const r=await send('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true});if(r.exceptionDetails)throw Error(JSON.stringify(r.exceptionDetails));return r.result.value}
async function navigate(route){await send('Page.navigate',{url:'http://localhost:3313'+route});for(let i=0;i<100;i++){await delay(100);if(await ev('document.readyState==="complete" && !!document.querySelector("footer")'))break}await delay(500)}
async function shot(name,width){await ev('window.scrollTo(0,0)');await delay(300);const height=await ev('document.documentElement.scrollHeight');const r=await send('Page.captureScreenshot',{format:'png',captureBeyondViewport:true,clip:{x:0,y:0,width,height,scale:1}});fs.writeFileSync(path.join(out,name+'.png'),Buffer.from(r.data,'base64'))}
(async()=>{try{
chrome=spawn('C:/Program Files/Google/Chrome/Application/chrome.exe',['--headless=new','--remote-debugging-port=0','--user-data-dir='+path.join(out,'perfil-chrome-'+process.pid),'--no-first-run','--no-default-browser-check','--disable-extensions','--disable-background-networking','about:blank'],{stdio:'ignore',windowsHide:true,env:{...process.env,TEMP:out,TMP:out}});
const pf=path.join(out,'perfil-chrome-'+process.pid,'DevToolsActivePort');for(let i=0;i<100&&!fs.existsSync(pf);i++)await delay(100);
const port=fs.readFileSync(pf,'utf8').split(/\r?\n/)[0],tabs=await(await fetch('http://127.0.0.1:'+port+'/json/list')).json();ws=new WebSocket(tabs.find(t=>t.type==='page').webSocketDebuggerUrl);await new Promise((res,rej)=>{ws.onopen=res;ws.onerror=rej});
ws.onmessage=e=>{const m=JSON.parse(e.data);if(m.id&&pending.has(m.id)){const p=pending.get(m.id);clearTimeout(p.timer);pending.delete(m.id);m.error?p.reject(Error(JSON.stringify(m.error))):p.resolve(m.result)}if(m.method==='Runtime.exceptionThrown')errors.push(m.params.exceptionDetails.text);if(m.method==='Network.loadingFailed'&&!m.params.canceled)failed.push(m.params.errorText)};
await send('Runtime.enable');await send('Page.enable');await send('Network.enable');
await send('Page.addScriptToEvaluateOnNewDocument',{source:`window.__metrics={cls:0,lcp:0,longTasks:0};try{new PerformanceObserver(l=>{for(const e of l.getEntries())if(!e.hadRecentInput)window.__metrics.cls+=e.value}).observe({type:'layout-shift',buffered:true});new PerformanceObserver(l=>{for(const e of l.getEntries())window.__metrics.lcp=e.startTime}).observe({type:'largest-contentful-paint',buffered:true});new PerformanceObserver(l=>{window.__metrics.longTasks+=l.getEntries().length}).observe({type:'longtask',buffered:true})}catch{}`});
for(const route of ['/','/ambientes','/nossa-historia']){
 await navigate(route);check('Rota '+route,await ev('document.querySelectorAll("h1").length===1'));
 for(const width of [360,390,768,1024,1440]){
 await send('Emulation.setDeviceMetricsOverride',{width,height:1000,deviceScaleFactor:1,mobile:width<768});await delay(150);
 await ev('document.querySelectorAll("img").forEach(i=>i.loading="eager")');await delay(650);
 const data=await ev('({width:innerWidth,scroll:document.documentElement.scrollWidth,images:[...document.images].filter(i=>!i.complete||!i.naturalWidth).map(i=>i.currentSrc),font:getComputedStyle(document.querySelector("h1")).fontFamily})');
 check('Sem overflow '+route+' '+width,data.scroll<=width,data);check('Imagens '+route+' '+width,data.images.length===0,data.images);
 await shot((route==='/'?'home':route.slice(1))+'-'+width,width);
 }
}
await navigate('/ambientes');check('Galeria inicial 5 ambientes',await ev('document.querySelectorAll(".gallery-card").length===5'));
await ev('document.querySelectorAll(".filters button")[1].click()');await delay(100);check('Filtro exibe um ambiente',await ev('document.querySelectorAll(".gallery-card").length===1'));
await navigate('/');await send('Emulation.setDeviceMetricsOverride',{width:390,height:844,deviceScaleFactor:1,mobile:true});await delay(100);
await ev('document.querySelector(".mobile-menu").click()');await delay(100);check('Menu abre',await ev('document.querySelector(".mobile-menu").getAttribute("aria-expanded")==="true"'));
await ev('document.querySelector(".mobile-panel a").focus()');await send('Input.dispatchKeyEvent',{type:'keyDown',key:'Escape',code:'Escape'});await delay(100);check('Escape fecha e retorna foco',await ev('!document.querySelector(".mobile-panel")&&document.activeElement===document.querySelector(".mobile-menu")'));
await ev('document.querySelectorAll(".hero-navigation>button")[2].click()');await delay(100);check('Banner avança e mantém CTA',await ev('document.querySelector(".hero-copy h1").textContent.includes("Sua casa")&&!!document.querySelector(".hero-fixed-actions a")'));
await ev('document.querySelectorAll(".slider-controls button")[1].click()');await delay(100);check('Inspiração avança',await ev('document.querySelector(".slider-meta h3").textContent==="Dormitórios"'));
check('Mapa e busca presentes',await ev('!!document.querySelector(".leaflet-container")&&!!document.querySelector(".search-wrap input")'));
await ev('document.querySelector(".search-wrap input").focus()');await send('Input.insertText',{text:'Santa Rosa'});await delay(100);check('Busca lojas',await ev('document.querySelectorAll(".store-list-item").length===3'));
await ev('document.querySelector(".store-list-item").click()');await delay(100);check('Detalhes da loja',await ev('!!document.querySelector(".store-detail")&&document.querySelectorAll(".store-actions a").length>0'));
await ev('document.querySelector(".intro-photo-wrap").scrollIntoView({behavior:"instant"})');await delay(150);check('Motion responde ao scroll',await ev('document.querySelector(".intro-photo-wrap").style.getPropertyValue("--space-shift")!==""'));
await send('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'reduce'}]});await delay(150);check('Movimento reduzido sem transformação',await ev('getComputedStyle(document.querySelector(".intro-photo img")).transform==="none"&&document.querySelector(".hero-rotation").disabled'));
const metrics=await ev('window.__metrics');fs.writeFileSync(path.join(out,'metricas-laboratorio.json'),JSON.stringify(metrics,null,2));
await send('Emulation.setScriptExecutionDisabled',{value:true});await navigate('/');await send('Emulation.setScriptExecutionDisabled',{value:false});check('Conteúdo sem JS/efeitos',await ev('document.querySelectorAll(".category-card").length===5&&!!document.querySelector(".hero-copy h1")'));
check('Sem exceções JS',errors.length===0,errors);
}catch(e){check('Execução QA',false,e.stack);process.exitCode=1}finally{fs.writeFileSync(path.join(out,'resultados.json'),JSON.stringify({date:new Date().toISOString(),tests,errors,failed},null,2));console.log(JSON.stringify(tests,null,2));if(ws){try{await send('Browser.close')}catch{}ws.close()}if(chrome)chrome.kill();if(tests.some(t=>!t.passed))process.exitCode=1}})();

