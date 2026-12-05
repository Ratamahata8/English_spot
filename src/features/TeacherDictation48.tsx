import { useState } from 'react';
import { Link } from 'react-router-dom';
import { lexicon } from '../lessons';
import { allWorkbookWords } from '../workbook';
import { presentSimpleWords } from './TeacherPresentSimple';
import { pronouns } from './TeacherTopics';
import { hasAudio, playAudio, stopAudio } from '../services/audio';
import './teacher-topics.css';

type Entry = { en: string; ipa: string; ru: string };
const page = [
  ['meat','miːt','мясо'],['potato','pəˈteɪtəʊ','картофелина; картофель'],
  ['biscuits','ˈbɪskɪts','печенье'],['milk','mɪlk','молоко'],['cake','keɪk','торт; пирог'],
  ['orange juice','ˈɒrɪndʒ dʒuːs','апельсиновый сок'],['pasta','ˈpæstə','макароны'],
  ['carrots','ˈkærəts','морковь; морковки'],['sausages','ˈsɒsɪdʒɪz','сосиски; колбаски'],
  ['rice','raɪs','рис'],['popcorn','ˈpɒpkɔːn','попкорн'],['potatoes','pəˈteɪtəʊz','картофель; картофелины'],
  ['lemonade','ˌleməˈneɪd','лимонад'],['lunch','lʌntʃ','обед'],['box','bɒks','коробка'],
  ['lunch box','ˈlʌntʃ bɒks','контейнер для обеда'],['menu','ˈmenjuː','меню'],
  ['orange','ˈɒrɪndʒ','апельсин; апельсиновый'],['juice','dʒuːs','сок'],
  ['in','ɪn','в'],['my','maɪ','мой; моя'],['can','kæn','мочь; можно'],['I','aɪ','я'],
  ['have','hæv','иметь'],['some','sʌm','немного; несколько'],['and','ænd','и'],
  ['please','pliːz','пожалуйста'],['here','hɪə','здесь; вот'],['you','juː','ты; вы'],
  ['are','ɑː','форма глагола to be'],['thank','θæŋk','благодарить'],
  ['any','ˈeni','сколько-нибудь; в отрицании — нисколько'],["she's",'ʃiːz','она имеет (перед got); она есть'],
  ['got','ɡɒt','часть конструкции have got — иметь'],['they','ðeɪ','они'],
  ["haven't",'ˈhævənt','не имею; не имеем; не имеют'],["he's",'hiːz','он имеет (перед got); он есть'],
  ['we','wiː','мы'],["they've",'ðeɪv','они имеют (перед got)'],["I've",'aɪv','я имею (перед got)'],
  ['but','bʌt','но'],['chit-chat','ˈtʃɪt tʃæt','небольшая беседа'],
  ['here you are','hɪə juː ɑː','вот, пожалуйста'],['thank you','θæŋk juː','спасибо'],
  ['have got','hæv ɡɒt','иметь; у кого-то есть'],['has got','hæz ɡɒt','иметь; у него или неё есть'],
] as const;
const normal=(s:string)=>s.trim().replace(/[’‘]/g,"'").replace(/\s+/g,' ').toLowerCase();
const existing=new Map<string,Entry>();
for(const w of lexicon) existing.set(normal(w.en),{en:w.en,ipa:w.ipa,ru:w.ru});
for(const w of allWorkbookWords) if(!existing.has(normal(w.form))) existing.set(normal(w.form),{en:w.form,ipa:w.ipa.startsWith('/')?w.ipa:'/'+w.ipa+'/',ru:w.meanings[0]?.ru||''});
for(const w of presentSimpleWords) if(!existing.has(normal(w.en))) existing.set(normal(w.en),w);
for(const p of pronouns) {
 if(!existing.has(normal(p.subject))) existing.set(normal(p.subject),{en:p.subject,ipa:p.ipa,ru:p.meaning});
 if(!existing.has(normal(p.possessive))) existing.set(normal(p.possessive),{en:p.possessive,ipa:p.possessiveIpa,ru:p.possessiveMeaning});
}
export const dictation48NewWords:Entry[]=page.filter(([en])=>!existing.has(normal(en))).map(([en,ipa,ru])=>({en,ipa:'/'+ipa+'/',ru}));
export const dictation48Words:Entry[]=page.map(([en,ipa,ru])=>({en,ipa:existing.get(normal(en))?.ipa||'/'+ipa+'/',ru}));
const food=dictation48Words.slice(0,13);
function Sound({word}:{word:string}){
 const [error,setError]=useState('');
 async function listen(){
  setError('');
  try{
   if('speechSynthesis' in window)window.speechSynthesis.cancel();
   if(hasAudio(word)){await playAudio(word);return;}
   if(!('speechSynthesis' in window))throw Error('Нет доступного голоса');
   stopAudio();
   const u=new SpeechSynthesisUtterance(word);u.lang='en-GB';u.rate=.8;
   const voice=window.speechSynthesis.getVoices().find(v=>v.lang.toLowerCase()==='en-gb');
   if(voice)u.voice=voice;
   u.onerror=()=>setError('Не удалось воспроизвести звук');
   window.speechSynthesis.speak(u);
  }catch{setError('Не удалось воспроизвести звук');}
 }
 return <span><button type="button" className="button teacher-sound" onClick={()=>void listen()}>♫ Слушать</button>{error&&<small role="alert">{error}</small>}</span>;
}
export function Dictation48Dictionary({newOnly=false}:{newOnly?:boolean}){
 const [search,setSearch]=useState('');
 const items=(newOnly?dictation48NewWords:dictation48Words).filter(w=>normal(w.en+' '+w.ru).includes(normal(search)));
 return <section className="panel padding"><h2>{newOnly?'Новые слова · страница 48':'Слова страницы 48'}</h2><p>{newOnly?'Только слова, которых ещё нет в других словарях сайта.':'Все слова для подготовки, включая уже знакомые.'}</p><label className="search"><input aria-label="Поиск слова" value={search} onChange={e=>setSearch(e.target.value)} placeholder="Найти слово"/></label><div className="teacher-vocab">{items.map(w=><article className="teacher-word" key={w.en}><strong>{w.en}</strong><span className="ipa">{w.ipa}</span><span>{w.ru}</span><Sound word={w.en}/></article>)}</div>{!items.length&&<p>Новых слов по этому запросу нет.</p>}</section>;
}
type Mode='study'|'translate'|'write'|'listen'|'review';
function Drill({mode,items}:{mode:Exclude<Mode,'study'>;items:Entry[]}){
 const [index,setIndex]=useState(0),[answer,setAnswer]=useState(''),[hint,setHint]=useState(0),[result,setResult]=useState<boolean|null>(null),[wrong,setWrong]=useState<string[]>([]);
 const word=items[index]; const [finished,setFinished]=useState(false);
 const options=word?[word,...food.filter(w=>w.en!==word.en).slice(index%7,index%7+3)].sort((a,b)=>a.en.localeCompare(b.en)):[];
 function check(){if(!word||!answer.trim())return;const ok=normal(answer)===normal(word.en);setResult(ok);if(!ok)setWrong(old=>[...new Set([...old,word.en])]);}
 function next(){if(index+1>=items.length){setFinished(true);return;}setIndex(i=>i+1);setAnswer('');setHint(0);setResult(null);}
 if(finished||!word)return <section className="panel padding"><h2>Тренировка завершена</h2><p>Без ошибок: {items.length-wrong.length} из {items.length}. Слова для повторения: {wrong.join(', ')||'нет'}.</p><button className="button primary" onClick={()=>{setIndex(0);setAnswer('');setHint(0);setResult(null);setWrong([]);setFinished(false);}}>Повторить</button></section>;
 return <section className="panel padding teacher-practice"><h2>{mode==='translate'?'Выбери перевод':mode==='listen'?'Послушай и напиши':mode==='review'?'Контрольный диктант':'Напиши по-английски'}</h2><p>Слово {index+1} из {items.length}</p><progress value={index} max={items.length}/><div className="teacher-context">{mode==='translate'?word.en:mode==='listen'||mode==='review'?'Прослушай слово и напиши его по-английски.':word.ru}</div>{mode!=='write'&&<Sound word={word.en}/>}
 {mode==='translate'?<div className="teacher-choices">{options.map(w=><button type="button" key={w.en} disabled={result===true} className={'button '+(answer===w.en?'selected':'')} onClick={()=>{setAnswer(w.en);setResult(null);}}>{w.ru}</button>)}</div>:<form onSubmit={e=>{e.preventDefault();if(result!==true)check();}}><input className="teacher-search" aria-label="Напиши слово по-английски" autoComplete="off" autoCapitalize="none" spellCheck={false} value={answer} disabled={result===true} onChange={e=>{setAnswer(e.target.value);setResult(null);}}/><button className="button primary" disabled={!answer.trim()||result===true}>Проверить</button></form>}
 <div className="teacher-actions">{mode!=='review'&&<button className="button" onClick={()=>setHint(h=>Math.min(3,h+1))}>Подсказка</button>}{mode==='translate'&&result!==true&&<button className="button primary" disabled={!answer} onClick={check}>Проверить</button>}{result===true&&<button className="button primary" onClick={next}>Дальше →</button>}{result===false&&mode==='review'&&<button className="button" onClick={next}>Следующее слово →</button>}</div>
 {hint>0&&<div className="teacher-hint"><p>{word.ru} · {word.ipa}</p><Sound word={word.en}/>{hint>=2&&<p>Первая буква: {word.en[0]}. Букв и пробелов: {word.en.length}.</p>}{hint===3&&<p>Запомни написание: <strong>{word.en}</strong></p>}</div>}
 {result!==null&&<div role="status" className={'teacher-feedback '+(result?'correct':'')}><strong>{result?'Верно!':mode==='review'?'Есть ошибка.':'Попробуй ещё раз.'}</strong>{result&&<p>{word.en} — {word.ru} · {word.ipa}</p>}</div>}</section>;
}
export function TeacherDictation48(){
 const [mode,setMode]=useState<Mode>('study');
 const [all,setAll]=useState(false);
 const tabs:[Mode,string][]=[['study','Изучение'],['translate','Перевод'],['write','Правописание'],['listen','На слух'],['review','Контрольный диктант']];
 return <div className="teacher"><div className="lesson-top"><Link to="/teacher">← Темы от учителя</Link><Link to="/dictionary?source=teacher48">Новые слова в словаре →</Link></div><div className="page-heading"><div><span className="eyebrow">Spotlight 3 · модуль 3 · урок 6a · стр. 48</span><h1>Словарный диктант 48</h1><p>In my lunch box! Сначала послушай слова, затем потренируй перевод и написание.</p></div></div><div className="teacher-tabs">{tabs.map(([id,label])=><button key={id} className={'button '+(mode===id?'primary':'')} onClick={()=>setMode(id)}>{label}</button>)}</div><label className="setting"><input type="checkbox" checked={all} onChange={e=>setAll(e.target.checked)}/>Тренировать все слова страницы, а не только 13 слов о еде</label>{mode==='study'?<Dictation48Dictionary/>:<Drill key={mode+String(all)} mode={mode} items={all?dictation48Words:food}/>}</div>;
}
