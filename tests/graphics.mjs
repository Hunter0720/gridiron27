import {chromium} from 'playwright';
import assert from 'node:assert/strict';
import {mkdir} from 'node:fs/promises';
await mkdir('test-output',{recursive:true});
const browser=await chromium.launch({args:['--enable-webgl','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
try {
 for(const quality of ['low','high','ultra']){
 const page=await browser.newPage({viewport:{width:1280,height:720}});
 const errors=[];page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>{if(m.type()==='error')errors.push(m.text())});
 await page.goto('http://127.0.0.1:8080/',{waitUntil:'networkidle'});
 await page.locator('#qualitySelect').selectOption(quality);
 await page.getByRole('button',{name:'TEST PLAY',exact:true}).click();
 await page.waitForFunction(()=>document.querySelectorAll('canvas').length>=3);
 await page.waitForTimeout(1000);
 await page.screenshot({path:'test-output/'+quality+'-ready.png'});
 await page.keyboard.press('Space');await page.waitForTimeout(500);
 await page.keyboard.press('Digit1');await page.waitForTimeout(1500);
 await page.keyboard.down('KeyW');await page.waitForTimeout(2500);await page.keyboard.up('KeyW');
 await page.screenshot({path:'test-output/'+quality+'-play.png'});
 assert.deepEqual(errors,[],quality+' browser errors');
 await page.close();
 }
}finally{await browser.close()}
