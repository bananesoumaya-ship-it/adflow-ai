import {test,after,before} from 'node:test';
import assert from 'node:assert/strict';
import {spawn} from 'node:child_process';
import {mkdtemp,rm} from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
let child,dir,token,revision;
const base='http://127.0.0.1:3198';
async function req(route,method='GET',data,auth=token){const r=await fetch(base+route,{method,headers:{'Content-Type':'application/json',...(auth?{Authorization:'Bearer '+auth}:{})},...(data!==undefined?{body:JSON.stringify(data)}:{})});return {status:r.status,body:await r.json()}}
before(async()=>{dir=await mkdtemp(path.join(os.tmpdir(),'adflow-'));child=spawn(process.execPath,['server.js'],{env:{...process.env,PORT:'3198',DATA_DIR:dir,ALLOW_REGISTRATION:'true',OPENAI_API_KEY:'',SESSION_SECRET:'test-secret-with-at-least-thirty-two-characters'}});await new Promise((resolve,reject)=>{child.stdout.once('data',resolve);child.once('error',reject);child.once('exit',c=>reject(Error('exit '+c)))});});
after(async()=>{child?.kill();await rm(dir,{recursive:true,force:true})});
test('registration and authenticated workspace',async()=>{assert.equal((await req('/api/campaigns')).status,401);assert.equal((await req('/api/auth/register','POST',{email:'owner@example.com',password:'very-long-password'})).status,201);const r=await req('/api/auth/login','POST',{email:'owner@example.com',password:'very-long-password'});token=r.body.token;assert.equal(r.status,200);const d=await req('/api/campaigns');revision=d.body.revision;assert.deepEqual(d.body.campaigns,[])});
const campaign=id=>({id,form:{brand:'Brand',product:'Product',budget:100,days:7,currency:'MAD'},cards:[{platform:'facebook',totalBudget:100,dailyBudget:100/7}]});
test('two simultaneous writes cannot overwrite each other',async()=>{const responses=await Promise.all(['a','b'].map(id=>req('/api/campaigns','PUT',{revision,campaigns:[campaign(id)]})));assert.deepEqual(responses.map(x=>x.status).sort(),[200,409]);const d=await req('/api/campaigns');assert.equal(d.body.campaigns.length,1);revision=d.body.revision;});
test('invalid JSON and campaign validation',async()=>{const r=await fetch(base+'/api/campaigns',{method:'PUT',headers:{'Content-Type':'application/json',Authorization:'Bearer '+token},body:'{broken'});assert.equal(r.status,400);assert.equal((await req('/api/campaigns','PUT',null)).status,400);assert.equal((await req('/api/campaigns','PUT',{revision,campaigns:[campaign('a'),campaign('a')]})).status,400)});
test('AI unavailable is explicit and cross origin denied',async()=>{assert.equal((await req('/api/intelligence/analyze','POST',{campaign:{}})).status,503);const r=await fetch(base+'/api/auth/logout',{method:'POST',headers:{Origin:'https://untrusted.example'}});assert.equal(r.status,403)});
test('account isolation and logout revocation',async()=>{await req('/api/auth/register','POST',{email:'other@example.com',password:'very-long-password'});const other=await req('/api/auth/login','POST',{email:'other@example.com',password:'very-long-password'});assert.deepEqual((await req('/api/campaigns','GET',undefined,other.body.token)).body.campaigns,[]);assert.equal((await req('/api/auth/logout','POST',{})).status,200);assert.equal((await req('/api/campaigns')).status,401)});
