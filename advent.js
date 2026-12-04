/* ---------- адвент Томека: листівка-кімната на головному, листи, ялинка ---------- */
/* Дати (за годинником телефону): адвент видно з 30 листопада 22:00; лист N відкривається N грудня о 5:00;
   пропущені можна відкрити пізніше, наперед — ні. ADV_TEST = true відкриває всі готові листи одразу (для тестування).
   Логіку дат (з 1 грудня, не наперед, з 5:00 за годинником телефону) додамо окремим комітом. */
/* листи: p1 Kotyk, p2 Oksik, p3 Lin4ik – по одному масиву абзаців на день */
const ADV_L = {
"p3": [
[
"Привіт, мамо! 🎄",
"Короче, Санта взяв мене на випробувальний. Перше завдання – рознести вам адвент-календарі 🎁 Де я їх узяв – не питай, то наші з ним діла 🤫",
"Твій ніс найакуратніше, бо він самий красівий, я провірив. Але ж тяжко було, а санчата, сама знаєш, розвалені. Тож календарик чекає тебе у витверезнику – там холодненько, шоколадка не розтане. Я все продумав 😼",
"Хай твій грудень буде такий же гарний, як ти ✨ А як захочеш мені подякувати – ти знаєш, шо таке літерка «В» 😉"
],
[
"Привіт, мамо!",
"Мені досі кажуть, шо санчата розвалив я, бо я, бачте, важкий 😾 Мамо, ну який я важкий? Я булочка! 🥐 А хтось іще й сміється в кулачок. Не кажу, шо то ти, але кулачок дуже знайомий 👀",
"Я ж там був і все бачив, коти в темряві бачать. Але котові на слово ніхто не вірить, тож відкриваю справу і збираю докази 🔍",
"А тобі скажу без всяких доказів: ти так багато й так класно працюєш, а хвалять тебе рідко. Тож похвалю я – ти в мене молодчинка. Чесно-чесно 💐"
],
[
"Привіт, мамо!",
"Сьогодні оглядав місце події 🔍 На вигляд санчата цілі, но оця закручена штука спереду погнулась, і тепер вони стоять криво. Сталося то о п'ятій ранку, коли я мав спокійненько спати в коробці на шафі – ти ж сама мене туди заганяєш пультом управління 🧹😹",
"Я знаю, хто тримався за ту штуку, но поки мовчу 🤐",
"А в тебе сьогодні свято! Вдягни шось гарне – хоча на тобі все гарне – і будь там самою красівою. Тобто як завжди 💃✨"
],
[
"Привіт, мамо!",
"Сьогодні допитував Oksik 🕵️ Каже, нічо не чула, бо «уши позатикала». А сама тоді так голосно питала «Томек, а шо ти тут робиш?», шо чув увесь дім 🙉",
"Завтра твоя черга. Не бійся, я буду м'якенький – як ти, коли я вже свою норму отримав, а все одно приходжу й мовчки дивлюсь тобі в очі 🥺",
"Сьогодні знов свято, і якщо замість залу будуть танці – то теж кардіо. Я дозволяю 💃"
],
[
"Привіт, мамо!",
"Сьогодні допитував тебе 🕵️ Шо відомо: о п'ятій ранку ти вийшла, двері відчинились, і я опинився на свободі. А потім ти чомусь тихенько стояла на кухні в темряві й світла не вмикала. Мамо, ну чого? 🤨",
"Ти нічо не пояснила, тіки реготала. А я кіт, я таке чую. То був не простий сміх, а сміх людини, яка шось знає 👀",
"Тож я написав Миколаю. Попросив так: якшо я правий, хай санчата до ранку стануть рівненько. Завтра побачимо 🎅",
"Гарно відпочинь у гостях 🥂 Ти стільки працюєш, і не всі це помічають. А я помічаю, я ж детектив 😼"
],
[
"Привіт, мамо!",
"Справу закрито! 🎉 Kotyk дістала з архіву докази, в неї вони завжди є 📸 Тепер усе ясно. Ти відчинила двері, Oksik ловила мене в темряві, наткнулась на твою засідку, злякалась і вхопилась за санчата. Тож кіт не важкий. Кіт легенький, як круасанчик 🥐",
"А Миколай мені повірив! Уночі він полагодив санчата, і тепер вони стоять рівненько. Ще й залишив під ялинкою подарунки 🎁 Твій самий красівий, я провірив.",
"Перше завдання Санти виконане ✅ А друге він уже прислав, завтра розкажу.",
"Вибачень від тих, хто санчата розвалив, я все одно чекаю. Але не сьогодні: відпочивай у гостях, мамо 💛"
]
],
"p2": [
[
"Привіт, Oksik! 🎄",
"Короче, новина: Санта взяв мене на випробувальний. Перше завдання – рознести вам адвент-календарі 🎁 Звідки вони – не питай, комерційна таємниця 🤫",
"Тягнув чесно, но важкувато було, а санчата… ну ти в курсі 🙃 Тож твій календар чекає у витверезнику – там холодно, шоколад тебе дочекається.",
"Поки ніс, подумав: календар відкриють і скажуть «о, шоколадка», а шо його хтось через увесь дім пер – ніхто й не помітить. З людьми таке саме буває. А я твою дорогу бачу. Кожну сходинку 💛"
],
[
"Привіт, Oksik!",
"Мені досі кажуть, шо санчата розвалив я, бо я, мовляв, важкий. Я не важкий, я солідний 😼 Чуєш різницю?",
"Обідно, бо я там був і все бачив – коти ж у темряві бачать. Но котові на слово не вірять, тож відкриваю справу, як у нормальному трилері: дошка, фотки підозрюваних, червоні нитки 🧶🔍",
"І мені потрібна консультантка. Ти ж стільки трилерів і фентезі передивилась, шо повороти сюжету бачиш наперед 😏 Так, ти теж у списку підозрюваних, но розумними людьми не розкидаються. А ти розумниця, навіть коли сама в цьому сумніваєшся 🤍"
],
[
"Привіт, Oksik!",
"Сьогодні оглядав місце події 🔍 На вигляд санчата цілі, но закручена штука спереду погнута, і тепер вони стоять криво. Хтось за неї дуже міцно тримався. О п'ятій ранку, між іншим 👀",
"Я знаю хто, но мовчу – в нормальному трилері розгадку лишають на кінець 🤐",
"А поки слідство триває, я вже думаю про екранізацію 🎬 Кастинг закрили ще до початку: головна героїня – ти. Продюсери просили проби, але я показав їм твоє фото з архіву Kotyk, і питань більше не було 😼"
],
[
"Привіт, Oksik!",
"Сьогодні допитував тебе 🕵️ Так, консультантка теж мусить дати свідчення, такі правила 😼 Кажеш, нічо не чула, бо «уши позатикала». Но я ж пам'ятаю, як ти на весь дім питала: «Томек, а шо ти тут робиш?» 🙉 Свідчення записав, підозру не знято.",
"Хоча, чесно, того ранку тіки ти пробувала все виправити: ловила мене, несла, вертала додому. Ти й з людьми так – тихенько робиш, шоб усім було добре. Дякую тобі за це 🤍"
],
[
"Привіт, Oksik!",
"Сьогодні допитував маму 🕵️ Вона нічо не пояснила, тіки реготала. Підозріло. А ще підозріліше, шо того ранку вона тихенько стояла на кухні в темряві й світла не вмикала. Чого? 🔍",
"Доказів у мене повно, а санчата досі криві. Тож я написав Миколаю: якшо я правий, хай до ранку стануть рівно. Чесний суд, як у кіно 🎅",
"А сьогодні беру тебе під охорону. Ти останнім часом стільки вчишся, шо тобі треба нормально висипатись. Спи спокійно, я на чергуванні й нікого не випущу. Навіть себе 😼🌙"
],
[
"Привіт, Oksik!",
"Справу закрито! 🎉 Архів Kotyk видав докази, в неї вони завжди є 📸 Тепер усе ясно. Ти в берушах несла мене в темряві, вляпалась у мамину засідку, злякалась і вхопилась за санчата. Кіт не важкий, просто було темно 😼 Консультантко, ти ж усе знала з самого початку, правда? І мовчала, як справжня героїня трилера 😏",
"А Миколай мені повірив. Уночі він полагодив санчата й залишив під ялинкою подарунки 🎁 Твій я не відкривав. Майже. Перше завдання Санти виконане ✅ Друге вже чекає, завтра розкажу.",
"За шість днів слідства вручаю тобі орден «За мужність о п'ятій ранку» 🎖️ Це за те, шо навіть після засідки ти не відпустила кота. Нагороди в цьому домі даю тіки я, так шо цінуй 😼",
"А якшо серйозно, ти заслуговуєш на більше нагород, ніж тобі дають. І тут я завжди за тебе 🤍"
]
],
"p1": [
[
"Привіт, Kotyk! 🎄",
"Короче, Санта взяв мене на випробувальний. Перше завдання – рознести вам адвент-календарі 🎁 Звідки вони – не питай. Хоча ти, мабуть, і так уже все знаєш, ти завжди все знаєш 😏",
"Тягнув чесно, но санчата, сама бачила, розвалені. Тож твій календар чекає у витверезнику – там холодно, шоколад не розтане. Сфоткай його, поки ціленький, для архіву 📸",
"І ще одне. Я кіт, але не дурний: я знаю, хто насправді придумав цей адвент і всі ці листи. Дякую тобі. Без тебе в цьому домі було б тихо, нудно й без жодних доказів 💛"
],
[
"Привіт, Kotyk!",
"Мені досі кажуть, шо санчата розвалив я, бо я, бачте, важкий 😾 А ти ж того ранку не спала, ти все чула. Свідок №3, ти моя остання надія.",
"В тебе ж на все є фотки, скріни й відео. Я знаю, шо десь там є і правда про санчата 🔍📸",
"Якшо допоможеш – я тобі віддячу. Не буду кричати, коли ти працюєш. Ну… хоча б годинку. Ну… хоча б півгодинки 🙊"
],
[
"Привіт, Kotyk!",
"Сьогодні оглядав місце події 🔍 На вигляд санчата цілі, но оця закручена штука спереду (ти казала, шо вона якось зветься, но я кіт, мені можна) погнулась, і тепер вони стоять криво. Ти ж їх, мабуть, сфоткала і до, і після. Я тебе знаю 😼",
"Знаєш, ти в нас та, хто все пам'ятає і все зберігає: смішне, дурне, тепле. Без тебе в нашої сім'ї не було б ні історій, ні доказів. А з тобою – є 💛"
],
[
"Привіт, Kotyk!",
"Сьогодні допитував Oksik. Каже, нічо не чула, бо «уши позатикала». Но ти ж чула, як вона на весь дім питала «Томек, а шо ти тут робиш?» Ти тоді все чула 🙉",
"І ще. Ти сьогодні знов працювала, а я знов кричав. То я не відволікав, то я нагадував про перерву 😼 Встань, потягнись, плечі вниз, спинка рівно, водички попий. Я слідкую 👀"
],
[
"Привіт, Kotyk!",
"Сьогодні допитував маму. Вона нічо не пояснила, тіки реготала 😂 Свідок №3, ти ж того ранку не спала і все чула. Я бачу по очах: ти знаєш, хто винен. Завтра відкриваємо архів 📂😼",
"А ще я написав Миколаю. Якшо я правий, хай до ранку санчата стануть рівно. Подивимось, чи він вірить котам 🎅",
"І ще. Ти в нас єдина, хто зі мною в метлю інколи бігає. Тіки ти. Я це ціную. Можна частіше? Ну будь ласочка 🦋🥺"
],
[
"Привіт, Kotyk!",
"Справу закрито! 🎉 І закрито завдяки тобі. Архів Kotyk видав усе: хто відчинив двері, хто стояв у засідці і хто вхопився за санчата. Кіт офіційно не важкий. Ти врятувала мою репутацію 🏆📸",
"А Миколай повірив! Уночі він полагодив санчата й залишив під ялинкою подарунки 🎁 Твій я не нюхав. Майже. Перше завдання Санти виконане ✅ Друге вже чекає, завтра розкажу.",
"Дякую, шо ти зберігаєш усі наші історії. І шо ти в мене є 💛"
]
]
};
const ADV_TEST = false;
const ADV_Y = 2026;
const ADV_START = new Date(ADV_Y, 10, 30, 22, 0);       /* 30 листопада, 22:00 */
const ADV_END = new Date(ADV_Y + 1, 0, 1, 0, 0);        /* до Нового року */
const advUnlock = k => new Date(ADV_Y, 11, k, 5, 0);      /* лист k — k грудня о 5:00 */
const ADV_TITLES = ['Пробне завдання', 'Справа відкрита', 'Місце події', 'Допит свідка №1', 'Допит свідка №2', 'Справу закрито'];
const ADV_SIGN = {p1: 'Твій Томек 🐾', p2: 'Твій Томек 🐾', p3: 'Твій пиріжечок Томек 🐾'};
/* точки на гілках у пікселях оригіналу 1200×896 і порядок іграшок */
const ADV_SPOT = [[215,205],[245,262],[182,268],[150,330],[222,320],[290,335],[120,402],[192,392],[262,405],[330,410],[95,470],[160,465],[232,478],[300,468],[365,482],[70,548],[138,540],[208,556],[280,546],[350,552],[405,566],[115,612],[330,618],[230,600]];
const ADV_SPR = ['o0','o1','o2','o10','o25','o6','o14','o12','o4','o5','o11','o16','o3','o7','o9','o13','o8','o17','o18','o0','o1','o2','o15','o12'];
const ADV_TALL = ['o8','o9','o13','o17'];
/* де Томек і що робить – за останнім відкритим листом */
const ADV_POSE = [
  {x:52.8, y:53.3, w:8.7, now:'чергує на підвіконні: раптом Санта проїде'},
  {x:52.8, y:53.3, w:8.7, now:'чергує на підвіконні: раптом Санта проїде'},
  {x:28.5, y:62, w:10, now:'відкрив справу й нікому не вірить'},
  {x:28.5, y:62, w:10, now:'оглядає місце події. Через лупу', lens:1},
  {x:28.5, y:62, w:10, now:'допитує свідка №1. Свідок у берушах', lens:1},
  {x:52.8, y:53.3, w:8.7, now:'написав Миколаю й чекає відповіді'},
  {x:43, y:57.5, w:10, now:'сидить на полагоджених санчатах. Не провалились'}
];
const ADV_SAY = {
  all: ['Мур.', 'Гладь 😌', 'Я не важкий 😾', 'Літерка «В»?', 'Метлю дасте?', 'Я булочка 🥐', 'Їсти? 🐟'],
  case: ['Без підказок! 🔍', 'Підозрюю всіх'],
  won: ['Я ж казав 😼'],
  p1: ['Перерва! 😾', 'Архів, відкрийся', 'Свідок №3, привіт'],
  p2: ['Пошльопай мене 😼'],
  p3: ['Мамо, «В»?', 'Пиріжечок тут 🥐']
};
const ADV_SLEDGE = ['В ремонті 🔧', 'Це був не кіт.'];
const ADV_SLEDGE_OK = ['Як нові 🛷', 'Миколай молодець'];   /* після 6-го: Миколай полагодив */
const ADV_FIRE = ['Тепленько 🔥', 'Грію пузо'];
const ADV_BOX = ['Моя коробка 📦', 'Ввечері займу 😼'];
const ADV_WIN = ['Санта? Нє, сніг ❄️', 'Сніжок!'];
/* друга репліка, якщо тицьнути ще раз протягом 8 с */
const ADV_NEXT = {'Пошльопай мене 😼': 'Так, ось тут 😼', 'Гладь 😌': 'На руки – ні!', 'Був у залі?': 'Пишаюсь 💪'};
const ADV_IDLE = ['Хтось сказав «В»?', '…шо то було?', 'Мняв.', 'Санта їде?'];
let advTaps = [], advLast = '', advLastT = 0;
function advSay(){ const t = advSay0(); advLast = t; advLastT = Date.now(); return t; }
function advSay0(){
  const now = Date.now(), h = new Date().getHours(), n = advOpened();
  advTaps = advTaps.filter(t => now - t < 2500); advTaps.push(now);
  if (ADV_NEXT[advLast] && now - advLastT < 8000) return ADV_NEXT[advLast];
  if (advTaps.length >= 3) return 'Я шо, кнопка? 😾';
  if (advNight()) return 'Хрр… 💤';
  if (h >= 19 && Math.random() < .3) return 'Всі за стіл!';
  const today = new Date().toDateString();
  if ((S.workouts || []).some(w => new Date(w.end || w.start).toDateString() === today) && Math.random() < .35) return 'Був у залі?';
  const pool = [...ADV_SAY.all, ...(ADV_SAY[person] || []), ...(n >= 6 ? ADV_SAY.won : n >= 2 ? ADV_SAY.case : [])];
  return advPick(pool);
}
const advPick = a => a[Math.random() * a.length | 0];
const advStill = () => matchMedia('(prefers-reduced-motion: reduce)').matches;   /* «Зменшення руху»: без стрибків і польотів; сніг і вогонь лишаються — вони спокійні */

