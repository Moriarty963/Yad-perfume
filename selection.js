// Browser-only preferences. No browsing or favorite IDs are sent to the order API.
(() => {
 'use strict';
 const byId=new Map(fragrances.map(f=>[f.id,f]));
 const recentKey='yad-viewed-v1',offKey='yad-viewed-off',draftKey='yad-mini-draft';
 const keep=30*24*60*60*1000;
 function load(key,session=false){
  try{
   const value=JSON.parse((session?sessionStorage:localStorage).getItem(key));
   return Array.isArray(value)?value:[];
  }catch{return []}
 }
 function save(key,value,session=false){
  try{
   const area=session?sessionStorage:localStorage;
   if(value===null)area.removeItem(key);else area.setItem(key,JSON.stringify(value));
  }catch{}
 }
 let record=true;
 try{record=localStorage.getItem(offKey)!=='true'}catch{}
 let recent=record?load(recentKey):[];
 function prune(){
  const now=Date.now();
  recent=recent.filter(v=>v&&byId.has(v.id)&&Number.isFinite(v.at)&&v.at<=now&&now-v.at<keep).slice(0,8);
  save(recentKey,recent.length?recent:null);
 }
 const uniqueIds=ids=>[...new Set(ids.filter(id=>byId.has(id)))];
 const viewed=()=>uniqueIds(recent.map(v=>v.id));
 const notes=f=>f.notes.toLowerCase().split(' · ');
 function recommendations(){
  const anchors=uniqueIds([...favorites.slice(-6).reverse(),...viewed()]).map(id=>byId.get(id));
  const result=[];
  for(const item of fragrances){
   if(favorites.includes(item.id)||anchors.includes(item))continue;
   const ns=notes(item);
   let score=0,best=0,reason='';
   for(const [idx,source] of anchors.entries()){
    const common=notes(source).filter(n=>ns.includes(n));
    const same=source.family===item.family;
    if(!same&&!common.length)continue;
    const points=(common.length*7+Number(same)*4+Number(source.audience===item.audience))*(
      favorites.includes(source.id)?1.6:1)/(1+.12*idx);
    score+=points;
    if(points>best){
     best=points;
     reason=common.length?'Как в '+source.name+' — '+common.join(', '):
       'Из того же семейства, что и '+source.name;
    }
   }
   if(score)result.push({item,score,reason});
  }
  return result.sort((a,b)=>b.score-a.score);
 }

 const intro=$('shelfIntro'),initialText=intro.textContent;
 let shelf='collection',manual=false;
 function renderShelf(){
  prune();
  const picks=recommendations();
  if(!manual)shelf=picks.length?'personal':'collection';
  const recentMode=shelf==='recent';
  $('shelfTabs').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.shelf===shelf)));
  $('recentControls').hidden=!recentMode;
  $('rememberScents').checked=record;
  $('forgetScents').disabled=!recent.length;
  if(shelf==='collection'){
   intro.textContent=initialText;
   renderMarketHome();
  }else if(recentMode){
   intro.textContent=!record?'История просмотров отключена.':recent.length?
    'Последние восемь ароматов за 30 дней. История хранится только в этом браузере.':
    'Здесь появятся ароматы, которые вы откроете. История хранится в этом браузере до 30 дней.';
   renderMarketHome(viewed().map(id=>byId.get(id)));
  }else{
   intro.textContent=picks.length?'Подобрали по нотам и семействам ароматов из избранного и истории просмотров.':
    'Откройте аромат или добавьте его в избранное, чтобы увидеть похожие композиции.';
   const group=picks.slice(0,4);
   renderMarketHome(group.map(row=>row.item));
   $('marketFeatured').querySelectorAll('.market-card-copy').forEach((el,i)=>{
    const why=document.createElement('p');
    why.className='why-scent';
    why.textContent=group[i].reason;
    el.querySelector('.market-card-bottom').before(why);
   });
  }
 }
 $('shelfTabs').addEventListener('click',e=>{
  const button=e.target.closest('[data-shelf]');if(!button)return;
  manual=true;shelf=button.dataset.shelf;renderShelf();
 });
 $('rememberScents').onchange=e=>{
  record=e.target.checked;save(offKey,record?null:true);
  if(!record)recent=[];
  renderShelf();
 };
 $('forgetScents').onclick=()=>{recent=[];renderShelf();notify('История просмотров очищена')};
 window.addEventListener('storage',e=>{
  if(e.key!==recentKey&&e.key!==offKey&&e.key!==null)return;
  try{record=localStorage.getItem(offKey)!=='true'}catch{}
  recent=record?load(recentKey):[];
  if(currentPage()==='home')renderShelf();
 });

 const panel=$('miniChooser'),options=$('miniOptions'),query=$('miniQuery'),submit=$('miniAdd'),status=$('miniStatus');
 let selected=[],source='all',editing=null,autoFill=false;
 let draftIds=uniqueIds(load(draftKey,true)).slice(0,3);
 function draft(){return draftIds.slice()}
 function updateDraft(ids){
  draftIds=ids?uniqueIds(ids).slice(0,3):[];
  save(draftKey,ids,true);
 }
 const layout=$('miniLayout');
 let gallery=true;
 try{gallery=localStorage.getItem('yad-mini-layout')!=='list'}catch{}
 const miniArt=f=>'<i aria-hidden="true" class="mini-art" data-scent-art="'+f.id+'"><img loading="lazy" decoding="async" src="'+safe(yadProductImage(f.id,6).src)+'" alt="" onerror="this.onerror=null;this.src=yadDigitalBottle(this.parentElement.dataset.scentArt,6);this.dataset.preview=1"></i>';
 layout.onclick=()=>{
  gallery=!gallery;
  try{localStorage.setItem('yad-mini-layout',gallery?'gallery':'list')}catch{}
  renderOptions();
 };
 function refreshTrio(){
  const n=draft().length;
  if(!sharedCollection)$('catalogTrio').textContent=n?'Набор · '+n+' из 3 · '+rub(discoveryPrice):'3 × 6 мл за '+rub(discoveryPrice);
 }
 function prepareTrio(id){
  const current=draft(),button=$('buyTrio');
  const label=current.includes(id)?'Уже в наборе · Посмотреть':current.length===3?'Изменить набор':'В набор 3 × 6 мл';
  button.textContent=label+' · '+rub(discoveryPrice)+' →';
  button.onclick=()=>{
   $('quickBuy').close();
   open([id]);
  };
 }
 function banner(){
  refreshTrio();
  const n=draft().length;
  $('miniBannerText').textContent=(n?'Выбрано '+n+' из 3':'Три флакона по 6 мл')+' · '+rub(discoveryPrice);
  document.querySelector('.mini-invite-action').textContent=(n?'Продолжить выбор':'Собрать набор')+' →';
 }
 const ideas=[
  {name:'Цитрус и море',ids:['imagination','tygar','acqua']},
  {name:'Цветы и фрукты',ids:['kirke','eclat','devils-intrigue']},
  {name:'Тёплый вечер',ids:['baccarat','lost-cherry','happiness']}
 ].filter(group=>validMinis(group.ids));
 const review=$('miniReview'),tools=panel.querySelector('.mini-tools');
 function showReview(ready){
  panel.classList.toggle('mini-ready',ready);
  tools.hidden=ready;
  options.hidden=ready;
  review.hidden=!ready;
  $('miniShareBar').hidden=!ready;
  $('miniUrl').hidden=true;
  $('miniFeedback').textContent='';
  $('miniHeading').textContent=ready?'Ваша тройка':'Три аромата на пробу';
  if(!ready)return;
  const quantity=editing?.qty||1;
  const shipping=cartDeliveryFee(editing?cart:[...cart,{id:'discovery',ml:0,qty:1}]);
  const total=cart.reduce((sum,x)=>sum+x.price*x.qty,0)+(editing?0:discoveryPrice);
  const rest=total-discoveryPrice*quantity;
  review.innerHTML=selected.map(id=>{
   const f=byId.get(id);
   return '<button type="button" class="mini-swap" data-swap="'+id+'" aria-label="Заменить '+safe(f.name)+'">'+miniArt(f)+'<span><strong>'+safe(f.name)+'</strong><small>'+safe(f.notes)+'</small></span><span>Заменить</span></button>';
  }).join('')+
   '<div class="mini-bill"><div><span>Набор 3 × 6 мл'+(quantity>1?' × '+quantity:'')+'</span><span>'+rub(discoveryPrice*quantity)+'</span></div>'+
   (rest?'<div><span>Другие товары</span><span>'+rub(rest)+'</span></div>':'')+
   '<div><span>Доставка</span><span>'+(shipping?rub(shipping):'Бесплатно')+'</span></div>'+
   '<div><b>Всего с доставкой</b><b>'+rub(total+shipping)+'</b></div></div>';
  review.scrollTop=0;
 }
 function sharedUrl(){
  const url=new URL('/',location.origin);
  url.searchParams.set('set','discovery');
  url.searchParams.set('scents',selected.join(','));
  return url.href;
 }
 async function share(copyOnly){
  if(!validMinis(selected))return;
  const url=sharedUrl();
  const payload={title:'YAD · Три аромата на пробу',text:giftSetNames(selected)+' — 3 × 6 мл за '+rub(discoveryPrice),url};
  if(!copyOnly&&navigator.share){
   try{await navigator.share(payload);return}
   catch(e){if(e.name==='AbortError')return}
  }
  try{
   await navigator.clipboard.writeText(url);
   if(panel.open&&sharedUrl()===url)$('miniFeedback').textContent='Ссылка скопирована';
  }catch{
   if(!panel.open||sharedUrl()!==url)return;
   const field=$('miniUrl');
   field.value=url;field.hidden=false;field.focus();field.select();
   $('miniFeedback').textContent='Выделите ссылку и скопируйте её';
  }
 }
 $('miniShare').onclick=()=>share(false);
 $('miniCopy').onclick=()=>share(true);
 $('miniShare').hidden=!navigator.share;
 review.onclick=e=>{
  const button=e.target.closest('[data-swap]');
  if(!button)return;
  source='all';
  query.value='';
  selected=selected.filter(id=>id!==button.dataset.swap);
  if(!editing&&!autoFill)updateDraft(selected);
  renderOptions();
  query.focus({preventScroll:true});
 };
 function renderIdeas(){
  options.innerHTML=ideas.map(({name,ids},i)=>'<button type="button" data-idea="'+i+'"><span class="idea-art" aria-hidden="true">'+
   ids.map(id=>'<i data-atmosphere="'+scentScene(byId.get(id))+'"></i>').join('')+'</span><span><strong>'+name+'</strong><small>'+safe(giftSetNames(ids))+'</small></span></button>').join('');
 }
 function renderPicks(){
  const previous=new Set([...$('miniPicks').querySelectorAll('[data-drop]')].map(e=>e.dataset.drop));
  $('miniPicks').innerHTML=Array.from({length:3},(_,i)=>{
   const f=byId.get(selected[i]);
   return f?'<button type="button" class="mini-picked" data-atmosphere="'+scentScene(f)+'" data-drop="'+f.id+'" aria-label="Убрать '+safe(f.name)+'">'+
    '<img src="'+safe(yadProductImage(f.id,6).src)+'" alt=""><span>'+safe(f.name)+'</span><b aria-hidden="true">×</b></button>':
    '<span class="mini-empty"><b>0'+(i+1)+'</b><span>6 мл</span></span>';
  }).join('');
  $('miniPicks').querySelectorAll('img').forEach(img=>img.onerror=()=>{img.hidden=true});
  const ready=validMinis(selected);
  showReview(ready);
  submit.disabled=!ready;
  submit.textContent=(editing?'Сохранить состав':'В корзину')+' · '+rub(discoveryPrice);
  status.textContent=ready?(editing&&editing.qty>1?'Состав изменится для всех наборов этой позиции.':
   '3 × 6 мл · '+rub(discoveryPrice)+' вместо '+rub(3*prices[6])+' по отдельности'):
   'Выбрано '+selected.length+' из 3. Выберите три разных аромата.';
  options.querySelectorAll('[data-scent]').forEach(b=>{
   const picked=selected.includes(b.dataset.scent);
   b.setAttribute('aria-pressed',String(picked));
   b.disabled=!picked&&ready;
  });
 }
 function renderOptions(){
  $('miniTabs').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.miniSource===source)));
  layout.hidden=source==='ideas';
  layout.textContent=gallery?'Списком':'С фото';
  options.classList.toggle('photo-grid',gallery&&source!=='ideas');
  if(source==='ideas'){
   renderIdeas();options.scrollTop=0;renderPicks();return;
  }
  const terms=foldScent(query.value).split(/\s+/).filter(Boolean);
  const shortlist=source==='suggested'?uniqueIds([...favorites.slice().reverse(),...viewed(),...recommendations().map(x=>x.item.id)]):[];
  const pool=source==='collection'&&sharedCollection?sharedCollection.items:source==='loved'?uniqueIds(favorites.slice().reverse()).map(id=>byId.get(id)):
    source==='suggested'?shortlist.map(id=>byId.get(id)):fragrances;
  const rows=pool.filter(f=>scentMatches(f,terms));
  options.innerHTML=rows.map(f=>'<button type="button" data-scent="'+f.id+'">'+(gallery?miniArt(f):'')+'<span><strong>'+safe(f.name)+'</strong><small>'+
    safe(f.notes)+'</small></span></button>').join('');
  if(!rows.length){
   const msg=document.createElement('p');
   msg.textContent=!pool.length?(source==='loved'?'Пока нет избранных ароматов. Выберите «Все», чтобы открыть каталог.':
    'Здесь появятся просмотренные, избранные и похожие ароматы. Пока можно выбрать из всех.'):
    'Совпадений нет. Попробуйте другое название или ноту.';
   options.append(msg);
  }
  options.scrollTop=0;
  renderPicks();
 }
 function open(ids=[],item=null,fromCollection=false){
  editing=item;
  autoFill=fromCollection||ids.length>=2;
  const existing=draft();
  selected=item?uniqueIds(item.scents):autoFill?uniqueIds(ids):uniqueIds([...existing,...ids]).slice(0,3);
  source=fromCollection&&sharedCollection.items.length>3?'collection':!autoFill&&!item&&currentPage()==='favorites'&&favorites.length?'loved':'all';
  query.value='';
  renderOptions();
  if(!item&&!autoFill&&selected.length)updateDraft(selected);
  if(ids.length===1&&!selected.includes(ids[0]))status.textContent='Уберите один аромат, чтобы добавить '+byId.get(ids[0]).name+'.';
  panel.showModal();
  $('miniHeading').focus({preventScroll:true});
  panel.scrollTop=0;
 }
 $('pairSet').onclick=()=>{
  if(comparedScents.length!==2)return;
  closeCompareDialog();
  open(comparedScents.slice());
 };
 function edit(index){
  const item=cart[index];
  if(item?.id==='discovery')open([],item);
 }
 function toggle(id){
  if(selected.includes(id))selected=selected.filter(x=>x!==id);
  else if(byId.has(id)&&selected.length<3)selected.push(id);
  if(!editing&&!autoFill)updateDraft(selected);
  if(query.value||source!=='all'){query.value='';if(!validMinis(selected)&&source==='ideas')source='all';renderOptions()}else renderPicks();
 }
 $('miniClose').onclick=()=>panel.close();
 panel.addEventListener('close',banner);
 $('miniPicks').onclick=e=>{
  const el=e.target.closest('[data-drop]');if(el){toggle(el.dataset.drop);$('miniHeading').focus({preventScroll:true})}
 };
 options.onclick=e=>{
  const idea=e.target.closest('[data-idea]');
  if(idea){
   selected=ideas[Number(idea.dataset.idea)].ids.slice();
   source='all';
   if(!editing&&!autoFill)updateDraft(selected);
   renderOptions();$('miniHeading').focus({preventScroll:true});return;
  }
  const el=e.target.closest('[data-scent]');if(!el)return;
  query.blur();toggle(el.dataset.scent);
  if(validMinis(selected))submit.focus({preventScroll:true});
 };
 query.oninput=()=>{if(source==='ideas')source='all';renderOptions()};
 query.onkeydown=e=>{
  if(e.key==='Enter'&&!e.isComposing){
   e.preventDefault();
   const matches=options.querySelectorAll('button:not(:disabled)');
   if(matches.length===1)matches[0].click();else query.blur();
  }
 };
 $('miniTabs').onclick=e=>{
  const el=e.target.closest('[data-mini-source]');if(!el)return;
  source=el.dataset.miniSource;query.value='';renderOptions();
  if(source==='ideas'&&selected.length)status.textContent='Готовая тройка заменит текущий выбор.';
 };
 document.addEventListener('click',e=>{
  const editButton=e.target.closest('[data-edit-minis]');
  if(editButton){edit(Number(editButton.dataset.editMinis));return}
  const link=e.target.closest('[data-build-minis]');
  if(link)open(link.dataset.buildMinis?[link.dataset.buildMinis]:[]);
 });
 const signature=ids=>ids.slice().sort().join('|');
 submit.onclick=()=>{
  if(!panel.open||!validMinis(selected))return;
  const scents=selected.slice();
  const same=cart.find(x=>x!==editing&&x.id==='discovery'&&validMinis(x.scents)&&signature(x.scents)===signature(scents));
  const qty=editing?.qty||1;
  if(same&&same.qty+qty>30){status.textContent='Можно заказать до 30 одинаковых наборов.';return}
  if(!editing&&!same&&cart.length>=30){status.textContent='В корзине уже 30 разных позиций.';return}
  if(editing&&!cart.includes(editing)){panel.close();return}
  if(same){
   same.qty+=qty;
   if(editing)cart.splice(cart.indexOf(editing),1);
  }else if(editing)editing.scents=scents;
  else cart.push({id:'discovery',ml:0,title:discoveryTitle,variant:'discovery',scents,price:discoveryPrice,qty:1});
  if(!editing&&(!autoFill||signature(draft())===signature(scents)))updateDraft(null);
  panel.close();persist();
  if(!editing)navigate('cart');
 };
 // Keep search text in the open dialog only.
 const finder=$('quickSearch'),input=$('finderInput'),list=$('finderList'),label=$('finderLabel');
 const showAll=$('finderCatalog');
 function finderResults(){
  const q=foldScent(input.value);
  const recentIds=viewed().slice(0,4);
  const items=q?fragrances.filter(f=>scentMatches(f,q.split(' '))).sort((a,b)=>scentRank(a,q)-scentRank(b,q)):
   (recentIds.length?recentIds:['imagination','tygar','kirke']).map(id=>byId.get(id));
  const alternative=q&&!items.length&&nearScentName(q);
  $('finderClear').hidden=!input.value;
  $('finderChips').hidden=!!q;
  label.textContent=q?(items.length?'Найдено · '+items.length:alternative?'Возможно, вы искали':'Совпадений нет'):
   recentIds.length?'Недавно смотрели':'На витрине';
  const results=alternative?[alternative]:items.slice(0,8);
  list.innerHTML=results.map(f=>`<button type="button" class="finder-row" data-quick-id="${f.id}">
   ${cartThumbnail({id:f.id,ml:20})}<span><strong>${safe(f.name)}</strong><small>${safe(f.notes)}</small></span><b aria-hidden="true">→</b>
  </button>`).join('')||'<p>Попробуйте часть названия или ноту, например «ваниль».</p>';
  list.scrollTop=0;
  showAll.textContent=q?(items.length?'В каталог · '+items.length:'Искать в каталоге'):'Весь каталог · '+fragrances.length;
  showAll.dataset.query=q?input.value.trim():'';
 }
 $('finderChips').innerHTML=scentNoteFilters.slice(0,4).map(([id,name])=>'<button type="button" data-quick-note="'+id+'">'+name+'</button>').join('');
 $('finderChips').onclick=e=>{
  const chip=e.target.closest('[data-quick-note]');if(!chip)return;
  input.value=chip.textContent;finderResults();input.focus();
 };
 function fitFinder(){
  const height=Math.floor(window.visualViewport?.height||window.innerHeight);
  finder.style.setProperty('--finder-height',height+'px');
  finder.classList.toggle('finder-compact',height<415);
 }
 $('headerSearch').onclick=()=>{
  fitFinder();window.visualViewport?.addEventListener('resize',fitFinder);
  prune();input.value='';finderResults();finder.showModal();input.focus();
 };
 $('finderClose').onclick=()=>finder.close();
 $('finderClear').onclick=()=>{input.value='';finderResults();input.focus()};
 input.oninput=finderResults;
 $('finderForm').onsubmit=e=>{
  e.preventDefault();
  const query=showAll.dataset.query;
  finder.close();marketCatalog('all','all',query);
 };
 list.onclick=e=>{
  const row=e.target.closest('[data-quick-id]');if(!row)return;
  finder.close();navigate('fragrance/'+row.dataset.quickId);
 };
 finder.addEventListener('keydown',e=>{
  if(e.isComposing||!['ArrowDown','ArrowUp'].includes(e.key))return;
  const nodes=[input,...list.querySelectorAll('button')],i=nodes.indexOf(e.target);
  if(i<0)return;
  e.preventDefault();nodes[(i+(e.key==='ArrowDown'?1:-1)+nodes.length)%nodes.length].focus();
 });
 finder.addEventListener('close',()=>{
  if(finder.open)return;
  window.visualViewport?.removeEventListener('resize',fitFinder);
  input.value='';showAll.dataset.query='';list.replaceChildren();
 });
 // Only the checked catalog IDs are included in a link. No profile or order data.
 const chooser=$('shareCollection'),shareList=$('shareList'),copyButton=$('copyCollection'),nativeButton=$('sendCollection');
 const checkedIds=()=>Array.from(shareList.querySelectorAll('input:checked'),el=>el.value);
 function refreshShare(){
  const n=checkedIds().length;
  $('shareCount').textContent='Выбрано '+n+' из '+shareList.children.length;
  $('shareToggle').textContent=n===shareList.children.length?'Снять все':'Выбрать все';
  copyButton.disabled=n===0;
  nativeButton.disabled=n===0;
  $('shareFeedback').textContent='';
  $('shareUrl').hidden=true;$('shareUrl').value='';
  $('shareTrio').hidden=n!==3;
 }
 $('favoritesShare').onclick=()=>{
  const ids=uniqueIds(favorites).reverse();
  if(!ids.length)return;
  shareList.innerHTML=ids.map(id=>{
   const f=byId.get(id);
   return `<label><input type="checkbox" value="${id}" checked>${cartThumbnail({id,ml:20})}<span><strong>${safe(f.name)}</strong><small>${safe(f.notes)}</small></span></label>`;
  }).join('');
  nativeButton.hidden=typeof navigator.share!=='function';
  refreshShare();chooser.showModal();shareList.scrollTop=0;
 };
 $('shareClose').onclick=()=>chooser.close();
 $('shareToggle').onclick=()=>{
  const all=checkedIds().length===shareList.children.length;
  shareList.querySelectorAll('input').forEach(el=>el.checked=!all);
  refreshShare();
 };
 shareList.onchange=refreshShare;
 $('shareTrio').onclick=()=>{
  const ids=checkedIds();if(!validMinis(ids))return;
  chooser.close();open(ids);
 };
 const collectionUrl=()=>location.origin+'/catalog?collection='+checkedIds().map(encodeURIComponent).join(',');
 async function sendCollection(native){
  const ids=checkedIds();if(!ids.length)return;
  const url=collectionUrl();
  const active=()=>chooser.open&&collectionUrl()===url;
  if(native&&navigator.share){
   try{await navigator.share({title:'Подборка ароматов YAD',text:'Моя подборка ароматов YAD',url});return}
   catch(error){if(error.name==='AbortError'||!active())return}
  }
  try{
   await navigator.clipboard.writeText(url);
   if(active())$('shareFeedback').textContent='Ссылка скопирована';
  }catch{
   if(!active())return;
   const field=$('shareUrl');field.value=url;field.hidden=false;field.focus();field.select();
   $('shareFeedback').textContent='Скопируйте выделенную ссылку';
  }
 }
 copyButton.onclick=()=>sendCollection(false);
 nativeButton.onclick=()=>sendCollection(true);
 chooser.addEventListener('close',()=>{if(!chooser.open)shareList.replaceChildren()});
 $('catalogTrio').addEventListener('click',e=>{
  if(!sharedCollection?.items.length)return;
  e.stopPropagation();
  const ids=sharedCollection.items.map(f=>f.id);
  open(ids.length>3?[]:ids,null,true);
 });
 function sync(page){
  if(chooser.open)chooser.close();
  if(finder.open)finder.close();
  if(panel.open)panel.close();
  if(page.startsWith('fragrance/')&&record){
   const id=page.slice(10);
   recent=[{id,at:Date.now()},...recent.filter(v=>v?.id!==id)];
   prune();
  }
  refreshTrio();
  if(page==='home'){banner();renderShelf()}
 }
 window.YadSelection={open,edit,sync,prepareTrio,refreshTrio};
 sync(currentPage());
 // Direct entry for links shared by the shop.
 const params=new URLSearchParams(location.search);
 if(currentPage()==='home'&&params.get('set')==='discovery'){
  const ids=(params.get('scents')||'').split(',');
  if(validMinis(ids))open(ids);
  else{
   open();
   if(params.has('scents'))status.textContent='Не удалось открыть состав по ссылке. Выберите три аромата.';
  }
 }
})();
