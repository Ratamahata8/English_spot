import { useState } from 'react';
import { Link } from 'react-router-dom';
import './teacher-topics.css';
type Word = {en:string;ipa:string;ru:string};
const raw = `
choose|/tʃuːz/|выбирать
correct|/kəˈrekt/|правильный
option|/ˈɒpʃən/|вариант
affirmative|/əˈfɜːmətɪv/|утвердительный
sentence|/ˈsentəns/|предложение
negative|/ˈneɡətɪv/|отрицательный
question|/ˈkwestʃən/|вопрос
form|/fɔːm/|форма
write|/raɪt/|писать
or|/ɔː/|или
do|/duː/|делать; вспомогательный глагол
does|/dʌz/|делает; вспомогательный глагол
don't|/dəʊnt/|не (do not)
doesn't|/ˈdʌzənt/|не (does not)
I|/aɪ/|я
you|/juː/|ты; вы
he|/hiː/|он
she|/ʃiː/|она
it|/ɪt/|оно; он; она (о предмете)
we|/wiː/|мы
they|/ðeɪ/|они
the|/ðə/|определённый артикль
a|/ə/|неопределённый артикль
to|/tuː/|к; частица перед глаголом
on|/ɒn/|на; в (о днях)
in|/ɪn/|в
with|/wɪð/|с
all|/ɔːl/|все; весь
every|/ˈevri/|каждый
usually|/ˈjuːʒuəli/|обычно
often|/ˈɒfən/|часто
Saturday|/ˈsætədeɪ/|суббота
Sunday|/ˈsʌndeɪ/|воскресенье
Sundays|/ˈsʌndeɪz/|по воскресеньям
day|/deɪ/|день
evening|/ˈiːvnɪŋ/|вечер
Tom|/tɒm/|Том
Mary|/ˈmeəri/|Мэри
Bill|/bɪl/|Билл
Kate|/keɪt/|Кейт
Sue|/suː/|Сью
his|/hɪz/|его
her|/hɜː/|её
mother|/ˈmʌðə/|мама; мать
brother|/ˈbrʌðə/|брат
brothers|/ˈbrʌðəz/|братья
girl|/ɡɜːl/|девочка
girls|/ɡɜːlz/|девочки
boy|/bɔɪ/|мальчик
boys|/bɔɪz/|мальчики
tidy|/ˈtaɪdi/|убирать; приводить в порядок
tidies|/ˈtaɪdiz/|убирает
room|/ruːm/|комната
listen|/ˈlɪsən/|слушать
listens|/ˈlɪsənz/|слушает
music|/ˈmjuːzɪk/|музыка
watch|/wɒtʃ/|смотреть
watches|/ˈwɒtʃɪz/|смотрит
TV|/ˌtiː ˈviː/|телевизор
play|/pleɪ/|играть
plays|/pleɪz/|играет
doll|/dɒl/|кукла
dolls|/dɒlz/|куклы
swim|/swɪm/|плавать
swims|/swɪmz/|плавает
pool|/puːl/|бассейн
tennis|/ˈtenɪs/|теннис
go|/ɡəʊ/|ходить; идти
park|/pɑːk/|парк
like|/laɪk/|любить; нравиться
fish|/fɪʃ/|рыба
eat|/iːt/|есть; кушать
wear|/weə/|носить (одежду)
long|/lɒŋ/|длинный
dress|/dres/|платье
dresses|/ˈdresɪz/|платья
get|/ɡet/|получать; становиться
up|/ʌp/|вверх
early|/ˈɜːli/|рано
drink|/drɪŋk/|пить
milk|/mɪlk/|молоко
help|/help/|помогать
rock|/rɒk/|рок (музыка)
know|/nəʊ/|знать
computer|/kəmˈpjuːtə/|компьютер
game|/ɡeɪm/|игра
games|/ɡeɪmz/|игры
zoo|/zuː/|зоопарк
draw|/drɔː/|рисовать
animal|/ˈænɪməl/|животное
animals|/ˈænɪməlz/|животные
plant|/plɑːnt/|сажать; растение
flower|/ˈflaʊə/|цветок
flowers|/ˈflaʊəz/|цветы
my|/maɪ/|мой; моя
your|/jɔː/|твой; ваш
our|/aʊə/|наш
their|/ðeə/|их
father|/ˈfɑːðə/|папа; отец
sister|/ˈsɪstə/|сестра
teacher|/ˈtiːtʃə/|учитель
friend|/frend/|друг
friends|/frendz/|друзья
dog|/dɒɡ/|собака
cat|/kæt/|кошка
cats|/kæts/|кошки
bird|/bɜːd/|птица
birds|/bɜːdz/|птицы
book|/bʊk/|книга
books|/bʊks/|книги
read|/riːd/|читать
reads|/riːdz/|читает
walk|/wɔːk/|гулять
walks|/wɔːks/|гуляет
run|/rʌn/|бегать
runs|/rʌnz/|бегает
cook|/kʊk/|готовить
cooks|/kʊks/|готовит
make|/meɪk/|делать; мастерить
makes|/meɪks/|делает
study|/ˈstʌdi/|учиться
studies|/ˈstʌdiz/|учится
wash|/wɒʃ/|мыть
washes|/ˈwɒʃɪz/|моет
brush|/brʌʃ/|чистить щёткой
brushes|/ˈbrʌʃɪz/|чистит щёткой
carry|/ˈkæri/|нести
carries|/ˈkæriz/|несёт
fly|/flaɪ/|летать
flies|/flaɪz/|летает
fix|/fɪks/|чинить
fixes|/ˈfɪksɪz/|чинит
box|/bɒks/|коробка
boxes|/ˈbɒksɪz/|коробки
breakfast|/ˈbrekfəst/|завтрак
lunch|/lʌntʃ/|обед
dinner|/ˈdɪnə/|ужин
morning|/ˈmɔːnɪŋ/|утро
afternoon|/ˌɑːftəˈnuːn/|день (после полудня)
Monday|/ˈmʌndeɪ/|понедельник
Tuesday|/ˈtjuːzdeɪ/|вторник
Wednesday|/ˈwenzdeɪ/|среда
Thursday|/ˈθɜːzdeɪ/|четверг
Friday|/ˈfraɪdeɪ/|пятница
school|/skuːl/|школа
home|/həʊm/|дом
homework|/ˈhəʊmwɜːk/|домашняя работа
garden|/ˈɡɑːdən/|сад
kitchen|/ˈkɪtʃɪn/|кухня
library|/ˈlaɪbrəri/|библиотека
football|/ˈfʊtbɔːl/|футбол
basketball|/ˈbɑːskɪtbɔːl/|баскетбол
chess|/tʃes/|шахматы
bike|/baɪk/|велосипед
bikes|/baɪks/|велосипеды
bus|/bʌs/|автобус
buses|/ˈbʌsɪz/|автобусы
car|/kɑː/|машина
cars|/kɑːz/|машины
apple|/ˈæpəl/|яблоко
apples|/ˈæpəlz/|яблоки
banana|/bəˈnɑːnə/|банан
bananas|/bəˈnɑːnəz/|бананы
water|/ˈwɔːtə/|вода
tea|/tiː/|чай
juice|/dʒuːs/|сок
sandwich|/ˈsænwɪdʒ/|бутерброд
sandwiches|/ˈsænwɪdʒɪz/|бутерброды
picture|/ˈpɪktʃə/|картинка
pictures|/ˈpɪktʃəz/|картинки
song|/sɒŋ/|песня
songs|/sɒŋz/|песни
story|/ˈstɔːri/|история; рассказ
stories|/ˈstɔːriz/|истории; рассказы
clean|/kliːn/|убирать; чистый
cleans|/kliːnz/|убирает
feed|/fiːd/|кормить
feeds|/fiːdz/|кормит
visit|/ˈvɪzɪt/|навещать; посещать
visits|/ˈvɪzɪts/|навещает
sleep|/sliːp/|спать
sleeps|/sliːps/|спит
live|/lɪv/|жить
lives|/lɪvz/|живёт
work|/wɜːk/|работать
works|/wɜːks/|работает
start|/stɑːt/|начинать
starts|/stɑːts/|начинает
finish|/ˈfɪnɪʃ/|заканчивать
finishes|/ˈfɪnɪʃɪz/|заканчивает
after|/ˈɑːftə/|после
before|/bɪˈfɔː/|до
at|/æt/|в; у
and|/ænd/|и
but|/bʌt/|но
not|/nɒt/|не
when|/wen/|когда
where|/weə/|где; куда
why|/waɪ/|почему
what|/wɒt/|что; какой
how|/haʊ/|как
sometimes|/ˈsʌmtaɪmz/|иногда
never|/ˈnevə/|никогда
always|/ˈɔːlweɪz/|всегда
`;
const extraWords = \`uncle|/ˈʌŋkəl/|дядя
aunt|/ɑːnt/|тётя
over|/ˈəʊvə/|над
seven|/ˈsevən/|семь
nine|/naɪn/|девять
teeth|/tiːθ/|зубы
children|/ˈtʃɪldrən/|дети
baby|/ˈbeɪbi/|малыш
grandparents|/ˈɡrænpeərənts/|бабушка и дедушка
outside|/ˌaʊtˈsaɪd/|на улице; снаружи
ride|/raɪd/|ездить верхом; кататься
near|/nɪə/|рядом с
this|/ðɪs/|этот; эта; это
today|/təˈdeɪ/|сегодня
have|/hæv/|иметь
winter|/ˈwɪntə/|зима
night|/naɪt/|ночь
fast|/fɑːst/|быстро
coffee|/ˈkɒfi/|кофе
english|/ˈɪŋɡlɪʃ/|английский язык
lesson|/ˈlesən/|урок
monday|/ˈmʌndeɪ/|понедельник
friday|/ˈfraɪdeɪ/|пятница
sunday|/ˈsʌndeɪ/|воскресенье
mum|/mʌm/|мама
dad|/dæd/|папа
doesn't|/ˈdʌzənt/|не (does not)
\`;
export const presentSimpleWords:Word[]=(raw.trim()+'\\n'+extraWords.trim()).split('\n').map(line=>{const [en,ipa,ru]=line.split('|');return {en,ipa,ru};});
const dictionary=new Map(presentSimpleWords.map(w=>[w.en.toLowerCase(),w]));
export type PresentTask={kind:'positive'|'negative'|'question';before:string;after:string;answer:string;options:string[];translation:string;explanation:string};
const data: Array<[PresentTask['kind'],string,string,string,string,string]> = [
 ['positive','My uncle ',' breakfast at seven.','cooks','Мой дядя готовит завтрак в семь.','Uncle = he: к cook добавляем -s.'],
 ['positive','The birds ',' over the garden.','fly','Птицы летают над садом.','Birds = they: основная форма fly.'],
 ['positive','My sister ',' stories at night.','reads','Моя сестра читает рассказы вечером.','Sister = she: read + s.'],
 ['positive','We ',' our bikes on Fridays.','wash','Мы моем велосипеды по пятницам.','We: глагол без -s.'],
 ['positive','Dad ',' the car on Sundays.','washes','Папа моет машину по воскресеньям.','Dad = he; wash заканчивается на -sh, поэтому -es.'],
 ['positive','I ',' chess after school.','play','Я играю в шахматы после школы.','I: глагол без -s.'],
 ['positive','My friend ',' English every day.','studies','Мой друг учит английский каждый день.','Friend = he/she; study: согласная + y → -ies.'],
 ['positive','The cats ',' in the kitchen.','sleep','Кошки спят на кухне.','Cats = they: sleep без окончания.'],
 ['positive','Our teacher ',' the lesson at nine.','starts','Наш учитель начинает урок в девять.','Teacher = he/she: start + s.'],
 ['positive','You ',' apples for lunch.','eat','Ты ешь яблоки на обед.','You: eat без -s.'],
 ['positive','The boy ',' his teeth every morning.','brushes','Мальчик чистит зубы каждое утро.','Boy = he: brush + es.'],
 ['positive','My friends ',' to the library.','go','Мои друзья ходят в библиотеку.','Friends = they: go.'],
 ['positive','The dog ',' fast.','runs','Собака быстро бегает.','Dog = it: run + s.'],
 ['positive','The girls ',' pictures at home.','draw','Девочки рисуют картинки дома.','Girls = they: draw.'],
 ['positive','My aunt ',' the garden.','likes','Моей тёте нравится сад.','Aunt = she: like + s.'],
 ['positive','We ',' our grandparents.','visit','Мы навещаем бабушку и дедушку.','We: visit без -s.'],
 ['positive','The baby ',' milk.','drinks','Малыш пьёт молоко.','Baby = he/she: drink + s.'],
 ['positive','My brother ',' a sandwich.','makes','Мой брат делает бутерброд.','Brother = he: make + s.'],
 ['positive','The children ',' football.','play','Дети играют в футбол.','Children = they: play.'],
 ['positive','Mum ',' the kitchen.','cleans','Мама убирает кухню.','Mum = she: clean + s.'],
 ['negative','My brother ',' eat bananas.','doesn\'t','Мой брат не ест бананы.','Brother = he: doesn\'t + eat.'],
 ['negative','We ',' watch TV in the morning.','don\'t','Мы не смотрим телевизор утром.','We: don\'t + watch.'],
 ['negative','The dog ',' like tea.','doesn\'t','Собака не любит чай.','Dog = it: doesn\'t + like.'],
 ['negative','I ',' play basketball.','don\'t','Я не играю в баскетбол.','I: don\'t + play.'],
 ['negative','My sister ',' go to school on Sundays.','doesn\'t','Моя сестра не ходит в школу по воскресеньям.','She: doesn\'t + go.'],
 ['negative','The boys ',' drink coffee.','don\'t','Мальчики не пьют кофе.','Boys = they: don\'t + drink.'],
 ['negative','You ',' read books at night.','don\'t','Ты не читаешь книги ночью.','You: don\'t + read.'],
 ['negative','Dad ',' cook lunch on Mondays.','doesn\'t','Папа не готовит обед по понедельникам.','Dad = he: doesn\'t + cook.'],
 ['negative','The cats ',' sleep outside.','don\'t','Кошки не спят на улице.','Cats = they: don\'t + sleep.'],
 ['negative','My teacher ',' ride a bike.','doesn\'t','Мой учитель не ездит на велосипеде.','Teacher = he/she: doesn\'t + ride.'],
 ['negative','Our friends ',' live near the park.','don\'t','Наши друзья не живут возле парка.','Friends = they: don\'t + live.'],
 ['negative','This bird ',' fly at night.','doesn\'t','Эта птица не летает ночью.','Bird = it: doesn\'t + fly.'],
 ['question',' ',' your father work at school?','Does','Твой папа работает в школе?','Father = he: Does + father + work.'],
 ['question',' ',' the girls play chess?','Do','Девочки играют в шахматы?','Girls = they: Do.'],
 ['question',' ',' your sister read stories?','Does','Твоя сестра читает рассказы?','Sister = she: Does + read.'],
 ['question',' ',' you like apples?','Do','Ты любишь яблоки?','You: Do.'],
 ['question',' ',' the dog sleep in the kitchen?','Does','Собака спит на кухне?','Dog = it: Does + sleep.'],
 ['question',' ',' we have English today?','Do','У нас сегодня английский?','We: Do.'],
 ['question',' ',' your friends visit the zoo?','Do','Твои друзья посещают зоопарк?','Friends = they: Do.'],
 ['question',' ',' Mum make breakfast?','Does','Мама готовит завтрак?','Mum = she: Does + make.'],
 ['question',' ',' the children drink juice?','Do','Дети пьют сок?','Children = they: Do.'],
 ['question',' ',' your brother ride a bus?','Does','Твой брат ездит на автобусе?','Brother = he: Does + ride.'],
 ['question',' ',' the birds fly in winter?','Do','Птицы летают зимой?','Birds = they: Do.'],
 ['question',' ',' Kate\'s cat like fish?','Does','Кошка Кейт любит рыбу?','Cat = it: Does + like.'],
];
const choices:Record<PresentTask['kind'],string[]>={positive:[],negative:["don't","doesn't"],question:['Do','Does']};
export const presentSimpleTasks:PresentTask[]=data.map(([kind,before,after,answer,translation,explanation])=>({kind,before,after,answer,translation,explanation,options:kind==='positive'?[answer,answer.endsWith('s')?answer.replace(/(ies|es|s)$/,(m)=>m==='ies'?'y':''):answer.endsWith('y')?answer.slice(0,-1)+'ies':answer.endsWith('sh')?answer+'es':answer+'s']:choices[kind]}));
function Sound({text}:{text:string}){const [error,setError]=useState('');return <button className="button teacher-sound" type="button" onClick={()=>{setError('');if(!('speechSynthesis' in window)){setError('Голос недоступен');return;}window.speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(text);u.lang='en-GB';u.rate=.8;u.onerror=()=>setError('Ошибка звука');window.speechSynthesis.speak(u);}} title={error||'Прослушать'}>♫ {error||'Слушать'}</button>}
function Vocabulary(){const [search,setSearch]=useState('');const [only,setOnly]=useState<'all'|'source'|'practice'>('all');const source=new Set(('choose correct option affirmative sentence negative question form write or do does don\'t doesn\'t I you he she it we they the a to on in with all every usually often Saturday Sunday Sundays day evening Tom Mary Bill Kate Sue his her mother brother brothers girl girls boy boys tidy tidies room listen listens music watch watches TV play plays doll dolls swim swims pool tennis go park like fish eat wear long dress dresses get up early drink milk help rock know computer game games zoo draw animal animals plant flower flowers').toLowerCase().split(' '));const practice=new Set(presentSimpleTasks.flatMap(t=>(t.before+' '+t.answer+' '+t.after).toLowerCase().match(/[a-z]+(?:'[a-z]+)?/g)||[]));const visible=presentSimpleWords.filter(w=>(only==='all'||(only==='source'?source:practice).has(w.en.toLowerCase()))&& (w.en+' '+w.ru).toLowerCase().includes(search.toLowerCase()));return <section className="panel padding"><h2>Словарь Present Simple · {visible.length} слов и форм</h2><p>Все слова с листа учителя и новые слова для тренировки. Нажми ♫, чтобы услышать произношение.</p><div className="teacher-actions"><input className="teacher-search" placeholder="Найти слово или перевод" aria-label="Поиск слова" value={search} onChange={e=>setSearch(e.target.value)}/><select aria-label="Источник слова" value={only} onChange={e=>setOnly(e.target.value as typeof only)}><option value="all">Все слова</option><option value="source">С листа учителя</option><option value="practice">Из тренировки</option></select></div><div className="teacher-vocab">{visible.map(w=><div className="teacher-word" key={w.en}><strong>{w.en}</strong><span className="ipa">{w.ipa}</span><span>{w.ru}</span><Sound text={w.en}/></div>)}</div></section>}
function Training(){const key='english-spot-teacher-present-simple-v1';const [index,setIndex]=useState(()=>{try{return Math.min(presentSimpleTasks.length,Math.max(0,Number(localStorage.getItem(key)||0)));}catch{return 0;}});const [selected,setSelected]=useState('');const [checked,setChecked]=useState(false);const [hint,setHint]=useState(0);const [score,setScore]=useState(0);const task=presentSimpleTasks[index];const advance=()=>{const n=index+1;setIndex(n);setSelected('');setChecked(false);setHint(0);try{localStorage.setItem(key,String(n));}catch{}};if(!task)return <section className="panel padding"><h2>Тренировка завершена!</h2><p>Все {presentSimpleTasks.length} заданий пройдены. Можно начать заново.</p><button className="button primary" onClick={()=>{setIndex(0);setScore(0);try{localStorage.removeItem(key);}catch{}}}>Повторить тренировку</button></section>;return <section className="panel padding teacher-practice"><h2>{task.kind==='positive'?'1. Утвердительные предложения':task.kind==='negative'?'2. Отрицательные предложения':'3. Вопросительные предложения'}</h2><div className="teacher-progress"><strong>Задание {index+1} / {presentSimpleTasks.length}</strong><span>Верно в этой сессии: {score}</span></div><progress value={index} max={presentSimpleTasks.length}/><p>Выбери правильный вариант и проверь ответ.</p><div className="teacher-sentence">{task.before}<span className="teacher-blank">{checked?task.answer:selected||'_____'}</span>{task.after}<Sound text={task.before+task.answer+task.after}/></div><div className="teacher-choices">{task.options.map(option=><button key={option} className={'button '+(selected===option?'selected':'')} disabled={checked} onClick={()=>setSelected(option)}>{option}</button>)}</div><div className="teacher-actions"><button className="button" onClick={()=>setHint(Math.min(3,hint+1))}>? Подсказка</button>{!checked?<button className="button primary" disabled={!selected} onClick={()=>{setChecked(true);if(selected===task.answer)setScore(s=>s+1);}}>Проверить</button>:<button className="button primary" onClick={advance}>Следующее →</button>}</div>{hint>0&&<div className="teacher-hint">{hint===1?'Определи подлежащее: один человек (he/she/it) или I/you/we/they?':hint===2?(task.kind==='positive'?'В утверждении с he/she/it добавляется -s, -es или -ies.':'С he/she/it используй does/doesn\'t; с I/you/we/they — do/don\'t.'):'Проверь правило: '+task.explanation}<div><Sound text={task.answer}/>{dictionary.get(task.answer.toLowerCase())?.ipa}</div></div>}{checked&&<div className={'teacher-feedback '+(selected===task.answer?'correct':'')} role="status"><strong>{selected===task.answer?'Верно!':'Правильный ответ: '+task.answer}</strong><p>{task.explanation} Перевод: {task.translation}</p><Sound text={task.before+task.answer+task.after}/></div>}</section>}
export function TeacherPresentSimple(){const [tab,setTab]=useState<'study'|'practice'|'words'>('study');return <div className="teacher"><div className="lesson-top"><Link to="/teacher">← Темы от учителя</Link><strong>Present Simple</strong></div><div className="page-heading"><div><span className="eyebrow">3 класс · тема учителя</span><h1>Present Simple</h1><p>Простое настоящее время: привычки, повторяющиеся действия и факты.</p></div></div><div className="teacher-tabs" role="tablist"><button role="tab" aria-selected={tab==='study'} className={'button '+(tab==='study'?'primary':'')} onClick={()=>setTab('study')}>Изучение</button><button role="tab" aria-selected={tab==='practice'} className={'button '+(tab==='practice'?'primary':'')} onClick={()=>setTab('practice')}>Практика · {presentSimpleTasks.length}</button><button role="tab" aria-selected={tab==='words'} className={'button '+(tab==='words'?'primary':'')} onClick={()=>setTab('words')}>Словарь · {presentSimpleWords.length}</button></div>{tab==='words'?<Vocabulary/>:tab==='practice'?<Training/>:<><section className="panel padding teacher-intro"><h2>Когда используется Present Simple?</h2><p>Когда рассказываем, что происходит <strong>обычно, часто, каждый день</strong>, или говорим об общеизвестном факте. Слова-подсказки: <strong>every day</strong> (каждый день), <strong>usually</strong> (обычно), <strong>often</strong> (часто), <strong>always</strong> (всегда), <strong>sometimes</strong> (иногда).</p><p><strong>I read books every day.</strong> — Я читаю книги каждый день. <Sound text="I read books every day."/></p><p><strong>Birds fly.</strong> — Птицы летают. <Sound text="Birds fly."/></p></section><section className="panel padding teacher-intro"><h2>1. Утверждение: что кто-то делает</h2><p><strong>I / you / we / they + глагол</strong> без окончания. Например: We play chess. — Мы играем в шахматы. <Sound text="We play chess."/></p><p><strong>He / she / it + глагол с -s / -es / -ies.</strong> Например: She plays chess. — Она играет в шахматы. <Sound text="She plays chess."/></p><p><strong>-s:</strong> read → reads, play → plays. <strong>-es:</strong> wash → washes, watch → watches, go → goes, fix → fixes. <strong>-ies:</strong> study → studies, carry → carries (согласная + y). Если перед y гласная: play → plays.</p><p>Важно: после <strong>does / doesn't</strong> окончание у смыслового глагола исчезает: <strong>Does she play?</strong>, а не <strong>Does she plays?</strong></p></section><section className="panel padding teacher-intro"><h2>2. Отрицание: что кто-то НЕ делает</h2><p><strong>I / you / we / they + don't + глагол.</strong> Например: They don't swim. — Они не плавают. <Sound text="They don't swim."/></p><p><strong>He / she / it + doesn't + глагол.</strong> Например: He doesn't swim. — Он не плавает. <Sound text="He doesn't swim."/></p><p><strong>don't = do not</strong>; <strong>doesn't = does not</strong>. После обоих слов используем начальную форму глагола без -s.</p></section><section className="panel padding teacher-intro"><h2>3. Вопрос: делает ли кто-то что-нибудь?</h2><p><strong>Do + I / you / we / they + глагол?</strong> Например: Do you like music? — Ты любишь музыку? <Sound text="Do you like music?"/></p><p><strong>Does + he / she / it + глагол?</strong> Например: Does she like music? — Она любит музыку? <Sound text="Does she like music?"/></p><p>Короткий ответ: <strong>Yes, I do. / No, I don't.</strong> Или <strong>Yes, she does. / No, she doesn't.</strong></p><p>Порядок слов в вопросе: <strong>Do/Does → кто? → действие → остальное?</strong></p></section><section className="panel padding teacher-intro"><h2>Запомни: три формы рядом</h2><p><strong>She reads books.</strong> — Она читает книги. <Sound text="She reads books."/></p><p><strong>She doesn't read books.</strong> — Она не читает книги. <Sound text="She doesn't read books."/></p><p><strong>Does she read books?</strong> — Она читает книги? <Sound text="Does she read books?"/></p><p>В утвердительном предложении окончание <strong>-s</strong> стоит на глаголе <strong>reads</strong>. В отрицании и вопросе оно как будто переходит в <strong>does</strong>, поэтому остаётся <strong>read</strong>.</p><p>Глагол <strong>to be (am/is/are)</strong> образует отрицания и вопросы по другим правилам: <strong>She is happy. Is she happy?</strong> — не нужно добавлять do/does.</p></section><div className="teacher-actions"><button className="button primary" onClick={()=>setTab('practice')}>Начать тренировку →</button><button className="button" onClick={()=>setTab('words')}>Открыть словарь</button></div></>}</div>}