function advOn(){ const t = new Date(); return ADV_TEST || (t >= ADV_START && t < ADV_END); }
/* щотижневий «Лист від Томека» ховаємо на час адвенту, до 25 грудня */
function advHideWeekly(){ const t = new Date(); return ADV_TEST || (t >= ADV_START && t < new Date(ADV_Y, 11, 25, 0, 0)); }
function advCal(){ const t = new Date(); let k = 0; while (k < 24 && t >= advUnlock(k + 1)) k++; return k; }
function advAvail(){
  const have = (ADV_L[person] || []).length;
  return ADV_TEST ? have : Math.min(advCal(), have);
}
/* коли наступний лист: «сьогодні о 5:00», «завтра о 5:00» або «Томек ще пише», якщо лист ще не додано */
function advNextLabel(){
  const k = advCal(), have = (ADV_L[person] || []).length; if (k >= 24) return '';
  if (k >= have) return 'Томек ще пише ✍️';
  const u = advUnlock(k + 1), t = new Date();
  if (u.toDateString() === t.toDateString()) return 'сьогодні о 5:00';
  const tm = new Date(t); tm.setDate(t.getDate() + 1);
  return u.toDateString() === tm.toDateString() ? 'завтра о 5:00' : `${u.getDate()} грудня о 5:00`;
}
function advOpened(){ return Math.min((S && S.advent && S.advent.opened) || 0, advAvail()); }
const advPose = () => ADV_POSE[Math.min(advOpened(), 6)];
const advPct = (x, y) => [x / 12, y / 8.96];

