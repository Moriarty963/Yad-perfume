'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const path=require('node:path');
const app=fs.readFileSync(path.join(__dirname,'../app.js'),'utf8');
const html=fs.readFileSync(path.join(__dirname,'../index.html'),'utf8');
const styles=fs.readFileSync(path.join(__dirname,'../samples.css'),'utf8');
function section(startMark,endMark){
 const start=app.indexOf(startMark),end=app.indexOf(endMark,start);
 assert.ok(start>=0&&end>start,startMark);
 return app.slice(start,end);
}
function scenario(){
 const elements=Object.fromEntries([
 'samplePicker','sampleBox','sampleCheckoutShortcut','sampleShortcutLabel','sampleShortcutAction',
 'orderReceipt','cartStepTitle','cartItems','cartActions','cartReviewBar','glassUpdate','orderHistory',
 'checkoutPanel','cartReviewCount','cartReviewShipping','cartReviewTotal','checkoutReview','siteOrderStatus',
 'checkoutReviewItems','checkoutReviewTotal','submitSiteOrder','sampleQuery','sampleApply','pickSamples'
 ].map(id=>[id,{hidden:false,textContent:'',innerHTML:'',open:false,disabled:false,isConnected:true,
  classList:{contains:()=>false},replaceChildren(){this.innerHTML=''},insertAdjacentHTML(_,markup){this.innerHTML+=markup},
  focus(){this.focused=true},showModal(){this.open=true},close(){this.open=false}}]));
 elements.orderReceipt.hidden=true;
 const fragrances=['a','b','c','d'].map(id=>({id,name:'Аромат '+id}));
 const store=new Map([['yad-gifts-6ml-v1',JSON.stringify(['a','b','c'])]]);
 const cart=[{id:'d',ml:100,qty:1,price:5000,title:'Аромат d'}];
 const sandbox={cart,fragrances,convertedBottles:false,orderHistory:[],
  localStorage:{getItem:k=>store.get(k),setItem:(k,v)=>store.set(k,v),removeItem:k=>store.delete(k)},
  document:{body:{dataset:{}}},$:(id)=>elements[id],safe:s=>String(s).replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c])),
  yadProductImage:()=>({src:'/sample.svg'}),rub:n=>n+' ₽',cartDeliveryFee:items=>items.length&&!items.some(x=>x.ml===100)?250:0,
  cartThumbnail:()=>'',orderProductLine:x=>x.ml+' мл',
  window:{matchMedia:()=>({matches:true}),scrollTo:()=>{}},
  currentPage:()=> 'cart',giftReasons:new Map(),skippedGifts:new Set(),sampleOptions:()=>{}
 };
 const code=section("const sampleKey=",'// Use only the catalogue')+
 section("let checkoutStep='review';",'function cartThumbnail(')+
 section('function renderCheckoutReview(){','function receiptPlainText(')+
 section('function openSamplePicker(trigger){',"$('sampleQuery').oninput=")+
 section("$('sampleApply').onclick=()=>{",'function orderSku(');
 const ui=vm.runInNewContext(code+'\n({sampleLimit,setCheckoutStep,getSamples:()=>Array.from(samples),setDraft:value=>sampleDraft=value,openSamplePicker})',sandbox);
 return {elements,cart,ui,store};
}
test('eligible 100 ml -> 30 ml -> 10 ml keeps gift count, displayed review and saved gifts synchronized',()=>{
 const {elements:e,cart,ui,store}=scenario();
 ui.setCheckoutStep('review',{scroll:false});
 assert.equal(ui.sampleLimit(),3);
 assert.match(e.sampleShortcutLabel.textContent,/3 из 3/);
 assert.equal(e.sampleShortcutAction.textContent,'Изменить');
 assert.equal(e.sampleCheckoutShortcut.hidden,false);
 assert.equal((e.checkoutReviewItems.innerHTML.match(/Подарок · 6 мл/g)||[]).length,3);
 assert.equal(e.cartReviewTotal.textContent,'5000 ₽');
 cart[0].ml=30;cart[0].price=1800;
 ui.setCheckoutStep('review',{scroll:false});
 assert.deepEqual(Array.from(ui.getSamples()),['a']);
 assert.equal(store.get('yad-gifts-6ml-v1'),'["a"]');
 assert.match(e.sampleBox.innerHTML,/Количество подарков изменилось/);
 assert.equal((e.checkoutReviewItems.innerHTML.match(/Подарок · 6 мл/g)||[]).length,1);
 assert.match(e.sampleShortcutLabel.textContent,/1 из 1/);
 assert.equal(e.cartReviewTotal.textContent,'2050 ₽');
 cart[0].ml=10;cart[0].price=700;
 e.samplePicker.open=true;
 ui.setCheckoutStep('review',{scroll:false});
 assert.equal(e.samplePicker.open,false);
 assert.equal(e.sampleBox.hidden,true);
 assert.equal(e.sampleCheckoutShortcut.hidden,true);
 assert.equal((e.checkoutReviewItems.innerHTML.match(/Подарок · 6 мл/g)||[]).length,0);
 assert.equal(store.has('yad-gifts-6ml-v1'),false);
});
test('gift chooser remains optional, accessible near checkout, and compact at step 2',()=>{
 const {elements:e,cart,ui}=scenario();
 cart.push({id:'c',ml:50,qty:2,price:2700,title:'Аромат c'});
 ui.setCheckoutStep('review',{scroll:false});
 assert.equal(ui.sampleLimit(),3,'largest qualifying separate bottle determines the limit');
 e.sampleCheckoutShortcut.onclick();
 assert.equal(e.samplePicker.open,true);
 ui.setDraft([]);
 e.sampleApply.onclick();
 assert.equal(e.samplePicker.open,false);
 assert.equal(e.sampleCheckoutShortcut.focused,true,'focus returns to shortcut after saving');
 assert.match(e.sampleShortcutLabel.textContent,/0 из 3/);
 assert.equal(e.sampleShortcutAction.textContent,'Выбрать');
 ui.setCheckoutStep('details',{scroll:false});
 assert.equal(e.sampleCheckoutShortcut.hidden,true);
 assert.equal(e.checkoutPanel.hidden,false);
 assert.match(e.sampleBox.innerHTML,/3 × 6 мл/);
 assert.match(e.sampleBox.innerHTML,/Можно заказать без подарков/);
 assert.doesNotMatch(e.sampleBox.innerHTML,/sample-slots/);
 assert.match(e.sampleBox.innerHTML,/id="pickSamples"/);
 assert.equal(e.cartReviewTotal.textContent,'10400 ₽');
 ui.setCheckoutStep('review',{scroll:false});
 assert.equal(e.sampleCheckoutShortcut.hidden,false);
 assert.match(e.sampleBox.innerHTML,/sample-slots/);
});
test('gift shortcut is an optional dialog control; one sync precedes checkout refresh',()=>{
 assert.match(html,/id="sampleCheckoutShortcut" aria-haspopup="dialog" hidden/);
 assert.match(styles,/#sampleCheckoutShortcut\[hidden\]\{display:none!important\}/);
 const step=section("function setCheckoutStep(next", 'function cartThumbnail(');
 assert.match(step,/syncSamples\(\);\s*renderCheckoutReview\(\);/);
 const cartRender=section('function renderCart(){','function orderProductLine(');
 assert.doesNotMatch(cartRender,/renderCheckoutReview\(/);
});
