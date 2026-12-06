{
const KEY='todo-uk-v1';
const sample=[
  {t:'Купити молоко і хліб',d:true},
  {t:'Подзвонити мамі',d:false},
  {t:'Дочитати розділ книжки',d:false},
  {t:'Пробіжка 5 км',d:true},
  {t:'Підготувати презентацію на понеділок',d:false}
];
let items=[],filter='all',undoBuf=null,tTimer,SERVER=false;
const $=s=>document.querySelector(s);
const list=$('#list'),arc=$('#arc');
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const newId=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7);
const d=new Date();
const ds=d.toLocaleDateString('uk-UA',{weekday:'long',day:'numeric',month:'long'});
$('#date').textContent=ds.charAt(0).toUpperCase()+ds.slice(1);
const tick='<svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
const cross='<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg>';

/* ---------- CRUD-шар: сервер (/api/todos) або localStorage ---------- */
async function req(method,url,body){
  const r=await fetch(url,{method,headers:body?{'Content-Type':'application/json'}:{},body:body?JSON.stringify(body):undefined});
  if(!r.ok){let m='Помилка '+r.status;try{m=(await r.json()).error||m}catch(e){}throw new Error(m)}
  return r.status===204?null:r.json();
}
const saveLocal=()=>{try{localStorage.setItem(KEY,JSON.stringify(items))}catch(e){}};
const api={
  list:()=>req('GET','/api/todos'),                                  // Read
  create:it=>req('POST','/api/todos',it),                            // Create
  update:(id,patch)=>req('PUT','/api/todos/'+encodeURIComponent(id),patch), // Update
  remove:id=>req('DELETE','/api/todos/'+encodeURIComponent(id)),     // Delete
  clearDone:()=>req('DELETE','/api/todos?done=1'),
  replace:all=>req('PUT','/api/todos',all)
};
// Зміна вже показана на екрані; тут вона зберігається. Якщо сервер не відповів — відкат.
async function sync(fn,rollback){
  if(!SERVER){saveLocal();return}
  try{await fn()}
  catch(e){
    if(rollback){items=rollback;render()}
    toast('Не вдалося зберегти: '+e.message,false);
  }
}
async function load(){
  try{
    const data=await api.list();
    if(!Array.isArray(data))throw 0;
    SERVER=true;items=data;
    $('#mode').textContent='Дані зберігаються на сервері (todos.json).';
  }catch(e){
    SERVER=false;
    try{items=JSON.parse(localStorage.getItem(KEY))}catch(e){}
    if(!Array.isArray(items))items=sample.map(x=>({id:newId(),...x}));
    items.forEach(i=>{i.id=String(i.id)});
    $('#mode').textContent='Сервер не знайдено — список зберігається в цьому браузері.';
  }
  render();
}

/* ---------- відображення ---------- */
function render(){
  const shown=items.filter(i=>filter==='all'||(filter==='done'?i.d:!i.d));
  if(!shown.length){
    const msg=filter==='done'?['Ще нічого не виконано','Час щось відмітити.']:filter==='act'?['Усе зроблено!','Можна відпочити.']:['Список порожній','Додай першу справу вгорі.'];
    list.innerHTML=`<li class="empty" style="display:block"><b>${msg[0]}</b>${msg[1]}</li>`;
  }else{
    list.innerHTML=shown.map(i=>`<li data-id="${esc(i.id)}" class="${i.d?'done':''}"><button class="ck" aria-label="${i.d?'Позначити як невиконане':'Позначити як виконане'}" aria-pressed="${i.d}">${tick}</button><span class="tx">${esc(i.t)}</span><button class="x" aria-label="Видалити">${cross}</button></li>`).join('');
  }
  const n=items.length,k=items.filter(i=>i.d).length,p=n?Math.round(k/n*100):0;
  $('#pct').textContent=p+'%';
  $('#cnt').textContent=k+' з '+n;
  arc.style.strokeDashoffset=314.16*(1-p/100);
  $('#clear').style.visibility=k?'visible':'hidden';
}
function setFilter(f){
  filter=f;
  document.querySelectorAll('.chip').forEach(c=>c.setAttribute('aria-pressed',c.dataset.f===f));
  render();
}
function toast(msg,canUndo=true){
  $('#tmsg').textContent=msg;
  $('#undo').style.display=canUndo?'':'none';
  $('#toast').classList.add('on');
  clearTimeout(tTimer);
  tTimer=setTimeout(()=>{$('#toast').classList.remove('on');undoBuf=null},5000);
}

/* ---------- події ---------- */
// CREATE
$('#form').addEventListener('submit',e=>{
  e.preventDefault();
  const v=$('#new').value.trim();
  if(!v)return;
  const prev=items.slice();
  const it={id:newId(),t:v,d:false};
  items.unshift(it);
  $('#new').value='';
  if(filter==='done')setFilter('all');else render();
  sync(()=>api.create(it),prev);
});
document.querySelectorAll('.chip').forEach(c=>c.addEventListener('click',()=>setFilter(c.dataset.f)));
// UNDO (відновлює список, яким він був до видалення)
$('#undo').addEventListener('click',()=>{
  $('#toast').classList.remove('on');
  if(!undoBuf)return;
  const back=undoBuf;undoBuf=null;
  items=back;render();
  sync(()=>api.replace(back));
});
// DELETE виконаних
$('#clear').addEventListener('click',()=>{
  const k=items.filter(i=>i.d).length;
  if(!k)return;
  const prev=items.slice();
  undoBuf=prev;
  items=items.filter(i=>!i.d);
  render();
  toast('Прибрано виконаних: '+k);
  sync(()=>api.clearDone(),prev);
});
list.addEventListener('click',e=>{
  const li=e.target.closest('li[data-id]');
  if(!li)return;
  const it=items.find(i=>i.id===li.dataset.id);
  if(!it)return;
  const prev=items.map(i=>({...i}));
  // UPDATE: виконано / не виконано
  if(e.target.closest('.ck')){it.d=!it.d;render();sync(()=>api.update(it.id,{d:it.d}),prev)}
  // DELETE
  else if(e.target.closest('.x')){undoBuf=prev;items=items.filter(i=>i!==it);render();toast('Справу видалено');sync(()=>api.remove(it.id),prev)}
});
// UPDATE: редагування тексту
list.addEventListener('dblclick',e=>{
  const tx=e.target.closest('.tx');
  if(!tx||tx.querySelector('input'))return;
  const li=tx.closest('li');
  const it=items.find(i=>i.id===li.dataset.id);
  if(!it)return;
  const inp=document.createElement('input');
  inp.value=it.t;inp.maxLength=140;inp.setAttribute('aria-label','Редагувати справу');
  tx.textContent='';tx.appendChild(inp);inp.focus();inp.select();
  let done=false;
  const fin=ok=>{
    if(done)return;done=true;
    const v=inp.value.trim();
    if(ok&&v&&v!==it.t){const prev=items.map(i=>({...i}));it.t=v;render();sync(()=>api.update(it.id,{t:v}),prev)}
    else render();
  };
  inp.addEventListener('keydown',k=>{if(k.key==='Enter')fin(true);if(k.key==='Escape')fin(false)});
  inp.addEventListener('blur',()=>fin(true));
});
load();
}
