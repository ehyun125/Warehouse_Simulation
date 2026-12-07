import {readFile,writeFile,mkdir} from 'node:fs/promises';

// Publish only the self-contained warehouse workbook. GitHub Pages has no
// Node API or WebSocket server; the standalone exporter disables those links.
const html=(await readFile('delivery/Ehyun-Warehouse-Studio.html','utf8'))
  .replace('OFFLINE MODEL','BROWSER MODEL')
  .replace('오프라인 분석','브라우저 분석')
  .replace(/[ \t]+$/gm,'');
await mkdir('docs',{recursive:true});
await writeFile('docs/index.html',html);
await writeFile('docs/.nojekyll','');
console.log('GitHub Pages ready: docs/index.html (main branch, /docs folder)');