function advOrn(i){
  const [x, y] = advPct(...ADV_SPOT[i]), w = ADV_TALL.includes(ADV_SPR[i]) ? 1.7 : 3.4;
  return `<img class="o" src="img/advent/${ADV_SPR[i]}.webp" alt="" data-i="${i}" style="left:${(x - w / 2).toFixed(2)}%;top:${(y - 1.4).toFixed(2)}%;width:${w}%;--t:${(3 + (i * 37 % 17) / 10).toFixed(1)}s;--dl:-${(i * .7 % 3).toFixed(1)}s">`;
}
/* сцена: що робить Томек зараз */
const advNight = () => { const h = new Date().getHours(); return h < 5 || h >= 22; }; /* з 22:00 до 5:00 Томек спить у коробці */
const advEnded = () => !ADV_TEST && new Date() >= ADV_END;
const advReadMax = () => advEnded() ? advAvail() : advOpened(); /* після свята в архіві всі листи */
function advMode(){
  const n = advOpened();
  if (advNight()) return 'box';
  if (advAvail() - n > 0 && (!ADV_TEST || n === 0)) return 'env';
  if (n >= 6) return 'sledge';
  if (n >= 2) return 'det';
  return 'sill';
}
const ADV_CATPOS = {
  sill:   {src:'cat',     x:51.9, y:49.8, w:10.5},
  box:    {src:'tbox',    x:52.5, y:56.1, w:17},
  env:    {src:'tenv',    x:60.5, y:64.6, w:17},
  det:    {src:'tdet',    x:30.8, y:60.6, w:13},
  sledge: {src:'tsledge', x:37.5, y:55.5, w:24},
  boxw:   {src:'boxcat',  x:-26.38, y:0.893, w:20.656}   /* латка з панорами: кіт у коробці на шафі, лише на весь екран */
};
const ADV_NOW = {box:'спить у коробці 💤', env:'приніс лист. Тримає в зубах і чекає'};
const ADV_WAIT = 'чекає на перший лист. Сьогодні ще спокійно';
const advNow = () => ADV_NOW[advMode()] || (advOpened() === 0 && advAvail() === 0 ? ADV_WAIT : advPose().now);
const advCatPos = () => { const m = advMode(); return m === 'box' && advFS ? ADV_CATPOS.boxw : ADV_CATPOS[m]; };
function advLayer(){
  const n = advOpened(), m = advMode(), c = advCatPos();
  let h = '';
  if (n >= 2 && n < 6) h += `<img class="xprop xboard" src="img/advent/board.webp" alt="" style="left:39.3%;top:21.5%;width:10%">`;
  if (n >= 6) h += `<img class="xprop xgifts" src="img/advent/gifts.webp" alt="" style="left:18.5%;top:80.5%;width:12%">`;
  if (m === 'box') h += `<img class="xprop xmop" src="img/advent/mop.webp" alt="" style="left:-3.2%;top:38.8%;width:12.7%">`;   /* вночі «пульт управління» спирається на шафу (видно на весь екран) */
  if (m !== 'sledge') h += `<button class="xbtn" data-adv="sledge" aria-label="Санчата" style="left:39%;top:70.5%;width:21%${n < 6 ? ';transform:rotate(-5deg)' : ''}"><img src="img/advent/sledge.webp" alt=""></button>`;
  h += `<button class="xbtn xcat" id="xcat" data-adv="cat" aria-label="Томек" style="left:${c.x}%;top:${c.y}%;width:${c.w}%"><img src="img/advent/${c.src}.webp" alt=""></button>`;
  for (let i = 0; i < n; i++) h += advOrn(i);
  h += advTripLayer(n);
  return h;
}

