(() => {
 const stage=document.querySelector('[data-hero-detail]');
 const scenes=document.querySelectorAll('[data-scene]');
 const tones={imagination:'#252e25',tygar:'#303c42',kirke:'#502e34'};
 for(const button of scenes) button.onclick=()=>{
  const id=button.dataset.scene;
  const item=fragrances.find(f=>f.id===id);
  for(const tab of scenes) tab.setAttribute('aria-pressed',String(tab===button));
  stage.dataset.heroDetail=id;
  stage.href='/fragrance/'+id;
  stage.setAttribute('aria-label','Посмотреть аромат '+item.name);
  const image=stage.querySelector('img');
  image.alt='YAD '+item.name+', 20 мл';
  image.src=yadProductImage(id,20).src;
  stage.querySelector('.editorial-stage-bottom span').textContent=item.notes.toLowerCase();
  stage.closest('section').querySelector('.editorial-hero-copy').style.backgroundColor=tones[id];
 };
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
