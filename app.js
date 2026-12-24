const prices={6:500,10:700,20:1300,30:1800,50:2700,100:5000};
const deliveryFee=250;
// Free pickup-point delivery for every order containing a 100 ml fragrance.
function cartDeliveryFee(items){return items.length&&items.some(item=>item.id!=='discovery'&&item.ml===100&&item.qty>0)?0:(items.length?deliveryFee:0)}


const fragrances=YAD_CATALOG_ROWS.map(([id,name,notes,family,audience])=>({id,name,notes,family,audience,glow:({fresh:'#53645f',woody:'#67584a',intense:'#624a49',floral:'#806b6a'})[family]||'#5b5750'}));
const audienceLabels={men:'Мужской',women:'Женский',unisex:'Унисекс'};
const fragranceFamilyLabels={fresh:'Свежий',woody:'Древесный',floral:'Цветочный',intense:'Насыщенный'};
const fragranceStories={
 "de-blue": "Горечь грейпфрута и острота имбиря на фоне дымного ладана.",
 "b683": "Пряный шафран оттеняет прохладную зелень листа фиалки. Амброксан придаёт композиции сухое тепло.",
 "shaik-77": "Хрустящее яблоко освежает лаванду, а мускус смягчает её травяную терпкость.",
 "happiness": "Ваниль и лакрица дают густую сладость, которую разбавляет горчинка бергамота.",
 "acqua": "Морская прохлада, брызги лайма и мягкость белого мускуса.",
 "venetian-bergamot": "Свежий бергамот подчёркивает сливочное звучание гардении и сандала.",
 "baccarat": "Тёплая амбра и еловая смола с тонкой пряной нотой шафрана.",
 "eclat": "Воздушный пион и фруктовый оттенок османтуса согреты амброй.",
 "devils-intrigue": "Мягкий сандал и ваниль обрамляют нежный османтус.",
 "ange-ou-demon": "Белая лилия в тёплом пряном облаке шафрана и ванили.",
 "aphrodisiac": "Белые цветы и ваниль смягчают выразительную кожаную ноту.",
 "lost-cherry": "Кислая вишня, горький миндаль и округлая сладость ванили напоминают вишнёвый десерт.",
 "terre": "Сочность апельсина встречается с перечной остротой и сухим ветивером.",
 "sauvage": "Прохладный бергамот и покалывающий сычуаньский перец на фоне амброксана.",
 "fleur-narcotique": "Сочный личи придаёт лепесткам пиона фруктовую сладость. Мускус делает её мягче.",
 "hayati": "Малина со сливками и тёплой ванилью для любителей ягодных десертов.",
 "escentric02": "Мускус и амброксан подчёркивают бархатистый древесный характер Iso E Super.",
 "erba-pura": "Яркий фруктовый аккорд с бальзамической теплотой и мягким мускусом.",
 "aqva-marine": "Прозрачная водная свежесть с терпким грейпфрутом и сухим кедром.",
 "aventus": "Сочный ананас и бергамот на контрасте с древесной нотой берёзы.",
 "black-afgano": "Тёмная смолистая древесина уда с прохладным зелёным акцентом.",
 "homme-sport": "Лимон и имбирь звучат ярче рядом с хвойной свежестью розмарина.",
 "1-million": "Сладкий мандарин и корица на тёплом амбровом фоне.",
 "eau-fraiche": "Чистая лимонная свежесть с сухим кедром и мягким мускусом.",
 "kirke": "Сочная кислинка маракуйи, прохладный ландыш и мягкий мускус.",
 "cherry": "Вишня в сахарной пудре маршмеллоу с мягким замшевым оттенком.",
 "apres-lamour-no-4": "Терпкая лимонная цедра и щепотка специй поверх нежного мускуса.",
 "good-girl": "Белый букет из жасмина и цветов апельсина с мускусной мягкостью.",
 "bal-dafrique": "Звонкий бергамот, пудровая фиалка и сухая трава ветивера.",
 "atlantiqve": "Морской ветер с брызгами цитрусов и травянистой терпкостью ветивера.",
 "blackpepper": "Чёрный перец задаёт остроту, а древесина и амбра добавляют сухое тепло.",
 "tobacco-vanille": "Душистый табачный лист с густой сладостью сухофруктов и ванили.",
 "roses-musk": "Роза в центре цветочного букета на мягком мускусном фоне.",
 "bad-boys": "Пряная кола с корицей и сухим кедровым оттенком.",
 "invictus": "Морская свежесть и терпкий лавр над солоноватой серой амброй.",
 "naxos": "Лаванда освежает насыщенную смесь мёда и табака.",
 "psychedelic-love": "Пудровый гелиотроп и густой иланг-иланг обволакивает смолистая мирра.",
 "funny": "Свежесть зелёного чая с горьким апельсином и тонкой нотой кедра.",
 "bitter-peach": "Спелый персик в тёплом сочетании рома и ванили.",
 "fireplace": "Тёплый каштан и ваниль с пряным акцентом гвоздики.",
 "amberwood": "Прохладная пряность кардамона оттеняет тёплую амбру и сухой кедр.",
 "bright-crystal": "Кислинка юзу освежает нежный пион и мягкий мускус.",
 "lust-in-paradise": "Лёгкие лепестки пиона на чистом мускусном фоне.",
 "la-vie-est-belle": "Пряный чёрный перец оттеняет тёплую амбру и древесину.",
 "red-tobacco": "Пряная корица, землистые пачули и насыщенный табак.",
 "ombre-leather": "Гладкая тёмная кожа с тёплым отблеском амбры.",
 "212vip": "Сладкая ваниль и сливочная гардения с согревающей нотой рома.",
 "chance": "Жасмин на контрасте с глубокой землистостью пачули.",
 "clinique-happy": "Сочный мандарин, лёгкая фрезия и прохладная зелень кипариса.",
 "ganymede": "Холодный минеральный аккорд, тёплый шафран и нежный османтус.",
 "rehab": "Лаванда добавляет прохлады сухому кедру и мягкому сандалу.",
 "megamare": "Бергамот подчёркивает солёную морскую свежесть, а мускус придаёт ей мягкость.",
 "blue-seduction": "Сочная дыня и солёная морская вода на древесном фоне.",
 "tilia": "Липовый цвет и пудровый гелиотроп с тёплым оттенком амброфикса.",
 "blackberry-and-bay": "Терпкость ягод, нежные цветы и мягкий мускус.",
 "vanilla-extasy": "Спелый абрикос с ванилью и сладкой смолой бензоина.",
 "symphony": "Цитрусовые брызги поверх лёгкого цветочного букета с мускусом.",
 "tygar": "Грейпфрут с горчинкой, острый имбирь и сухое тепло амброксана.",
 "tribute": "Пряность мускатного ореха на мягком фоне амбры и мускуса.",
 "nomade": "Сладкая слива мирабель и фрезия на контрасте с влажным дубовым мхом.",
 "limperatrice-3": "Кислинка киви и свежесть арбуза с зелёной нотой лимонного дерева.",
 "blue-talisman": "Сочная груша с цветком апельсина и чистым мускусом.",
 "montabaco": "Терпкий чай с кардамоном и душистым табачным листом.",
 "l-12-12-white": "Терпкий грейпфрут, солнечный иланг-иланг и сухой кедр.",
 "immensite": "Водная свежесть и яркий грейпфрут на тёплом фоне амброксана.",
 "imagination": "Терпкость чёрного чая, яркая цедра цитрона и нежный нероли.",
 "bombshell": "Кисло-сладкая маракуйя и воздушный пион с нежной мускусной нотой.",
 "bois-imperial": "Пряная зелень базилика подчёркивает древесный характер акигалавуда и пачули.",
 "joy": "Бергамот освежает нежный жасмин и белый мускус.",
 "bibliotheque": "Слива и фиалка напоминают о сладкой пудре. Кожа и пачули придают глубину, ваниль смягчает композицию."
};
// Describe the fragrance itself, never the size or bottle. Unknown scents use
// only the catalogue's documented family and notes — not invented pyramids.
function aromaDescription(f){
 if(fragranceStories[f.id])return fragranceStories[f.id];
 const moods={
  fresh:'Свежая, лёгкая композиция с чистым характером.',
  woody:'Спокойная древесная композиция с выразительным характером.',
  floral:'Мягкая цветочная композиция с деликатным характером.',
  intense:'Насыщенная композиция с ярким характером.'
 };
 const notes=String(f.notes||'').split(' · ').map(x=>x.trim()).filter(Boolean);
 return (moods[f.family]||'Композиция с собственным характером.')+
  (notes.length?' В её звучании сочетаются '+notes.join(', ')+'.':'');
}
const favoritesKey='yad-favorites-v1';
function readFavorites(){
 try{
  const saved=JSON.parse(localStorage.getItem(favoritesKey)||'[]');
  return Array.isArray(saved)?[...new Set(saved.filter(id=>fragrances.some(f=>f.id===id)))]:[];
 }catch{return []}
}
let favorites=readFavorites(),favoritesOnly=false;
function updateFavoritesUI(){
 $('favoritesCount').textContent=favorites.length;
 $('favoritesFilter').setAttribute('aria-pressed',String(favoritesOnly));
 $('favoritesFilter').classList.toggle('active',favoritesOnly);
 document.querySelectorAll('.saved-count').forEach(el=>{
  el.textContent=favorites.length;el.hidden=!favorites.length;
  el.parentElement.setAttribute('aria-label',favorites.length?'Избранное · '+favorites.length:'Избранное');
 });
 const button=$('detailFavorite');
 if(button){
  const saved=favorites.includes($('fragranceDetail').dataset.fragrance);
  button.setAttribute('aria-pressed',String(saved));
  button.textContent=saved?'♥ В избранном':'♡ Добавить в избранное';
 }
}
function toggleFavorite(id){
 if(!fragrances.some(f=>f.id===id))return;
 favorites=favorites.includes(id)?favorites.filter(x=>x!==id):[...favorites,id];
 let saved=true;
 try{localStorage.setItem(favoritesKey,JSON.stringify(favorites))}catch{saved=false}
 updateFavoritesUI();
 if(isShopList(currentPage()))renderProducts();
 notify(!saved?'Изменения доступны только в этой вкладке':favorites.includes(id)?'Аромат сохранён в избранном':'Аромат удалён из избранного');
}
const $=id=>document.getElementById(id);
/* YAD Gift Set: three chosen fragrances at a fixed 4 900 ₽ price. */
const discoveryPrice=990;
const discoveryTitle='Набор для знакомства · 3 × 6 мл';
function validMinis(ids){return validGiftScents(ids)&&new Set(ids).size===3}
const giftSetPrice=4900;
const giftSetTitle='YAD Gift Set · 3 × 20 мл';
const giftSetPhoto='/assets/yad-gift-set.webp';
function validGiftScents(scents){
 return Array.isArray(scents)&&scents.length===3&&scents.every(id=>typeof id==='string'&&fragrances.some(f=>f.id===id));
}
function giftSetNames(scents){
 return Array.isArray(scents)?scents.map(id=>fragrances.find(f=>f.id===id)?.name||'Аромат').join(' · '):'';
}
function cartProductPhoto(x){return x.id==='gift-set'?giftSetPhoto:x.id==='discovery'?yadProductImage(x.scents?.[0]||'imagination',6).src:yadProductImage(x.id,x.ml).src}
function addGiftSet(scents){
 if(!validGiftScents(scents)){notify('Выберите три аромата для подарочного набора.');return false}
 const chosen=scents.slice();
 let item=cart.find(x=>x.id==='gift-set'&&validGiftScents(x.scents)&&x.scents.slice().sort().join(',')===chosen.slice().sort().join(','));
 if(item){if(item.qty>=30){notify('Для одной позиции максимум 30 наборов.');return false}item.qty+=1}
 else{if(cart.length>=30){notify('В корзине максимум 30 разных позиций.');return false}
  cart.push({id:'gift-set',ml:0,title:giftSetTitle,variant:'gift',scents:chosen,price:giftSetPrice,qty:1})}
 persist();notify('Подарочный набор добавлен в корзину',true);return true;
}
function giftSetCardMarkup(){
 return '<a href="/gift-set" data-gift-detail class="yad-gift-catalog-card">'+
  '<span class="yad-gift-catalog-image"><img src="'+giftSetPhoto+'" alt="Три флакона YAD 20 мл в чёрной подарочной коробке" loading="lazy" decoding="async"></span>'+
  '<span class="yad-gift-catalog-copy"><span class="editorial-kicker">YAD / GIFT COLLECTION</span>'+
  '<strong>Подарочный набор · 3 × 20 мл</strong><small>Любые три аромата на выбор в красивой коробке.</small>'+
  '<span class="yad-gift-catalog-bottom"><b>'+rub(giftSetPrice)+'</b><em>Собрать набор →</em></span></span></a>';
}
const giftScents=[null,null,null];
let activeGiftSlot=-1;

function renderGiftSetDetail(){
 const root=$('giftSetDetail');
 if(root.dataset.ready==='true')return;
 root.innerHTML=`
  <div class="yad-gift-breadcrumb"><a href="/catalog" data-gift-back>← К ароматам</a></div>
  <div class="yad-gift-layout">
   <div class="yad-gift-stage">
    <img src="${giftSetPhoto}" alt="Три флакона YAD в подарочной коробке" width="880" height="1100" decoding="async">
    <small class="yad-gift-photo-note">Пример оформления набора</small>
   </div>
   <div class="yad-gift-info">
    <h1>Подарочный набор <em>3 × 20 мл</em></h1>
    <p class="yad-gift-lead">Выберите три аромата. Мы соберём их в подарочной коробке YAD.</p>
    <fieldset class="yad-gift-picker">
     <legend>Состав набора</legend>
     <p>Один аромат можно выбрать несколько раз.</p>
     <ol class="gift-slot-list">
      ${giftScents.map((_,index)=>`<li>
       <button type="button" class="gift-slot" data-gift-slot="${index}" aria-haspopup="dialog" aria-label="Выбрать аромат ${index+1}">
        <span class="gift-slot-index" aria-hidden="true">${index+1}</span>
        <span class="gift-slot-name">Аромат ${index+1}</span>
        <span class="gift-slot-action" aria-hidden="true">Выбрать</span>
       </button>
       <button type="button" class="gift-slot-remove" data-gift-remove="${index}" aria-label="Убрать аромат ${index+1}" hidden>×</button>
      </li>`).join('')}
     </ol>
     <p id="giftSelectionStatus" class="yad-gift-selection-status" role="status">Выбрано 0 из 3</p>
    </fieldset>
    <div class="yad-gift-purchase">
     <div><small>Стоимость набора</small><strong>${rub(giftSetPrice)}</strong></div>
     <button type="button" id="giftAddToCart">Добавить набор в корзину →</button>
    </div>
    <p class="yad-gift-delivery">Доставка до ПВЗ Wildberries или Ozon либо курьером по Хасавюрту — 250 ₽. При наличии в заказе флакона 100 мл доставка бесплатна. Оплата после согласования.</p>
   </div>
  </div>
  <dialog id="giftScentDialog" class="gift-scent-dialog" aria-labelledby="giftScentDialogTitle">
   <div class="gift-scent-dialog-content">
    <header class="gift-scent-dialog-header">
     <h2 id="giftScentDialogTitle">Выберите аромат</h2>
     <button type="button" data-gift-close aria-label="Закрыть подбор ароматов">×</button>
    </header>
    <input type="search" id="giftScentSearch" aria-label="Найти аромат по названию или нотам" placeholder="Название или ноты" autocomplete="off" autocapitalize="off" autofocus>
    <p id="giftScentCount" class="gift-scent-count" role="status"></p>
    <ul id="giftScentResults" class="gift-scent-results" aria-label="Ароматы"></ul>
   </div>
  </dialog>`;
 root.dataset.ready='true';
 const dialog=$('giftScentDialog');
 dialog.addEventListener('cancel',event=>{
  event.preventDefault();
  closeGiftPicker();
 });
 dialog.addEventListener('keydown',event=>{
  if(event.key!=='Escape')return;
  event.preventDefault();
  closeGiftPicker();
 });
}

function updateGiftSlots(){
 const root=$('giftSetDetail');
 giftScents.forEach((id,index)=>{
  const scent=fragrances.find(item=>item.id===id);
  const slot=root.querySelector(`[data-gift-slot="${index}"]`);
  slot.setAttribute('aria-label',scent?`Заменить аромат ${index+1}: ${scent.name}`:`Выбрать аромат ${index+1}`);
  slot.querySelector('.gift-slot-name').textContent=scent?scent.name:`Аромат ${index+1}`;
  slot.querySelector('.gift-slot-action').textContent=scent?'Заменить':'Выбрать';
  root.querySelector(`[data-gift-remove="${index}"]`).hidden=!scent;
 });
 const status=$('giftSelectionStatus');
 const count=giftScents.filter(Boolean).length;
 status.classList.remove('error');
 status.textContent=`Выбрано ${count} из 3`;
}

function renderGiftScentResults(){
 const query=foldScent($('giftScentSearch').value);
 const terms=query?query.split(' '):[];
 const matches=fragrances.filter(scent=>scentMatches(scent,terms));
 const results=$('giftScentResults');
 $('giftScentCount').textContent=matches.length?`Найдено: ${matches.length}`:'Ароматы не найдены. Попробуйте другой запрос.';
 results.innerHTML=matches.map(scent=>`<li>
  <button type="button" data-gift-scent="${safe(scent.id)}" aria-pressed="${giftScents[activeGiftSlot]===scent.id}">
   <strong>${safe(scent.name)}</strong><span>${safe(scent.notes)}</span>
  </button>
 </li>`).join('');
 results.scrollTop=0;
}

function openGiftPicker(index){
 activeGiftSlot=index;
 $('giftScentDialogTitle').textContent=`Выберите аромат ${index+1} из 3`;
 $('giftScentSearch').value='';
 renderGiftScentResults();
 $('giftScentDialog').showModal();
 $('giftScentSearch').focus({preventScroll:true});
}

function closeGiftPicker(){
 const dialog=$('giftScentDialog');
 if(!dialog?.open)return false;
 dialog.close();
 $('giftSetDetail').querySelector(`[data-gift-slot="${activeGiftSlot}"]`)?.focus({preventScroll:true});
 activeGiftSlot=-1;
 return true;
}

