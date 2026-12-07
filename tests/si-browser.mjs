import {chromium} from 'playwright';
import assert from 'node:assert/strict';
import {readFile,mkdir} from 'node:fs/promises';
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||'/usr/bin/chromium',headless:true,args:['--no-sandbox','--enable-unsafe-swiftshader']});
const base=process.env.TEST_URL||'http://127.0.0.1:5173';
try{
  const page=await browser.newPage({viewport:{width:1600,height:1100}});page.setDefaultTimeout(30000);const errors=[];page.on('pageerror',e=>errors.push(e.message));page.on('dialog',d=>d.accept());
  await page.goto(base);await page.locator('#si-sheet-1').waitFor();assert.equal(await page.locator('#si-sheet-4').isVisible(),false);
  const change=async(selector,value)=>{await page.locator(selector).fill(value);await page.locator(selector).press('Tab');};
  await change('[data-si-field="project.name"]','Ehyun 물류센터 검토');await change('[data-si-field="project.owner"]','설계팀');await change('[data-si-field="project.objective"]','피크 출고 및 기둥 간섭 검토');
  await change('[data-si-config="demand"]','1800');await change('[data-si-field="margin"]','20');
  await page.locator('#si-add-requirement').click();await change('[data-si-req="text"]','공유 리프트 병목 검토');await change('[data-si-req="source"]','고객 협의 R01');await change('[data-si-req="owner"]','물류팀');await page.locator('[data-si-req="status"]').selectOption('confirmed');
  await page.locator('#si-tab-3').click();await page.locator('[data-si-equipment="EQ-001"] [data-si-profile="requirementId"]').selectOption('URS-001');
  await change('[data-si-equipment="EQ-001"] [data-si-profile="reference"]','공급사 SPEC R03');await change('[data-si-equipment="EQ-001"] [data-si-profile="owner"]','기계팀');await page.locator('[data-si-equipment="EQ-001"] [data-si-profile="status"]').selectOption('confirmed');
  await change('[data-si-equipment="EQ-001"] [data-si-asset="speed"]','40');
  await page.locator('[data-si-equipment="EQ-001"] .si-more-spec summary').click();await change('[data-si-equipment="EQ-001"] [data-si-asset="length"]','8');
  await page.locator('#si-tab-3').click();await page.locator('[data-si-count="EQ-002"]').click();assert.match(await page.locator('#si-capacity-summary').textContent(),/2,160/);assert.match(await page.locator('#si-capacity-results').textContent(),/가정/);
  await page.locator('#si-tab-4').click();await page.locator('#warehouse-scene canvas').waitFor();await page.locator('#si-run-review').click();assert.match(await page.locator('#si-review-results').textContent(),/현재 입력으로 검토 기록됨/);
  await page.locator('[name="length"]').fill('6');await page.locator('.wh-apply').click();assert.match(await page.locator('#si-review-results').textContent(),/재검토 필요/);
  await page.locator('#si-run-review').click();assert.equal(await page.locator('#si-review-history li').count(),2);
  const mdPromise=page.waitForEvent('download');await page.locator('#si-report-export').click();const md=await mdPromise;const report=await readFile(await md.path(),'utf8');assert.match(report,/Ehyun 물류센터/);assert.match(report,/SPEC R03/);assert.match(report,/2160.0/);
  // Show/hide a 2D editor while adding equipment: zero-size canvases must not poison its camera.
  await page.locator('[data-layout-view="2d"]').click();await page.locator('#si-tab-3').click();await page.locator('#si-new-equipment').selectOption('amr');await page.locator('#si-add-equipment').click();assert.equal(await page.locator('.si-spec').count(),5);
  await page.locator('#si-tab-4').click();await page.locator('#fit').click();assert.ok(await page.locator('#warehouse-scene canvas').isVisible());
  const dlPromise=page.waitForEvent('download');await page.locator('#export').click();const dl=await dlPromise;const payload=JSON.parse(await readFile(await dl.path(),'utf8'));
  assert.equal(payload.si.project.name,'Ehyun 물류센터 검토');assert.equal(payload.si.profiles['EQ-001'].requirementId,'URS-001');assert.equal(payload.equipment[0].speed,40);assert.equal(payload.equipment[1].count,2);assert.equal(payload.si.reviews.length,2);
  await page.locator('#si-tab-1').click();await page.waitForFunction(()=>document.querySelector('#si-save-status').textContent==='저장됨');await page.reload();await page.locator('#si-sheet-1').waitFor();assert.equal(await page.locator('[data-si-field="project.name"]').inputValue(),'Ehyun 물류센터 검토');
  await page.locator('#si-tab-3').click();assert.equal(await page.locator('[data-si-equipment="EQ-001"] [data-si-profile="reference"]').inputValue(),'공급사 SPEC R03');
  // Deleting a requirement clears its links, keeping exports/imports valid.
  await page.locator('#si-tab-1').click();await page.locator('[data-si-remove-req="URS-001"]').click();await page.locator('#si-tab-3').click();assert.equal(await page.locator('[data-si-equipment="EQ-001"] [data-si-profile="requirementId"]').inputValue(),'');
  await page.locator('#import-file').setInputFiles({name:'si-project.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(payload))});await page.locator('#si-sheet-4').waitFor();assert.equal(await page.locator('#si-review-history li').count(),2);
  await mkdir('test-results',{recursive:true});await page.evaluate(()=>document.querySelector('#wh-toast').hidden=true);
  for(let i=1;i<=4;i++){await page.locator('#si-tab-'+i).click();await page.evaluate(()=>scrollTo(0,0));await page.screenshot({path:`test-results/si-sheet-${i}.png`,fullPage:true});}
  await page.setViewportSize({width:390,height:844});for(let i=1;i<=4;i++){await page.locator('#si-tab-'+i).click();assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),`sheet ${i} mobile overflow`);await page.screenshot({path:`test-results/si-sheet-${i}-mobile.png`,fullPage:true});}
  await page.locator('#si-tab-1').focus();await page.keyboard.press('ArrowRight');assert.equal(await page.locator('#si-tab-2').getAttribute('aria-selected'),'true');assert.deepEqual(errors,[]);
  console.log('SI workbook passed: requirements → equipment evidence/links → margin CAPA → geometry/review; stale results, report, JSON, persistence, 2D hidden resize, mobile and keyboard navigation.');
}finally{await browser.close();}
