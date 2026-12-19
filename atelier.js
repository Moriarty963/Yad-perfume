(() => {
 const stage=document.querySelector('[data-hero-detail]');
 const copy=document.querySelector('.editorial-hero-copy');
 const story=document.getElementById('heroStory');
 const tabs=Array.from(document.querySelectorAll('[data-scene]'));
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const slides={
  imagination:{tone:'#222f28',text:story.querySelector('p').textContent},
  tygar:{tone:'#422d22',text:'Сочная горчинка грейпфрута, искристый имбирь и сухое тепло амброксана.'},
  kirke:{tone:'#492d37',text:'Спелая маракуйя, прохладный ландыш и мягкий мускусный шлейф.'}
 };
 const links=[document.getElementById('heroLink'),document.getElementById('heroShop')];
 const photo=stage.querySelector('img');
 let current=0, outgoing, intro;
 function chooseSlide(which){
  const next=(which+tabs.length)%tabs.length;
  if(next===current)return;
  const id=tabs[next].dataset.scene;
  const item=fragrances.find(f=>f.id===id);
  if(!item||!slides[id])return;
  const motion=!reduced.matches&&typeof stage.animate==='function';
  const direction=(next-current+tabs.length)%tabs.length===1?1:-1;
  outgoing?.remove();
  intro?.cancel();
  if(motion){
   // Fade a non-interactive snapshot over the new scene, leaving just one active link.
   const old=stage.cloneNode(true);
   old.removeAttribute('href');
   old.setAttribute('aria-hidden','true');
   old.classList.add('outgoing-scene');
   stage.after(old);
   outgoing=old;
   const anim=old.animate([{opacity:1},{opacity:0}],{duration:480,easing:'ease-in-out',fill:'forwards'});
   anim.onfinish=()=>old.remove();
   intro=story.animate([{opacity:.25,transform:'translateX('+direction*12+'px)'},{opacity:1,transform:'none'}],
     {duration:420,easing:'cubic-bezier(.16,.76,.32,1)'});
  }
  current=next;
  tabs.forEach((tab,i)=>tab.setAttribute('aria-pressed',String(i===current)));
  stage.dataset.heroDetail=id;
  stage.href='/fragrance/'+id;
  stage.setAttribute('aria-label','Посмотреть аромат '+item.name);
  for(const a of links)a.href=stage.href;
  links[0].textContent=item.name;
  story.querySelector('p').textContent=slides[id].text;
  photo.alt='Флакон YAD '+item.name+', 20 мл';
  photo.src=yadProductImage(id,20).src;
  copy.style.backgroundColor=slides[id].tone;
 }
 for(const link of links)link.addEventListener('click',e=>{
  if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
  e.preventDefault();
  navigate('fragrance/'+stage.dataset.heroDetail);
 });
 tabs.forEach((tab,i)=>{
  tab.addEventListener('click',()=>chooseSlide(i));
  tab.addEventListener('keydown',e=>{
   if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;
   e.preventDefault();
   const target={ArrowLeft:i-1,ArrowRight:i+1,Home:0,End:tabs.length-1};
   chooseSlide(target[e.key]);
   tabs[current].focus({preventScroll:true});
  });
 });
 // Use the browser for vertical scrolling and pinch zoom. Never advance on a tap.
 let start=null,blockClickUntil=0;
 stage.addEventListener('pointerdown',e=>{
  if(!e.isPrimary||e.button!==0){start=null;return}
  start={id:e.pointerId,x:e.clientX,y:e.clientY};
  blockClickUntil=0;
  stage.setPointerCapture?.(e.pointerId);
 });
 stage.addEventListener('dragstart',e=>e.preventDefault());
 stage.addEventListener('pointercancel',()=>{start=null});
 stage.addEventListener('pointerup',e=>{
  if(!start||start.id!==e.pointerId)return;
  const dx=e.clientX-start.x,dy=e.clientY-start.y;
  start=null;
  if(Math.abs(dx)>10||Math.abs(dy)>10)blockClickUntil=performance.now()+450;
  if(Math.abs(dx)>=42&&Math.abs(dx)>1.4*Math.abs(dy))chooseSlide(current+(dx<0?1:-1));
 });
 stage.addEventListener('click',e=>{
  if(e.detail&&performance.now()<blockClickUntil){e.preventDefault();e.stopImmediatePropagation()}
 },true);
 // Warm only the two remaining photos once the storefront itself has loaded.
 function warm(){
  if(currentPage()!=='home'||navigator.connection?.saveData)return;
  for(const tab of tabs)if(tab.dataset.scene!==stage.dataset.heroDetail){
   const image=new Image();
   image.fetchPriority='low';
   image.src=yadProductImage(tab.dataset.scene,20).src;
  }
 }
 if(document.readyState==='complete')warm();else window.addEventListener('load',warm,{once:true});
})();
(() => {
 const input=document.getElementById('homeSearchInput');
 const list=document.getElementById('homeResults');
 const finder=input.closest('.home-finder');
 let items=[],active=-1;
 function dismiss(){
  active=-1;
  list.hidden=true;
  input.setAttribute('aria-expanded','false');
  input.removeAttribute('aria-activedescendant');
 }
 function select(index){
  const f=items[index];
  if(!f)return;
  dismiss();
  input.blur();
  navigate('fragrance/'+f.id);
 }
 function suggest(){
  dismiss();
  const q=foldScent(input.value);
  if(q.length<2)return;
  const terms=q.split(/\s+/);
  const score=f=>Number(foldScent(f.name).startsWith(q))*2+Number(foldScent(f.name).includes(q));
  items=fragrances.filter(f=>scentMatches(f,terms)).sort((a,b)=>score(b)-score(a)).slice(0,4);
  if(!items.length)return;
  list.replaceChildren();
  items.forEach((f,i)=>{
   const row=document.createElement('div');
   row.id='homeSuggestion'+i;
   row.setAttribute('role','option');
   row.setAttribute('aria-selected','false');
   const name=document.createElement('strong'),notes=document.createElement('small');
   name.textContent=f.name;
   notes.textContent=f.notes;
   row.append(name,notes);
   row.addEventListener('click',()=>select(i));
   list.append(row);
  });
  list.hidden=false;
  input.setAttribute('aria-expanded','true');
 }
 input.addEventListener('input',suggest);
 input.addEventListener('focus',()=>{
  if(matchMedia('(max-width:760px)').matches)finder.scrollIntoView({block:'start',behavior:'instant'});
  suggest();
 });
 input.addEventListener('keydown',e=>{
  if(list.hidden||e.isComposing)return;
  if(e.key==='Escape'){e.preventDefault();dismiss();return}
  if(e.key==='Enter'&&active!==-1){e.preventDefault();select(active);return}
  if(e.key!=='ArrowDown'&&e.key!=='ArrowUp')return;
  e.preventDefault();
  active=e.key==='ArrowDown'?(active+1)%items.length:active<=0?items.length-1:active-1;
  Array.from(list.children).forEach((el,i)=>el.setAttribute('aria-selected',String(i===active)));
  input.setAttribute('aria-activedescendant',list.children[active].id);
  list.children[active].scrollIntoView({block:'nearest'});
 });
 list.addEventListener('mousedown',e=>e.preventDefault());
 document.addEventListener('pointerdown',e=>{if(!finder.contains(e.target))dismiss()});
 document.addEventListener('focusin',e=>{if(!finder.contains(e.target))dismiss()});
 input.form.addEventListener('submit',dismiss);

 window.addEventListener('popstate',dismiss);
})();
(() => {
 const panel=document.createElement('dialog');
 panel.id='scent-guide';
 panel.setAttribute('aria-labelledby','guide-title');
 document.body.append(panel);
 const groups=[
  {men:'Мужские',women:'Женские',unisex:'Унисекс',all:'Любые'},
  {fresh:'Свежие',woody:'Древесные',floral:'Цветочные',intense:'Насыщенные',all:'Любые'},
 ];
 const questions=['Какие ароматы ищете?','Что вам ближе?','Какая нота нравится?','Ваша подборка'];
 const hints={fresh:'Воздух и прохлада',woody:'Сухое тепло дерева',floral:'Лепестки и зелень',intense:'Глубокие, выразительные композиции'};
 const notes=f=>f.notes.toLowerCase().split('·').map(n=>n.trim()).filter(Boolean);
 let answers=[];
 function candidates(){
  const [a,b]=answers;
  return fragrances.filter(f=>a==='all'||a===f.audience||f.audience==='unisex')
    .sort((x,y)=>Number(y.family===b)-Number(x.family===b));
 }
 function choices(step){
  if(step<2)return Object.entries(groups[step]);
  const pool=candidates(),family=pool.filter(f=>f.family===answers[1]);
  const counts=new Map();
  for(const f of family.length?family:pool)for(const n of notes(f))counts.set(n,1+(counts.get(n)||0));
  return [...counts.keys()].sort((a,b)=>counts.get(b)-counts.get(a)).slice(0,6)
    .map(n=>[n,n[0].toUpperCase()+n.slice(1)]).concat([['all','Без предпочтений']]);
 }
 function results(){
  const [,b,n]=answers;
  const score=f=>Number(notes(f).includes(n))*10+Number(f.family===b)*5+Number(f.audience===answers[0]);
  return candidates().sort((x,y)=>score(y)-score(x)).slice(0,3);
 }
 // Interpret a short request locally. Every matched preference is shown back to the reader.
 function interpret(text){
  const rules=[
   [/^муж|^него$/, 'Мужские',f=>f.audience==='men'],
   [/^жен|^нее$/, 'Женские',f=>f.audience==='women'],
   [/^унисекс/,'Унисекс',f=>f.audience==='unisex'],
   [/^свеж|^легк|^лет[аоу]|^жар|^прохлад/,'Свежие',f=>f.family==='fresh'],
   [/^насыщ|^интенсив|^вечер|^зим|^тепл/,'Насыщенные',f=>f.family==='intense'],
   [/^дерев|^древес/,'Древесные',f=>f.family==='woody'],
   [/^цветоч|^цветы/,'Цветочные',f=>f.family==='floral'],
   [/^цитрус|^морск|^водн|^прян|^фрукт|^слад|^сахар/,'',null]
  ];
  const roots=['ванил','бергамот','кедр','перец','перц','мускус','табак','табач','кож','роза','розы','розу','розов','амбр','грейпфрут','жасмин','пачули','цитрон','имбир','чаи','чая','нероли','лимон','лаванд','вишн','сандал','уд','мед','кардамон','пион','мандарин','шафран','ветивер'];
  const tokens=foldScent(text).split(' ');
  const preferences=new Map();
  let negative=false;
  for(const word of tokens){
   if(['без','не','кроме','исключить'].includes(word)){negative=true;continue}
   if(['но','хочу','с','нравится','люблю'].includes(word)){
    if(!['люблю','нравится','хочу'].includes(word))negative=false;
    continue;
   }
   if(word.startsWith('неслад'))negative=true;
   const rule=rules.find(([re])=>re.test(word.replace(/^неслад/,'слад')));
   let label=rule?.[1],test=rule?.[2];
   if(rule&&!test){
    const facet=facets.find(([k])=>k===(/^цитрус/.test(word)?'Цитрусы':/^морск|^водн/.test(word)?'Море':/^прян/.test(word)?'Пряности':/^фрукт/.test(word)?'Фрукты':'Сладость'));
    label=facet[0];test=f=>f.notes.split(' · ').some(n=>facet[1].test(foldScent(n)));
   }else if(!rule){
    const stem=roots.find(root=>root==='уд'?/^уд(а|ом)?$/.test(word):word.startsWith(root));
    if(!stem)continue;
    const base=stem.startsWith('роз')?'роз':stem.startsWith('таб')?'таба':stem==='чая'?'чаи':stem==='перц'?'перец':stem;
    label=word;
    test=f=>foldScent(f.notes).split(' ').some(n=>base==='уд'?n===base:n.startsWith(base));
   }
   preferences.set(label,{label,test,negative});
   if(!['и','или'].includes(tokens[tokens.indexOf(word)+1]))negative=false;
  }
  const filters=Array.from(preferences.values());
  const pool=filters.length?fragrances.filter(f=>filters.every(p=>p.test(f)!==p.negative)).slice(0,3):[];
  return {pool,filters};
 }
 function personalGuide(){
  panel.innerHTML=`<header><span>YAD　/　ПОДБОР</span><button aria-label="Закрыть" data-close>×</button></header>
   <h2 id="guide-title">Какой аромат ищете?</h2>
   <form id="perfumerForm"><input type="search" aria-label="Пожелания к аромату" maxlength="160" placeholder="Свежий мужской без ванили" required><button>Найти</button></form>
   <div class="brief-examples"><button>Цитрусы и чай</button><button>Древесный без табака</button><button>Цветочный с мускусом</button></div>
   <p role="status" id="briefSummary">Подбор по нотам, семейству и категории из каталога. Можно исключить ноту словом «без».</p>
   <div class="guide-list"></div><footer><button data-back>← К трём вопросам</button></footer>`;
  panel.querySelector('[data-close]').onclick=()=>panel.close();
  panel.querySelector('[data-back]').onclick=()=>{answers=[];draw()};
  const form=panel.querySelector('form'),input=form.querySelector('input'),list=panel.querySelector('.guide-list');
  form.onsubmit=e=>{
   e.preventDefault();input.blur();
   const {pool,filters}=interpret(input.value);
   list.replaceChildren();panel.querySelector('.mini-guide')?.remove();
   const summary=filters.map(p=>(p.negative?'исключаем · ':'')+p.label).join(' / ');
   panel.querySelector('#briefSummary').textContent=!filters.length?'Уточните ноту, семейство или категорию. Например, «свежий с бергамотом».':
    'Учтено по каталогу — '+summary+(pool.length?'':'. Совпадений нет. Попробуйте убрать одно условие.');
   for(const f of pool){
    const entry=document.createElement('button');
    entry.innerHTML='<span>'+safe(f.name)+'<small>'+safe(groups[1][f.family]+' · '+groups[0][f.audience])+'<br>'+safe(f.notes)+'</small></span>';
    entry.onclick=()=>{panel.close();navigate('fragrance/'+f.id)};
    list.append(entry);
   }
   if(pool.length===3&&window.YadSelection){
    const trio=document.createElement('button');
    trio.className='mini-guide';trio.textContent='Попробовать 3 × 6 мл · '+rub(discoveryPrice);
    trio.onclick=()=>{panel.close();window.YadSelection.open(pool.map(f=>f.id))};
    list.after(trio);
   }
   panel.scrollTop=0;
  };
  panel.querySelectorAll('.brief-examples button').forEach(button=>button.onclick=()=>{
   input.value=button.textContent;form.requestSubmit();
  });
  input.focus({preventScroll:true});
  panel.scrollTop=0;
 }
 function draw(){
  const step=answers.length;
  panel.innerHTML='<header><span>YAD　/　'+(step<3?'ШАГ '+(step+1)+' ИЗ 3':'КОЛЛЕКЦИЯ')+'</span><button aria-label="Закрыть" data-close>×</button></header>'+
   '<h2 tabindex="-1" id="guide-title">'+questions[step]+'</h2><div class="guide-list"></div>'+
   (step?'<footer><button data-back>← Назад</button><button data-reset>Начать заново</button></footer>':'<p>Три вопроса помогут выбрать три аромата из коллекции.</p>');
  const list=panel.querySelector('.guide-list');
  function row(title,subtitle,action,item){
   const el=document.createElement('button');
   if(item){
    const pic=new Image();
    pic.src=yadProductImage(item.id,20).src;
    pic.alt='';
    pic.onerror=()=>pic.remove();
    el.append(pic);
   }
   const label=document.createElement('span');
   label.textContent=title;
   if(subtitle){
    const sub=document.createElement('small');
    sub.textContent=subtitle;
    label.append(sub);
   }
   el.append(label);
   el.onclick=action;
   list.append(el);
  }
  if(step===0){
   const ask=document.createElement('button');
   ask.type='button';ask.className='brief-start';ask.textContent='Описать своими словами →';
   ask.onclick=personalGuide;list.before(ask);
  }
  if(step<3)for(const [id,title] of choices(step)){
   row(title,step===1?hints[id]:'',()=>{answers.push(id);draw()});
  }else{
   for(const f of results()){
    const n=answers[2];
    const reason=notes(f).includes(n)?'Есть нота «'+n+'»':groups[1][f.family];
    row(f.name,reason+' · '+groups[0][f.audience]+'\n'+f.notes,()=>{
     panel.close();
     navigate('fragrance/'+f.id);
    },f);
   }
   const info=document.createElement('p');
   info.textContent='От 500 ₽ за 6 мл. Чтобы сравнить ещё раз, откройте «Подбор».';
   list.after(info);
   if(window.YadSelection){
    const tryAll=document.createElement('button');
    tryAll.type='button';
    tryAll.className='mini-guide';
    tryAll.textContent='Попробовать 3 × 6 мл · 990 ₽';
    tryAll.onclick=()=>{panel.close();window.YadSelection.open(results().map(f=>f.id))};
    info.after(tryAll);
   }
  }
  panel.querySelector('[data-close]').onclick=()=>panel.close();
  if(step){
   panel.querySelector('[data-back]').onclick=()=>{answers.pop();draw()};
   panel.querySelector('[data-reset]').onclick=()=>{answers=[];draw()};
  }
  panel.querySelector('h2').focus({preventScroll:true});
  panel.scrollTop=0;
 }
 for(const button of document.querySelectorAll('[data-match]'))button.onclick=()=>{
  panel.showModal();
  draw();
 };
 window.addEventListener('popstate',()=>panel.close());
})();