$('giftSetDetail').addEventListener('input',event=>{
 if(event.target.id==='giftScentSearch')renderGiftScentResults();
});
$('giftSetDetail').addEventListener('click',event=>{
 const root=$('giftSetDetail');
 const back=event.target.closest('[data-gift-back]');
 if(back){
  if(event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
  event.preventDefault();
  goBackToShop();
  return;
 }
 if(event.target.closest('[data-gift-close]')||event.target.id==='giftScentDialog'){
  closeGiftPicker();
  return;
 }
 const slot=event.target.closest('[data-gift-slot]');
 if(slot){
  openGiftPicker(Number(slot.dataset.giftSlot));
  return;
 }
 const selection=event.target.closest('[data-gift-scent]');
 if(selection){
  const scent=selection.dataset.giftScent;
  if(activeGiftSlot<0||!fragrances.some(item=>item.id===scent))return;
  giftScents[activeGiftSlot]=scent;
  updateGiftSlots();
  closeGiftPicker();
  return;
 }
 const remove=event.target.closest('[data-gift-remove]');
 if(remove){
  const index=Number(remove.dataset.giftRemove);
  giftScents[index]=null;
  updateGiftSlots();
  root.querySelector(`[data-gift-slot="${index}"]`).focus({preventScroll:true});
  return;
 }
 if(!event.target.closest('#giftAddToCart'))return;
 if(!validGiftScents(giftScents)){
  const status=$('giftSelectionStatus');
  status.classList.add('error');
  status.textContent=`Выбрано ${giftScents.filter(Boolean).length} из 3. Заполните все позиции.`;
  root.querySelector(`[data-gift-slot="${giftScents.indexOf(null)}"]`)?.focus();
  return;
 }
 if(addGiftSet(giftScents))navigate('cart');
});
document.addEventListener('click',e=>{
 const link=e.target.closest('[data-gift-detail]');if(!link)return;
 e.preventDefault();navigate('gift-set');
});

const key='yad-market-cart-v1';let cart=[];try{cart=JSON.parse(localStorage.getItem(key))||[]}catch{};
// Rebuild saved cart from the current catalog and price list; never trust stale prices.
function catalogLine(x){
 const qty=Math.min(30,Number(x.qty));
 if(x.id==='gift-set')return validGiftScents(x.scents)?{id:'gift-set',ml:0,title:giftSetTitle,variant:'gift',scents:x.scents.slice(),price:giftSetPrice,qty}:null;
 if(x.id==='discovery')return {id:'discovery',ml:0,title:discoveryTitle,variant:'discovery',scents:validMinis(x.scents)?x.scents.slice():[],price:discoveryPrice,qty};
 const item=fragrances.find(f=>f.id===x.id),ml=Number(x.ml);
 if(!item||!Object.prototype.hasOwnProperty.call(prices,ml))return null;
 return {id:x.id,ml,title:item.name,variant:'glass',price:prices[ml],qty};
}
let convertedBottles=Array.isArray(cart)&&cart.some(x=>x?.variant==='travel');
cart=Array.isArray(cart)?cart.filter(x=>x&&typeof x.id==='string'&&Number.isInteger(Number(x.qty))&&Number(x.qty)>0).map(catalogLine).filter(Boolean):[];
if(convertedBottles){
 // Combine converted lines without discarding quantities above the per-line limit.
 const merged=[];
 for(const item of cart){
  const match=item.ml&&merged.find(x=>x.id===item.id&&x.ml===item.ml&&x.qty+item.qty<=30);
  if(match)match.qty+=item.qty;
  else merged.push(item);
 }
 cart=merged;
 try{localStorage.setItem(key,JSON.stringify(cart))}catch{}
}
// Promotional 6 ml gifts never enter the paid cart or affect shipping.
const sampleKey='yad-gifts-6ml-v1';
const sampleTiers={20:1,30:1,50:2,100:3};
const sampleCatalog=new Map(fragrances.map(f=>[f.id,f]));
const sampleDialog=$('samplePicker');
let samples=[],sampleDraft=[],sampleReturnFocus=null;
try{
 const saved=JSON.parse(localStorage.getItem(sampleKey));
 if(Array.isArray(saved))samples=[...new Set(saved)].filter(id=>sampleCatalog.has(id));
}catch{}
function sampleLimit(items=cart){
 return Math.max(0,...items.map(x=>x.qty>0&&sampleCatalog.has(x.id)?sampleTiers[x.ml]||0:0));
}
function giftHint(ml){
 const n=sampleTiers[ml];
 return n?'В подарок '+n+' × 6 мл · выбор в корзине':'Подарки по 6 мл при покупке от 20 мл';
}
function samplePicture(id){
 return '<i class="sample-art" data-scent-art="'+id+'"><img loading="lazy" decoding="async" alt="" src="'+safe(yadProductImage(id,6).src)+'" onerror="this.onerror=null;this.className=&quot;fallback&quot;;this.src=yadDigitalBottle(this.parentElement.dataset.scentArt,6)"></i>';
}
function syncSamples(){
 const n=sampleLimit();
 const trimmed=samples.length>n;
 samples=samples.slice(0,n);
 try{if(samples.length)localStorage.setItem(sampleKey,JSON.stringify(samples));else localStorage.removeItem(sampleKey)}catch{}
 const box=$('sampleBox'),shortcut=$('sampleCheckoutShortcut');
 box.hidden=!n||checkoutStep==='receipt';
 shortcut.hidden=!n||checkoutStep!=='review';
 if(!n){box.replaceChildren();if(sampleDialog.open)sampleDialog.close();return}
 const complete=samples.length===n;
 const action=complete?'Изменить выбор':samples.length?'Продолжить выбор':'Выбрать подарки';
 const count=samples.length+' из '+n;
 $('sampleShortcutLabel').textContent='Подарки · '+count+' · 0 ₽';
 $('sampleShortcutAction').textContent=complete?'Изменить':'Выбрать';
 if(checkoutStep==='details'){
  box.innerHTML='<small>ПОДАРОК YAD　/　0 ₽</small><h2>'+n+' × 6 мл в подарок</h2>'+
   '<p>'+(samples.length?safe(samples.map(id=>sampleCatalog.get(id).name).join(' · '))+' · ':'')+'Выбрано '+count+'. Можно заказать без подарков.</p>'+
   '<button type="button" id="pickSamples" data-pick-gift aria-haspopup="dialog">'+action+' · '+count+'</button>'+
   (trimmed?'<p role="status">Количество подарков изменилось вместе с объёмом. Проверьте выбор.</p>':'');
  return;
 }
 box.innerHTML='<small>ПОДАРОК YAD　/　0 ₽</small><h2>'+n+' × 6 мл в подарок</h2>'+
  '<p>Выберите '+(n===1?'один аромат':n===2?'два разных аромата':'три разных аромата')+' из коллекции.</p>'+
  '<div class="sample-slots">'+Array.from({length:n},(_,i)=>{
   const id=samples[i];
   return '<button type="button" data-pick-gift aria-haspopup="dialog">'+(id?samplePicture(id)+'<span>'+safe(sampleCatalog.get(id).name)+'</span>':'<b>+</b><span>Выбрать</span>')+'</button>';
  }).join('')+'</div><button type="button" id="pickSamples" data-pick-gift aria-haspopup="dialog">'+
  (samples.length===n?'Изменить выбор':samples.length?'Продолжить выбор':'Выбрать подарки')+' · '+samples.length+' из '+n+'</button>'+
  '<details><summary>Условия акции</summary><p>20 или 30 мл — один подарок, 50 мл — два, 100 мл — три. Считаем по самому большому отдельному флакону в заказе. Наборы не участвуют. Можно оформить заказ без подарков.</p></details>'+
  (trimmed?'<p role="status">Количество подарков изменилось вместе с объёмом. Проверьте выбор.</p>':'');
}
// Use only the catalogue, current cart and saved favourites. No external service.
const giftReasons=new Map();
const skippedGifts=new Set();
function rankGifts(kept){
 const ordered=new Set(cart.flatMap(x=>x.scents||[x.id]));
 const profile=id=>{
  const f=sampleCatalog.get(id);
  const notes=f.notes.split(' · ').map(foldScent);
  const groups=facets.filter(([,re])=>notes.some(n=>re.test(n))).map(([label])=>label);
  return {f,notes,groups};
 };
 const anchors=cart.filter(x=>sampleCatalog.has(x.id)&&x.qty>0)
  .sort((a,b)=>b.ml-a.ml).map(x=>profile(x.id));
 const chosen=kept.map(profile);
 const ranked=[];
 for(const f of fragrances){
  if(ordered.has(f.id)||kept.includes(f.id)||skippedGifts.has(f.id))continue;
  const item=profile(f.id);
  let score=-Infinity,why='';
  for(const [i,base] of anchors.entries()){
   const same=f.family===base.f.family;
   const overlap=item.notes.filter(n=>base.notes.includes(n));
   const shared=item.groups.filter(g=>base.groups.includes(g));
   const audience=f.audience===base.f.audience?5:f.audience==='unisex'?4:base.f.audience==='unisex'?0:-16;
   const points=overlap.length*10+shared.length*4+(same?6:0)+audience+(i===0?2:0);
   if(points<=score)continue;
   score=points;
   if(overlap.length){
    const labels=f.notes.split(' · ').filter(n=>overlap.includes(foldScent(n)));
    why=labels.join(' и ')+' — как в '+base.f.name;
   }else if(shared.length){
    const facet=facets.find(([label])=>label===shared[0])[1];
    const noteFrom=entry=>entry.f.notes.split(' · ')[entry.notes.findIndex(n=>facet.test(n))].toLowerCase();
    why=shared[0]+' · '+noteFrom(base)+' в '+base.f.name+', здесь — '+noteFrom(item);
   }
   else if(same)why='Из того же семейства, что и '+base.f.name;
   else why='Для контраста с '+base.f.name;
  }
  if(favorites.includes(f.id)){score+=32;why='Из вашего избранного'}
  for(const other of chosen){
   if(other.f.family===f.family)score-=6;
   score-=item.notes.filter(n=>other.notes.includes(n)).length*5;
   score-=item.groups.filter(g=>other.groups.includes(g)).length*2;
  }
  ranked.push({f,score,why});
 }
 return ranked.sort((a,b)=>b.score-a.score||a.f.name.localeCompare(b.f.name,'ru'));
}
function suggestGift(kept){
 const next=rankGifts(kept)[0];
 if(!next)return null;
 giftReasons.set(next.f.id,next.why);
 return next.f.id;
}
function showGiftReview(){
 const box=$('giftReview');
 const full=sampleDraft.length===sampleLimit();
 sampleDialog.classList.toggle('has-gift-review',full);
 box.hidden=!full;
 if(!full){box.replaceChildren();return}
 const more=rankGifts(sampleDraft).length>0;
 box.innerHTML=sampleDraft.map(id=>{
  const f=sampleCatalog.get(id);
  const why=giftReasons.get(id);
  return '<article>'+samplePicture(id)+'<div><h3>'+safe(f.name)+'</h3><p>'+safe(f.notes)+'</p>'+
   (why?'<small>'+safe(why)+'</small>':'')+
   '<div class="gift-actions"><button type="button" data-sample-remove="'+id+'" aria-label="Убрать '+safe(f.name)+'">Убрать</button>'+
   (more?'<button type="button" data-alternative="'+id+'" aria-label="Предложить замену для '+safe(f.name)+'">Предложить другой</button>':'')+
   '</div></div></article>';
 }).join('');
}
function sampleOptions(){
 const terms=foldScent($('sampleQuery').value).split(/\s+/).filter(Boolean);
 const top=new Map(rankGifts(sampleDraft).slice(0,3).map(({f,why})=>[f.id,why]));
 const priority=f=>sampleDraft.includes(f.id)?0:top.has(f.id)?1:favorites.includes(f.id)?2:3;
 const rows=fragrances.filter(f=>scentMatches(f,terms)).sort((a,b)=>priority(a)-priority(b));
 $('sampleList').innerHTML=rows.map(f=>'<button type="button" data-sample="'+f.id+'">'+samplePicture(f.id)+
  '<span><strong>'+safe(f.name)+'</strong><small>'+safe(f.notes)+'</small>'+
  (top.has(f.id)?'<small class="gift-why">'+safe(top.get(f.id))+'</small>':'')+
  '</span></button>').join('')||'<p>Совпадений нет. Попробуйте другую ноту.</p>';
 $('sampleList').scrollTop=0;
 paintSampleSelection();
}
function paintSampleSelection(){
 const n=sampleLimit(),full=sampleDraft.length>=n;
 $('sampleCount').textContent=full?'Ваши подарки · '+n+' × 6 мл · 0 ₽':'Выбрано '+sampleDraft.length+' из '+n+' · по 6 мл';
 showGiftReview();
 $('sampleChips').innerHTML=full?'':sampleDraft.map(id=>'<button type="button" data-sample-remove="'+id+'" aria-label="Убрать '+safe(sampleCatalog.get(id).name)+'">'+safe(sampleCatalog.get(id).name)+' ×</button>').join('');
 $('sampleList').querySelectorAll('[data-sample]').forEach(b=>{
  const picked=sampleDraft.includes(b.dataset.sample);
  b.setAttribute('aria-pressed',String(picked));b.disabled=full&&!picked;
 });
 $('sampleAuto').disabled=full||!rankGifts(sampleDraft).length;
 $('sampleApply').textContent=sampleDraft.length?'Сохранить · '+sampleDraft.length+' × 6 мл · 0 ₽':'Продолжить без подарков';
}
function openSamplePicker(trigger){
 if(!sampleLimit()||$('submitSiteOrder').disabled||sampleDialog.open)return;
 sampleReturnFocus=trigger;
 giftReasons.clear();skippedGifts.clear();
 sampleDraft=samples.slice();$('sampleQuery').value='';
 sampleOptions();sampleDialog.showModal();sampleDialog.scrollTop=0;
}
$('sampleBox').onclick=e=>{
 const trigger=e.target.closest('[data-pick-gift]');
 if(trigger)openSamplePicker(trigger);
};
$('sampleCheckoutShortcut').onclick=()=>openSamplePicker($('sampleCheckoutShortcut'));
$('sampleQuery').oninput=sampleOptions;
$('sampleClose').onclick=()=>sampleDialog.close();
sampleDialog.addEventListener('click',e=>{
 const replace=e.target.closest('[data-alternative]');
 if(replace){
  const id=replace.dataset.alternative,index=sampleDraft.indexOf(id);
  if(index<0)return;
  skippedGifts.add(id);
  const next=suggestGift(sampleDraft.filter(x=>x!==id));
  if(!next)return;
  sampleDraft[index]=next;
  paintSampleSelection();
  const row=$('giftReview').children[index];
  (row.querySelector('[data-alternative]')||row.querySelector('button')).focus({preventScroll:true});
  return;
 }
 const button=e.target.closest('[data-sample],[data-sample-remove]');
 if(!button)return;
 const id=button.dataset.sample||button.dataset.sampleRemove;
 if(sampleDraft.includes(id)){
  sampleDraft=sampleDraft.filter(x=>x!==id);
  skippedGifts.add(id);giftReasons.delete(id);
 }else if(sampleCatalog.has(id)&&sampleDraft.length<sampleLimit()){
  sampleDraft.push(id);
  skippedGifts.delete(id);giftReasons.delete(id);
 }
 const keepPlace=!$('sampleQuery').value&&!button.dataset.sampleRemove&&sampleDraft.length<sampleLimit();
 if(keepPlace){paintSampleSelection();return}
 $('sampleQuery').value='';sampleOptions();
 if(sampleDraft.length===sampleLimit()){
  $('giftReview').scrollTop=0;$('sampleApply').focus({preventScroll:true});
 }else $('sampleClose').focus({preventScroll:true});
});
$('sampleAuto').onclick=()=>{
 while(sampleDraft.length<sampleLimit()){
  const id=suggestGift(sampleDraft);
  if(!id)break;
  sampleDraft.push(id);
 }
 $('sampleQuery').value='';sampleOptions();
 $('giftReview').scrollTop=0;$('sampleApply').focus({preventScroll:true});
};
$('sampleApply').onclick=()=>{
 samples=sampleDraft.slice(0,sampleLimit());sampleDialog.close();
 syncSamples();renderCheckoutReview();
 const target=sampleReturnFocus?.isConnected&&!sampleReturnFocus.hidden?sampleReturnFocus:$('pickSamples');
 target?.focus({preventScroll:true});sampleReturnFocus=null;
};

function orderSku(x){
 return {id:x.id,ml:x.ml,variant:x.variant,
  ...((x.id==='discovery'||x.id==='gift-set')?{scents:x.scents.slice()}:{})};
}
// Personal details (name, phone, address) are deliberately not stored here.
const lastOrderSessionKey='yad-last-order-session-v1';
const lastOrderDeviceKey='yad-last-order-status-v2';
const orderHistoryKey='yad-order-history-v1';
const lastOrderRetentionMs=180*24*60*60*1000;
const maxLocalOrderHistory=15;
let lastOrder=null;
let orderHistory=[];
function normalizeLocalOrder(value){
 if(!value||typeof value!=='object'||!/^[A-F0-9]{8}$/.test(String(value.number||''))||!Array.isArray(value.items)||value.items.length>33)return null;
 const savedAt=Number(value.savedAt)||Date.now();
 if(savedAt>Date.now()+60000||Date.now()-savedAt>lastOrderRetentionMs)return null;
 const items=value.items.map(entry=>{
  const x=entry&&typeof entry==='object'?entry:{};
  const sku=x.sku&&typeof x.sku.id==='string'&&Array.isArray(x.sku.scents??[])?x.sku:null;
  const selected=sku&&catalogLine({...sku,qty:1});
  return {
   ...(sku?{sku:selected&&(sku.variant===selected.variant||(sku.variant==='travel'&&[6,10].includes(selected.ml)))?orderSku(selected):{id:'unavailable'}}:{}),
   name:String(x.name||'Аромат').slice(0,120),
   description:String(x.description||'').slice(0,180),
   qty:Math.min(30,Math.max(1,Number(x.qty)||1)),
   price:Math.max(0,Math.min(1000000,Number(x.price)||0))
  };
 });
 const token=typeof value.statusToken==='string'&&/^v1\.[0-9a-f-]{36}\.[0-9]{10}\.[a-f0-9]{64}$/.test(value.statusToken)?value.statusToken:null;
 return {number:value.number,method:value.method==='whatsapp'?'whatsapp':'telegram',
 delivery:['Wildberries','Ozon','Курьер по Хасавюрту'].includes(value.delivery)?value.delivery:'Ozon',
 total:Math.max(0,Math.min(1000000,Number(value.total)||0)),items,
 statusToken:token,status:['new','confirmed','paid','shipped','completed','cancelled'].includes(value.status)?value.status:'new',
 checkedAt:typeof value.checkedAt==='string'?value.checkedAt:null,savedAt};
}
try{
 const data=JSON.parse(localStorage.getItem(orderHistoryKey)||'[]');
 if(Array.isArray(data))orderHistory=data.map(normalizeLocalOrder).filter(Boolean).sort((a,b)=>b.savedAt-a.savedAt).slice(0,maxLocalOrderHistory);
 const oldData=localStorage.getItem(lastOrderDeviceKey)||sessionStorage.getItem(lastOrderSessionKey);
 const previous=oldData?normalizeLocalOrder(JSON.parse(oldData)):null;
 if(previous&&!orderHistory.some(x=>x.number===previous.number))orderHistory.push(previous);
 orderHistory.sort((a,b)=>b.savedAt-a.savedAt);
 orderHistory=orderHistory.slice(0,maxLocalOrderHistory);
 lastOrder=orderHistory[0]||null;
}catch{orderHistory=[];lastOrder=null}
function persistLocalOrderHistory(){
 try{localStorage.setItem(orderHistoryKey,JSON.stringify(orderHistory))}catch{}
 if(lastOrder){
  try{localStorage.setItem(lastOrderDeviceKey,JSON.stringify(lastOrder))}catch{}
  try{sessionStorage.setItem(lastOrderSessionKey,JSON.stringify(lastOrder))}catch{}
 }else{
  try{localStorage.removeItem(lastOrderDeviceKey)}catch{}
  try{sessionStorage.removeItem(lastOrderSessionKey)}catch{}
 }
}
function saveLastOrder(){
 if(!lastOrder)return;
 const clean=normalizeLocalOrder(lastOrder);if(!clean)return;
 lastOrder=clean;
 const previousIndex=orderHistory.findIndex(o=>o.number===clean.number);
 if(previousIndex>=0)orderHistory[previousIndex]=clean;
 else orderHistory.unshift(clean);
 orderHistory.sort((a,b)=>b.savedAt-a.savedAt);
 orderHistory=orderHistory.slice(0,maxLocalOrderHistory);
 persistLocalOrderHistory();
}
function deleteSavedOrder(number){
 orderHistory=orderHistory.filter(x=>x.number!==number);
 if(lastOrder?.number===number)lastOrder=orderHistory[0]||null;
 persistLocalOrderHistory();
 renderOrderReceipt();
 renderOrderHistory();
 checkoutFreshReceipt=false;setCheckoutStep(checkoutStep,{scroll:false});
 notify('Сведения о заявке удалены с этого устройства.');
}
function forgetLastOrder(){if(lastOrder)deleteSavedOrder(lastOrder.number)}
const rub=n=>new Intl.NumberFormat('ru-RU').format(n)+' ₽';const safe=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const yadPhoto=ml=>'/assets/yad-'+ml+'ml.webp';
// Approved Higgsfield concept visuals are registered here by fragrance and bottle size.
// Keep empty until each generated WebP is checked against its real bottle reference.
const YAD_STUDIO_VISUALS={};
const YAD_PHOTO_MANIFEST={imagination:{
6:{main:'https://d2ol7oe51mr4n9.cloudfront.net/user_3FG45Orhn5vqJJg4K5Lfxp15zdo/8275abcb-2a55-4854-a0d1-894da87fee07.jpg'},
10:{main:'https://d2ol7oe51mr4n9.cloudfront.net/user_3FG45Orhn5vqJJg4K5Lfxp15zdo/33d4d1a6-36dc-42f3-8eb8-5e46a7212063.jpg'},
20:{main:'/assets/real/imagination-20ml-main.webp'},
30:{main:'https://d2ol7oe51mr4n9.cloudfront.net/user_3FG45Orhn5vqJJg4K5Lfxp15zdo/8ed5016f-b1c1-402c-8210-1d5f9bb767d6.jpg'},
50:{main:'https://d2ol7oe51mr4n9.cloudfront.net/user_3FG45Orhn5vqJJg4K5Lfxp15zdo/c992b3b0-982c-4f82-8723-bf6d42cc21e6.jpg'},
100:{main:'https://d2ol7oe51mr4n9.cloudfront.net/user_3FG45Orhn5vqJJg4K5Lfxp15zdo/f61658bc-dbbf-4b70-b3cc-069d4c019287.jpg'}
}}
function fragranceAsset(id,ml){return '/assets/fragrances/'+id+(ml===20?'':'-'+ml+'ml')+'.svg'}
function yadPhotoManifest(id,ml){return YAD_PHOTO_MANIFEST[id]?.[ml]||null}
function yadDigitalBottle(id,ml){
 const f=fragrances.find(x=>x.id===id),name=f?.name||id;
 const title=safe(name.toUpperCase());
 const small=ml<=10,round=ml>=30;
 const x=small?170:120,w=small?180:280,y=small?175:185,h=small?325:310;
 const cap=small?'<rect x="207" y="68" width="106" height="111" rx="12" fill="url(#black)"/>':round?'<circle cx="260" cy="110" r="79" fill="url(#black)"/><ellipse cx="228" cy="73" rx="27" ry="12" fill="white" opacity=".26" transform="rotate(-30 228 73)"/>':'<rect x="190" y="45" width="140" height="140" rx="15" fill="url(#ivory)" stroke="#d7c6b3" stroke-width="2"/><path d="M208 60v103" stroke="#fff" stroke-width="13" opacity=".57"/><rect x="190" y="169" width="140" height="13" rx="2" fill="url(#gold)"/><rect x="193" y="51" width="134" height="5" rx="2" fill="url(#gold)" opacity=".72"/>';
 const fontSize=Math.max(12,Math.min(name.length>18?17:name.length>12?21:27,Math.floor((w-62)/Math.max(1,name.length*.64))));
 const svg='<svg xmlns="http://www.w3.org/2000/svg" width="520" height="620" viewBox="0 0 520 620"><defs><linearGradient id="glass"><stop stop-color="#b4a08b" stop-opacity=".7"/><stop offset=".15" stop-color="#fff" stop-opacity=".9"/><stop offset=".65" stop-color="#eed6b6" stop-opacity=".45"/><stop offset=".92" stop-color="#fff"/><stop offset="1" stop-color="#9b8874" stop-opacity=".7"/></linearGradient><radialGradient id="black" cx=".25" cy=".15" r=".85"><stop stop-color="#666"/><stop offset=".3" stop-color="#272727"/><stop offset="1" stop-color="#050505"/></radialGradient><linearGradient id="gold"><stop stop-color="#85602b"/><stop offset=".5" stop-color="#f4d78a"/><stop offset="1" stop-color="#8e652e"/></linearGradient><linearGradient id="ivory"><stop stop-color="#c9bbae"/><stop offset=".17" stop-color="#f3eee6"/><stop offset=".52" stop-color="#fffdf8"/><stop offset=".86" stop-color="#e4d9cc"/><stop offset="1" stop-color="#bcb0a4"/></linearGradient></defs><ellipse cx="260" cy="521" rx="150" ry="14" fill="#9e8b77" opacity=".14"/>'+cap+'<rect x="217" y="170" width="86" height="18" rx="3" fill="url(#gold)"/><rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+(round?23:12)+'" fill="url(#glass)" stroke="#c7b8a8" stroke-width="5"/><rect x="'+(x+14)+'" y="'+(y+14)+'" width="'+(w-28)+'" height="'+(h-32)+'" rx="9" fill="#f5e8d5" fill-opacity=".27" stroke="white" stroke-width="3"/><path d="M'+(x+22)+' '+(y+28)+'v'+(h-75)+'" stroke="white" stroke-width="13" opacity=".27"/><path d="M'+(x+w-21)+' '+(y+45)+'v'+(h-110)+'" stroke="#8c7868" stroke-width="6" opacity=".17"/><rect x="'+(x+23)+'" y="250" width="'+(w-46)+'" height="180" rx="3" fill="#fffaf0" fill-opacity=".95"/><text x="260" y="293" text-anchor="middle" font-family="Georgia,serif" font-size="35" letter-spacing="4" fill="#211d18">YAD</text><text x="260" y="316" text-anchor="middle" font-family="Arial,sans-serif" font-size="10" letter-spacing="1.8" fill="#62544a">PERFUME ATELIER</text><text x="260" y="348" text-anchor="middle" font-family="Georgia,serif" font-size="'+fontSize+'" fill="#211d18">'+title+'</text><path d="M238 370h44" stroke="#b69b71"/><text x="260" y="394" text-anchor="middle" font-family="Arial,sans-serif" font-size="10" letter-spacing="1.5">EXTRAIT DE PARFUM</text><text x="260" y="416" text-anchor="middle" font-family="Arial,sans-serif" font-size="12" letter-spacing="2">'+ml+' ML</text></svg>';
 return 'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);
}
function yadProductImage(id,ml){
 // Every NEW fragrance after the original 69 automatically inherits the real YAD
 // studio bottle for the selected millilitres, with only its label name replaced.
 // This is the standard catalog workflow; no special case for Bibliothèque.
 const studioIndex=YAD_CATALOG_ROWS.findIndex(row=>row[0]===id);
 if(studioIndex>=YAD_BASE_STUDIO_COUNT&&Object.prototype.hasOwnProperty.call(prices,ml)){
  const url='/api/yad-flacon?id='+encodeURIComponent(id)+'&ml='+ml;
  return {src:url,isPhoto:false,isComposite:true,isMockup:false};
 }
 const f=fragrances.find(x=>x.id===id);
 const slug=YAD_PHOTO_SLUGS[id]||id;
 const studio=f&&Object.prototype.hasOwnProperty.call(prices,ml)?'/assets/studio/'+slug+'-'+ml+'ml.webp?v=20261104-2':null;
 const photo=yadPhotoManifest(id,ml)?.main;
 const original=id==='imagination'&&Number(ml)===20&&!!photo;
 return {src:original?photo:studio||photo||yadDigitalBottle(id,ml),isPhoto:original,isComposite:!!studio&&!original,isMockup:false};
}
function yadMediaLabel(asset){return asset.isPhoto?'Фото флакона':asset.isComposite?'Фотомакет':'Визуализация'}
const YAD_MOCKUP_LABEL_LAYOUT={
 6:[42.8,63.2,14.5,3.5],10:[42.6,54.6,14.7,3.6],
 20:[40.7,56.6,18.9,4.6],30:[39.4,61.6,21.1,3.1],
 50:[37.25,61.1,26.2,3.1],100:[40.1,61,20.6,3.8]
};
function yadMockupLabel(id,ml){
 const a=yadProductImage(id,ml);if(!a.isMockup)return '';
 const f=fragrances.find(x=>x.id===id),pos=YAD_MOCKUP_LABEL_LAYOUT[ml];if(!f||!pos)return '';
 const [x,y,w,h]=pos;
 return '<span aria-hidden="true" class="yad-mockup-label yad-mockup-label-'+ml+'" data-yad-label="'+id+'" style="--mx:'+x+'%;--my:'+y+'%;--mw:'+w+'%;--mh:'+h+'%;">'+safe(f.name.toUpperCase())+'</span>';
}

function attachBottleGallery(root){
 const stage=root.querySelector('.atelier-stage');
 const tiles=[...root.querySelectorAll('[data-gallery-size]')];
 const buttons=[...stage.querySelectorAll('[data-cycle]')];
 function move(by){
  const index=tiles.findIndex(tile=>tile.getAttribute('aria-pressed')==='true');
  tiles[(index+by+tiles.length)%tiles.length].click();
 }
 for(const button of buttons)button.onclick=()=>move(Number(button.dataset.cycle));
 stage.onkeydown=e=>{
  if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
   e.preventDefault();move(e.key==='ArrowLeft'?-1:1);
  }
 };
 let start=null;
 stage.onpointerdown=e=>{
  if(!e.isPrimary){start=null;return}
  if(e.button!==0||e.target.closest('button'))return;
  start={id:e.pointerId,x:e.clientX,y:e.clientY};
  stage.setPointerCapture(e.pointerId);
 };
 stage.onpointercancel=()=>{start=null};
 stage.onpointerup=e=>{
  if(!start||start.id!==e.pointerId)return;
  const dx=e.clientX-start.x,dy=e.clientY-start.y;
  start=null;
  if(Math.abs(dx)>Math.max(45,Math.abs(dy)*1.6))move(dx<0?1:-1);
 };
}
function updateDetailImage(id,ml){
 const root=$('fragranceDetail'),img=root.querySelector('.yad-detail-hero-photo'),label=root.querySelector('#detailImageStatus');
 const f=fragrances.find(x=>x.id===id),asset=yadProductImage(id,ml);
 if(!img)return;
 const stage=img.closest('.detail-visual');
 stage.querySelector('[data-yad-label]')?.remove();
 stage.insertAdjacentHTML('beforeend',yadMockupLabel(id,ml));
 const sequence=String((Number(stage.dataset.imageSequence)||0)+1);stage.dataset.imageSequence=sequence;
 const old=stage.querySelector('.atelier-previous-photo');if(old)old.remove();
 const previous=img.cloneNode(false);previous.removeAttribute('id');previous.removeAttribute('onerror');previous.className='atelier-previous-photo';previous.alt='';previous.setAttribute('aria-hidden','true');stage.insertBefore(previous,img);
 img.classList.add('atelier-photo-changing');
 if(label)label.textContent='Выбрано · '+ml+' мл';
 img.alt=yadMediaLabel(asset)+' YAD '+(f?.name||id)+', '+ml+' мл';
 const preload=new Image();let resolved=false;
 const commit=(src,isPhoto)=>{if(resolved||stage.dataset.imageSequence!==sequence)return;resolved=true;
  img.onerror=()=>{
   if(stage.dataset.imageSequence!==sequence)return;
   img.onerror=null;img.dataset.composed='false';
   img.src=yadDigitalBottle(id,ml);
   img.alt='Визуализация YAD '+(f?.name||id)+', '+ml+' мл';
   if(label)label.textContent='Визуализация · '+ml+' мл';
  };
  img.src=src;
  img.dataset.bottle=String(ml);
  img.dataset.composed=String(src===asset.src&&!src.startsWith('data:'));
  const caption=src!==asset.src?'Визуализация':'Фотомакет';
  img.alt=caption+' YAD '+(f?.name||id)+', '+ml+' мл';
  if(label)label.textContent=caption+' · '+ml+' мл';
  requestAnimationFrame(()=>{img.classList.remove('atelier-photo-changing');previous.classList.add('atelier-photo-leaving')});
  setTimeout(()=>{if(previous.isConnected)previous.remove()},460);
 };
 preload.onload=()=>commit(asset.src,asset.isPhoto);
 preload.onerror=()=>commit(yadDigitalBottle(id,ml),false);
 preload.src=asset.src;
}

function yadImageFallback(img,id,ml){
 if(img.dataset.fallbackApplied==='1'){img.hidden=true;img.parentElement?.classList.remove('has-volume-photo');return}
 img.dataset.fallbackApplied='1';img.parentElement?.querySelector('[data-yad-label]')?.remove();img.src=yadDigitalBottle(id,ml);
 const label=img.parentElement?.querySelector('.atelier-card-media-label');if(label)label.textContent='Визуализация';
}
// Atmosphere is illustrative. Product notes and the original size photos stay separate.
function scentScene(f){
 const notes=f.notes.toLowerCase();
 const themes=[
  [/чёрный перец|табачный лист|^кожа|древесные ноты|^кардамон/,'wood'],
  [/маракуйя|ландыш/,'rose'],
  [/слива|вишн|ягод|малин/,'plum'],
  [/грейпфрут|апельсин|мандарин|персик|маракуйя|абрикос/,'sun'],
  [/шафран|корица|ром|смол|амбра/,'spice'],
  [/лаванда|фиалк/,'lavender'],
  [/морские|водные|морская/,'sea'],
  [/пион|роза|лилия|цветоч|фрези/,'rose'],
  [/бергамот|лайм|лимон|юзу|цитр|базилик|зелёные|киви|груша/,'lime'],
  [/ваниль|жасмин|мускус|белые цветы/,'cream'],
  [/перец|сандал|кедр|табак|кожа|древес|кардамон/,'wood']
 ];
 return themes.find(([test])=>test.test(notes))?.[1]||({woody:'wood',floral:'rose',fresh:'sea',intense:'spice'})[f.family];
}
function photoMarkup(ml,id,priority=false){
 const f=fragrances.find(x=>x.id===id),asset=yadProductImage(id,ml);
 const loading=priority?'loading="eager" fetchpriority="high"':'loading="lazy"';
 const dimensions=ml===20?'width="1122" height="1402"':'';
 return `<img class="yad-volume-photo" src="${asset.src}" alt="${yadMediaLabel(asset)} YAD ${safe(f?.name||id)}, ${ml} мл" ${loading} ${dimensions} decoding="async" onload="this.hidden=false;this.parentElement.classList.add('has-volume-photo')" onerror="yadImageFallback(this,'${id}',${ml})" data-volume="${ml}">${yadMockupLabel(id,ml)}`;
}
// Accent-, punctuation- and Russian-keyboard-friendly catalog search.
const scentAliases={
 'de-blue':'де блю|де блу',b683:'б683|б 683', 'shaik-77':'шейх 77|шайк 77|шейк 77|shaikh 77',
 happiness:'хэппинесс|хепинес|хеппинес',acqua:'аква|акуа|aqua',
 'venetian-bergamot':'венетиан бергамот|венецианский бергамот',baccarat:'баккара|баккарат|бакара|баккара руж|baccarat rouge',
 eclat:'эклат|экла', 'devils-intrigue':'девилс интриг|девилс интрига|интриг девил|devils intrigue',
 'ange-ou-demon':'анж у демон|ангел и демон|анж о демон',aphrodisiac:'афродизиак|афродисиак',
 'lost-cherry':'лост черри|лост чери',terre:'терре|тер',sauvage:'саваж|соваж|савадж|суваж',
 'fleur-narcotique':'флер наркотик|флёр наркотик|флер наркотикью',hayati:'хаяти|хайяти',
 escentric02:'молекула 02|молекула 2|молекулес 02|эсцентрик 02|molecule 02|escentric 02',
 'erba-pura':'эрба пура|ерба пура','aqva-marine':'аква марин|аквамарин|aqua marine',aventus:'авентус',
 'black-afgano':'блэк афгано|блек афгано|черный афган','homme-sport':'ом спорт|хом спорт',
 '1-million':'ван миллион|один миллион|1 миллион|one million','eau-fraiche':'о фреш|эу фреш',
 kirke:'кирке|кирка',cherry:'черри|чери','apres-lamour-no-4':'апре ламур 4|апрес ламур 4|apres lamour 4',
 'good-girl':'гуд герл|гуд гёрл|гуд гирл','bal-dafrique':'баль дафрик|бал дафрик|bal dafrique',
 atlantiqve:'атлантик|атлантике|atlantique',blackpepper:'блэк пеппер|блек пеппер|черный перец',
 'tobacco-vanille':'табак ваниль|тобакко ваниль|табако ваниль|tobacco vanilla',
 'roses-musk':'розес муск|роузес маск|розес маск','bad-boys':'бэд бойс|бэд бойз|бед бойз',
 invictus:'инвиктус',naxos:'наксос','psychedelic-love':'психоделик лав|сайкеделик лав',
 funny:'фанни','bitter-peach':'биттер пич|битер пич',fireplace:'фаерплейс|файрплейс|фаер плейс|by the fireplace',
 amberwood:'амбер вуд|эмбер вуд','bright-crystal':'брайт кристал|брайт кристалл',
 'lust-in-paradise':'ласт ин парадайз|луст ин парадиз','la-vie-est-belle':'ла ви э бель|ла ви эст бель',
 'red-tobacco':'ред табак|ред тобакко|рэд табако|ред табакко','ombre-leather':'омбре лезер|омбре лезэр|омбре лэдер',
 '212vip':'212 вип|212 vip',chance:'шанс','clinique-happy':'клиник хэппи|клиник хеппи',
 ganymede:'ганимед|ганимид',rehab:'рехаб|рихаб|рехэб',megamare:'мегамаре|мега маре',
 'blue-seduction':'блю седакшн|блу седакшен',tilia:'тилия|тилиа',
 'blackberry-and-bay':'блэкберри энд бей|блекберри бей|blackberry and bay',
 'vanilla-extasy':'ванилла экстази|ваниль экстази|vanilla ecstasy',symphony:'симфония|симфони',
 tygar:'тайгар|тигар|тайгер|тигр|tiger',tribute:'трибьют|трибут',nomade:'номад|номаде',
 'limperatrice-3':'императрица 3|лимператрис 3|лимператрица 3|l imperatrice 3',
 'blue-talisman':'блю талисман|блу талисман',montabaco:'монтабако|монтабакко',
 'l-12-12-white':'лакост белый|лакост вайт|ла кост вайт|lacoste white|л 12 12 вайт',
 immensite:'лимменсите|лименсите|лимменсити|лиммензите',imagination:'имаджинейшн|имажинейшн|имаджинейшен|имаджинейшэн',
 bombshell:'бомбшелл|бомбшел','bois-imperial':'буа империал|бойс империал|боис империал|буа империаль',
 joy:'джой',bibliotheque:'байредо библиотека|биредо библиотек|byredo bibliotheque|библиотекэ'
};
function foldScent(text){
 return String(text||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/ё/g,'е').replace(/æ/g,'ae').replace(/œ/g,'oe').replace(/[^a-zа-я0-9]+/g,' ').trim();
}
const translitMap={а:'a',б:'b',в:'v',г:'g',д:'d',е:'e',ж:'zh',з:'z',и:'i',й:'y',к:'k',л:'l',м:'m',н:'n',о:'o',п:'p',р:'r',с:'s',т:'t',у:'u',ф:'f',х:'kh',ц:'ts',ч:'ch',ш:'sh',щ:'shch',ы:'y',э:'e',ю:'yu',я:'ya',ь:'',ъ:''};
function translitScent(s){return s.replace(/[а-я]/g,ch=>translitMap[ch]??ch)}
// Treat aliases as names, with the original catalog notes kept separate.
const searchProfiles=new Map(fragrances.map(f=>{
 const names=[f.name,...(scentAliases[f.id]||'').split('|')].map(foldScent).filter(Boolean);
 const base=names.join(' ')+' '+foldScent(f.notes);
 return [f.id,{base,latin:translitScent(base),names,joined:names.map(n=>n.replaceAll(' ',''))}];
}));
function scentMatches(f,terms){
 const profile=searchProfiles.get(f.id);
 return terms.every(term=>{
  const latin=translitScent(term);
  return profile.base.includes(term)||(latin&&profile.latin.includes(latin))||
    (term.length>=4&&profile.joined.some(n=>n.includes(term)));
 });
}
function scentRank(f,q){
 const {names,joined}=searchProfiles.get(f.id);
 if(names.includes(q)||joined.includes(q.replaceAll(' ','')))return 0;
 if(names.some(n=>n.startsWith(q)))return 1;
 return names.some(n=>n.includes(q))?2:3;
}
function nearScentName(query,pool=fragrances){
 const q=query.replaceAll(' ','');
 if(q.length<4||q.length>48)return null;
 function oneEdit(a,b){
  if(Math.abs(a.length-b.length)>1)return false;
  if(a.length>b.length)return oneEdit(b,a);
  let i=0;
  while(i<a.length&&a[i]===b[i])i++;
  if(a.length!==b.length)return a.slice(i)===b.slice(i+1);
  return a.slice(i+1)===b.slice(i+1)||
   (a[i]===b[i+1]&&a[i+1]===b[i]&&a.slice(i+2)===b.slice(i+2));
 }
 return pool.find(f=>searchProfiles.get(f.id).joined.some(name=>oneEdit(name,q)));
}
// Small, transparent note finder based only on notes in YAD's own catalog.
// A match means the named note appears in the catalog description, not
// a personal recommendation or a guarantee about how perfume will smell.
const scentNoteFilters=[
 ['мускус','Мускус'],['ваниль','Ваниль'],['бергамот','Бергамот'],
 ['амбра','Амбра'],['кедр','Кедр'],['грейпфрут','Грейпфрут']
];
let activeScentNote='';
function matchesCatalogNote(f,note){
 return !note||foldScent(f.notes).includes(foldScent(note));
}
function renderNoteOptions(){
 const template=(source)=>scentNoteFilters.map(([key,label])=>{
  const count=fragrances.filter(f=>matchesCatalogNote(f,key)).length;
  return '<button type="button" data-note-filter="'+key+'" data-note-source="'+source+'" aria-pressed="false" aria-label="Нота '+safe(label)+', '+count+' ароматов">'+safe(label)+' <span class="note-count" aria-hidden="true">'+count+'</span></button>';
 }).join('');
 $('marketNoteOptions').innerHTML=template('home');
 $('catalogNoteOptions').innerHTML=template('catalog');
}
function syncNoteOptions(matchCount){
 document.querySelectorAll('[data-note-filter]').forEach(button=>{
  const pressed=button.dataset.noteFilter===activeScentNote;
  button.setAttribute('aria-pressed',String(pressed));
 });
 const hint=$('noteFilterHint');if(!hint)return;
 const entry=scentNoteFilters.find(([key])=>key===activeScentNote);
 hint.textContent=entry
  ?(matchCount?('Нота «'+entry[1]+'»: '+matchCount+' ароматов с учётом остальных фильтров. Нажмите ещё раз, чтобы убрать ноту.'):'С этой нотой и текущими фильтрами ничего не найдено. Уберите ноту или сбросьте фильтры.')
  :'Выберите одну ноту, чтобы уточнить поиск. Числа показывают ароматы с этой нотой в каталоге.';
}
renderNoteOptions();
// Buyer-controlled comparison, kept only in this page (no personal data stored).
let comparedScents=[];
let focusBeforeCompare=null;
function syncCompareButtons(){
 document.querySelectorAll('[data-compare]').forEach(button=>{
  const scent=fragrances.find(f=>f.id===button.dataset.compare);
  if(!scent)return;
  const selected=comparedScents.includes(scent.id);
  button.setAttribute('aria-pressed',String(selected));
  button.setAttribute('aria-label',(selected?'Убрать из сравнения: ':'Добавить в сравнение: ')+scent.name);
  button.textContent=selected?'✓ В сравнении':'+ Сравнить';
 });
}
function renderCompareTray(){
 const tray=$('compareTray'),page=currentPage();
 const visible=comparedScents.length>0&&(page==='catalog'||page==='favorites');
 tray.hidden=!visible;
 document.body.classList.toggle('has-compare-tray',visible);
 $('compareOpen').textContent=comparedScents.length===1?'Найти пару':'Сравнить';
 $('compareTrayTitle').textContent=comparedScents.length===2?'Два аромата выбраны':'Выберите второй аромат';
 $('compareTrayNames').textContent=comparedScents.map(id=>fragrances.find(f=>f.id===id)?.name||'').filter(Boolean).join(' + ')||'Сравните их ноты и характер';
 $('compareOpen').disabled=!comparedScents.length;
 syncCompareButtons();
}
function toggleCompareScent(id){
 if(!fragrances.some(f=>f.id===id))return;
 if(comparedScents.includes(id)){
  comparedScents=comparedScents.filter(entry=>entry!==id);
 }else if(comparedScents.length===2){
  notify('Можно сравнить два аромата. Уберите один из выбранных.');
  return;
 }else{
  comparedScents.push(id);
 }
 renderCompareTray();
}
function renderCompareDialog(){
 if(comparedScents.length!==2)return;
 const chosen=comparedScents.map(id=>fragrances.find(f=>f.id===id));
 if(chosen.some(f=>!f))return;
 const notes=chosen.map(f=>f.notes.split(' · ').map(x=>x.trim()).filter(Boolean));
 const second=new Set(notes[1].map(foldScent));
 const common=notes[0].filter(note=>second.has(foldScent(note)));
 const commonMarkup=common.length
  ?'<div class="compare-common"><span>ОБЩИЕ НОТЫ</span><strong>'+common.map(safe).join(' · ')+'</strong></div>'
  :'<p class="compare-common-empty">В указанных нотах совпадений нет — композиции отличаются по описанию.</p>';
 const cards=chosen.map((f,index)=>{
  const asset=yadProductImage(f.id,20);
  return '<article class="compare-scent">'+
   '<div class="compare-scent-image"><img src="'+safe(asset.src)+'" alt="'+safe(yadMediaLabel(asset))+' YAD '+safe(f.name)+', 20 мл" loading="lazy" decoding="async" onerror="this.onerror=null;this.src=yadDigitalBottle(\''+f.id+'\',20)"></div>'+
   '<div class="compare-scent-body"><span class="compare-scent-label">АРОМАТ 0'+(index+1)+'</span>'+
   '<h3>'+safe(f.name)+'</h3>'+
   '<div class="compare-scent-tags"><span>'+safe(audienceLabels[f.audience])+'</span><span>'+safe(fragranceFamilyLabels[f.family]||'Ароматический')+'</span></div>'+
   '<div class="compare-scent-section"><span>ХАРАКТЕР</span><p>'+safe(aromaDescription(f))+'</p></div>'+
   '<div class="compare-scent-section"><span>НОТЫ</span><ul>'+notes[index].map(note=>'<li class="'+(common.some(shared=>foldScent(shared)===foldScent(note))?'is-shared':'')+'">'+safe(note)+'</li>').join('')+'</ul></div>'+
   '<div class="compare-scent-price">20 мл · '+rub(prices[20])+'</div>'+
   '<button type="button" data-compare-go="'+f.id+'" class="compare-scent-go">Выбрать объём <span aria-hidden="true">↗</span></button></div></article>';
 }).join('');
 $('compareContent').innerHTML=commonMarkup+'<div class="compare-grid">'+cards+'</div>';
}
function showPairView(picking){
 const first=fragrances.find(f=>f.id===comparedScents[0]);
 if(!first)return;
 const content=$('compareContent');
 $('compareTitle').textContent=picking?'Пара для '+first.name:'Сравнение ароматов';
 $('pairChange').textContent=picking?(comparedScents.length===2?'Назад к сравнению':'Вернуться к каталогу'):'Заменить второй';
 $('pairSet').hidden=picking;
 $('pairSet').textContent='В набор 3 × 6 мл · '+rub(discoveryPrice);
 document.querySelector('.compare-panel-intro').textContent=picking?
   'Выберите второй аромат. Выше в списке — совпадения по нотам и семейству.':'Ноты и характер по описаниям каталога YAD.';
 if(picking){
  const base=new Set(first.notes.split(' · ').map(foldScent));
  content.innerHTML=fragrances.filter(f=>!comparedScents.includes(f.id)).map(f=>{
   const shared=f.notes.split(' · ').filter(n=>base.has(foldScent(n)));
   const family=f.family===first.family;
   const rank=shared.length*4+Number(family)*2+Number(f.audience===first.audience);
   const info=shared.length?'Общее — '+shared.join(', '):family?'То же семейство':fragranceFamilyLabels[f.family];
   return {f,rank,info};
  }).sort((a,b)=>b.rank-a.rank).slice(0,6).map(({f,info})=>
   '<button type="button" class="pair-row" data-pair="'+safe(f.id)+'"><span><strong>'+safe(f.name)+'</strong><small>'+safe(f.notes)+'</small></span><em>'+safe(info||'Другой характер')+'</em><b aria-hidden="true">→</b></button>'
  ).join('');
 }else renderCompareDialog();
 content.scrollTop=0;
 $('compareClose').focus({preventScroll:true});
}
$('pairChange').onclick=()=>{
 if(comparedScents.length===1)closeCompareDialog();
 else showPairView(!$('pairSet').hidden);
};
$('compareContent').addEventListener('click',e=>{
 const button=e.target.closest('[data-pair]');
 if(!button)return;
 comparedScents[1]=button.dataset.pair;
 renderCompareTray();
 showPairView(false);
});
function openCompareDialog(){
 if(!comparedScents.length)return;
 focusBeforeCompare=document.activeElement;
 showPairView(comparedScents.length===1);
 $('compareOverlay').hidden=false;
 document.body.classList.add('compare-dialog-open');
 $('compareClose').focus();
}
function closeCompareDialog(restoreFocus=true){
 $('compareOverlay').hidden=true;
 document.body.classList.remove('compare-dialog-open');
 if(restoreFocus&&focusBeforeCompare?.isConnected)focusBeforeCompare.focus();
 focusBeforeCompare=null;
}
$('compareOpen').addEventListener('click',openCompareDialog);
$('compareClear').addEventListener('click',()=>{
 comparedScents=[];
 renderCompareTray();
 notify('Сравнение очищено');
});
$('compareOverlay').addEventListener('click',event=>{
 const open=event.target.closest('[data-compare-go]');
 if(open){
  const id=open.dataset.compareGo;
  closeCompareDialog(false);
  if(fragrances.some(f=>f.id===id))navigate('fragrance/'+id);
  return;
 }
 if(event.target.closest('[data-compare-close],#compareClose'))closeCompareDialog();
});
document.addEventListener('keydown',event=>{
 if($('compareOverlay').hidden)return;
 if(event.key==='Escape'){event.preventDefault();closeCompareDialog();return}
 if(event.key!=='Tab')return;
 const controls=[...$('compareOverlay').querySelectorAll('button:not([disabled]),a[href]')]
  .filter(node=>node.getClientRects().length);
 if(!controls.length)return;
 const first=controls[0],last=controls[controls.length-1];
 if(event.shiftKey&&document.activeElement===first){event.preventDefault();last.focus()}
 else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first.focus()}
});