/* ── вікно 2: пробні польоти. Дзвоники Лінчик на полиці, вкусняшки Oksik на столику ── */
const ADV_TRIP = [
  {city:'Ротенбург', tn:'Ротенбурзька «сніжка» ❄️'},
  {city:'Кольмар',   tn:'Ельзаський кугельгопф'},
  {city:'Відень',    tn:'Віденський Захер 🍰'},
  {city:'Таллінн',   tn:'Таллінський марципан'},
  {city:'Брюгге',    tn:'Бельгійські праліне 🍫'},
  {city:'Рованіемі', tn:'Шматочок зорі ✨'}
];
const ADV_BELL_W = [95, 94, 94, 97, 97, 99];          /* ширина спрайтів при висоті 200 */
const ADV_TREAT = {t1:[160,155], t2:[160,137], t3:[160,122], t4:[160,136], t5:[160,123], t6:[129,126]};
/* полиця: дошки на y 266 і 348 (з 896), центри дзвоників x 395/455/515 (з 1200), висота дзвоника 60 */
function advBellPos(i){
  const h = 60, w = h * ADV_BELL_W[i] / 200, cx = [395, 455, 515][i % 3], base = i < 3 ? 266 : 348;
  return {x: (cx - w / 2) / 12, y: (base - h) / 8.96, w: w / 12};
}
/* столик на передньому плані зліва: x 1.5%, y 66%, ширина 13% (спрайт 243×420) */
const ADV_TABLE = {x: 0.5, y: 69, w: 17}, ADV_TABLE_H = 17 * (1200 / 896) * 420 / 243;
const ADV_TIER = [[42, 200, 188], [55, 185, 132], [74, 169, 80]];   /* ярус: ліво/право тарілки й висота поверхні в px спрайта */
function advTreatPos(i){
  const tier = ADV_TIER[Math.floor(i / 2)], side = i % 2, k = 't' + (i + 1), [sw, sh] = ADV_TREAT[k];
  const plate = tier[1] - tier[0], tw = plate * (Math.floor(i / 2) === 2 ? .44 : .42), th = tw * sh / sw;
  const cx = tier[0] + plate * (side ? .73 : .27), sx = ADV_TABLE.w / 243;
  return {x: ADV_TABLE.x + (cx - tw / 2) * sx, y: ADV_TABLE.y + (tier[2] - th * .88) / 420 * ADV_TABLE_H, w: tw * sx};
}
function advTripLayer(n){
  if (n < 7) return '';
  let h = `<img class="xprop xshelf" src="img/advent/shelf.webp" alt="" style="left:28.167%;top:26.786%;width:19.167%">`;
  h += `<img class="xprop xtable" src="img/advent/table.webp" alt="" style="left:${ADV_TABLE.x}%;top:${ADV_TABLE.y}%;width:${ADV_TABLE.w}%">`;
  for (let i = 0; i < 6 && i < n - 6; i++){
    const b = advBellPos(i), t = advTreatPos(i);
    h += `<button class="xbtn xtrip" data-adv="bell" data-i="${i}" aria-label="Дзвоник: ${ADV_TRIP[i].city}" style="left:${b.x}%;top:${b.y}%;width:${b.w}%"><img src="img/advent/b${i + 1}.webp" alt=""></button>`;
    h += `<button class="xbtn xtrip" data-adv="treat" data-i="${i}" aria-label="${ADV_TRIP[i].tn}" style="left:${t.x}%;top:${t.y}%;width:${t.w}%"><img src="img/advent/t${i + 1}.webp" alt=""></button>`;
  }
  return h;
}
function advBell(i){
  try {
    advAC = advAC || new (window.AudioContext || window.webkitAudioContext)(); if (advAC.state === 'suspended') advAC.resume();
    const AC = advAC, t0 = AC.currentTime + .01, f = [1318, 1175, 1568, 1046, 1397, 1760][i] || 1318;
    const out = AC.createGain(); out.gain.value = .16; out.connect(AC.destination);
    [[1, 1, 1.6], [2.76, .45, .9], [5.4, .25, .5], [.5, .3, 1.2]].forEach(([m, a, d]) => {
      const o = AC.createOscillator(), g = AC.createGain(); o.type = 'sine'; o.frequency.value = f * m;
      g.gain.setValueAtTime(0, t0); g.gain.linearRampToValueAtTime(a, t0 + .005); g.gain.exponentialRampToValueAtTime(.0008, t0 + d);
      o.connect(g); g.connect(out); o.start(t0); o.stop(t0 + d + .05);
    });
  } catch(e){}
}
let advTreatTap = {i: -1, t: 0};
const ADV_TREAT_P2 = ['Половину я вже перевірив 😼', 'Смачного!', 'Я лише понюхав. Майже.'];
const advEnvSvg = k => {
  const one = (dx, dy, r) => `<g transform="translate(${dx} ${dy}) rotate(${r} 20 14)"><rect x="1" y="1" width="40" height="27" rx="3" fill="#fffdf8" stroke="#d8bf96"/><path d="M1,3 L21,17 L41,3" fill="none" stroke="#d8bf96"/></g>`;
  let s = ''; if (k > 2) s += one(9, 2, 9); if (k > 1) s += one(5, 5, -7);
  s += one(4, 9, 0) + `<g transform="translate(4 9)"><circle cx="21" cy="17" r="6" fill="#b8433a"/><circle cx="21" cy="18.6" r="1.8" fill="#f2c6bf"/><circle cx="18.4" cy="15.2" r="1" fill="#f2c6bf"/><circle cx="21" cy="14.3" r="1" fill="#f2c6bf"/><circle cx="23.6" cy="15.2" r="1" fill="#f2c6bf"/></g>`;
  return `<svg class="xenvs" viewBox="0 0 52 40" width="52" height="40" aria-hidden="true">${s}</svg>`;
};
const advPl = k => k % 10 === 1 && k % 100 !== 11 ? 'лист' : [2,3,4].includes(k % 10) && ![12,13,14].includes(k % 100) ? 'листи' : 'листів';
function advEnv(){
  const n = advOpened(), k = advAvail() - n;
  if (k > 0) return `<div class="xenv">${advEnvSvg(k)}<div class="t"><small>Адвент · лист ${n + 1} з 24</small><b>${k > 1 ? `Томек приніс ${k} ${advPl(k)}` : esc(ADV_TITLES[n])}</b></div><button class="go" data-adv="open">${k > 1 ? `Відкрити · ${k}` : 'Відкрити'}</button></div>`;
  const nx = advNextLabel(), wait = !!nx && !nx.startsWith('Томек');
  /* час — головне, тож він великим; «о 5:00» не розриваємо */
  const big = !nx ? 'Адвент завершено 🎄' : wait ? `${nx[0].toUpperCase()}${nx.slice(1).replace(' о ', ' о\u00a0')} ✉️` : nx;
  const sm = n ? `Адвент · ${n} з 24${wait ? ' · наступний лист' : ''}` : 'Адвент · перший лист';
  return `<div class="xenv"><div class="t"><small>${sm}</small><b>${big}</b></div>${n ? `<button class="re" data-adv="list">Перечитати</button>` : ''}</div>`;
}
function advHome(){
  if (!advOn() || !ADV_L[person]) return '';
  return `<section class="xpost" aria-label="Адвент Томека">
    <div class="xscene" id="xscene"><img class="xwide" src="img/advent/room_wide.jpg" alt="" loading="lazy"><div class="xzoom" id="xzoom">
      <img class="xbg" src="img/advent/room.jpg" alt="Святкова кімната з ялинкою, вікном і каміном">
      <div class="xglow" id="xglow"></div><canvas class="xfire" id="xfire"></canvas><canvas class="xsnow" id="xsnow"></canvas>
      <div class="xlay" id="xlay">${advLayer()}</div>
      <button class="xhit" data-adv="tree" aria-label="Ялинка" style="left:3%;top:12%;width:34%;height:58%"></button>
      <button class="xhit" data-adv="window" aria-label="Вікно" style="left:62%;top:15%;width:24%;height:38%"></button>
      <button class="xhit" data-adv="box" aria-label="Коробка на шафі" style="left:-26.8%;top:3%;width:22.5%;height:21%"></button>
      <button class="xhit" data-adv="fire" aria-label="Камін" style="left:90%;top:56%;width:10%;height:28%"></button>
    </div><button class="xfsb" data-adv="full" aria-label="Кімната на весь екран"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 4h6v6M10 20H4v-6M20 4l-6.5 6.5M4 20l6.5-6.5"/></svg></button></div>
    <p class="xnow"><b>Томек зараз</b> ${esc(advNow())}</p>
    ${advEnv()}
  </section>`;
}

