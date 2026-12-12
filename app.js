'use strict';
const STORAGE_KEY = 'hanCoQuizStateCuoiHK4X_v1';
const ORDER_KEY = 'hanCoQuizOrderCuoiHK4X_v1';
const QUESTION_ORDER_KEY = 'hanCoQuizQuestionOrderCuoiHK4X_v1';
const LETTERS = ['A', 'B', 'C', 'D'];
const quiz = document.getElementById('quiz');
const search = document.getElementById('search');
const filter = document.getElementById('filter');
const state = loadJson(STORAGE_KEY, {});
let optionOrders = loadJson(ORDER_KEY, {});
let questionOrder = loadJson(QUESTION_ORDER_KEY, QUESTIONS.map(q => q.id));
const byId = new Map(QUESTIONS.map(q => [q.id,q]));
const escapeHtml = s => String(s ?? '').replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
function loadJson(key, fallback) {
  try { return JSON.parse(localStorage.getItem(key) ?? 'null') ?? fallback; }
  catch { return fallback; }
}
function store(key, value) { try { localStorage.setItem(key,JSON.stringify(value)); } catch {} }
function shuffle(items) {
  const copy = [...items];
  for(let i=copy.length-1;i>0;i--) {const j=Math.floor(Math.random()*(i+1));[copy[i],copy[j]]=[copy[j],copy[i]];}
  return copy;
}
function orderedOptions(q) {
  const order=optionOrders[q.id];
  const indexes=Array.isArray(order)&&order.length===q.options.length&&new Set(order).size===q.options.length ? order : q.options.map((_,i)=>i);
  return indexes.map((originalIndex,i)=>({originalIndex,letter:LETTERS[i],text:q.options[originalIndex]}));
}
function getOrderedQuestions(){
  const known = new Set(questionOrder);
  return [...questionOrder.filter(id=>byId.has(id)).map(id=>byId.get(id)),...QUESTIONS.filter(q=>!known.has(q.id))];
}
function visibleQuestions(){
  const keyword=search.value.trim().toLocaleLowerCase('vi');
  return getOrderedQuestions().filter(q=>{
    const choice=state[q.id];const answered=Number.isInteger(choice) && choice>=0 && choice<q.options.length;
    if(filter.value==='unanswered'&&answered)return false;
    if(filter.value==='correct'&&(!answered||choice!==q.answer))return false;
    if(filter.value==='wrong'&&(!answered||choice===q.answer))return false;
    return !keyword||[q.id,q.han,q.hanViet,q.word,q.meaning,q.explanation,...q.options].join(' ').toLocaleLowerCase('vi').includes(keyword);
  });
}
function markedHan(q){
  // Chỉ tô đậm chữ Hán được hỏi; không hiển thị ký hiệu từ loại từ PDF.
  const han=q.han||'';
  const word=q.word||'';
  const pos=word?han.indexOf(word):-1;
  if(pos<0)return escapeHtml(han);
  return escapeHtml(han.slice(0,pos))+'<mark>'+escapeHtml(word)+'</mark>'+escapeHtml(han.slice(pos+word.length));
}
function render(){
  const list=visibleQuestions();
  quiz.innerHTML=list.map(q=>{
    const selected=Number.isInteger(state[q.id])?state[q.id]:null;
    const answered=selected!==null;
    const correct=selected===q.answer;
    const options=orderedOptions(q);
    const answerLetter=options.find(x=>x.originalIndex===q.answer)?.letter||'';
    return `<article class="card" data-id="${escapeHtml(q.id)}">
      <div class="q-head"><div class="q-title"><span class="q-num">Câu ${escapeHtml(q.id)}.</span> <span class="han">${markedHan(q)}</span> <span class="question-tail">Trong câu này, <b>${escapeHtml(q.word||'từ được ghi chú')}</b> là:${q.meaning?` <span class="word-meaning">${escapeHtml(q.meaning)}</span>`:''}</span>${q.hanViet?`<div class="han-viet" aria-label="Phiên âm Hán Việt">${escapeHtml(q.hanViet)}</div>`:""}</div><span class="source">Trang ${escapeHtml(q.page||'—')}</span></div>
      <div class="options">${options.map(o=>`<label class="option ${answered&&o.originalIndex===selected?(correct?'correct':'wrong'):''}" data-index="${o.originalIndex}">
      <input type="radio" name="q${escapeHtml(q.id)}" value="${o.originalIndex}" ${selected===o.originalIndex?'checked':''}>
      <span><strong>${o.letter}/</strong> ${escapeHtml(o.text)}</span></label>`).join('')}</div>
      <div class="feedback ${answered?'show '+(correct?'right':'wrong'):''}" aria-live="polite" ${answered?'':'hidden'}>${answered?(correct?`<strong>Chính xác!</strong> <span class="explanation">${escapeHtml(q.explanation)}</span>`:'<strong>Chưa đúng.</strong>'):''}</div>
      </article>`;
  }).join('');
  document.getElementById('empty').hidden=list.length>0;
  document.getElementById('viewCount').textContent=`Đang hiển thị ${list.length}/${QUESTIONS.length} câu hỏi`;
  updateStats();
}
function updateStats(){
  const answered=QUESTIONS.filter(q=>Number.isInteger(state[q.id])&&state[q.id]>=0&&state[q.id]<4);
  const right=answered.filter(q=>state[q.id]===q.answer).length;
  document.getElementById('done').textContent=answered.length;
  document.getElementById('correct').textContent=right;
  document.getElementById('wrong').textContent=answered.length-right;
  document.getElementById('total').textContent=QUESTIONS.length;
  document.getElementById('progressBar').style.width=`${answered.length/QUESTIONS.length*100}%`;
  document.getElementById('progress').setAttribute('aria-valuenow',String(answered.length));
}
quiz.addEventListener('change',event=>{
  if(!event.target.matches('input[type="radio"]'))return;
  const id=event.target.closest('[data-id]')?.dataset.id;
  if(!byId.has(id))return;
  state[id]=Number(event.target.value);store(STORAGE_KEY,state);
  // Keep user's current viewport anchored to the clicked card.
  const scroll=window.scrollY;render();window.scrollTo({top:scroll,behavior:'instant'});
});
search.addEventListener('input',render);
filter.addEventListener('change',render);
document.getElementById('shuffleAnswers').addEventListener('click',()=>{
  optionOrders=Object.fromEntries(QUESTIONS.map(q=>[q.id,shuffle(q.options.map((_,i)=>i))]));
  store(ORDER_KEY,optionOrders);render();
});
document.getElementById('shuffleQuestions').addEventListener('click',()=>{
  questionOrder=shuffle(getOrderedQuestions().map(q=>q.id));store(QUESTION_ORDER_KEY,questionOrder);render();
});
document.getElementById('reset').addEventListener('click',()=>{
  if(!confirm('Xóa toàn bộ câu trả lời và đưa thứ tự câu hỏi, đáp án về ban đầu?'))return;
  for (const key of [STORAGE_KEY,ORDER_KEY,QUESTION_ORDER_KEY])localStorage.removeItem(key);
  for (const id of Object.keys(state))delete state[id];
  optionOrders={};questionOrder=QUESTIONS.map(q=>q.id);search.value='';filter.value='all';render();
});
render();