/* Catalog filters use the same real product state as the grid.
   The sheet never duplicates product lists, requests or filter values. */
let focusBeforeCatalogFilter=null;
function closeCatalogFilters(restoreFocus=true){
 const layer=$('catalogFilterLayer');
 if(layer.hidden)return;
 layer.hidden=true;document.body.classList.remove('catalog-filter-open');
 $('catalogFilterOpen').setAttribute('aria-expanded','false');
 if(restoreFocus&&focusBeforeCatalogFilter?.isConnected)focusBeforeCatalogFilter.focus();
 focusBeforeCatalogFilter=null;
}
function openCatalogFilters(){
 const layer=$('catalogFilterLayer');if(!layer.hidden)return;
 focusBeforeCatalogFilter=document.activeElement;
 layer.hidden=false;document.body.classList.add('catalog-filter-open');
 $('catalogFilterOpen').setAttribute('aria-expanded','true');
 $('catalogFilterSheet').focus();
}
$('catalogFilterOpen').addEventListener('click',openCatalogFilters);
$('catalogFilterClose').addEventListener('click',()=>closeCatalogFilters());
$('catalogFilterBackdrop').addEventListener('click',()=>closeCatalogFilters());
$('catalogFilterApply').addEventListener('click',()=>{
 closeCatalogFilters(false);
 $('catalogFilterOpen').focus();
 requestAnimationFrame(()=>$('products').scrollIntoView({
  block:'start',behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'
 }));
});
$('catalogFilterLayer').addEventListener('keydown',event=>{
 if(event.key==='Escape'){event.preventDefault();closeCatalogFilters();return}
 if(event.key!=='Tab')return;
 const nodes=[...$('catalogFilterSheet').querySelectorAll('button:not([disabled]),select:not([disabled]),input:not([disabled])')]
  .filter(el=>!el.closest('[hidden]')&&el.getClientRects().length>0);
 if(!nodes.length){event.preventDefault();return}
 const first=nodes[0],last=nodes[nodes.length-1];
 if(event.shiftKey&&(document.activeElement===first||document.activeElement===$('catalogFilterSheet'))){event.preventDefault();last.focus()}
 else if(!event.shiftKey&&(document.activeElement===last||document.activeElement===$('catalogFilterSheet'))){event.preventDefault();first.focus()}
});
const catalogFilterAudienceLabels={men:'Мужские',women:'Женские',unisex:'Унисекс'};
const catalogFilterMoodLabels={fresh:'Свежесть и свобода',woody:'Спокойная уверенность',floral:'Мягкость и нежность',intense:'Яркое впечатление'};
function syncCatalogFilterUI(matchCount){
 const selected=[];
 $('catalogSearchClear').hidden=!$('search').value;
 const audience=$('audience').value,family=$('family').value;
 if(audience!=='all')selected.push(['audience',catalogFilterAudienceLabels[audience]||audience]);
 if(family!=='all')selected.push(['family',catalogFilterMoodLabels[family]||family]);
 if(activeScentNote){
  const note=scentNoteFilters.find(([key])=>key===activeScentNote);
  if(note)selected.push(['note',note[1]]);
 }
 if(favoritesOnly&&currentPage()!=='favorites')selected.push(['favorites','Избранное']);
 const sort=$('sort').value;
 if(sort!=='default')selected.push(['sort',sort==='name'?'А–Я':'Я–А']);
 const badge=$('catalogFilterBadge');
 badge.hidden=selected.length===0;
 badge.textContent=String(selected.length);
 const bar=$('catalogActiveFilters');
 bar.hidden=selected.length===0;
 bar.innerHTML=selected.map(([key,label])=>'<button type="button" data-filter-clear="'+key+'" aria-label="Убрать фильтр '+safe(label)+'">'+safe(label)+' <span aria-hidden="true">×</span></button>').join('');
 $('catalogFilterApply').textContent=matchCount===0?'Показать результаты':'Показать '+matchCount+' '+(matchCount%10===1&&matchCount%100!==11?'аромат':matchCount%10>=2&&matchCount%10<=4&&(matchCount%100<12||matchCount%100>14)?'аромата':'ароматов');
}
$('catalogActiveFilters').addEventListener('click',event=>{
 const b=event.target.closest('[data-filter-clear]');if(!b)return;
 switch(b.dataset.filterClear){
  case 'audience':$('audience').value='all';syncAudienceButtons();break;
  case 'family':$('family').value='all';syncMood();break;
  case 'note':activeScentNote='';break;
  case 'favorites':favoritesOnly=false;updateFavoritesUI();break;
  case 'sort':$('sort').value='default';break;
 }
 renderProducts();
});