/* архів у «Домі» після 1 січня */
function advArchive(){
  if (!advEnded() || !ADV_L[person] || !advAvail()) return '';
  return `<button class="big ghost" data-adv="list">${ic('book')} Листи від Томека</button>`;
}

/* лист */
function advLetter(i, mode){
  const L = ADV_L[person][i]; if (!L) return;
  const nav = mode === 'new'
    ? `<button class="xhang" data-adv="hang"><img src="img/advent/${ADV_SPR[i]}.webp" alt=""> Повісити іграшку</button>`
    : `<div class="xnav"><button class="btn" data-adv="read" data-n="${i - 1}" ${i ? '' : 'disabled'}>${ic('left')} Попередній</button><button class="btn" data-adv="list">Усі</button><button class="btn" data-adv="read" data-n="${i + 1}" ${i + 1 < advReadMax() ? '' : 'disabled'}>Наступний ${ic('right')}</button></div>`;
  openSheet(`<div class="xletter">
    <div class="xlh"><div class="xava"><img src="img/advent/cat.webp" alt=""></div><div><small>${i + 1} грудня · лист ${i + 1} з 24</small><b>${esc(ADV_TITLES[i] || '')}</b></div></div>
    <div class="xtext">${L.map(p => `<p>${esc(p)}</p>`).join('')}</div>
    <div class="xsignrow"><img class="xstamp" src="img/advent/s${i === 5 && person !== 'p2' ? 3 : i + 1}.webp" alt=""><div class="xsign">${esc(ADV_SIGN[person])}</div></div>${nav}</div>`);
  sheetEl.firstElementChild.classList.add('paper');
}
function advList(){
  const n = advReadMax(), total = advEnded() ? n : 24;
  let h = `<h2 class="xlisth">Листи від Томека <small>${advEnded() ? 'архів' : `${n} з ${total}`}</small></h2><div class="xlist">`;
  for (let i = 0; i < n; i++) h += `<button data-adv="read" data-n="${i}"><i>${i + 1}</i><span>${esc(ADV_TITLES[i])}</span>${ic('right')}</button>`;
  for (let i = n; i < Math.min(n + 3, total); i++) h += `<div class="lock"><i>${i + 1}</i><span>${i + 1} грудня</span>${ic('lock')}</div>`;
  if (total - n > 3) h += `<p class="more">… ще ${total - n - 3}</p>`;
  h += `</div>${ADV_TEST ? `<button class="btn xreset" data-adv="reset">Почати адвент спочатку (тест)</button>` : ''}`;
  openSheet(h); sheetEl.firstElementChild.classList.add('paper');
}
function advHang(){
  closeSheet();
  const i = advOpened(); S.advent = {opened: i + 1}; save(); render();
  const img = document.querySelector(`#xlay img[data-i="${i}"]`), sc = document.getElementById('xzoom');
  const after = () => { if (advAvail() - advOpened() > 0) setTimeout(() => advLetter(advOpened(), 'new'), 700); };
  if (!img || !sc || advStill()){ after(); return; }
  document.getElementById('xscene').scrollIntoView({block: 'nearest', behavior: 'smooth'});
  const box = sc.getBoundingClientRect(), [tx, ty] = advPct(...ADV_SPOT[i]);
  const dx = (50 - tx) * box.width / 100, dy = (108 - ty) * box.height / 100;
  img.style.animation = 'none';
  img.animate([
    {transform: `translate(${dx}px, ${dy}px) scale(2.4)`, opacity: 0},
    {transform: `translate(${dx * .45}px, ${dy * .35 - 40}px) scale(1.8)`, opacity: 1, offset: .45},
    {transform: 'translate(0, -6px) scale(1.12)', offset: .82},
    {transform: 'translate(0, 2px) scale(.96)', offset: .92},
    {transform: 'none'}
  ], {duration: 1100, easing: 'cubic-bezier(.3,.7,.3,1)'}).finished.then(() => {
    img.style.animation = '';
    const sp = document.createElement('i'); sp.className = 'xspark'; sp.style.left = tx + '%'; sp.style.top = (ty + 1) + '%';
    document.getElementById('xlay')?.appendChild(sp); setTimeout(() => sp.remove(), 950);
    advGlitter(tx, ty + 1);
    if (i + 1 === 6 || i + 1 === 24) setTimeout(advConfetti, 250);
    advHop(document.getElementById('xcat'), false); after();
  });
}

/* святкові моменти: блискітки біля нової іграшки, дощ із мішури й конфеті 6-го і 24-го */
function advGlitter(x, y){
  const lay = document.getElementById('xlay'); if (!lay || advStill()) return;
  const cols = ['#f6d77a', '#fff4c8', '#e8c35a', '#ffffff', '#d9e6f2'];
  for (let k = 0; k < 18; k++){
    const g = document.createElement('i'); g.className = 'xgl'; g.style.left = x + '%'; g.style.top = y + '%'; g.style.background = cols[k % cols.length];
    lay.appendChild(g);
    const a = Math.random() * 6.283, d = 14 + Math.random() * 26;
    g.animate([{transform: 'translate(-50%,-50%) scale(1)', opacity: 1}, {transform: `translate(calc(-50% + ${Math.cos(a) * d}px), calc(-50% + ${Math.sin(a) * d + 10}px)) scale(.2)`, opacity: 0}], {duration: 700 + Math.random() * 500, easing: 'cubic-bezier(.2,.7,.3,1)'}).finished.then(() => g.remove());
  }
}
function advConfetti(){
  const sc = document.getElementById('xscene'); if (!sc || advStill()) return;
  const cv = document.createElement('canvas'); cv.className = 'xconf'; sc.appendChild(cv);
  const r = sc.getBoundingClientRect(), dpr = devicePixelRatio || 1; cv.width = r.width * dpr; cv.height = r.height * dpr;
  const c = cv.getContext('2d'); c.setTransform(dpr, 0, 0, dpr, 0, 0);
  const W = r.width, H = r.height, cols = ['#e8c35a', '#b8433a', '#2d7a49', '#d9e2ea', '#f6d77a', '#c0392b'];
  const P = Array.from({length: 70}, (_, k) => ({x: Math.random() * W, y: -Math.random() * H * .6, vy: 1 + Math.random() * 1.6, vx: (Math.random() - .5) * .6, a: Math.random() * 6.28, va: (Math.random() - .5) * .25, w: 3 + Math.random() * 4, h: 2 + Math.random() * 3, col: cols[k % cols.length], tin: k % 5 === 0}));
  const t0 = performance.now();
  (function f(t){
    const el = t - t0; c.clearRect(0, 0, W, H); c.globalAlpha = el > 2600 ? Math.max(0, 1 - (el - 2600) / 600) : 1;
    for (const p of P){
      p.y += p.vy; p.x += p.vx + Math.sin(p.a * 2) * .4; p.a += p.va;
      c.save(); c.translate(p.x, p.y); c.rotate(p.a); c.fillStyle = p.col; c.strokeStyle = p.col;
      if (p.tin){ c.lineWidth = 1.4; c.beginPath(); c.moveTo(-7, 0); c.quadraticCurveTo(-3, -4, 0, 0); c.quadraticCurveTo(3, 4, 7, 0); c.stroke(); }
      else { c.fillRect(-p.w / 2, -p.h / 2, p.w, p.h * Math.abs(Math.cos(p.a))); }
      c.restore();
    }
    if (el < 3200 && cv.isConnected) requestAnimationFrame(f); else cv.remove();
  })(t0);
}

