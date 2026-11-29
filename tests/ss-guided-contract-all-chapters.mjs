/* Shared Guided Lab contract smoke QA across all eight native chapters.
 * Usage: npm run qa:guided:all
 */
import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {spawn} from 'node:child_process';
import {mkdirSync,writeFileSync} from 'node:fs';
const port='8898',external=!!process.env.SS_BASE_URL;
const base=process.env.SS_BASE_URL||'http://127.0.0.1:'+port+'/';
const server=external?null:spawn('python3',['-m','http.server',port,'--bind','127.0.0.1'],{stdio:'ignore'});
if(server)await new Promise(r=>setTimeout(r,1200));
const browser=await chromium.launch({headless:true});
const output='qa-guided-contract';mkdirSync(output,{recursive:true});
const results=[],failures=[];
try{
 for(const width of [360,390,1440]){
  for(const language of ['en','ko','mixed']){
   for(let chapter=1;chapter<=8;chapter++){
    const page=await browser.newPage({viewport:{width,height:900},reducedMotion:'reduce'});
    const errors=[];page.on('pageerror',e=>errors.push(e.message));
    const name='ch'+chapter+'-'+language+'-'+width;
    try{
     await page.addInitScript(lang=>{try{localStorage.setItem('els-language',lang);localStorage.setItem('els-theme-v2','white-clean')}catch{}},language);
     await page.goto(base+'chapter'+chapter+'.html',{waitUntil:'domcontentloaded',timeout:45000});
     await page.waitForFunction(()=>window.SSGuidedLabContract?.snapshot?.().controls>=1,null,{timeout:20000});
     await page.waitForTimeout(120);
     const snapshot=await page.evaluate(()=>window.SSGuidedLabContract.snapshot());
     assert.equal(snapshot.chapter,chapter,'Wrong chapter contract');
     assert.ok(snapshot.width>0&&snapshot.viewport===width,'Invalid viewport geometry');
     assert.ok(snapshot.controls>=1,'No detected experiment controls');
     assert.ok(snapshot.stages.change,'No visible Change stage');
     assert.ok(snapshot.stages.observe||snapshot.stages.explain,'No visible Observe or Explain stage');
     if(snapshot.overflowing){
       const offenders=await page.evaluate(()=>[...document.body.querySelectorAll('*')].filter(el=>{
        const r=el.getBoundingClientRect();
        const st=getComputedStyle(el);
        return st.position!=='fixed'&&r.width>0&&r.right>innerWidth+5;
       }).sort((a,b)=>b.getBoundingClientRect().right-a.getBoundingClientRect().right).slice(0,12).map(el=>{
        const r=el.getBoundingClientRect();
        return {tag:el.tagName,className:String(el.className?.baseVal||el.className||'').slice(0,110),id:el.id,right:Math.round(r.right),width:Math.round(r.width),scroll:el.scrollWidth,client:el.clientWidth};
       }));
       throw new Error('Horizontal page overflow: '+JSON.stringify(offenders));
     }
     assert.deepEqual(errors,[],'JavaScript runtime errors');
     results.push({name,pass:true,stages:snapshot.stages,controls:snapshot.controls,formulas:snapshot.formulas});
    }catch(e){
     failures.push({name,error:e.message});
     try{await page.screenshot({path:output+'/'+name+'.png',fullPage:true})}catch{}
    }finally{await page.close()}
   }
  }
 }
}finally{
 await browser.close();
 if(server)server.kill();
}
writeFileSync(output+'/report.json',JSON.stringify({total:results.length+failures.length,pass:results.length,failures,results},null,2));
console.log(JSON.stringify({total:results.length+failures.length,pass:results.length,failed:failures.length,failures},null,2));
assert.equal(failures.length,0,'Cross-chapter Guided Lab contract QA failed');