const catalogPageSize=12;
let catalogVisibleLimit=catalogPageSize,catalogViewKey='',renderedCatalogIds=[];
// A shared collection is a view of catalog IDs. Opening it does not save favorites.
let sharedCollection=null;
function readCollection(page){
 if(page!=='catalog')return null;
 const raw=new URLSearchParams(location.search).get('collection');
 if(raw===null)return null;
 const requested=[...new Set(raw.split(','))];
 const allowed=new Map(fragrances.map(f=>[f.id,f]));
 const items=requested.map(id=>allowed.get(id)).filter(Boolean);
 return {items,partial:items.length!==requested.length};
}
function syncCollection(){
 const items=sharedCollection?.items;
 $('collectionTools').hidden=!items;
 $('catalogTrio').textContent=items?.length===3?'Эта тройка · 3 × 6 мл за 990 ₽':items?.length>3?'Выбрать 3 × 6 мл за 990 ₽':'3 × 6 мл за 990 ₽';
 $('collectionSource').hidden=!items?.length;
 $('miniTabs').querySelector('[data-mini-source=ideas]').hidden=!!items?.length;
 $('favoritesShare').hidden=currentPage()!=='favorites'||!favorites.length;
 $('catalog').classList.toggle('has-collection',!!items);
 if(!items)return;
 const allSaved=items.every(f=>favorites.includes(f.id));
 $('saveCollection').hidden=!items.length;
 $('saveCollection').disabled=allSaved;
 $('saveCollection').textContent=allSaved?'✓ В избранном':'♡ Сохранить все · '+items.length;
 $('collectionHint').textContent=!items.length?'Ароматы из этой ссылки недоступны.':sharedCollection.partial?'Некоторые ароматы больше не доступны. Показаны те, что остались в каталоге.':'';
 $('collectionHint').hidden=!$('collectionHint').textContent;
}
$('saveCollection').onclick=()=>{
 if(!sharedCollection?.items.length)return;
 const previous=favorites;
 favorites=[...new Set([...favorites,...sharedCollection.items.map(f=>f.id)])];
 try{localStorage.setItem(favoritesKey,JSON.stringify(favorites))}
 catch{favorites=previous;notify('Не удалось сохранить подборку в этом браузере.');return}
 updateFavoritesUI();renderProducts();notify('Подборка добавлена в избранное');
};
const catalogVolumes=new Map();
function renderProducts(restoredLimit){
 syncCollection();
 const pool=sharedCollection?.items||fragrances;
 const query=foldScent($('search').value);const terms=query?query.split(/\s+/).filter(Boolean):[];const family=$('family').value,audience=$('audience').value;let items=pool.filter(f=>(!favoritesOnly||favorites.includes(f.id))&&(family==='all'||f.family===family)&&(audience==='all'||f.audience===audience)&&scentMatches(f,terms)&&matchesCatalogNote(f,activeScentNote));const sort=$('sort').value;if(sort==='default'&&(!sharedCollection||query))items.sort((a,b)=>query?scentRank(a,query)-scentRank(b,query):(a.id==='bibliotheque'?-1:b.id==='bibliotheque'?1:0));if(sort==='name')items.sort((a,b)=>a.name.localeCompare(b.name,'ru'));if(sort==='name-desc')items.sort((a,b)=>b.name.localeCompare(a.name,'ru'));const key=JSON.stringify([query,family,audience,sort,favoritesOnly,activeScentNote,sharedCollection?.items.map(f=>f.id)]);if(catalogViewKey!==key){catalogViewKey=key;catalogVisibleLimit=catalogPageSize;renderedCatalogIds=[]}
if(Number.isInteger(restoredLimit))catalogVisibleLimit=Math.max(catalogPageSize,Math.min(restoredLimit,fragrances.length));
const shown=items.slice(0,catalogVisibleLimit),shownIds=shown.map(f=>f.id);
const append=renderedCatalogIds.length>0&&shownIds.length>renderedCatalogIds.length&&renderedCatalogIds.every((id,index)=>id===shownIds[index]);
const unchanged=shownIds.length>0&&renderedCatalogIds.length===shownIds.length&&renderedCatalogIds.every((id,index)=>id===shownIds[index]);
const toRender=unchanged?[]:append?shown.slice(renderedCatalogIds.length):shown;
$('catalogCount').textContent=items.length===0?'Ничего не найдено':`Показано ${shown.length} из ${items.length} ароматов`;syncNoteOptions(items.length);syncCatalogFilterUI(items.length);
const giftHighlight=$('giftCatalogHighlight');if(giftHighlight){const showGift=!sharedCollection&&currentPage()==='catalog'&&!favoritesOnly&&!query&&family==='all'&&audience==='all'&&!activeScentNote&&sort==='default';giftHighlight.hidden=!showGift;if(showGift&&!giftHighlight.firstElementChild)giftHighlight.innerHTML=giftSetCardMarkup()}
const markup=toRender.map((f,index)=>`<article class="product" data-card-detail="${f.id}"><div data-atmosphere="${scentScene(f)}" data-scent-art="${f.id}" class="product-art scene-${f.family} " style="--glow:${f.glow}"><div class="scene-backdrop" aria-hidden="true"><i class="scene-light"></i><i class="scene-ridge ridge-one"></i><i class="scene-ridge ridge-two"></i><i class="scene-branch"></i><i class="scene-stone"></i><i class="scene-foreground"></i></div>${photoMarkup(20,f.id,!append&&index<2)}<div class="yad-product-bottle volume-20" aria-hidden="true"><div class="yad-cap"></div><div class="yad-collar"></div><div class="yad-glass"><div class="yad-tube"></div><div class="yad-label"><span>YAD PERFUME</span><strong>${safe(f.name)}</strong><small>EXTRAIT DE PARFUM<br><span class="bottle-volume">20 мл</span></small></div></div></div><button type="button" class="favorite-toggle" data-favorite="${f.id}" aria-pressed="${favorites.includes(f.id)}" aria-label="${favorites.includes(f.id)?'Убрать из избранного':'В избранное'}: ${safe(f.name)}">${favorites.includes(f.id)?'♥':'♡'}</button><button type="button" class="product-compare" data-compare="${f.id}" title="Сравнить"></button></div>
 <div class="product-info">
  <h3><a class="product-detail-link" href="/fragrance/${f.id}" data-detail="${f.id}">${safe(f.name)}</a></h3>
  <p class="catalog-notes">${safe(f.notes)}</p>
  <div class="catalog-buy"><strong>от ${rub(prices[6])}</strong>
   <button type="button" data-add="${f.id}" aria-haspopup="dialog" aria-label="Выбрать объём и добавить в корзину: ${safe(f.name)}">+</button>
  </div>
 </div></article>`).join('');
const holder=$('products');if(append){holder.insertAdjacentHTML('beforeend',markup)}else if(!unchanged){holder.innerHTML=markup||(currentPage()==='favorites'&&!favorites.length
 ?'<div class="catalog-empty"><h3>Здесь будут ваши любимые ароматы</h3><p>Нажмите на сердце рядом с ароматом, чтобы сохранить его.</p><a href="/catalog" data-editorial-catalog>Открыть каталог</a></div>'
 :'<div class="catalog-empty"><h3>Ароматы не найдены</h3><p>Попробуйте другое название или сбросьте фильтры.</p><button type="button" data-reset-catalog>Сбросить фильтры</button></div>')}
if(sharedCollection&&!pool.length)holder.replaceChildren();
if(!items.length&&query&&holder.querySelector('[data-reset-catalog]')){
 const eligible=pool.filter(f=>(!favoritesOnly||favorites.includes(f.id))&&(family==='all'||f.family===family)&&(audience==='all'||f.audience===audience)&&matchesCatalogNote(f,activeScentNote));
 const alternative=nearScentName(query,eligible);
 if(alternative){
  const button=document.createElement('button');
  button.type='button';button.className='spelling-option';
  button.textContent='Возможно, '+alternative.name+'?';
  button.onclick=()=>{$('search').value=alternative.name;renderProducts()};
  holder.querySelector('.catalog-empty p').replaceWith(button);
 }
}
holder.querySelectorAll('[data-favorite]').forEach(button=>{
 const saved=favorites.includes(button.dataset.favorite);
 const name=button.closest('.product').querySelector('h3').textContent;
 button.setAttribute('aria-pressed',String(saved));
 button.setAttribute('aria-label',(saved?'Убрать из избранного':'В избранное')+': '+name);
 button.textContent=saved?'♥':'♡';
});
renderedCatalogIds=shownIds;
saveListState();
const more=$('catalogMore');if(more){more.hidden=shown.length>=items.length;$('catalogMoreCount').textContent=more.hidden?'':`Ещё ${items.length-shown.length} ароматов в коллекции`;}
 window.YadSelection?.refreshTrio();
 syncCompareButtons();
}
const buyDialog=$('quickBuy');
function openQuickBuy(id){
 const f=fragrances.find(f=>f.id===id);
 if(!f||buyDialog.open)return;
 $('buyName').textContent=f.name;
 $('buyCategory').textContent=audienceLabels[f.audience]+' · '+fragranceFamilyLabels[f.family];
 $('buyNotes').textContent=f.notes;
 const sizes=$('buySizes');
 sizes.innerHTML=Object.entries(prices).map(([v,cost])=>
  `<button type="button" data-buy-ml="${v}"><b>${v} мл</b><span>${rub(cost)}</span><small>${(cost/v).toLocaleString('ru-RU',{maximumFractionDigits:2})} ₽/мл</small></button>`).join('');
 let volume;
 function choose(ml){
  volume=ml;
  catalogVolumes.set(id,ml);
  for(const button of sizes.children)button.setAttribute('aria-pressed',String(Number(button.dataset.buyMl)===ml));
  const preview=$('buyPhoto');
  preview.dataset.scentArt=id;
  preview.innerHTML=photoMarkup(ml,id,true);
  preview.querySelector('img').dataset.bottle=String(ml);
  const shipping=cartDeliveryFee([...cart,{id,ml,qty:1}]);
  $('buyShipping').textContent=shipping?'Доставка заказа · '+rub(shipping):'Доставка всего заказа бесплатно';
  const tip=document.createElement('span');tip.className='sample-hint';tip.textContent=giftHint(ml);
  $('buyShipping').append(tip);
  $('buySubmit').textContent='В корзину · '+rub(prices[ml]);
 }
 sizes.onclick=e=>{
  const button=e.target.closest('[data-buy-ml]');
  if(button)choose(Number(button.dataset.buyMl));
 };
 $('buySubmit').onclick=()=>{
  if(!buyDialog.open)return;
  if(add(id,volume))buyDialog.close();
  else $('buyShipping').textContent=$('toast').textContent;
 };
 choose(catalogVolumes.get(id)||6);
 window.YadSelection?.prepareTrio(id);
 buyDialog.showModal();
 buyDialog.scrollTop=0;
}
$('buyClose').onclick=()=>buyDialog.close();
buyDialog.addEventListener('click',e=>{
 if(e.target!==buyDialog)return;
 const rect=buyDialog.getBoundingClientRect();
 if(e.clientY<rect.top||e.clientY>rect.bottom||e.clientX<rect.left||e.clientX>rect.right)buyDialog.close();
});
const grip=buyDialog.querySelector('.buy-grip');
let gripY=null;
grip.onpointerdown=e=>{
 if(!e.target.closest('button')){gripY=e.clientY;grip.setPointerCapture(e.pointerId)}
};
grip.onpointerup=e=>{
 if(gripY!==null&&e.clientY-gripY>50)buyDialog.close();
 gripY=null;
};
grip.onpointercancel=()=>{gripY=null};
$('loadMoreProducts').addEventListener('click',()=>{catalogVisibleLimit+=catalogPageSize;renderProducts()});
function syncCheckoutAction(){
 const button=$('submitSiteOrder');if(!button||button.disabled)return;
 const sum=cart.reduce((total,item)=>total+item.qty*item.price,0);
 button.textContent='Отправить заявку · '+rub(sum+cartDeliveryFee(cart));
}
function notify(message,cartAction=false){
 const el=$('toast');if(!el)return;
 const label=document.createElement('span');label.textContent=message;
 el.replaceChildren(label);
 el.classList.toggle('toast-with-cart-link',Boolean(cartAction));
 if(cartAction){
  const button=document.createElement('button');
  button.type='button';button.textContent='В корзину →';
  button.setAttribute('aria-label','Перейти к корзине YAD');
  button.addEventListener('click',()=>{clearTimeout(notify.timer);el.hidden=true;navigate('cart')});
  el.append(button);
 }
 el.hidden=false;clearTimeout(notify.timer);
 notify.timer=setTimeout(()=>{el.hidden=true},cartAction?5200:3500);
}
function add(id,ml,qty=1){
 if(!Number.isInteger(qty)||qty<1||qty>30)return;
 const item=catalogLine({id,ml,qty});
 if(!item||!item.ml)return;
 const found=cart.find(x=>x.id===id&&x.ml===item.ml);
 if(found){
  if(found.qty+qty>30){notify('Для одного товара максимум 30 штук.');return}
  found.qty+=qty;
 }else{
  if(cart.length>=30){notify('В корзине максимум 30 разных позиций.');return}
  cart.push(item);
 }
 persist();notify('Добавлено в корзину · '+cart.reduce((sum,x)=>sum+x.qty,0)+' шт.',true);
 return true;
}
function persist(){try{localStorage.setItem(key,JSON.stringify(cart))}catch{}renderCart()}
// The two checkout steps are presentation-only: they never change cart items,
// server-side price checks or the information actually sent to YAD.
let checkoutStep='review';
// Distinguish a newly submitted order from a previously stored local receipt.
let checkoutFreshReceipt=false;
function setCheckoutStep(next,{scroll=true}={}){
 const receipt=$('orderReceipt'),hasCart=cart.length>0;
 const step=hasCart?(next==='details'?'details':'review'):(receipt&&!receipt.hidden?'receipt':'review');
 const isEnteringDetails=checkoutStep!==step&&step==='details';
 checkoutStep=step;
 document.body.dataset.checkoutStep=step;
 const review=step==='review',details=step==='details';
 $('cartStepTitle').textContent=details?'Оформление заказа':step==='receipt'?(checkoutFreshReceipt?'Заказ оформлен':'Мой заказ'):'Ваша корзина';
 $('cartItems').hidden=!review;
 syncSamples();
 renderCheckoutReview();
 if(!hasCart||details)convertedBottles=false;
 $('glassUpdate').hidden=!review||!convertedBottles;
 // Keep past-order history out of the way while a new purchase is being prepared.
 $('orderHistory').hidden=details||!(orderHistory.length>1||(hasCart&&orderHistory.length));
 $('cartActions').hidden=details;
 $('cartReviewBar').hidden=!review||!hasCart;
 $('checkoutPanel').hidden=!details||!hasCart;
 const qty=cart.reduce((sum,x)=>sum+x.qty,0);
 const subtotal=cart.reduce((sum,x)=>sum+x.qty*x.price,0);
 const shipping=cartDeliveryFee(cart);
 $('cartReviewCount').textContent='В корзине '+qty+' шт.';
 $('cartReviewShipping').textContent=shipping===0?'Бесплатная доставка':'Доставка · '+rub(shipping);
 $('cartReviewTotal').textContent=rub(subtotal+shipping);
 if(isEnteringDetails){
  $('checkoutReview').open=!window.matchMedia('(max-width:760px)').matches;
  const status=$('siteOrderStatus');
  if(status.classList.contains('success')){status.textContent='';status.className='checkout-status'}
 }
 if(scroll&&currentPage()==='cart')window.scrollTo({top:0,behavior:'instant'});
}
function cartThumbnail(x){
 const id=x.id==='discovery'?(x.scents?.[0]||'imagination'):x.id;
 return `<img class="cart-bottle-photo" alt="" loading="lazy" decoding="async" src="${safe(cartProductPhoto(x))}" data-sku="${safe(id)}" data-ml="${x.ml||6}" onerror="this.onerror=null;this.src=yadDigitalBottle(this.dataset.sku,Number(this.dataset.ml))">`;
}
function cartRow(x,i){
 const edit=x.id==='discovery'?`<button type="button" class="adjust-minis" data-edit-minis="${i}">${validMinis(x.scents)?'Изменить состав':'Выбрать ароматы'}</button>`:
  x.id==='gift-set'?'':`<button type="button" class="adjust-minis" data-edit-bottle="${i}" aria-haspopup="dialog" aria-label="Изменить флакон ${safe(x.title)}, ${x.ml} мл">Изменить</button>`;
 return `<div class="cart-row">
  ${cartThumbnail(x)}
  <div class="cart-line-title"><strong>${x.id==="gift-set"?"YAD Gift Set":x.id==="discovery"?"Набор для знакомства":safe(x.title)}</strong><b>${rub(x.price*x.qty)}</b></div>
  <div class="cart-line-info">${x.id==="discovery"?"3 × 6 мл · ":""}${safe(orderProductLine(x))}${x.qty>1?' · '+rub(x.price)+' за шт.':''}</div>
  <div class="cart-line-actions">${edit}<div class="cart-qty">
    <button type="button" data-remove="${i}" aria-label="${x.qty===1?'Удалить':'Уменьшить количество'} ${safe(x.title)}">−</button>
    <span aria-label="Количество">${x.qty}</span>
    <button type="button" data-increase="${i}" aria-label="Увеличить количество ${safe(x.title)}">+</button>
  </div></div></div>`;
}
function renderCart(){const quantity=cart.reduce((s,x)=>s+x.qty,0);if(quantity>0)checkoutFreshReceipt=false;const sum=cart.reduce((s,x)=>s+x.qty*x.price,0);const shipping=cartDeliveryFee(cart);$('count').textContent=quantity;$('subtotal').textContent=rub(sum);$('deliveryPrice').textContent=quantity&&shipping===0?'Бесплатно':rub(shipping);$('deliveryChoiceLegend').textContent=shipping===0?'Доставка · бесплатно':'Доставка · '+rub(shipping);$('total').textContent=rub(sum+shipping);$('mobileCartCount').textContent=quantity;$('mobileCartTotal').textContent=rub(sum+shipping);$('mobileCartBar').hidden=true;$('navCartCount').textContent=quantity>99?'99+':quantity;$('navCartCount').hidden=quantity===0;$('clearCart').hidden=quantity===0;$('cartItems').innerHTML=cart.length?cart.map(cartRow).join(''):'<p class="cart-empty-state">Пока пусто. Выберите аромат из коллекции.</p>';
 renderOrderReceipt();
 renderOrderHistory();
 syncCheckoutAction();
 setCheckoutStep(checkoutStep,{scroll:false});
}
function orderProductLine(x){
 return x.id==='gift-set'?'3 × 20 мл · '+giftSetNames(x.scents):x.id==='discovery'?(validMinis(x.scents)?giftSetNames(x.scents):'Выберите три аромата'):x.ml+' мл · Стекло';
}
function renderCheckoutReview(){
 const holder=$('checkoutReviewItems');if(!holder)return;
 const total=cart.reduce((sum,x)=>sum+x.qty*x.price,0)+cartDeliveryFee(cart);
 $('checkoutReviewTotal').textContent='Итого '+rub(total);
 holder.innerHTML=cart.map(x=>`<div class="checkout-review-row">${cartThumbnail(x)}<div><strong>${safe(x.title)}</strong><small>${safe(orderProductLine(x))} · ${x.qty} шт.</small></div><span>${rub(x.price*x.qty)}</span></div>`).join('');
 for(const id of samples)holder.insertAdjacentHTML('beforeend','<div class="checkout-review-row">'+cartThumbnail({id,ml:6})+'<div><strong>'+safe(sampleCatalog.get(id).name)+'</strong><small>Подарок · 6 мл</small></div><span>0 ₽</span></div>');
}
function receiptPlainText(order){
 return ['YAD / PERFUME ATELIER','Заявка №'+order.number,'','Состав заказа:',...order.items.map((x,i)=>(i+1)+'. '+x.name+' — '+x.description+' × '+x.qty+' = '+rub(Number(x.price)||0)),'','Доставка: '+order.delivery,'Итого с доставкой: '+rub(Number(order.total)||0),'','Связь · '+(order.method==='telegram'?'Telegram':'WhatsApp')].join('\n');
}
function orderInquiryUrl(order){
 const number=String(window.YAD_WHATSAPP_NUMBER||'').replace(/\D/g,'');
 if(!/^\d{10,15}$/.test(number))return '';
 return 'https://wa.me/'+number+'?text='+encodeURIComponent('Здравствуйте! Хочу уточнить статус заявки YAD №'+order.number+'.');
}
const orderStatusDetails={
 new:['Новый','Заявка получена и ожидает подтверждения.'],
 confirmed:['Подтверждён','Мы подтвердили заказ и готовим его к выполнению.'],
 paid:['Оплачен','Поступление оплаты отмечено администратором YAD.'],
 shipped:['Отправлен','Заказ передан на доставку. Уточните номер отправления у YAD.'],
 completed:['Завершён','Заказ отмечен как завершённый.'],
 cancelled:['Отменён','Заявка отменена. При необходимости свяжитесь с YAD.']
};
function orderStatusTimestamp(iso){
 if(!iso||!Number.isFinite(new Date(iso).getTime()))return 'Пока не проверяли';
 return 'Проверено '+new Date(iso).toLocaleString('ru-RU',{day:'numeric',month:'long',hour:'2-digit',minute:'2-digit'});
}
function renderOrderHistory(){
 const holder=$('orderHistory');if(!holder)return;
 const show=orderHistory.length>1||(orderHistory.length>0&&cart.length>0);
 holder.hidden=!show;
 if(!show){holder.innerHTML='';return}
 const list=holder.querySelector('.order-history-list');
 const expanded=list?list.open:false;
 const expandedItems=new Set(Array.from(holder.querySelectorAll('details[data-history-detail][open]')).map(x=>x.dataset.historyDetail));
 const rows=orderHistory.map(o=>{
  const valid=Object.prototype.hasOwnProperty.call(orderStatusDetails,o.status);
  const label=valid?orderStatusDetails[o.status][0]:'Новый';
  const date=new Date(o.savedAt).toLocaleDateString('ru-RU',{day:'numeric',month:'short',year:'numeric'});
  const lines=o.items.map(x=>'<div class="order-history-product"><div><strong>'+safe(x.name)+'</strong><small>'+safe(x.description)+' · '+Number(x.qty)+' шт.</small></div><span>'+rub(Number(x.price)||0)+'</span></div>').join('');
  const detailOpen=expandedItems.has(o.number);
  return '<article class="order-history-item">'+
   '<div class="order-history-head"><div><strong>№'+safe(o.number)+'</strong><small>'+safe(date)+'</small></div><div class="order-history-head-right"><span class="order-history-badge status-'+safe(o.status)+'">'+safe(label)+'</span><strong>'+rub(o.total)+'</strong></div></div>'+
   '<details data-history-detail="'+safe(o.number)+'"'+(detailOpen?' open':'')+'><summary>Состав заказа</summary><div class="order-history-products">'+lines+'</div></details>'+
   '<div class="order-history-actions">'+(!cart.length?'<button type="button" data-history-open="'+safe(o.number)+'">Открыть заказ</button>':'')+
   '<button type="button" data-history-repeat="'+safe(o.number)+'">Повторить</button>'+
   (o.statusToken?'<button type="button" data-history-check="'+safe(o.number)+'">Проверить статус</button>':'')+
   '<button type="button" class="order-history-remove" data-history-remove="'+safe(o.number)+'">Удалить</button></div></article>';
 }).join('');
 holder.innerHTML='<details class="order-history-list"'+(expanded?' open':'')+'><summary><span>Мои заказы · '+orderHistory.length+'</span><small>На этом устройстве</small></summary><p class="order-history-note">Здесь сохранены заказы из этого браузера. Нажмите «Проверить статус», чтобы обновить данные.</p>'+rows+'</details>';
}
$('orderHistory').addEventListener('click',async e=>{
 const target=e.target.closest('[data-history-open],[data-history-check],[data-history-remove],[data-history-repeat]');
 if(!target)return;
 const number=target.dataset.historyOpen||target.dataset.historyCheck||target.dataset.historyRemove||target.dataset.historyRepeat;
 const order=orderHistory.find(x=>x.number===number);if(!order)return;
 if(target.hasAttribute('data-history-remove')){
  if(window.confirm('Удалить заявку №'+number+' из истории на этом устройстве?'))deleteSavedOrder(number);
  return;
 }
 if(target.hasAttribute('data-history-repeat')){openRepeatOrder(order);return}
 if(target.hasAttribute('data-history-check')){
  await checkLastOrderStatus(target,order);
  return;
 }
 lastOrder=order;
 checkoutFreshReceipt=false;
 persistLocalOrderHistory();
 setCheckoutStep(checkoutStep,{scroll:false});
 renderOrderReceipt();
 renderOrderHistory();
 $('orderHistory').querySelector('details').open=false;
 if(!cart.length)$('orderReceipt')?.scrollIntoView({block:'start',behavior:'smooth'});

});
// Older receipts contain display names only. Only reconstruct unambiguous exact matches.
function repeatItem(line){
 if(!Number.isInteger(line.qty)||line.qty<1||line.qty>30)return null;
 const sku=line.sku;
 if(sku){
  if(sku.id==='discovery'&&!validMinis(sku.scents))return null;
  return catalogLine({...sku,qty:line.qty});
 }
 const uniqueName=name=>{
  const matches=fragrances.filter(f=>f.name===name);
  return matches.length===1?matches[0].id:null;
 };
 const gift=line.name===giftSetTitle;
 if(gift||line.name===discoveryTitle){
  const scents=line.description.replace(/^3 × 20 мл · /,'').split(' · ').map(uniqueName);
  if(gift?!validGiftScents(scents):!validMinis(scents))return null;
  return catalogLine({id:gift?'gift-set':'discovery',scents,qty:line.qty});
 }
 const id=uniqueName(line.name);
 if(!id)return null;
 const ml=Number(line.description.split(' ')[0]);
 const item=catalogLine({id,ml,qty:line.qty});
 return item&&(orderProductLine(item)===line.description||legacyBottle(line))?item:null;
}
function legacyBottle(line){
 return /^(6|10) мл · Travel · (Чёрный|Белый мрамор|Серый мрамор)$/.test(line.description);
}
function sameCartLine(a,b){
 if(a.id!==b.id)return false;
 if(a.id==='discovery'||a.id==='gift-set')return [...a.scents].sort().join('|')===[...b.scents].sort().join('|');
 return a.ml===b.ml;
}
function openRepeatOrder(order){
 const modal=$('repeatOrder'),list=$('repeatItems'),apply=$('repeatAdd');
 const items=order.items.map(repeatItem);
 $('repeatRef').textContent='YAD / ЗАКАЗ №'+order.number;
 list.innerHTML=items.map((item,i)=>{
  if(!item&&order.items[i].price===0&&order.items[i].name.startsWith('Подарок · '))return '<div class="repeat-unavailable">Подарок можно выбрать заново в корзине</div>';
  if(!item)return '<div class="repeat-unavailable">'+safe(order.items[i].name)+' · недоступно для повтора</div>';
  const changed=legacyBottle(order.items[i]);
  return `<label><input type="checkbox" value="${i}" ${changed?'':'checked'}>${cartThumbnail(item)}<span><strong>${safe(item.title)}</strong><small>${safe(orderProductLine(item))}${changed?' · флакон изменился':''}</small><small>${item.qty} шт. × ${rub(item.price)}</small></span></label>`;
 }).join('');
 const sum=lines=>lines.reduce((n,x)=>n+x.qty*x.price,0);
 function preview(){
  const next=cart.map(x=>({...x}));
  const chosen=Array.from(list.querySelectorAll('input:checked'),el=>items[Number(el.value)]);
  for(const item of chosen){
   const existing=next.find(x=>sameCartLine(x,item));
   if(existing)existing.qty+=item.qty;
   else next.push({...item});
  }
  const shipping=cartDeliveryFee(next);
  const issue=next.length>30?'В корзине может быть до 30 разных позиций.':
   next.some(x=>x.qty>30)?'Можно добавить до 30 шт. одной позиции с учётом корзины.':
   !chosen.length?'Выберите хотя бы одну позицию.':'';
  $('repeatTotal').textContent=rub(sum(next)+shipping);
  $('repeatShipping').textContent=!next.length?'—':shipping?rub(shipping):'Бесплатно';
  $('repeatExisting').hidden=!cart.length;
  $('repeatExistingPrice').textContent=rub(sum(cart));
  $('repeatAmount').textContent=rub(sum(chosen));
  $('repeatError').textContent=issue;
  apply.disabled=!!issue;
  return issue?null:next;
 }
 list.onchange=preview;
 apply.onclick=()=>{
  if(!modal.open)return;
  const next=preview();if(!next)return;
  modal.close();cart=next;
  const history=$('orderHistory').querySelector('details');
  if(history)history.open=false;
  persist();setCheckoutStep('review');
  $('cartStepTitle').focus({preventScroll:true});
 };
 preview();
 modal.showModal();list.scrollTop=0;
}
$('repeatClose').onclick=()=>$('repeatOrder').close();
$('repeatOrder').addEventListener('close',()=>{
 $('repeatItems').replaceChildren();$('repeatAdd').onclick=null;$('repeatItems').onchange=null;
});
function renderOrderReceipt(){
 const holder=$('orderReceipt');if(!holder)return;
 const show=!cart.length&&!!lastOrder;
 holder.hidden=!show;
 if(!show){holder.innerHTML='';return}
 const rows=lastOrder.items.map(x=>{
  const item=repeatItem(x);
  return `<div class="order-receipt-row">${item?cartThumbnail(item):''}<div><strong>${safe(x.name)}</strong><small>${safe(x.description)} · ${Number(x.qty)||1} шт.</small></div><span>${rub(Number(x.price)||0)}</span></div>`;
 }).join('');
 const inquiry=lastOrder.method==='whatsapp'?orderInquiryUrl(lastOrder):'';
 const receiptActions=inquiry?'<a href="'+safe(inquiry)+'" target="_blank" rel="noopener noreferrer">Уточнить статус в WhatsApp ↗</a>':'';
 const statusKey=Object.prototype.hasOwnProperty.call(orderStatusDetails,lastOrder.status)?lastOrder.status:'new';
 const [statusTitle,description]=orderStatusDetails[statusKey];
 const statusDescription=statusKey==='new'?'Заявка получена. Свяжемся с вами в '+(lastOrder.method==='telegram'?'Telegram':'WhatsApp')+' для подтверждения.':description;
 const checkedLabel=orderStatusTimestamp(lastOrder.checkedAt);
 const telegramUI=lastOrder.statusToken
  ?'<details class="yad-tg-connect"><summary>Уведомления в Telegram</summary><p>Подключите заказ к Telegram, чтобы получать сообщения при смене статуса и открыть свои заказы на другом устройстве. Отписаться можно командой /stop.</p><div class="yad-tg-actions"><button type="button" data-tg-connect>Подключить Telegram</button><button type="button" data-tg-check>Проверить подключение</button></div><p class="yad-tg-message" id="yadTgConnectStatus" role="status" aria-live="polite"></p></details>'
  :'';
 const trackingUI=lastOrder.statusToken
  ?`<section class="order-tracking" aria-label="Статус заявки"><div class="order-tracking-heading"><span>Статус заказа</span><span class="order-tracking-checked">${safe(checkedLabel)}</span></div><strong class="order-tracking-state status-${statusKey}">${safe(statusTitle)}</strong><p>${safe(statusDescription)}</p><button type="button" data-order-status>Проверить статус</button><p id="orderStatusMessage" class="order-tracking-message" role="status" aria-live="polite"></p></section>`
  :`<section class="order-tracking"><strong class="order-tracking-state status-${statusKey}">${safe(statusTitle)}</strong><p>Для этой заявки онлайн-проверка недоступна. Уточнить статус можно у YAD по номеру заказа.</p></section>`;
 const date=new Date(lastOrder.savedAt).toLocaleDateString('ru-RU',{day:'numeric',month:'long',year:'numeric'});
 const contact=lastOrder.method==='telegram'?'Telegram':'WhatsApp';
 holder.innerHTML=`<div class="receipt-top"><div><span class="order-receipt-kicker">${safe(date)}</span><h3>№${safe(lastOrder.number)}</h3></div><button type="button" class="order-copy-number" data-order-copy-number aria-label="Скопировать номер заказа ${safe(lastOrder.number)}">Скопировать №</button></div>
 ${trackingUI}
 <div class="receipt-info"><span>${safe(lastOrder.delivery)}</span><span>${contact}</span></div>
 <div class="order-receipt-list">${rows}</div>
 <div class="order-receipt-total"><span>Итого с доставкой</span><strong>${rub(Number(lastOrder.total)||0)}</strong></div>
 <button type="button" data-repeat-receipt>Повторить заказ</button>
 <div class="order-receipt-actions"><button type="button" data-order-copy>Скопировать состав</button>${receiptActions}</div>
 ${telegramUI}
 <p class="order-receipt-retention">В этом браузере хранится до 15 заявок за 180 дней. Имя, телефон и адрес в историю не входят.</p><button type="button" class="order-forget" data-order-forget>Удалить из истории на устройстве</button>`;

}
async function customerTelegramConnect(button,action){
 const order=lastOrder;if(!order?.statusToken)return;
 const label=$('yadTgConnectStatus');
 if(button){button.disabled=true;button.textContent=action==='link'?'Создаём ссылку…':'Проверяем…'}
 if(label)label.textContent=action==='link'?'Создаём безопасную ссылку для Telegram…':'Проверяем подписку…';
 try{
  const response=await fetch('/api/telegram-link',{method:'POST',credentials:'same-origin',cache:'no-store',
   headers:{'Content-Type':'application/json'},body:JSON.stringify({action,token:order.statusToken})});
  const result=await response.json().catch(()=>({}));
  if(!response.ok)throw new Error(result.error||'Не удалось подключить Telegram.');
  if(lastOrder?.number!==order.number)return;
  const holder=$('yadTgConnectStatus');if(!holder)return;
  if(result.connected){
   holder.textContent='Telegram подключён. Уведомления будут приходить при изменении статуса.';
   return;
  }
  if(action==='link'&&typeof result.url==='string'&&/^https:\/\/t\.me\/[A-Za-z0-9_]{5,32}\?start=yad_[A-Za-z0-9_-]{32}$/.test(result.url)){
   holder.innerHTML='Ссылка действует 30 минут. Откройте Telegram и нажмите Start: <a href="'+safe(result.url)+'" target="_blank" rel="noopener noreferrer">Открыть бота ↗</a>. Затем нажмите «Проверить подключение».';
  }else if(!result.webhook_ready){
   holder.textContent='Telegram-бот ещё не активирован. Сейчас можно проверять статус заказа на сайте.';
  }else{
   holder.textContent='Подписка пока не найдена. Нажмите «Подключить Telegram» и подтвердите запуск бота.';
  }
 }catch(error){
  const holder=$('yadTgConnectStatus');if(holder)holder.textContent=String(error?.message||'Telegram временно недоступен.');
 }finally{
  if(button){button.disabled=false;button.textContent=action==='link'?'Подключить Telegram':'Проверить подключение'}
 }
}
const pendingStatuses=new Set();
async function checkLastOrderStatus(button,order=lastOrder){
 const token=order?.statusToken;
 if(!token||pendingStatuses.has(token))return;
 pendingStatuses.add(token);
 const fromHistory=button.hasAttribute('data-history-check');
 const message=text=>{
  const note=!fromHistory&&lastOrder===order&&$('orderStatusMessage');
  if(note)note.textContent=text;
  else if(currentPage()==='cart'&&orderHistory.includes(order))notify('№'+order.number+' · '+text);
 };
 button.disabled=true;button.textContent='Проверяем…';
 if(!fromHistory)message('Запрашиваем статус…');
 try{
  const response=await fetch('/api/order-status',{method:'POST',credentials:'same-origin',cache:'no-store',headers:{'Content-Type':'application/json'},body:JSON.stringify({token})});
  const result=await response.json().catch(()=>({}));
  if(!response.ok)throw new Error(result.error||'Не удалось получить статус.');
  if(!Object.prototype.hasOwnProperty.call(orderStatusDetails,result.status))throw new Error('Получен неизвестный статус заказа.');
  if(!orderHistory.includes(order))return;
  order.status=result.status;
  order.checkedAt=typeof result.checked_at==='string'?result.checked_at:new Date().toISOString();
  persistLocalOrderHistory();
  if(lastOrder===order)renderOrderReceipt();
  renderOrderHistory();
  message('Статус обновлён · '+orderStatusDetails[order.status][0]);
 }catch(err){
  message(String(err?.message||'Не удалось проверить статус. Попробуйте позже.'));
 }finally{
  pendingStatuses.delete(token);
  button.disabled=false;button.textContent='Проверить статус';
 }
}
$('orderReceipt').addEventListener('click',async event=>{
 if(!lastOrder)return;
 if(event.target.closest('[data-repeat-receipt]')){openRepeatOrder(lastOrder);return}
 const tgConnect=event.target.closest('[data-tg-connect]');
 if(tgConnect){await customerTelegramConnect(tgConnect,'link');return}
 const tgCheck=event.target.closest('[data-tg-check]');
 if(tgCheck){await customerTelegramConnect(tgCheck,'info');return}
 const check=event.target.closest('[data-order-status]');
 if(check){await checkLastOrderStatus(check);return}
 if(event.target.closest('[data-order-forget]')){
  if(window.confirm('Удалить сведения о заявке №'+lastOrder.number+' из этого браузера?'))forgetLastOrder();
  return;
 }
 const copyNumber=event.target.closest('[data-order-copy-number]');
 if(!copyNumber&&!event.target.closest('[data-order-copy]'))return;
 const message=copyNumber?lastOrder.number:receiptPlainText(lastOrder);
 let copied=false;
 try{if(navigator.clipboard?.writeText){await navigator.clipboard.writeText(message);copied=true}}catch{}
 if(!copied){
  const field=document.createElement('textarea');
  field.value=message;field.setAttribute('readonly','');field.style.position='fixed';field.style.opacity='0';
  document.body.appendChild(field);field.select();
  try{copied=document.execCommand('copy')}catch{}
  field.remove();
 }
 notify(copied?(copyNumber?'Номер заказа скопирован':'Состав заказа скопирован'):'Не получилось скопировать. Попробуйте ещё раз.');
});
let focusBeforeCart=null;function openCart(){navigate('cart')}
function closeCart(){if(currentPage()==='cart'){goBackToShop();return}$('overlay').hidden=true;$('drawer').classList.remove('open');$('drawer').setAttribute('aria-hidden','true');document.body.classList.remove('cart-open');const focusTarget=focusBeforeCart?.isConnected?focusBeforeCart:$('cartButton');focusTarget.focus()}
function syncAudienceButtons(){const current=$('audience').value;document.querySelectorAll('#catalogAudiences [data-audience], #catalogQuickAudiences [data-audience]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.audience===current)))}
function selectAudience(value){if(!['all','men','women','unisex'].includes(value))return;$('audience').value=value;syncAudienceButtons();renderProducts()}
for(const id of ['catalogAudiences','catalogQuickAudiences']){
 $(id).addEventListener('click',event=>{
  const button=event.target.closest('[data-audience]');
  if(button)selectAudience(button.dataset.audience);
 });
}
$('catalogSearchClear').addEventListener('click',()=>{
 $('search').value='';
 renderProducts();
 $('search').focus();
});
$('audience').addEventListener('change',()=>selectAudience($('audience').value));
$('search').addEventListener('input',renderProducts);$('family').addEventListener('change',renderProducts);$('sort').addEventListener('change',renderProducts);$('resetFilters').addEventListener('click',()=>{$('search').value='';$('family').value='all';$('audience').value='all';syncAudienceButtons();$('sort').value='default';activeScentNote='';favoritesOnly=currentPage()==='favorites';updateFavoritesUI();renderProducts()});$('products').addEventListener('click',e=>{if(e.target.closest('[data-reset-catalog]')){$('resetFilters').click();$('search').focus();return}const favorite=e.target.closest('[data-favorite]');if(favorite){toggleFavorite(favorite.dataset.favorite);return}const compare=e.target.closest('[data-compare]');if(compare){toggleCompareScent(compare.dataset.compare);return}let b=e.target.closest('[data-add]');if(b){openQuickBuy(b.dataset.add);return}const detail=e.target.closest('[data-detail]');if(detail){e.preventDefault();navigate('fragrance/'+detail.dataset.detail);return}const share=e.target.closest('[data-share]');if(share){shareFragrance(share.dataset.share);return}const card=e.target.closest('.product[data-card-detail]');if(card&&!e.target.closest('button,select,option,input,textarea,label,a,[contenteditable]')){navigate('fragrance/'+card.dataset.cardDetail)}});$('favoritesFilter').addEventListener('click',()=>{favoritesOnly=!favoritesOnly;updateFavoritesUI();renderProducts()});updateFavoritesUI();$('cartButton').addEventListener('click',openCart);$('mobileCartBar').addEventListener('click',openCart);
const bottomNav=document.querySelector('.yad-bottom-nav');
$('headerFavorites').onclick=e=>{
 if(e.ctrlKey||e.metaKey||e.altKey||e.shiftKey)return;
 e.preventDefault();navigate('favorites');
};
window.addEventListener('storage',e=>{
 if(e.key!==favoritesKey&&e.key!==null)return;
 favorites=readFavorites();updateFavoritesUI();
 if(isShopList(currentPage()))renderProducts();
});
if('ResizeObserver' in window)new ResizeObserver(()=>document.body.style.setProperty('--dock-offset',bottomNav.offsetHeight+'px')).observe(bottomNav);
const pages=['home','catalog','favorites','cart','gift-set'];
const isShopList=page=>page==='catalog'||page==='favorites';
const shopScrollPositions=new Map();
let lastRenderedPage='',lastRenderedEntry='';
let nextEntry=0;
const newEntryId=()=>Date.now()+'-'+(++nextEntry);
history.scrollRestoration='manual';

function saveListState(){
 const page=currentPage();
 if(!isShopList(page)||history.state?.page!==page)return;
 const list={
  query:$('search').value,
  family:$('family').value,
  audience:$('audience').value,
  sort:$('sort').value,
  note:activeScentNote,
  favoritesOnly,
  limit:catalogVisibleLimit
 };
 const previous=history.state.list;
 if(previous&&Object.keys(list).every(key=>previous[key]===list[key]))return;
 history.replaceState({...history.state,list},'');
}

function restoreListState(page,list){
 $('search').value=list?.query||'';
 $('family').value=list?.family||'all';
 $('audience').value=list?.audience||'all';
 $('sort').value=list?.sort||'default';
 activeScentNote=list?.note||'';
 favoritesOnly=page==='favorites'||Boolean(list?.favoritesOnly);
 syncAudienceButtons();
 syncMood();
 updateFavoritesUI();
 renderProducts(list?.limit??catalogPageSize);
}

function rememberShopScroll(){
 if(lastRenderedEntry)shopScrollPositions.set(lastRenderedEntry,window.scrollY);
}

function goBackToShop(){
 const depth=history.state?.returnDepth;
 if(Number.isInteger(depth)&&depth>0){
  history.go(-depth);
 }else{
  navigate('catalog');
 }
}
function currentPage(){const p=location.pathname.split('/').filter(Boolean).join('/');return pages.includes(p)||(p.startsWith('fragrance/')&&fragrances.some(f=>f.id===p.slice(10)))?p:'home'}
function setBottomActive(id){bottomNav.querySelectorAll('[data-nav]').forEach(b=>{const active=b.dataset.nav===id;b.classList.toggle('active',active);if(active)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current')})}
// A simple, non-technical guide to the six actual YAD volumes.
// Descriptions do not imply a specific number of uses or hours of longevity.
const detailVolumeHints={
 6:'Для знакомства с ароматом — самый маленький объём.',
 10:'Компактный флакон: удобно брать с собой.',
 20:'Удобный объём для повседневного использования.',
 30:'Когда хочется больше понравившегося аромата.',
 50:'Большой флакон для регулярного использования.',
 100:'Самый большой объём. Заказ с флаконом 100 мл доставляется бесплатно.'
};
function updateDetailVolumeHint(ml){
 const target=$('detailSizeHint');
 if(target){
  target.textContent=detailVolumeHints[ml]||'Выберите подходящий объём.';
  const hint=document.createElement('span');hint.className='sample-hint';hint.textContent=giftHint(ml);
  target.append(hint);
 }
}
function refreshDetailPrice(added=false){
 const root=$('fragranceDetail'),size=root.querySelector('[data-detail-size][aria-pressed="true"]');
 if(!size)return;
 const ml=Number(size.dataset.detailSize);
 const qty=Number($('bottleQty').value);
 const total=prices[ml]*qty;
 for(const step of root.querySelectorAll('[data-qty-step]')){
  step.disabled=Number(step.dataset.qtyStep)<0?qty<=1:qty>=30;
 }
 for(const tile of root.querySelectorAll('[data-detail-size]')){
  const volume=Number(tile.dataset.detailSize);
  const amount=prices[volume];
  tile.querySelector('small').textContent=rub(amount);
  let unit=tile.querySelector('.unit-rate');
  if(!unit){unit=document.createElement('span');unit.className='unit-rate';tile.append(unit)}
  unit.textContent=(amount/volume).toLocaleString('ru-RU',{maximumFractionDigits:2})+' ₽/мл';
 }
 $('detailButtonPrice').textContent=rub(total);
 $('dockVolume').textContent=ml+' мл ⌄';
 $('dockAmount').textContent=(qty>1?qty+' шт. · ':'')+rub(total).replace(' ₽',' ₽');
 const shipping=cartDeliveryFee(added?cart:[...cart,{ml,qty,id:root.dataset.fragrance}]);
 const existing=cart.reduce((sum,x)=>sum+x.price*x.qty,0);
 const label=added?'Сейчас в корзине':cart.length?'Корзина после добавления':'Всего с доставкой';
 $('detailShipping').innerHTML='<div><span>Доставка</span><span>'+(shipping?rub(shipping):'Бесплатно')+'</span></div>'+
  '<div><strong>'+label+'</strong><strong>'+rub(existing+shipping+(added?0:total))+'</strong></div>';

}
// Display only facets supported by the notes listed for this particular scent.
const facets=[
 ['Цитрусы',/цитр|лимон|бергамот|грейпфрут|юзу|мандарин|апельсин|ла[ий]м/,'#dbaf42'],
 ['Море',/морск|водн/,'#6f9ca5'],
 ['Цветы',/роз[аы]|лаванд|нероли|фрези|жасмин|цвет|пион|гелиотроп|османтус|иланг|фиалк|ландыш|гардени/,'#c98994'],
 ['Дерево',/кипарис|кедр|древес|сандал|ветивер|берез|акигалавуд|пачули|^уд$/,'#896042'],
 ['Пряности',/гвоздик|перец|специ|имбир|кориц|шафран|кардамон|мускат/,'#bc6a39'],
 ['Фрукты',/фрукт|ананас|ябло|манго|ягод|вишн|груш|киви|слив[аы]|персик|арбуз|дыня|мараку[ий]|личи|абрикос|малин/,'#b6554e'],
 ['Сладость',/ванил|маршмеллоу|мед$|карамел|шоколад|сахар|пралине/,'#d7b78b'],
 ['Зелень и чай',/ча[ий]|зелен|мох|базилик|лавр|розмарин|мят/,'#728564'],
 ['Амбра',/амбр(а$|ов)/,'#ad7e47'],['Мускус',/мускус/,'#c0ad99'],
 ['Кожа',/кож|замш/,'#694d3e'],['Табак',/табак|табач/,'#825234'],
 ['Минеральные ноты',/минерал/,'#91a7af'],['Смолы',/смол|бензоин|мирра|ладан/,'#915837'],['Амброксан',/амброксан/,'#ba9562']
];
function scentPassport(f){
 const notes=f.notes.split(' · ').map(foldScent);
 const present=facets.filter(([,test])=>notes.some(n=>test.test(n)));
 const tip={
  fresh:'Днём в тёплую погоду',floral:'Весенним днём',
  woody:'В прохладный день',intense:'Вечером в прохладную погоду'
 }[f.family];
 return `<div class="passport"><div>${present.map(([name,,color])=>`<span style="--ink:${color}">${name}</span>`).join('')}</div>
  <p><b>Когда носить</b> · совет YAD</p><strong>${tip}</strong></div>`;
}
function notePalette(f){
 return f.notes.split(' · ').map(note=>{
  const n=note.toLowerCase();
  const color=[
   [/цитр|лимон|юзу|бергамот|лайм|имбирь/,'#c7ab42'],
   [/чай|лавр|мох|базилик|зелён|лист|кипарис|ветивер/,'#668260'],
   [/морск|водн|минерал/,'#719eae'],
   [/нероли|ваниль|жасмин|мускус|сливоч|белы|гардени/,'#e5d7b4'],
   [/грейпфрут|персик|мандарин|апельсин|абрикос|манго/,'#e79257'],
   [/перец|уд|кожа|табак|ладан|кедр|дерев/,'#695041'],
   [/слива|фиалк|лаванд|вишня|ягод/,'#895b80'],
   [/пион|роз[аы]|цвет|малина|личи|ландыш|лилия/,'#d58d97']
  ].find(([re])=>re.test(n))?.[1]||'#b78754';
  return '<li><button type="button" aria-expanded="false" aria-controls="noteMatches" data-explore="'+safe(note)+'" style="--pigment:'+color+'">'+safe(note)+'</button></li>';
 }).join('');
}
function exploreNote(button){
 const box=$('noteMatches'),open=button.getAttribute('aria-expanded')!=='true';
 $('fragranceDetail').querySelectorAll('[data-explore]').forEach(b=>b.setAttribute('aria-expanded',String(open&&b===button)));
 box.hidden=!open;
 if(open){box.scrollTop=0;requestAnimationFrame(()=>button.closest('.detail-note-section')?.scrollIntoView({block:'center'}))}
 if(!open)return;
 const note=button.dataset.explore;
 const matches=fragrances.filter(f=>f.id!==$('fragranceDetail').dataset.fragrance&&
  f.notes.split(' · ').some(n=>foldScent(n)===foldScent(note)));
 box.innerHTML=matches.length?'<p>Эта нота есть и в других ароматах</p>'+matches.map(f=>
  '<a href="/fragrance/'+f.id+'" data-related-detail="'+f.id+'"><strong>'+safe(f.name)+'</strong><small>'+safe(f.notes)+'</small></a>').join(''):
  '<p>В нашей коллекции эта нота указана только у этого аромата.</p>';
}
function noteVisual(note){const n=note.toLowerCase();if(/цитрус|грейпфрут|нероли/.test(n))return '🍋';if(/чай/.test(n))return '🍃';if(/дерев|берёз|кедр/.test(n))return '🪵';if(/ванил/.test(n))return '🌼';if(/цвет|липов|ирис/.test(n))return '🌸';if(/ананас|фрукт/.test(n))return '🍍';if(/морск|соль/.test(n))return '🌊';if(/перец|спец|имбир/.test(n))return '🌶️';if(/амбр|амброкс/.test(n))return '✨';return '🌿'}
// Related aromas are ranked only by YAD's documented notes and family.
function relatedFragrances(source,limit=3){
 const notes=String(source.notes||'').split(' · ').map(foldScent).filter(Boolean);
 return fragrances.filter(f=>f.id!==source.id).map((f,index)=>{
  const candidateNotes=String(f.notes||'').split(' · ').map(foldScent).filter(Boolean);
  const shared=notes.filter(note=>candidateNotes.includes(note)).length;
  const score=shared*8+(f.family===source.family?5:0)+(f.audience===source.audience?1:0);
  return {f,index,score};
 }).sort((a,b)=>b.score-a.score||a.index-b.index).slice(0,limit).map(x=>x.f);
}
function renderFragranceDetail(id){
 const f=fragrances.find(x=>x.id===id);if(!f)return;
 const isFav=favorites.includes(id);
 const related=relatedFragrances(f,3);
 const returnPage=history.state?.returnPage;
 const returnHref=returnPage==='home'?'/':returnPage==='favorites'?'/favorites':'/catalog';
 const returnLabel=returnPage==='home'?'← На главную':returnPage==='favorites'?'← В избранное':'← К результатам';
 const scene=`<img class="yad-detail-hero-photo" draggable="false" data-bottle="20" data-composed="true" src="${yadProductImage(id,20).src}" alt="Фотомакет YAD ${safe(f.name)}, 20 мл" loading="eager" decoding="async" onerror="this.onerror=null;this.dataset.composed='false';this.src=yadDigitalBottle('${id}',20);document.getElementById('detailImageStatus').textContent='Визуализация · 20 мл'">${yadMockupLabel(id,20)}`;
 $('fragranceDetail').innerHTML=`<div class="detail-breadcrumb"><a href="${returnHref}" data-detail-back>${returnLabel}</a></div><div class="detail-layout atelier-layout"><div class="detail-gallery atelier-gallery"><div class="detail-visual atelier-stage" data-atmosphere="${scentScene(f)}" data-scent-art="${f.id}" data-gallery-current="full" role="group" aria-label="Флаконы по объёму">${scene}
 <button type="button" class="cycle-volume" data-cycle="-1" aria-label="Предыдущий объём"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></button>
 <button type="button" class="cycle-volume" data-cycle="1" aria-label="Следующий объём"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg></button><span class="detail-image-status" id="detailImageStatus" aria-live="polite">Фотомакет · 20 мл</span></div><div class="atelier-mini-gallery" role="group" aria-label="Просмотр флаконов по объёму">${Object.keys(prices).map(ml=>`<button type="button" data-gallery-size="${ml}" aria-label="Посмотреть флакон ${ml} мл" aria-pressed="${ml==='20'}" class="${ml==='20'?'active':''}"><img src="${yadProductImage(id,Number(ml)).src}" alt="" loading="lazy" onerror="this.onerror=null;this.src=yadDigitalBottle('${id}',${Number(ml)})">${yadMockupLabel(id,Number(ml))}<span>${ml} мл</span></button>`).join('')}</div></div><div class="detail-copy atelier-copy"><div class="detail-intro"><h1>${safe(f.name)}</h1>${f.id==='bibliotheque'?'<div class="yad-new-detail-tag">НОВИНКА YAD · ПО МОТИВАМ BYREDO BIBLIOTHÈQUE</div>':''}<div class="detail-profile"><span class="detail-audience" data-audience="${f.audience}">${audienceLabels[f.audience]}</span><span class="detail-family">${fragranceFamilyLabels[f.family]||"Ароматический"} характер</span></div><div class="detail-aroma-description"><span>ХАРАКТЕР АРОМАТА</span><p>${safe(aromaDescription(f))}</p></div>${scentPassport(f)}<div class="detail-note-section"><h2>Ноты композиции</h2><p class="note-tip">Нажмите на ноту, чтобы найти её в других ароматах.</p><ul class="detail-note-list">${notePalette(f)}</ul><div id="noteMatches" aria-live="polite" hidden></div></div></div><div class="detail-purchase atelier-purchase"><div class="detail-divider"></div><div class="atelier-selection-head"><div><div class="detail-label">Выберите объём</div></div></div><div class="detail-sizes atelier-volume-rail" role="group" aria-label="Выбор объёма">${Object.entries(prices).map(([ml,p])=>`<button type="button" data-detail-size="${ml}" aria-pressed="${ml==='20'}"><strong>${ml} мл</strong><small>${rub(p)}</small></button>`).join('')}</div><div class="atelier-format-caption" role="status" aria-live="polite"><span id="detailSizeHint">Удобный объём для повседневного использования.</span></div><div class="bottle-count"><span>Количество</span><div><button type="button" data-qty-step="-1" aria-label="Уменьшить количество">−</button><output id="bottleQty">1</output><button type="button" data-qty-step="1" aria-label="Увеличить количество">+</button></div></div><div id="detailShipping" aria-live="polite"></div><button type="button" id="detailAdd" class="detail-add">Добавить в корзину · <span id="detailButtonPrice">${rub(prices[20])}</span></button><div class="detail-secondary-actions"><button type="button" id="detailFavorite" class="detail-favorite" aria-pressed="${isFav}">${isFav?'♥ В избранном':'♡ Добавить в избранное'}</button><button type="button" id="detailShare" class="detail-share">Поделиться ароматом</button></div><button type="button" class="mini-detail" aria-haspopup="dialog" data-build-minis="${f.id}">В набор 3 × 6 мл · 990 ₽ <span aria-hidden="true">→</span></button><p class="detail-footnote">Парфюмерная интерпретация. Описание нот носит ознакомительный характер.</p></div></div></div><div class="detail-benefits detail-benefits-wide"><span>✧ 6 объёмов на выбор</span><span>◈ Подарочная упаковка</span><span>◇ Доставка по России</span></div><section id="yadReviewsRoot" class="yad-reviews" aria-label="Отзывы покупателей об аромате"></section><section class="atelier-related" aria-labelledby="atelierRelatedTitle"><div class="atelier-related-heading"><div><span>ОТКРОЙТЕ БОЛЬШЕ</span><h2 id="atelierRelatedTitle">Близкие по характеру</h2><p>Подобраны по семейству и нотам из коллекции YAD.</p></div><a href="/catalog" data-detail-back class="atelier-related-all">Вся коллекция <span aria-hidden="true">↗</span></a></div><div class="atelier-related-grid">${related.map(item=>`<a href="/fragrance/${item.id}" class="atelier-related-card" data-related-detail="${item.id}" aria-label="Открыть аромат ${safe(item.name)}"><span class="atelier-related-media"><img src="${yadProductImage(item.id,20).src}" alt="Флакон YAD ${safe(item.name)}, 20 мл" width="1122" height="1402" loading="lazy" decoding="async" onerror="this.onerror=null;this.src=yadDigitalBottle('${item.id}',20)"></span><span class="atelier-related-copy"><span class="atelier-related-meta">${audienceLabels[item.audience]} · ${fragranceFamilyLabels[item.family]}</span><strong>${safe(item.name)}</strong><span class="atelier-related-notes">${safe(item.notes)}</span><span class="atelier-related-price">от ${rub(prices[6])}<span aria-hidden="true">↗</span></span></span></a>`).join('')}</div></section>`;
 $('fragranceDetail').dataset.fragrance=id;
 attachBottleGallery($('fragranceDetail'));
 
 updateDetailVolumeHint(20);refreshDetailPrice();
 const initialVolume=history.state?.initialVolume;
 if(initialVolume&&initialVolume!==20){
  $('fragranceDetail').querySelector('[data-detail-size="'+initialVolume+'"]')?.click();
 }
 if(window.YadReviews)window.YadReviews.load(id);
}
$('dockBuy').onclick=()=>$('detailAdd')?.click();
$('dockVolume').onclick=()=>{
 const chosen=$('fragranceDetail').querySelector('[data-detail-size][aria-pressed=true]');
 chosen?.focus({preventScroll:true});
 chosen?.closest('.detail-purchase').scrollIntoView({block:'start'});
};
$('fragranceDetail').addEventListener('click',e=>{
 const step=e.target.closest('[data-qty-step]');
 if(step){
  const qty=$('bottleQty');
  qty.value=String(Math.min(30,Math.max(1,Number(qty.value)+Number(step.dataset.qtyStep))));
  refreshDetailPrice();return;
 }
 const chip=e.target.closest('[data-explore]');if(chip){exploreNote(chip);return}
 const related=e.target.closest('[data-related-detail]');if(related){e.preventDefault();navigate('fragrance/'+related.dataset.relatedDetail);return}
 const gallery=e.target.closest('[data-gallery-size]');if(gallery){const size=$('fragranceDetail').querySelector('[data-detail-size="'+gallery.dataset.gallerySize+'"]');if(size)size.click();return}const back=e.target.closest('[data-detail-back]');if(back){e.preventDefault();if(back.classList.contains('atelier-related-all'))navigate('catalog');else goBackToShop();return}
 const size=e.target.closest('[data-detail-size]');if(size){if(size.getAttribute('aria-pressed')==='true')return;
 $('fragranceDetail').querySelectorAll('[data-detail-size]').forEach(b=>b.setAttribute('aria-pressed',String(b===size)));
 updateDetailVolumeHint(Number(size.dataset.detailSize));updateDetailImage($('fragranceDetail').dataset.fragrance,Number(size.dataset.detailSize));refreshDetailPrice();$('fragranceDetail').querySelectorAll('[data-gallery-size]').forEach(b=>{const selected=b.dataset.gallerySize===size.dataset.detailSize;b.classList.toggle('active',selected);b.setAttribute('aria-pressed',String(selected))});return}
 const id=$('fragranceDetail').dataset.fragrance;
 if(e.target.closest('#detailAdd')){const ml=Number($('fragranceDetail').querySelector('[data-detail-size][aria-pressed="true"]').dataset.detailSize);if(add(id,ml,Number($('bottleQty').value))){
  $('bottleQty').value='1';refreshDetailPrice(true);
 }return}
 if(e.target.closest('#detailFavorite')){toggleFavorite(id);return}
 if(e.target.closest('#detailShare')){shareFragrance(id);return}
});


function renderMarketHome(items){
 const featured=items||['bibliotheque','imagination','tygar','kirke'].map(id=>fragrances.find(f=>f.id===id));
 $('marketFeatured').innerHTML=featured.map(f=>`<article class="market-card"><a href="/fragrance/${f.id}" data-market-detail="${f.id}" data-atmosphere="${scentScene(f)}" data-scent-art="${f.id}" class="market-card-photo scene-${f.family}" style="--glow:${f.glow}" aria-label="Открыть ${safe(f.name)}">${photoMarkup(20,f.id)}<div class="market-mini-bottle"><span>YAD</span><small>${safe(f.name)}</small></div></a><div class="market-card-copy"><span>${fragranceFamilyLabels[f.family]} · ${audienceLabels[f.audience]}</span><a href="/fragrance/${f.id}" data-market-detail="${f.id}">${safe(f.name)}</a><div class="market-card-bottom"><strong>от ${rub(prices[6])}</strong><button type="button" data-market-add="${f.id}" aria-label="Выбрать объём ${safe(f.name)}">→</button></div></div></article>`).join('');
}
function marketCatalog(family='all',audience='all',query='',note=''){
 navigate('catalog',{list:{family,audience,query,note}});
 document.querySelector('.catalog-heading h2').focus({preventScroll:true});
}
$('marketSearch').addEventListener('submit',event=>{
 event.preventDefault();
 marketCatalog('all','all',$('homeSearchInput').value.trim());
});
document.querySelector('[data-hero-detail]').addEventListener('click',event=>{
 if(event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
 event.preventDefault();
 navigate('fragrance/'+event.currentTarget.dataset.heroDetail);
});
$('marketAll').addEventListener('click',()=>marketCatalog());
document.querySelector('.market-categories').addEventListener('click',e=>{const b=e.target.closest('[data-market-family]');if(b)marketCatalog(b.dataset.marketFamily)});
document.querySelector('.market-audiences').addEventListener('click',e=>{const b=e.target.closest('[data-market-audience]');if(b)marketCatalog('all',b.dataset.marketAudience)});
document.addEventListener('click',e=>{
 const goCatalog=e.target.closest('[data-editorial-catalog]');
 if(goCatalog){e.preventDefault();marketCatalog();return}
 const jump=e.target.closest('[data-editorial-anchor]');
 if(jump){
  const id=jump.dataset.editorialAnchor;
  if(!['home-formats','home-steps'].includes(id))return;
  e.preventDefault();
  if(currentPage()!=='home')navigate('home');
  requestAnimationFrame(()=>document.getElementById(id)?.scrollIntoView({
   behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',
   block:'start'
  }));
 }
});
$('marketFeatured').addEventListener('click',e=>{
 const addButton=e.target.closest('[data-market-add]');if(addButton){navigate('fragrance/'+addButton.dataset.marketAdd);return}
 const link=e.target.closest('[data-market-detail]');if(link){e.preventDefault();navigate('fragrance/'+link.dataset.marketDetail)}
});
renderMarketHome();

function renderPage(){
 if(sampleDialog.open)sampleDialog.close();
 if(buyDialog.open)buyDialog.close();
 if($('repeatOrder').open)$('repeatOrder').close();
 if($('bottleEditor').open)$('bottleEditor').close();
 if(currentPage()==='cart'&&$('toast').classList.contains('toast-with-cart-link'))$('toast').hidden=true;
 closeGiftPicker();
 if(!$('compareOverlay').hidden)closeCompareDialog(false);
 closeCatalogFilters(false);
 const page=currentPage();
 sharedCollection=readCollection(page);
 if(!sharedCollection){
  $('collectionSource').hidden=true;
  $('miniTabs').querySelector('[data-mini-source=ideas]').hidden=false;
 }
 if(history.state?.page!==page||!history.state.entry){
  history.replaceState({page,entry:newEntryId()},'');
 }
 const entry=history.state.entry;
 const returnScrollY=shopScrollPositions.get(entry)||0;
 document.body.dataset.page=page;
 const isDetail=page.startsWith('fragrance/'),isGift=page==='gift-set';const catalogPage=page==='catalog'||page==='favorites';
 document.querySelectorAll('main > *').forEach(el=>{el.hidden=isGift?el.id!=='giftSetDetail':isDetail?el.id!=='fragranceDetail':catalogPage?el.id!=='catalog':page==='home'?el.id!=='marketHome':true});
 $('catalog').hidden=!catalogPage;if(isDetail)renderFragranceDetail(page.split('/')[1]);if(isGift)renderGiftSetDetail();
 if(catalogPage)restoreListState(page,history.state.list);
 document.querySelector('.catalog-heading h2').textContent=page==='favorites'?'Избранные ароматы':sharedCollection?'Подборка для вас':'Каталог ароматов';
 const isCart=page==='cart';
 // A return visit to the cart must never look like a newly placed order.
 if(isCart){
  if(lastRenderedPage!=='cart')checkoutFreshReceipt=false;
  setCheckoutStep(cart.length?'review':'receipt',{scroll:false});
 }
 $('overlay').hidden=true;$('drawer').classList.toggle('open',isCart);$('drawer').setAttribute('aria-hidden',String(!isCart));
 document.body.classList.toggle('cart-open',isCart);
 updateFavoritesUI();
 setBottomActive(isGift||isDetail?'catalog':page);
 document.title=(page==='home'?'YAD — Ароматы с характером':page==='catalog'?(sharedCollection?'Подборка ароматов — YAD':'Каталог ароматов — YAD'):page==='favorites'?'Избранное — YAD':isGift?'Подарочный набор 3 × 20 мл — YAD':isDetail?fragrances.find(f=>f.id===page.split('/')[1]).name+' — YAD':'Корзина — YAD');
 renderCompareTray();
 window.YadMiniApp?.syncNavigation(page);
 window.YadSelection?.sync(page);
 lastRenderedPage=page;
 lastRenderedEntry=entry;
 window.scrollTo({top:returnScrollY,behavior:'instant'});
}
function navigate(page,{list}={}){
 const next=pages.includes(page)||(page.startsWith('fragrance/')&&fragrances.some(f=>f.id===page.slice(10)))?page:'home';
 const origin=currentPage();
 const path=next==='home'?'/':'/'+next;
 if(location.pathname===path&&!(next==='catalog'&&sharedCollection)){
  if(list){
   shopScrollPositions.delete(history.state.entry);
   history.replaceState({...history.state,list},'');
  }
  renderPage();
  return;
 }
 rememberShopScroll();
 const state={page:next,entry:newEntryId(),list};
 if(next==='cart'||next==='gift-set'||next.startsWith('fragrance/')){
  if((origin==='home'&&next!=='cart')||isShopList(origin)){
   state.returnPage=origin;
   state.returnDepth=1;
  }else if((origin.startsWith('fragrance/')||origin==='gift-set')&&history.state?.returnDepth&&(next!=='cart'||isShopList(history.state.returnPage))){
   state.returnPage=history.state.returnPage;
   state.returnDepth=history.state.returnDepth+1;
  }
  if(next.startsWith('fragrance/')&&isShopList(origin))state.initialVolume=catalogVolumes.get(next.slice(10));
 }
 history.pushState(state,'',path);
 renderPage();
}
bottomNav.addEventListener('click',event=>{
 const button=event.target.closest('[data-nav]');
 if(!button)return;
 if(button.dataset.nav===history.state?.returnPage)goBackToShop();
 else navigate(button.dataset.nav);
});
window.addEventListener('popstate',()=>{
 rememberShopScroll();
 renderPage();
});
// Native Telegram back arrow complements the existing bottom navigation.
// Keep purchase/cart behavior identical to the regular web storefront.
window.YadMiniApp?.setBackHandler(()=>{
 if(sampleDialog.open){sampleDialog.close();return}
 if(buyDialog.open){buyDialog.close();return}
 if($('shareCollection').open){$('shareCollection').close();return}
 if($('quickSearch').open){$('quickSearch').close();return}
 if($('repeatOrder').open){$('repeatOrder').close();return}
 if($('bottleEditor').open){$('bottleEditor').close();return}
 if($('miniChooser')?.open){$('miniChooser').close();return}
 const guide=document.getElementById('scent-guide');
 if(guide?.open){guide.close();return}
 if(closeGiftPicker())return;
 if(!$('catalogFilterLayer').hidden){closeCatalogFilters();return}
 if(!$('compareOverlay').hidden){closeCompareDialog();return}
 const page=currentPage();
 if(page==='gift-set'||page.startsWith('fragrance/'))goBackToShop();
 else if(page==='cart'){
  if($('orderHistory').querySelector('details[open]')&&checkoutStep!=='details')$('orderHistory').querySelector('details').open=false;
  else if(checkoutStep==='details'){setCheckoutStep('review');$('cartContinueCheckout').focus({preventScroll:true});}
  else goBackToShop();
 }
 else navigate('home');
});

document.addEventListener('click',e=>{const link=e.target.closest('a[href^="#"]');if(!link)return;const href=link.getAttribute('href');if(href==='#catalog'||href==='#discovery'||href==='#philosophy'||href==='#questions'||href==='#top'){e.preventDefault();const page=href==='#catalog'?'catalog':'home';navigate(page);if(page==='home'&&href!=='#top')requestAnimationFrame(()=>document.querySelector(href)?.scrollIntoView({behavior:'smooth'}))}});
$('cartContinueCheckout').addEventListener('click',()=>{
 if(!cart.length)return;
 const incomplete=cart.findIndex(x=>x.id==='discovery'&&!validMinis(x.scents));
 if(incomplete!==-1){window.YadSelection?.edit(incomplete);return}
 setCheckoutStep('details');
 $('cartStepTitle').focus({preventScroll:true});
});
$('cartBackToReview').addEventListener('click',()=>{
 setCheckoutStep('review');
 $('cartContinueCheckout').focus({preventScroll:true});
});
$('continueShopping').addEventListener('click',goBackToShop);$('clearCart').addEventListener('click',()=>{if(!cart.length)return;if(!window.confirm('Удалить все товары из корзины?'))return;cart=[];persist();$('status').textContent='Корзина очищена.';notify('Корзина очищена')});$('closeCart').addEventListener('click',closeCart);$('overlay').addEventListener('click',closeCart);document.addEventListener('keydown',e=>{if(!$('drawer').classList.contains('open')||currentPage()==='cart')return;if(e.key==='Escape'){e.preventDefault();closeCart();return}if(e.key==='Tab'){const nodes=[...$('drawer').querySelectorAll('button:not([disabled]),input:not([disabled]),select:not([disabled]),a[href]')].filter(el=>el.getClientRects().length);if(!nodes.length)return;const first=nodes[0],last=nodes[nodes.length-1];if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}}});
$('cartItems').addEventListener('click',event=>{
 const button=event.target.closest('[data-remove],[data-increase]');
 if(!button)return;
 const index=Number(button.dataset.remove??button.dataset.increase);
 const item=cart[index];
 if(!item)return;
 const increase=button.hasAttribute('data-increase');
 if(increase&&item.qty>=30){notify('Для одного товара максимум 30 штук.');return}
 const restoreFocus=document.activeElement===button;
 item.qty+=increase?1:-1;
 if(!item.qty)cart.splice(index,1);
 persist();
 if(restoreFocus){
  const nextIndex=Math.min(index,cart.length-1);
  const nextButton=$('cartItems').querySelector('[data-'+(increase?'increase':'remove')+'="'+nextIndex+'"]');
  (nextButton||$('continueShopping')).focus({preventScroll:true});
 }
});
// Keep the live cart intact until the shopper confirms the new format.
(function setupBottleEditor(){
 const dialog=$('bottleEditor'),sizes=$('editBottleSizes');
 let original,ml;
 const buttons=Object.keys(prices).map(Number);
 sizes.innerHTML=buttons.map(n=>`<button type="button" data-bottle-size="${n}"><span>${n} мл</span><small></small></button>`).join('');
 function preview(){
  const next=catalogLine({...original,ml});
  const match=cart.find(x=>x!==original&&x.id===next.id&&x.ml===ml);
  const items=cart.map(x=>x===original?next:x);
  const shipping=cartDeliveryFee(items);
  const total=items.reduce((sum,x)=>sum+x.price*x.qty,shipping);
  return {next,match,shipping,total};
 }
 function render(){
  const {next,match,shipping,total}=preview();
  for(const b of sizes.children){
   const n=Number(b.dataset.bottleSize);
   b.setAttribute('aria-pressed',String(n===ml));
   b.querySelector('small').textContent=rub(prices[n]);
  }
  $('editBottleLine').textContent=next.qty+' шт. × '+rub(next.price);
  $('editBottlePrice').textContent=rub(next.qty*next.price);
  $('editBottleShipping').textContent=shipping?rub(shipping):'Бесплатно';
  $('editBottleTotal').textContent=rub(total);
  const limit=match&&match.qty+next.qty>30;
  const changed=ml!==original.ml;
  $('saveBottle').disabled=!changed||!!limit;
  $('editBottleHint').textContent=limit?'В корзине уже есть такой флакон. Для одной позиции доступно до 30 шт.':
   match?'Объединим одинаковые флаконы в одну позицию · '+(match.qty+next.qty)+' шт.':
   shipping&&!cartDeliveryFee(cart)?'Без флакона 100 мл доставка станет платной.':
   !shipping&&cartDeliveryFee(cart)?'С флаконом 100 мл доставка всего заказа бесплатна.':
   '';
 }
 $('cartItems').addEventListener('click',e=>{
  const button=e.target.closest('[data-edit-bottle]');
  if(!button)return;
  original=cart[Number(button.dataset.editBottle)];
  if(!original||!buttons.includes(original.ml))return;
  ml=original.ml;
  $('editBottleTitle').textContent=original.title;
  $('editBottleQty').textContent=original.qty>1?'Меняем всю позицию ('+original.qty+' шт.)':'Выберите объём';
  render();dialog.showModal();
  dialog.querySelector('.edit-bottle-body').scrollTop=0;
 });
 dialog.addEventListener('click',e=>{
  const size=e.target.closest('[data-bottle-size]');
  if(!size)return;
  ml=Number(size.dataset.bottleSize);
  render();
 });
 $('cancelBottle').onclick=$('editBottleClose').onclick=()=>dialog.close();
 $('saveBottle').onclick=()=>{
  const index=cart.indexOf(original);
  if(!dialog.open||index<0||$('saveBottle').disabled)return;
  const {next,match}=preview();
  if(match){
   if(match.qty+next.qty>30){render();return}
   match.qty+=next.qty;cart.splice(index,1);
  }else cart[index]=next;
  dialog.close();persist();
  const focus=$('cartItems').querySelector('[data-edit-bottle="'+cart.indexOf(match||next)+'"]');
  focus?.focus({preventScroll:true});
  focus?.scrollIntoView({block:'nearest'});
 };
})();
// Checkout feedback appears next to the field requiring attention.
const checkoutFieldIds=['customerName','customerPhone','customerAddress','customerComment','customerTelegramContact'];
function clearCheckoutFieldIssue(){
 const note=$('checkoutFieldError');if(note)note.remove();
 checkoutFieldIds.forEach(id=>{const field=$(id);field?.removeAttribute('aria-invalid');if(id==='customerAddress')field?.setAttribute('aria-describedby','pickupServiceHint');else if(id==='customerTelegramContact')field?.setAttribute('aria-describedby','telegramCheckoutHint');else field?.removeAttribute('aria-describedby')});
}
function checkoutProblem(message,id){
 clearCheckoutFieldIssue();
 const status=$('siteOrderStatus');
 status.textContent=message;
 status.className='checkout-status error';
 const field=id?$(id):null;
 if(field){
  if(id==='customerComment')$('checkoutOptional').open=true;
  field.setAttribute('aria-invalid','true');
  field.setAttribute('aria-describedby',id==='customerAddress'?'pickupServiceHint checkoutFieldError':id==='customerTelegramContact'?'telegramCheckoutHint checkoutFieldError':'checkoutFieldError');
  const note=document.createElement('span');
  note.id='checkoutFieldError';
  note.className='checkout-field-error';
  note.textContent=message;
  field.insertAdjacentElement('afterend',note);
  field.focus({preventScroll:true});
  field.scrollIntoView({block:'center',behavior:'instant'});
 }else status.scrollIntoView({behavior:'smooth',block:'nearest'});
 return false;
}
function buildOrder(){
 if(cart.some(x=>x.id==='discovery'&&!validMinis(x.scents)))return checkoutProblem('Вернитесь в корзину и выберите три аромата для набора.');
 if(!cart.length)return checkoutProblem('Корзина пуста. Добавьте аромат перед оформлением.');
 const name=$('customerName').value.trim(),phone=$('customerPhone').value.trim();
 const address=$('customerAddress').value.trim(),comment=$('customerComment').value.trim();
 const delivery=document.querySelector('input[name="deliveryService"]:checked')?.value;
 const method=document.querySelector('input[name="contactMethod"]:checked')?.value;
 if(!name)return checkoutProblem('Укажите ваше имя.','customerName');
 if(name.length>100)return checkoutProblem('Имя слишком длинное — не более 100 символов.','customerName');
 if(!phone)return checkoutProblem('Укажите номер телефона для связи.','customerPhone');
 const digits=phone.replace(/\D/g,'');
 if(digits.length<10||digits.length>15||!/^\+?[\d\s()\-]{10,25}$/.test(phone))
  return checkoutProblem('Проверьте номер: от 10 до 15 цифр, можно использовать +, пробелы и скобки.','customerPhone');
 if(!['Wildberries','Ozon','Курьер по Хасавюрту'].includes(delivery))
  return checkoutProblem('Выберите способ доставки: ПВЗ Wildberries, ПВЗ Ozon или курьером по Хасавюрту.');
 if(!address)return checkoutProblem(delivery==='Курьер по Хасавюрту'?'Укажите улицу, дом и при необходимости квартиру.':'Укажите город и адрес пункта выдачи.','customerAddress');
 if(address.length>350)return checkoutProblem('Адрес слишком длинный — не более 350 символов.','customerAddress');
 if(comment.length>500)return checkoutProblem('Сократите комментарий до 500 символов.','customerComment');
 if(method==='telegram'){
  const tg=$('customerTelegramContact').value.trim();
  const tgDigits=tg.replace(/\D/g,'');
  const tgPhone=/^\+?[\d\s()\-]{10,25}$/.test(tg)&&tgDigits.length>=10&&tgDigits.length<=15;
  if(tg&&!/^@[A-Za-z0-9_]{5,32}$/.test(tg)&&!tgPhone)
   return checkoutProblem('Укажите @username, ссылку на профиль t.me или телефон от 10 до 15 цифр.','customerTelegramContact');
 }
 if(!['whatsapp','telegram'].includes(method))
  return checkoutProblem('Выберите, где удобнее подтвердить заказ.');
 return true;
}
function clearCorrectedIssue(field){
 if(field.getAttribute('aria-invalid')!=='true')return;
 clearCheckoutFieldIssue();
 const status=$('siteOrderStatus');
 if(status.classList.contains('error')){status.textContent='';status.className='checkout-status'}
}
function tidyContact(field){
 const value=field.value.trim();
 if(field.id==='customerTelegramContact'){
  const profile=value.match(/^(?:https?:\/\/)?t\.me\/([a-z][a-z0-9_]{4,31})\/?$/i);
  if(profile){field.value='@'+profile[1];return}
  if(/^[a-z][a-z0-9_]{4,31}$/i.test(value)){field.value='@'+value;return}
 }
 // Preserve every digit, including the national prefix and international numbers.
 const compact=value.replace(/[\s()\-]/g,'');
 const parts=compact.match(/^(\+?7|8)(\d{3})(\d{3})(\d{2})(\d{2})$/);
 if(parts)field.value=parts[1]+' '+parts[2]+' '+parts[3]+'-'+parts[4]+'-'+parts[5];
}
for(const id of checkoutFieldIds){
 const field=$(id);
 field.addEventListener('input',()=>clearCorrectedIssue(field));
 if(id==='customerPhone'||id==='customerTelegramContact')field.addEventListener('blur',()=>tidyContact(field));
 field.addEventListener('keydown',event=>{
  if(event.key!=='Enter'||event.isComposing)return;
  event.preventDefault();
  const next={customerName:'customerPhone',customerPhone:'customerAddress'}[id];
  if(next)$(next).focus();else field.blur();
 });
}
// Marketplace choices are pickup locations, not stores. Khasavyurt is local courier delivery.
const deliveryAddressDrafts=new Map();
let previousDeliveryService;
function syncPickupService(changed=false){
 const service=document.querySelector('input[name="deliveryService"]:checked')?.value;
 const field=$('customerAddress'),hint=$('pickupServiceHint');
 if(!field||!hint)return;
 const local=service==='Курьер по Хасавюрту';
 const label=$('deliveryAddressLabel'),explanation=$('deliveryExplainer');
 if(changed){
  deliveryAddressDrafts.set(previousDeliveryService,field.value);
  field.value=deliveryAddressDrafts.get(service)||'';
  clearCorrectedIssue(field);
 }
 previousDeliveryService=service;
 label.textContent=local?'Адрес в Хасавюрте':'Город и адрес ПВЗ '+service;
 field.placeholder=local?'Улица, дом, квартира':'Город, улица, дом';
 field.setAttribute('autocomplete',local?'street-address':'off');
 explanation.textContent=local?'Курьер работает в пределах Хасавюрта.':'Заказ оформляет YAD. '+service+' выдаёт посылку.';
 hint.textContent=local?'Время доставки согласуем с вами.':'Можно указать город и название пункта выдачи.';
}
document.querySelectorAll('input[name="deliveryService"]').forEach(input=>
 input.addEventListener('change',()=>syncPickupService(true))
);
syncPickupService();
const contactMethods=[...document.querySelectorAll('input[name="contactMethod"]')];
function updatePreferredContact(){
 const telegram=document.querySelector('input[name="contactMethod"]:checked')?.value==='telegram';
 $('telegramContactFields').hidden=!telegram;
 if(!telegram)clearCorrectedIssue($('customerTelegramContact'));
}
contactMethods.forEach(input=>input.addEventListener('change',updatePreferredContact));updatePreferredContact();
$('checkoutPanel').addEventListener('submit',async event=>{
 event.preventDefault();
 const button=$('submitSiteOrder'),status=$('siteOrderStatus');
 if(button.disabled)return;
 status.textContent='';status.className='checkout-status';
 clearCheckoutFieldIssue();
 tidyContact($('customerPhone'));
 if(!$('telegramContactFields').hidden)tidyContact($('customerTelegramContact'));
 if(!buildOrder())return;
 const method=document.querySelector('input[name="contactMethod"]:checked')?.value;
 const phone=$('customerPhone').value.trim();
 const contact=method==='telegram'?($('customerTelegramContact').value.trim()||phone):phone;

 const body={samples:samples.slice(),name:$('customerName').value.trim(),phone,contact,method,address:$('customerAddress').value.trim(),delivery:document.querySelector('input[name="deliveryService"]:checked')?.value,comment:$('customerComment').value.trim(),items:cart.map(x=>({id:x.id,ml:x.ml,qty:x.qty,variant:x.variant||'glass',...(x.id==='gift-set'||x.id==='discovery'?{scents:x.scents.slice()}: {})}))};
 button.disabled=true;button.textContent='Оформляем заказ…';status.textContent='Сохраняем заявку…';
 try{
  const response=await fetch('/api/orders',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)});
  const result=await response.json().catch(()=>({}));
  if(!response.ok)throw new Error(result.error||'Не удалось оформить заказ.');
  const publicNumber=String(result.order_id||'').slice(0,8).toUpperCase();
  lastOrder={
   number:publicNumber,method,delivery:body.delivery,
   total:Number.isFinite(Number(result.total))?Number(result.total):cart.reduce((sum,x)=>sum+x.qty*x.price,0)+cartDeliveryFee(cart),
   items:cart.map(x=>({sku:orderSku(x),name:x.title,description:orderProductLine(x),qty:x.qty,price:x.qty*x.price})).concat(body.samples.map(id=>({name:'Подарок · '+sampleCatalog.get(id).name,description:'6 мл',qty:1,price:0}))),
   statusToken:typeof result.status_token==='string'&&result.status_token.length<=160?result.status_token:null,
   status:'new',checkedAt:null,savedAt:Date.now()
  };
  saveLastOrder();
  $('checkoutPanel').reset();
  deliveryAddressDrafts.clear();
  $('checkoutOptional').open=false;
  syncPickupService();updatePreferredContact();
  status.classList.add('success');
  status.textContent='Заявка №'+publicNumber+' отправлена.';
  checkoutFreshReceipt=true;
  cart=[];persist();setCheckoutStep('receipt',{scroll:false});notify('Заказ оформлен');
  if(currentPage()==='cart'){
   $('cartStepTitle').focus({preventScroll:true});
   $('orderReceipt')?.scrollIntoView({block:'start',behavior:'smooth'});
  }
 }catch(error){status.classList.add('error');status.textContent=(error.message||'Не удалось оформить заказ.')+' Попробуйте ещё раз чуть позже.'}
 finally{button.disabled=false;syncCheckoutAction()}
});
async function shareFragrance(id){const item=fragrances.find(f=>f.id===id);if(!item)return;const url=new URL('/fragrance/'+encodeURIComponent(id),window.location.origin);const payload={title:'YAD — '+item.name,text:item.name+' · '+item.notes,url:url.toString()};try{if(navigator.share){await navigator.share(payload);return}}catch(error){if(error&&error.name==='AbortError')return}try{await navigator.clipboard.writeText(payload.url);notify('Ссылка на аромат скопирована')}catch{const field=document.createElement('textarea');field.value=payload.url;field.style.position='fixed';field.style.opacity='0';document.body.appendChild(field);field.select();const copied=document.execCommand('copy');field.remove();notify(copied?'Ссылка на аромат скопирована':'Не удалось скопировать ссылку')}}
function openLinkedFragrance(){const id=new URLSearchParams(window.location.search).get('aroma');const item=fragrances.find(f=>f.id===id);if(!item)return;if(currentPage()!=='catalog')navigate('catalog');$('search').value='';$('family').value='all';$('audience').value='all';syncAudienceButtons();$('sort').value='default';syncMood();renderProducts();const index=fragrances.findIndex(f=>f.id===id);catalogVisibleLimit=Math.max(catalogVisibleLimit,Math.ceil((index+1)/catalogPageSize)*catalogPageSize);renderProducts();const card=[...document.querySelectorAll('.product[data-card-detail]')].find(el=>el.dataset.cardDetail===id);if(!card)return;card.classList.add('linked-product');requestAnimationFrame(()=>card.scrollIntoView({behavior:'auto',block:'center'}))}
// One selected note at a time; on the homepage the tap opens real catalog results.
document.addEventListener('click',event=>{
 const chip=event.target.closest('[data-note-filter]');if(!chip)return;
 const note=chip.dataset.noteFilter;
 if(!scentNoteFilters.some(([key])=>key===note))return;
 if(chip.dataset.noteSource==='home'){
  marketCatalog('all','all','',note);
  requestAnimationFrame(()=>$('catalogCount').scrollIntoView({
   block:'start',
   behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'
  }));
 }else{
  activeScentNote=activeScentNote===note?'':note;
  renderProducts();
 }
});
const moodLabels={fresh:'Свежесть и свобода',woody:'Спокойная уверенность',floral:'Мягкость и нежность',intense:'Яркое впечатление'};function syncMood(){const selected=$('family').value;document.querySelectorAll('[data-mood]').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.mood===selected)));$('moodHint').textContent=moodLabels[selected]?'Подобраны ароматы направления «'+moodLabels[selected]+'». Это ориентир по нотам, а не индивидуальная рекомендация.':'Выберите настроение — покажем подходящее направление коллекции.'}document.querySelectorAll('[data-mood]').forEach(button=>button.addEventListener('click',()=>{$('search').value='';$('family').value=$('family').value===button.dataset.mood?'all':button.dataset.mood;syncMood();renderProducts();if($('catalogFilterLayer').hidden)$('products').scrollIntoView({behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'})}));$('family').addEventListener('change',syncMood);$('resetFilters').addEventListener('click',syncMood);syncMood();
$('search').addEventListener('keydown',e=>{if(e.key==='Escape'&&$('search').value){$('search').value='';renderProducts()}});// Personal contact details stay in the current page only, not persistent browser storage.
try{localStorage.removeItem('yad-customer-v1')}catch{};
renderCart();renderPage();openLinkedFragrance();