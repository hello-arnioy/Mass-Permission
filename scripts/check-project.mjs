import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import assert from 'node:assert/strict';
import {fileURLToPath} from 'node:url';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const html=fs.readFileSync(path.join(root,'index.html'),'utf8');
const scripts=[...html.matchAll(/<script[^>]+src="([^"]+)"/g)].map(m=>m[1]);
const context=vm.createContext({});
for(const file of scripts){const code=fs.readFileSync(path.join(root,file),'utf8');new vm.Script(code,{filename:file});if(file.startsWith('js/data/')||file.startsWith('js/logic/'))vm.runInContext(code,context,{filename:file});}
const actual=JSON.parse(JSON.stringify(vm.runInContext("({all:ALL,providers:PROVIDERS,sections:SECTIONS,groups:GROUPS,flows:FLOWS,multis:MULTIS,items:ITEMS,people:PEOPLE,base:Object.fromEntries(Object.entries(BASE).map(([id,s])=>[id,[...s].sort()])),req:Object.fromEntries(Object.entries(REQ).map(([id,s])=>[id,[...s].sort()])),company:[...COMPANY_ONLY].sort(),newPerms:[...NEW_PERMS].sort(),gdsLabels:GDS_LABEL,codeLabels:CODE_LABEL})",context)));
assert.deepEqual(actual,JSON.parse(fs.readFileSync(path.join(root,'tests/fixtures/source-data.json'),'utf8')));
for(const match of html.matchAll(/(?:src|href)="([^"#]+)"/g)){if(!match[1].startsWith('http'))assert(fs.statSync(path.join(root,match[1])).size>0,'Missing file: '+match[1]);}
for(const file of fs.readdirSync(path.join(root,'css'))){const css=fs.readFileSync(path.join(root,'css',file),'utf8');for(const m of css.matchAll(/url\(["']?([^\)"']+)["']?\)/g))assert(fs.statSync(path.resolve(root,'css',m[1])).size>0,'Missing CSS asset: '+m[1]);}
assert(!html.includes('data:image'),'Images should be separate files');
console.log('Passed: '+scripts.length+' scripts, all local assets, and exact source data: '+actual.all.length+' permissions / '+actual.people.length+' people / '+actual.flows.length+' flows.');