/* жива сцена: бульбашки, стрибки, мурчання, сніг, вогонь */
let advBubT = 0;
function advBubble(x, y, text){
  /* x, y — у відсотках картинки кімнати; бульбашка завжди лишається в межах листівки */
  const sc = document.getElementById('xscene'), z = document.getElementById('xzoom'); if (!sc || !z) return;
  sc.querySelectorAll('.xbub').forEach(b => b.remove()); clearTimeout(advBubT);
  const sr = {width: sc.clientWidth, height: sc.clientHeight};   /* локальні координати — листівка трохи нахилена */
  const px = z.offsetLeft + z.offsetWidth * x / 100, py = z.offsetTop + z.offsetHeight * y / 100;
  const b = document.createElement('div'); b.className = 'xbub'; b.textContent = text; b.style.visibility = 'hidden'; sc.appendChild(b);
  const w = b.offsetWidth, h = b.offsetHeight, pad = 6;
  const left = Math.max(pad, Math.min(sr.width - w - pad, px - w / 2));
  let top = py - h - 10, dn = false;
  if (top < pad){ top = Math.max(pad, Math.min(sr.height - h - pad, py + 10)); dn = true; }   /* не влазить зверху — показуємо під точкою */
  b.style.left = left + 'px'; b.style.top = top + 'px';
  b.style.setProperty('--ax', Math.max(12, Math.min(w - 12, px - left)) + 'px');
  b.classList.toggle('dn', dn); b.style.visibility = '';
  advBubT = setTimeout(() => b.remove(), 2800);
}
function advHop(el, big){ if (advStill() || !el) return; if (el.id === 'xcat' && advFS && advMode() === 'box') return;   /* кіт намальований у панорамі — не стрибає */ el.animate([{transform: 'none'}, {transform: `translateY(${big ? -22 : -10}px) scale(1.04,.96)`, offset: .4}, {transform: 'translateY(0) scale(1.06,.92)', offset: .8}, {transform: 'none'}], {duration: big ? 650 : 450, easing: 'ease-out'}); }
let advAC = null;
function advPurr(){
  try {
    advAC = advAC || new (window.AudioContext || window.webkitAudioContext)(); if (advAC.state === 'suspended') advAC.resume();
    const AC = advAC, t0 = AC.currentTime + .02, dur = 1.7;
    const out = AC.createGain(); out.gain.value = .55;
    const lp = AC.createBiquadFilter(); lp.type = 'lowpass'; lp.Q.value = .4; lp.frequency.setValueAtTime(190, t0); lp.frequency.linearRampToValueAtTime(150, t0 + dur);
    const env = AC.createGain(), g = env.gain; g.setValueAtTime(0, t0);
    g.linearRampToValueAtTime(.8, t0 + .25); g.linearRampToValueAtTime(.65, t0 + .62); g.linearRampToValueAtTime(.08, t0 + .8);
    g.linearRampToValueAtTime(.6, t0 + 1.02); g.linearRampToValueAtTime(.5, t0 + 1.38); g.linearRampToValueAtTime(0, t0 + dur);
    const mk = (type, f1, f2, amp) => { const o = AC.createOscillator(); o.type = type; o.frequency.setValueAtTime(f1, t0); o.frequency.linearRampToValueAtTime(f2, t0 + .8); o.frequency.linearRampToValueAtTime(f1 * .96, t0 + dur); const a = AC.createGain(); a.gain.value = amp; o.connect(a); a.connect(lp); o.start(t0); o.stop(t0 + dur); };
    mk('sawtooth', 25, 23, .5); mk('triangle', 50, 46, .25); mk('sine', 100, 92, .12);
    lp.connect(env); env.connect(out); out.connect(AC.destination);
  } catch(e){}
}
const ADV = {flakes: [], parts: [], gust: 0, burst: 0, ft: 0, run: false, sw: 0, sh: 0, fw: 0, fh: 0};
function advSize(cv, dims){ const r = {width: cv.offsetWidth, height: cv.offsetHeight}, dpr = devicePixelRatio || 1; /* розмір без поворотів і зуму */ cv.width = Math.max(1, r.width * dpr); cv.height = Math.max(1, r.height * dpr); const c = cv.getContext('2d'); c.setTransform(dpr, 0, 0, dpr, 0, 0); return [r.width, r.height, c]; }
function advMount(){
  if (advFS && document.querySelectorAll('#xscene').length > 1) advFsClose(true);   /* екран перемалювався, поки була відкрита кімната */
  const sn = document.getElementById('xsnow'), fc = document.getElementById('xfire'); if (!sn || !fc) return;
  [ADV.sw, ADV.sh, ADV.sx] = advSize(sn); [ADV.fw, ADV.fh, ADV.fx] = advSize(fc);
  ADV.flakes = []; ADV.target = 14 + Math.min(advAvail(), 24) * 3;
  /* легкий сніг надворі — на синьому фоні довкола листівки */
  let bg = document.getElementById('xbgsnow');
  if (curTheme() !== 'blizzard'){ bg?.remove(); ADV.bx = null; }
  else if (!bg){ bg = document.createElement('canvas'); bg.id = 'xbgsnow'; bg.setAttribute('aria-hidden', 'true'); document.body.prepend(bg); }
  if (bg && bg.isConnected){ const dpr = devicePixelRatio || 1; bg.width = innerWidth * dpr; bg.height = innerHeight * dpr; ADV.bx = bg.getContext('2d'); ADV.bx.setTransform(dpr, 0, 0, dpr, 0, 0); ADV.bw = innerWidth; ADV.bh = innerHeight;
  if (!ADV.bf || !ADV.bf.length) ADV.bf = Array.from({length: 55}, () => ({x: Math.random() * innerWidth, y: Math.random() * innerHeight, r: .6 + Math.random() * 1.2, v: .18 + Math.random() * .32, a: Math.random() * 6.28, o: .25 + Math.random() * .3})); }
  advTouch = Date.now();
  if (!ADV.run){ ADV.run = true; requestAnimationFrame(advTick); }
}
function advFlake(top){ return {x: Math.random() * ADV.sw, y: top ? -5 : Math.random() * ADV.sh, r: .7 + Math.random() * 1.9, v: .25 + Math.random() * .45, a: Math.random() * 6.28, w: .4 + Math.random() * .8, tw: Math.random() * 6.28}; }
let advTouch = Date.now(), advLastF = 0;
function advWake(){ advTouch = Date.now(); if (!ADV.run && document.getElementById('xsnow') && !document.hidden){ ADV.run = true; requestAnimationFrame(advTick); } }
['pointerdown', 'touchstart', 'scroll', 'keydown'].forEach(ev => addEventListener(ev, advWake, {passive: true}));
function advTick(ts){
  const sn = document.getElementById('xsnow'), fc = document.getElementById('xfire');
  if (!sn || !fc || document.hidden){ ADV.run = false; return; }
  if (Date.now() - advTouch > 60000){ ADV.run = false; return; }          /* хвилину без дотиків — завмираємо */
  if (ts && ts - advLastF < 31){ requestAnimationFrame(advTick); return; } /* ~30 кадрів на секунду */
  advLastF = ts || 0;
  const {sw: W, sh: H, sx: cx} = ADV;
  while (ADV.flakes.length < ADV.target) ADV.flakes.push(advFlake(false));
  cx.clearRect(0, 0, W, H);
  for (const f of ADV.flakes){
    f.y += f.v; f.a += .01; f.tw += .08; f.x += Math.sin(f.a) * .25 * f.w + ADV.gust * f.w; if (f.x > W + 4) f.x = -4;
    if (f.y > H + 4) Object.assign(f, advFlake(true));
    const gl = .55 + .45 * Math.sin(f.tw);
    cx.beginPath(); cx.fillStyle = `rgba(232,238,248,${.5 + .4 * gl})`; cx.arc(f.x, f.y, f.r, 0, 6.283); cx.fill();
    if (f.r > 2.1 && gl > .9){ cx.fillStyle = 'rgba(255,255,255,.9)'; cx.fillRect(f.x - .4, f.y - f.r * 1.8, .8, f.r * 3.6); cx.fillRect(f.x - f.r * 1.8, f.y - .4, f.r * 3.6, .8); }
  }
  if (ADV.bx && document.getElementById('xbgsnow')){
    const b = ADV.bx; b.clearRect(0, 0, ADV.bw, ADV.bh);
    for (const f of ADV.bf){ f.y += f.v; f.a += .008; f.x += Math.sin(f.a) * .2; if (f.y > ADV.bh + 3){ f.y = -3; f.x = Math.random() * ADV.bw; } b.beginPath(); b.fillStyle = `rgba(225,235,248,${f.o})`; b.arc(f.x, f.y, f.r, 0, 6.283); b.fill(); }
  }
  ADV.gust *= .97; if (ADV.gust < .02) ADV.gust = 0;
  const {fw: FW, fh: FH, fx} = ADV; ADV.ft++;
  const FB = Math.min(FW, FH * .45), FN = Math.max(4, Math.round(4 * FW / FB * .6));   /* розмір язиків від висоти: на широкому каміні вогонь не роздувається */
  for (let k = 0; k < FN; k++) ADV.parts.push({x: FW * (.2 + Math.random() * .72), y: FH * .9, vx: (Math.random() - .5) * .25, vy: advFS ? -(.5 + Math.random() * .7) : -(.35 + Math.random() * .6), r: FB * (.09 + Math.random() * .1), life: 1, d: advFS ? .011 + Math.random() * .012 : .018 + Math.random() * .02, soft: !!advFS});
  if (ADV.burst > 0){ ADV.burst--; for (let k = 0; k < 2; k++) ADV.parts.push({x: FW * (.3 + Math.random() * .6), y: FH * .85, vx: (Math.random() - .5) * 1.4, vy: -(1.2 + Math.random() * 1.6), r: 1.2 + Math.random() * 1.2, life: 1, d: .008 + Math.random() * .008, em: 1}); }
  if (Math.random() < .06) ADV.parts.push({x: FW * (.3 + Math.random() * .6), y: FH * .82, vx: (Math.random() - .5) * .5, vy: -(.6 + Math.random() * .7), r: 1 + Math.random() * .9, life: 1, d: .006 + Math.random() * .006, em: 1});
  fx.globalCompositeOperation = 'source-over'; fx.clearRect(0, 0, FW, FH); fx.globalCompositeOperation = 'lighter';
  for (const p of ADV.parts){
    p.x += p.vx + (p.em ? Math.sin((ADV.ft + p.y) * .05) * .3 : 0); p.y += p.vy; p.life -= p.d;
    if (p.em){ fx.fillStyle = `rgba(255,${180 + 60 * p.life | 0},120,${Math.max(0, p.life)})`; fx.beginPath(); fx.arc(p.x, p.y, p.r, 0, 6.283); fx.fill(); continue; }
    const rr = Math.max(.1, p.r * (.4 + p.life * .7)), g = fx.createRadialGradient(p.x, p.y, 0, p.x, p.y, rr), a = Math.max(0, p.life) * (p.soft ? .3 : .5);
    g.addColorStop(0, `rgba(255,${200 + 40 * p.life | 0},${110 * p.life | 0},${a})`); g.addColorStop(.5, `rgba(255,${110 + 60 * p.life | 0},30,${a * .55})`); g.addColorStop(1, 'rgba(200,40,0,0)');
    fx.fillStyle = g; fx.beginPath(); fx.arc(p.x, p.y, rr, 0, 6.283); fx.fill();
  }
  ADV.parts = ADV.parts.filter(p => p.life > 0 && p.y > -10);
  const gl = document.getElementById('xglow'); if (gl) gl.style.opacity = (.72 + .18 * Math.sin(ADV.ft * .13) + .1 * Math.sin(ADV.ft * .37) + .06 * (Math.random() - .5)).toFixed(3);
  requestAnimationFrame(advTick);
}
document.addEventListener('visibilitychange', () => { if (!document.hidden) advWake(); });
addEventListener('resize', () => { if (advFS) advFsLayout(); if (document.getElementById('xsnow')) advMount(); });
setInterval(() => {
  const sc = document.getElementById('xscene'); if (!sc || document.hidden || !sheetEl.hidden || sc.querySelector('.xbub')) return;
  const p = advCatPos(); advHop(document.getElementById('xcat'), false); if (Math.random() < .5) advBubble(p.x + p.w / 2, p.y, advNight() ? 'Хрр… 💤' : advPick(ADV_IDLE));
}, 14000);

