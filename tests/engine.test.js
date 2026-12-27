import test from 'node:test';
import assert from 'node:assert/strict';
import {rng,dimensions,variations,render,STYLES,PALETTES} from '../src/engine.js';
test('random seeds are deterministic and bounded',()=>{const a=rng(42),b=rng(42);for(let j=0;j<1000;j++){const x=a();assert.equal(x,b());assert.ok(x>=0 && x<1);}});
test('batch has distinct reproducible seeds',()=>{const a=variations(0,200);assert.equal(new Set(a).size,200);assert.deepEqual(a,variations(0,200));assert.notDeepEqual(a,variations(1,200));assert.throws(()=>variations(0,201));});
test('export sizes have correct long edge',()=>{assert.deepEqual(dimensions('16:9',3840),[3840,2160]);assert.deepEqual(dimensions('9:16',3840),[2160,3840]);assert.deepEqual(dimensions('1:1',1920),[1920,1920]);assert.deepEqual(dimensions('4:3',2560),[2560,1920]);assert.throws(()=>dimensions('3:2',3840));assert.throws(()=>dimensions('16:9',9000));});
test('all styles and palettes execute against Canvas API mock',()=>{const grad={addColorStop(){}};let draws=0;const ctx=new Proxy({}, {get(_t,k){return k==='createLinearGradient'||k==='createRadialGradient'?()=>grad:()=>{draws++;};}});const canvas={width:360,height:200,getContext:()=>ctx};for(const s of STYLES)for(const p of ['auto',...Object.keys(PALETTES)])render(canvas,s,42,p);assert.ok(draws>100);assert.throws(()=>render(canvas,'invalid',0));});
