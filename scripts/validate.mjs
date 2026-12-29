import assert from 'node:assert/strict';
import { readFile, access } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import vm from 'node:vm';
const root = fileURLToPath(new URL('../', import.meta.url));
const get = name => readFile(path.join(root, name), 'utf8');
const html = await get('index.html');
const css = await get('assets/css/styles.css');
const menu = await get('assets/js/menu.js');
const chat = await get('assets/js/chatbot.js');
for (const [, asset] of html.matchAll(/(?:src|href)="(assets\/[^"]+)"/g)) {
  await access(path.join(root, asset));
}
for (const name of ['menu.js','chatbot.js','localization.js']) {
  execFileSync(process.execPath, ['--check', path.join(root, 'assets/js', name)]);
}
assert(html.includes('id="language"'));
assert(html.includes('id="chatLaunch"'));
assert(html.includes('id="cartButton"'));
assert(html.includes('assets/images/desta-logo.webp'));
assert(css.includes('--burgundy:#650821'));
const context = vm.createContext({});
vm.runInContext(menu.slice(0, menu.indexOf('function renderFilters')) + '\n' +
  chat.slice(chat.indexOf('const official='), chat.indexOf('function msg(')) + '\n' +
  chat.slice(chat.indexOf('function answers(raw)'), chat.indexOf('function send(')), context);
assert.equal(vm.runInContext('items.length', context), 28);
assert(vm.runInContext('items.every(i=>i.amName&&i.amDesc)', context));
assert.equal(vm.runInContext('Object.keys(photos).length',context),6);
assert(vm.runInContext('Object.keys(photos).every(k=>items.some(i=>i.name===k))', context));
for (const [fn,q,expected] of [
  ['answers','Doro Wot price','$16.99'],
  ['answers','vegetarian options','Veggie Combo'],
  ['answers','how to order','cannot accept orders or payments'],
  ['answersAm','ዶሮ ወጥ ዋጋ','$16.99'],
  ['answersAm','የጾም ምግቦች','የጾም በያይነት'],
  ['answersAm','የስራ ሰዓትና አድራሻ','12101 Greenville']
]) {
  assert(vm.runInContext(fn+'('+JSON.stringify(q)+')',context).text.includes(expected),q);
}
console.log('PASS: local assets, JavaScript syntax, 28 bilingual dishes, 6 matched photo links, and English/Amharic FAQ logic.');