document.addEventListener('click', e => {
  const t = e.target.closest('[data-adv]'); if (!t) return;
  const a = t.dataset.adv, p = advCatPos();
  if (a === 'open') advLetter(advOpened(), 'new');
  else if (a === 'hang') advHang();
  else if (a === 'list') advList();
  else if (a === 'read'){ const n = +t.dataset.n; if (n >= 0 && n < advReadMax()) advLetter(n, 'read'); }
  else if (a === 'full') advFull();
  else if (a === 'fsclose') advFsClose();
  else if (a === 'reset'){ S.advent = {opened: 0}; save(); closeSheet(); render(); }
  else if (a === 'cat'){ advHop(t, true); advPurr(); advBubble(p.x + p.w / 2, p.y, advSay()); }
  else if (a === 'sledge'){ if (!advStill()) t.animate([{rotate: '0deg'}, {rotate: '-6deg'}, {rotate: '5deg'}, {rotate: '-3deg'}, {rotate: '0deg'}], {duration: 600}); advBubble(50, 68, advPick(advOpened() >= 6 ? ADV_SLEDGE_OK : ADV_SLEDGE)); }
  else if (a === 'tree'){ const os = document.querySelectorAll('#xlay img.o'); os.forEach(im => { im.classList.remove('jing'); void im.offsetWidth; im.classList.add('jing'); setTimeout(() => im.classList.remove('jing'), 720); }); if (!os.length) advBubble(20, 30, 'Чекає іграшок 🎄'); }
  else if (a === 'bell'){ const i = +t.dataset.i, p = advBellPos(i); advBell(i); if (!advStill()) t.animate([{rotate: '0deg'}, {rotate: '-14deg'}, {rotate: '11deg'}, {rotate: '-7deg'}, {rotate: '4deg'}, {rotate: '0deg'}], {duration: 900, easing: 'ease-out'}); advBubble(p.x + p.w / 2, p.y, `${ADV_TRIP[i].city} 🔔`); }
  else if (a === 'treat'){
    const i = +t.dataset.i, p = advTreatPos(i), now = Date.now(), again = advTreatTap.i === i && now - advTreatTap.t < 8000;
    advTreatTap = again ? {i: -1, t: 0} : {i, t: now};
    const say = !again ? ADV_TRIP[i].tn : person === 'p2' ? advPick(ADV_TREAT_P2) : person === 'p3' ? 'Це для Oksik. Не чіпати 😼' : 'Твій сувенір у листі 😉';
    if (!advStill()) t.animate([{translate: '0 0'}, {translate: '0 -4px'}, {translate: '0 0'}], {duration: 300});
    advBubble(p.x + p.w / 2, p.y, say);
  }
  else if (a === 'box'){ advBubble(-15.7, 6, advPick(ADV_BOX)); }
  else if (a === 'fire'){ ADV.burst = 40; advBubble(advFS ? 100.5 : 93, 62, advPick(ADV_FIRE)); }
  else if (a === 'window'){ ADV.gust = 4; advHop(document.getElementById('xcat'), false); advBubble(74, 22, advPick(ADV_WIN)); }
});

/* ── кімната на весь екран ──
   Сцену не копіюємо, а переносимо в оверлей: так працюють усі тапи, сніг і вогонь.
   Якщо телефон вертикально, сцена лягає боком — повертати екран у налаштуваннях не треба. */
let advFS = null;
function advRelayer(){ const l = document.getElementById('xlay'); if (l) l.innerHTML = advLayer(); }
const ADV_AR = 2111 / 896, ADV_ZMAX = 3;   /* широка кімната (панорама) */
function advFull(){
  const sc = document.getElementById('xscene'); if (!sc || advFS) return;
  const ov = document.createElement('div'); ov.className = 'xfs'; ov.id = 'xfs';
  ov.innerHTML = `<div class="xfst" id="xfst"><div class="xfz" id="xfz"></div><button class="xfx" data-adv="fsclose" aria-label="Закрити"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg></button>${LS.get('trn:fsh', 0) < 2 ? '<p class="xfh">Двічі тапни або розведи пальці, щоб наблизити</p>' : ''}</div>`;
  LS.set('trn:fsh', LS.get('trn:fsh', 0) + 1);
  const ph = document.createElement('div'); ph.id = 'xscph'; ph.className = 'xscph'; sc.before(ph);
  document.body.appendChild(ov); ov.querySelector('#xfz').appendChild(sc); sc.classList.add('full');
  advFS = {s: 1, tx: 0, ty: 0, rot: false, w: 0, h: 0, sw: 0, sh: 0, p: new Map(), moved: false, tap: 0, tp: null};
  advRelayer();
  document.documentElement.classList.add('xfsopen');
  ov.addEventListener('pointerdown', advFsDown); ov.addEventListener('pointermove', advFsMove);
  ['pointerup', 'pointercancel'].forEach(ev => ov.addEventListener(ev, advFsUp));
  ov.addEventListener('click', e => { if (advFS?.moved){ e.stopPropagation(); e.preventDefault(); advFS.moved = false; } }, true);
  ov.addEventListener('gesturestart', e => e.preventDefault());
  advFsLayout(); advMount();
}
function advFsClose(stale){
  const ov = document.getElementById('xfs'); if (!ov) { advFS = null; return; }
  const sc = ov.querySelector('#xscene'), ph = document.getElementById('xscph');
  if (!stale && sc && ph){ sc.classList.remove('full'); ph.replaceWith(sc); } else ph?.remove();
  ov.remove(); advFS = null; document.documentElement.classList.remove('xfsopen');
  if (!stale){ advRelayer(); advMount(); }
}
function advFsLayout(){
  const st = document.getElementById('xfst'), z = document.getElementById('xfz'); if (!st || !advFS) return;
  const W = innerWidth, H = innerHeight, rot = H > W * 1.05;
  const sw = rot ? H : W, sh = rot ? W : H;
  st.style.width = sw + 'px'; st.style.height = sh + 'px';
  st.style.transform = `translate(-50%, -50%)${rot ? ' rotate(90deg)' : ''}`;
  /* заповнюємо весь екран; зайве (декор по боках) обрізається, його можна підтягнути пальцем */
  let h = sh, w = h * ADV_AR; if (w < sw){ w = sw; h = w / ADV_AR; }
  z.style.width = w + 'px'; z.style.height = h + 'px';
  Object.assign(advFS, {rot, w, h, sw, sh, s: 1, tx: 0, ty: 0}); advFsApply();
}
function advFsApply(){
  const f = advFS, z = document.getElementById('xfz'); if (!f || !z) return;
  if (f.s <= 1.02){ f.s = 1; f.tx = 0; f.ty = 0; }
  const mx = Math.max(0, (f.w * f.s - f.sw) / 2), my = Math.max(0, (f.h * f.s - f.sh) / 2);
  f.tx = Math.max(-mx, Math.min(mx, f.tx)); f.ty = Math.max(-my, Math.min(my, f.ty));
  z.style.transform = `translate(${f.tx}px, ${f.ty}px) scale(${f.s})`;
}
/* точка на екрані → координати сцени від її центру (з урахуванням повороту) */
function advFsPt(e){ const dx = e.clientX - innerWidth / 2, dy = e.clientY - innerHeight / 2; return advFS.rot ? {x: dy, y: -dx} : {x: dx, y: dy}; }
function advFsZoom(s2, p, s0 = advFS.s, t0 = {x: advFS.tx, y: advFS.ty}){
  const f = advFS; s2 = Math.max(1, Math.min(ADV_ZMAX, s2));
  f.tx = p.x - (p.x - t0.x) * s2 / s0; f.ty = p.y - (p.y - t0.y) * s2 / s0; f.s = s2;
}
function advFsDown(e){
  const f = advFS; if (!f) return; advWake();
  f.p.set(e.pointerId, advFsPt(e));
  if (f.p.size === 1){ f.st = {p: advFsPt(e), tx: f.tx, ty: f.ty}; f.moved = false; }
  if (f.p.size === 2){ const [a, b] = [...f.p.values()]; f.pin = {d: Math.hypot(a.x - b.x, a.y - b.y) || 1, m: {x: (a.x + b.x) / 2, y: (a.y + b.y) / 2}, s: f.s, t: {x: f.tx, y: f.ty}}; f.moved = true; }
}
function advFsMove(e){
  const f = advFS; if (!f || !f.p.has(e.pointerId)) return;
  f.p.set(e.pointerId, advFsPt(e));
  if (f.p.size >= 2 && f.pin){
    const [a, b] = [...f.p.values()], d = Math.hypot(a.x - b.x, a.y - b.y), m = {x: (a.x + b.x) / 2, y: (a.y + b.y) / 2};
    const s2 = Math.max(1, Math.min(ADV_ZMAX, f.pin.s * d / f.pin.d)), c = {x: (f.pin.m.x - f.pin.t.x) / f.pin.s, y: (f.pin.m.y - f.pin.t.y) / f.pin.s};
    f.s = s2; f.tx = m.x - c.x * s2; f.ty = m.y - c.y * s2; advFsApply();
  } else if (f.p.size === 1 && f.st){
    const q = advFsPt(e), dx = q.x - f.st.p.x, dy = q.y - f.st.p.y;
    if (Math.hypot(dx, dy) > 8) f.moved = true;
    if (f.moved && f.s > 1.02){ f.tx = f.st.tx + dx; f.ty = f.st.ty + dy; advFsApply(); }   /* без наближення кімната стоїть на місці */
  }
}
function advFsUp(e){
  const f = advFS; if (!f || !f.p.has(e.pointerId)) return;
  const q = f.p.get(e.pointerId); f.p.delete(e.pointerId);
  if (f.p.size === 1){ const r = [...f.p.values()][0]; f.st = {p: r, tx: f.tx, ty: f.ty}; f.pin = null; return; }
  if (f.p.size) return;
  f.pin = null;
  if (f.moved) return;
  /* подвійний тап: наблизити до точки або повернути як було */
  const now = Date.now();
  if (now - f.tap < 320 && f.tp && Math.hypot(q.x - f.tp.x, q.y - f.tp.y) < 40){
    f.tap = 0; const z = document.getElementById('xfz'); z.classList.add('anim');
    if (f.s > 1.05){ f.s = 1; f.tx = 0; f.ty = 0; } else advFsZoom(2.2, q);
    advFsApply(); setTimeout(() => z.classList.remove('anim'), 260);
  } else { f.tap = now; f.tp = q; }
}
addEventListener('keydown', e => { if (e.key === 'Escape' && advFS) advFsClose(); });
