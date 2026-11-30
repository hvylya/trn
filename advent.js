/* ---------- адвент Томека: листівка-кімната на головному, листи, ялинка ---------- */
/* ADV_TEST: усі готові листи доступні одразу, без перевірки дати (для тестування).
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
"Сьогодні допитував тебе 🕵️ Шо відомо: о п'ятій ранку ти вийшла, двері відчинились – і я на свободі. А потім ти чомусь тихенько стояла на кухні в темряві й світла не вмикала. Мамо, ну чого? 🤨",
"Ти нічо не пояснила, тіки реготала. Я кіт, я таке чую: то був не простий сміх. То був сміх людини, яка шось знає 👀 Завтра все з'ясується.",
"Гарно відпочинь у гостях 🥂 Ти стільки працюєш, і не всі то помічають. А я помічаю – я ж детектив 😼"
],
[
"Привіт, мамо!",
"Справу закрито! 🎉 Kotyk дістала з архіву докази – в неї вони завжди є 📸 Тепер усе ясно: ти відчинила двері, Oksik ловила мене в темряві, наткнулась на твою засідку, злякалась і вхопилась за санчата. Тож кіт не важкий. Кіт легенький, як круасанчик 🥐",
"А ще сьогодні Миколай! Він теж повірив, шо я не винуватий, і залишив під ялинкою подарунки 🎁 Твій самий красівий, я провірив.",
"Санчата, до речі, лагодять ті, хто їх розвалив. Але не сьогодні – відпочивай у гостях, мамо 💛"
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
"Сьогодні допитував маму 🕵️ Вона нічо не пояснила, тіки реготала. Підозріло. А ще підозріліше, шо того ранку вона тихенько стояла на кухні в темряві й світла не вмикала. Чого? Завтра дізнаємось 🔍",
"А сьогодні беру тебе під охорону. Ти останнім часом стільки вчишся, шо тобі треба нормально висипатись. Спи спокійно – я на чергуванні, нікого не випущу. Навіть себе 😼🌙"
],
[
"Привіт, Oksik!",
"Справу закрито! 🎉 Архів Kotyk видав докази – в неї вони завжди є 📸 Тепер усе ясно: ти в берушах несла мене в темряві, вляпалась у мамину засідку, злякалась і вхопилась за санчата. Кіт не важкий, просто було темно 😼 Консультантко, ти ж усе знала з самого початку, правда? І мовчала, як справжня героїня трилера 😏",
"Навіть Миколай повірив і залишив під ялинкою подарунки 🎁 Твій я не відкривав. Майже.",
"А за шість днів слідства вручаю тобі орден «За мужність о п'ятій ранку» 🎖️ – за те, шо навіть після засідки не відпустила кота. Нагороди в цьому домі даю тіки я, так шо цінуй 😼",
"А якшо серйозно – ти заслуговуєш на більше нагород, ніж тобі дають. І тут я завжди за тебе 🤍"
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
"А ще ти в нас єдина, хто зі мною в метлю інколи бігає. Тіки ти. Я це ціную. Можна частіше? Ну будь ласочка 🦋🥺"
],
[
"Привіт, Kotyk!",
"Справу закрито! 🎉 І закрито завдяки тобі: архів Kotyk видав усе – і хто відчинив двері, і хто стояв у засідці, і хто вхопився за санчата. Кіт офіційно не важкий. Ти врятувала мою репутацію 🏆📸",
"Навіть Миколай повірив і залишив під ялинкою подарунки 🎁 Твій я не нюхав. Майже.",
"Дякую, шо ти зберігаєш усі наші історії. І шо ти в мене є 💛"
]
]
};
const ADV_TEST = true;
const ADV_TITLES = ['Пробне завдання', 'Справа відкрита', 'Місце події', 'Допит свідка №1', 'Допит свідка №2', 'Справу закрито'];
const ADV_SIGN = {p1: 'Твій Томек 🐾', p2: 'Твій Томек 🐾', p3: 'Твій пиріжечок Томек 🐾'};
/* точки на гілках у пікселях оригіналу 1200×896 і порядок іграшок */
const ADV_SPOT = [[215,205],[245,262],[182,268],[150,330],[222,320],[290,335],[120,402],[192,392],[262,405],[330,410],[95,470],[160,465],[232,478],[300,468],[365,482],[70,548],[138,540],[208,556],[280,546],[350,552],[405,566],[115,612],[330,618],[230,600]];
const ADV_SPR = ['o0','o1','o2','o10','o14','o6','o15','o12','o4','o5','o11','o16','o3','o7','o9','o13','o8','o17','o18','o0','o1','o2','o15','o12'];
const ADV_TALL = ['o8','o9','o13','o17'];
/* де Томек і що робить – за останнім відкритим листом */
const ADV_POSE = [
  {x:52.8, y:53.3, w:8.7, now:'чергує на підвіконні: раптом Санта проїде'},
  {x:52.8, y:53.3, w:8.7, now:'чергує на підвіконні: раптом Санта проїде'},
  {x:28.5, y:62, w:10, now:'відкрив справу й нікому не вірить'},
  {x:28.5, y:62, w:10, now:'оглядає місце події. Через лупу', lens:1},
  {x:28.5, y:62, w:10, now:'допитує свідка №1. Свідок у берушах', lens:1},
  {x:52.8, y:53.3, w:8.7, now:'стежить за кухнею. Звідти добре видно засідки'},
  {x:43, y:57.5, w:10, now:'сидить на санчатах. Не провалились. Доведено'}
];
const ADV_SAY = {
  all: ['Мур.', 'Гладь. На руки – ні.', 'Я не важкий 😾', 'Літерка «В»?', 'Метлю дасте?'],
  case: ['Свідків не підказувати', 'Все записую 🔍', 'Підозрюю всіх'],
  won: ['Я ж казав 😼', 'Не важкий. Доведено'],
  p1: ['Досить працювати 😾', 'Архів, відкрийся', 'Свідок №3, привіт'],
  p2: ['Пошльопай мене 😼', 'Консультантко, привіт'],
  p3: ['Мамо, «В»?', 'Твій пиріжечок тут']
};
const ADV_SLEDGE = ['Не сідати! Я в ремонті.', 'Це був не кіт.', 'Закручена штука болить 🤕'];
const ADV_IDLE = ['Хтось сказав «В»?', '…шо то було?', 'Мняв.', 'Санта ще не їде?'];
let advTaps = [], advLast = '', advLastT = 0;
function advSay(){ const t = advSay0(); advLast = t; advLastT = Date.now(); return t; }
function advSay0(){
  const now = Date.now(), h = new Date().getHours(), n = advOpened();
  advTaps = advTaps.filter(t => now - t < 2500); advTaps.push(now);
  if (advLast === 'Пошльопай мене 😼' && now - advLastT < 8000) return 'Так, ось тут 😼';
  if (advTaps.length >= 3) return 'Я шо, кнопка? 😾';
  if (h < 5) return 'Хрр… 💤';
  if (h >= 19 && Math.random() < .3) return 'Всі за стіл!';
  const today = new Date().toDateString();
  if ((S.workouts || []).some(w => new Date(w.end || w.start).toDateString() === today) && Math.random() < .35) return 'Був у залі? Пишаюсь';
  const pool = [...ADV_SAY.all, ...(ADV_SAY[person] || []), ...(n >= 6 ? ADV_SAY.won : n >= 2 ? ADV_SAY.case : [])];
  return advPick(pool);
}
const advPick = a => a[Math.random() * a.length | 0];
const advStill = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

function advOn(){ return ADV_TEST; }
function advAvail(){ return ADV_TEST ? ADV_L[person].length : 0; }
function advOpened(){ return Math.min((S && S.advent && S.advent.opened) || 0, advAvail()); }
const advPose = () => ADV_POSE[Math.min(advOpened(), 6)];
const advPct = (x, y) => [x / 12, y / 8.96];

function advOrn(i){
  const [x, y] = advPct(...ADV_SPOT[i]), w = ADV_TALL.includes(ADV_SPR[i]) ? 1.7 : 3.4;
  return `<img class="o" src="img/advent/${ADV_SPR[i]}.webp" alt="" data-i="${i}" style="left:${(x - w / 2).toFixed(2)}%;top:${(y - 1.4).toFixed(2)}%;width:${w}%;--t:${(3 + (i * 37 % 17) / 10).toFixed(1)}s;--dl:-${(i * .7 % 3).toFixed(1)}s">`;
}
/* дошка слідства (2–6) і подарунки Миколая (з 6-го) – тимчасово мальовані, поки нема ілюстрацій */
const ADV_BOARD = `<svg class="xboard" viewBox="0 0 120 92" aria-hidden="true"><rect x="2" y="2" width="116" height="84" rx="4" fill="#9b6b3f"/><rect x="7" y="7" width="106" height="74" rx="2" fill="#c99a63"/><g fill="#b68650" opacity=".55"><circle cx="20" cy="20" r="1.3"/><circle cx="58" cy="66" r="1.1"/><circle cx="92" cy="28" r="1.2"/><circle cx="35" cy="58" r="1"/><circle cx="80" cy="72" r="1.2"/></g><g><rect x="13" y="13" width="26" height="30" fill="#fffaf0" transform="rotate(-6 26 28)"/><rect x="16" y="16" width="20" height="18" fill="#7d93a8" transform="rotate(-6 26 28)"/><rect x="74" y="11" width="28" height="31" fill="#fffaf0" transform="rotate(5 88 26)"/><rect x="77" y="14" width="22" height="19" fill="#c9a27a" transform="rotate(5 88 26)"/><rect x="40" y="46" width="28" height="30" fill="#fffaf0" transform="rotate(3 54 61)"/><rect x="43" y="49" width="22" height="18" fill="#a9b98f" transform="rotate(3 54 61)"/><rect x="82" y="52" width="22" height="18" fill="#fff3a6" transform="rotate(-4 93 61)"/></g><path d="M26,22 L88,20 L54,56 L26,22 M54,56 L93,58" stroke="#c0342b" stroke-width="1.6" fill="none"/><g fill="#d33"><circle cx="26" cy="22" r="2.6"/><circle cx="88" cy="20" r="2.6"/><circle cx="54" cy="56" r="2.6"/><circle cx="93" cy="58" r="2.6"/></g></svg>`;
const ADV_GIFTS = `<svg class="xgifts" viewBox="0 0 150 70" aria-hidden="true"><g><rect x="4" y="26" width="46" height="40" rx="3" fill="#b8433a"/><rect x="24" y="26" width="7" height="40" fill="#e8c36a"/><path d="M27,26 q-14,-14 -16,-2 q8,6 16,2 q14,-14 16,-2 q-8,6 -16,2" fill="#e8c36a"/></g><g><rect x="58" y="38" width="38" height="28" rx="3" fill="#2d7a49"/><rect x="74" y="38" width="6" height="28" fill="#f3e9d6"/><path d="M77,38 q-11,-11 -13,-1 q6,5 13,1 q11,-11 13,-1 q-6,5 -13,1" fill="#f3e9d6"/></g><g><rect x="104" y="44" width="30" height="22" rx="3" fill="#d9c08a"/><rect x="116" y="44" width="6" height="22" fill="#b8433a"/><circle cx="140" cy="60" r="7" fill="#f08a24"/><circle cx="138" cy="57" r="1.6" fill="#ffc06a"/><path d="M140,53 l2,-3" stroke="#3f7a3a" stroke-width="2"/></g></svg>`;

function advLayer(){
  const n = advOpened(), p = advPose();
  let h = `<button class="xbtn" data-adv="sledge" aria-label="Санчата" style="left:39%;top:70.5%;width:21%;transform:rotate(${n >= 6 ? -2 : -5}deg)"><img src="img/advent/sledge.webp" alt=""></button>`;
  if (n >= 2) h += ADV_BOARD;
  if (n >= 6) h += ADV_GIFTS;
  h += `<button class="xbtn xcat" id="xcat" data-adv="cat" aria-label="Томек" style="left:${p.x}%;top:${p.y}%;width:${p.w}%"><img src="img/advent/cat.webp" alt=""></button>`;
  if (p.lens) h += `<svg class="xlens" viewBox="0 0 40 40" style="left:${p.x + p.w - 1}%;top:${p.y + 6}%" aria-hidden="true"><circle cx="15" cy="15" r="11" fill="#cfe3f0" fill-opacity=".55" stroke="#8a6a44" stroke-width="3.5"/><path d="M23,23 L36,36" stroke="#6b4a2e" stroke-width="5" stroke-linecap="round"/><path d="M9,11 Q12,7 17,7" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round"/></svg>`;
  for (let i = 0; i < n; i++) h += advOrn(i);
  return h;
}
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
  return `<div class="xenv"><div class="t"><small>Адвент · ${n} з 24</small><b>Наступний лист – завтра</b></div>${n ? `<button class="re" data-adv="list">Перечитати</button>` : ''}</div>`;
}
function advHome(){
  if (!advOn() || !ADV_L[person]) return '';
  return `<section class="xpost" aria-label="Адвент Томека">
    <div class="xscene" id="xscene">
      <img class="xbg" src="img/advent/room.jpg" alt="Святкова кімната з ялинкою, вікном і каміном">
      <div class="xglow" id="xglow"></div><canvas class="xfire" id="xfire"></canvas><canvas class="xsnow" id="xsnow"></canvas>
      <div class="xlay" id="xlay">${advLayer()}</div>
      <button class="xhit" data-adv="tree" aria-label="Ялинка" style="left:3%;top:12%;width:34%;height:58%"></button>
      <button class="xhit" data-adv="window" aria-label="Вікно" style="left:62%;top:15%;width:24%;height:38%"></button>
      <button class="xhit" data-adv="fire" aria-label="Камін" style="left:90%;top:56%;width:10%;height:28%"></button>
    </div>
    <p class="xnow"><b>Томек зараз</b> ${esc(advPose().now)}</p>
    ${advEnv()}
  </section>`;
}

/* лист */
function advLetter(i, mode){
  const L = ADV_L[person][i]; if (!L) return;
  const nav = mode === 'new'
    ? `<button class="xhang" data-adv="hang"><img src="img/advent/${ADV_SPR[i]}.webp" alt=""> Повісити іграшку</button>`
    : `<div class="xnav"><button class="btn" data-adv="read" data-n="${i - 1}" ${i ? '' : 'disabled'}>${ic('left')} Попередній</button><button class="btn" data-adv="list">Усі листи</button><button class="btn" data-adv="read" data-n="${i + 1}" ${i + 1 < advOpened() ? '' : 'disabled'}>Наступний ${ic('right')}</button></div>`;
  openSheet(`<div class="xletter">
    <div class="xlh"><div class="xava"><img src="img/advent/cat.webp" alt=""></div><div><small>${i + 1} грудня · лист ${i + 1} з 24</small><b>${esc(ADV_TITLES[i] || '')}</b></div></div>
    <div class="xtext">${L.map(p => `<p>${esc(p)}</p>`).join('')}</div>
    <div class="xsign">${esc(ADV_SIGN[person])}</div>${nav}</div>`);
  sheetEl.firstElementChild.classList.add('paper');
}
function advList(){
  const n = advOpened(), total = 24;
  let h = `<h2 class="xlisth">Листи від Томека <small>${n} з ${total}</small></h2><div class="xlist">`;
  for (let i = 0; i < n; i++) h += `<button data-adv="read" data-n="${i}"><i>${i + 1}</i><span>${esc(ADV_TITLES[i])}</span>${ic('right')}</button>`;
  for (let i = n; i < Math.min(n + 3, total); i++) h += `<div class="lock"><i>${i + 1}</i><span>${i + 1} грудня</span>${ic('lock')}</div>`;
  if (total - n > 3) h += `<p class="more">… ще ${total - n - 3}</p>`;
  h += `</div>${ADV_TEST ? `<button class="btn xreset" data-adv="reset">Почати адвент спочатку (тест)</button>` : ''}`;
  openSheet(h); sheetEl.firstElementChild.classList.add('paper');
}
function advHang(){
  closeSheet();
  const i = advOpened(); S.advent = {opened: i + 1}; save(); render();
  const img = document.querySelector(`#xlay img[data-i="${i}"]`), sc = document.getElementById('xscene');
  const after = () => { if (advAvail() - advOpened() > 0) setTimeout(() => advLetter(advOpened(), 'new'), 700); };
  if (!img || !sc || advStill()){ after(); return; }
  sc.scrollIntoView({block: 'nearest', behavior: 'smooth'});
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
    advHop(document.getElementById('xcat'), false); after();
  });
}

/* жива сцена: бульбашки, стрибки, мурчання, сніг, вогонь */
let advBubT = 0;
function advBubble(x, y, text){
  const sc = document.getElementById('xscene'); if (!sc) return;
  sc.querySelectorAll('.xbub').forEach(b => b.remove()); clearTimeout(advBubT);
  const b = document.createElement('div'); b.className = 'xbub'; b.textContent = text; b.style.left = Math.min(78, Math.max(22, x)) + '%'; b.style.top = y + '%';
  sc.appendChild(b); advBubT = setTimeout(() => b.remove(), 2800);
}
function advHop(el, big){ if (advStill() || !el) return; el.animate([{transform: 'none'}, {transform: `translateY(${big ? -22 : -10}px) scale(1.04,.96)`, offset: .4}, {transform: 'translateY(0) scale(1.06,.92)', offset: .8}, {transform: 'none'}], {duration: big ? 650 : 450, easing: 'ease-out'}); }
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
function advSize(cv, dims){ const r = cv.getBoundingClientRect(), dpr = devicePixelRatio || 1; cv.width = Math.max(1, r.width * dpr); cv.height = Math.max(1, r.height * dpr); const c = cv.getContext('2d'); c.setTransform(dpr, 0, 0, dpr, 0, 0); return [r.width, r.height, c]; }
function advMount(){
  const sn = document.getElementById('xsnow'), fc = document.getElementById('xfire'); if (!sn || !fc) return;
  [ADV.sw, ADV.sh, ADV.sx] = advSize(sn); [ADV.fw, ADV.fh, ADV.fx] = advSize(fc);
  ADV.flakes = []; ADV.target = 14 + Math.min(advAvail(), 24) * 3;
  if (!ADV.run){ ADV.run = true; requestAnimationFrame(advTick); }
}
function advFlake(top){ return {x: Math.random() * ADV.sw, y: top ? -5 : Math.random() * ADV.sh, r: .7 + Math.random() * 1.9, v: .25 + Math.random() * .45, a: Math.random() * 6.28, w: .4 + Math.random() * .8, tw: Math.random() * 6.28}; }
function advTick(){
  const sn = document.getElementById('xsnow'), fc = document.getElementById('xfire');
  if (!sn || !fc || document.hidden){ ADV.run = false; return; }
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
  ADV.gust *= .97; if (ADV.gust < .02) ADV.gust = 0;
  const {fw: FW, fh: FH, fx} = ADV; ADV.ft++;
  for (let k = 0; k < 4; k++) ADV.parts.push({x: FW * (.25 + Math.random() * .7), y: FH * .9, vx: (Math.random() - .5) * .25, vy: -(.35 + Math.random() * .6), r: FW * (.09 + Math.random() * .1), life: 1, d: .018 + Math.random() * .02});
  if (ADV.burst > 0){ ADV.burst--; for (let k = 0; k < 2; k++) ADV.parts.push({x: FW * (.3 + Math.random() * .6), y: FH * .85, vx: (Math.random() - .5) * 1.4, vy: -(1.2 + Math.random() * 1.6), r: 1.2 + Math.random() * 1.2, life: 1, d: .008 + Math.random() * .008, em: 1}); }
  if (Math.random() < .06) ADV.parts.push({x: FW * (.3 + Math.random() * .6), y: FH * .82, vx: (Math.random() - .5) * .5, vy: -(.6 + Math.random() * .7), r: 1 + Math.random() * .9, life: 1, d: .006 + Math.random() * .006, em: 1});
  fx.globalCompositeOperation = 'source-over'; fx.clearRect(0, 0, FW, FH); fx.globalCompositeOperation = 'lighter';
  for (const p of ADV.parts){
    p.x += p.vx + (p.em ? Math.sin((ADV.ft + p.y) * .05) * .3 : 0); p.y += p.vy; p.life -= p.d;
    if (p.em){ fx.fillStyle = `rgba(255,${180 + 60 * p.life | 0},120,${Math.max(0, p.life)})`; fx.beginPath(); fx.arc(p.x, p.y, p.r, 0, 6.283); fx.fill(); continue; }
    const rr = Math.max(.1, p.r * (.4 + p.life * .7)), g = fx.createRadialGradient(p.x, p.y, 0, p.x, p.y, rr), a = Math.max(0, p.life) * .5;
    g.addColorStop(0, `rgba(255,${200 + 40 * p.life | 0},${110 * p.life | 0},${a})`); g.addColorStop(.5, `rgba(255,${110 + 60 * p.life | 0},30,${a * .55})`); g.addColorStop(1, 'rgba(200,40,0,0)');
    fx.fillStyle = g; fx.beginPath(); fx.arc(p.x, p.y, rr, 0, 6.283); fx.fill();
  }
  ADV.parts = ADV.parts.filter(p => p.life > 0 && p.y > -10);
  const gl = document.getElementById('xglow'); if (gl) gl.style.opacity = (.72 + .18 * Math.sin(ADV.ft * .13) + .1 * Math.sin(ADV.ft * .37) + .06 * (Math.random() - .5)).toFixed(3);
  if (advStill()){ ADV.run = false; return; }
  requestAnimationFrame(advTick);
}
document.addEventListener('visibilitychange', () => { if (!document.hidden && document.getElementById('xsnow') && !ADV.run){ ADV.run = true; requestAnimationFrame(advTick); } });
addEventListener('resize', () => { if (document.getElementById('xsnow')) advMount(); });
setInterval(() => {
  const sc = document.getElementById('xscene'); if (!sc || document.hidden || !sheetEl.hidden || sc.querySelector('.xbub')) return;
  const p = advPose(); advHop(document.getElementById('xcat'), false); if (Math.random() < .5) advBubble(p.x + p.w / 2, p.y, new Date().getHours() < 5 ? 'Хрр… 💤' : advPick(ADV_IDLE));
}, 14000);

document.addEventListener('click', e => {
  const t = e.target.closest('[data-adv]'); if (!t) return;
  const a = t.dataset.adv, p = advPose();
  if (a === 'open') advLetter(advOpened(), 'new');
  else if (a === 'hang') advHang();
  else if (a === 'list') advList();
  else if (a === 'read'){ const n = +t.dataset.n; if (n >= 0 && n < advOpened()) advLetter(n, 'read'); }
  else if (a === 'reset'){ S.advent = {opened: 0}; save(); closeSheet(); render(); }
  else if (a === 'cat'){ advHop(t, true); advPurr(); advBubble(p.x + p.w / 2, p.y, advSay()); }
  else if (a === 'sledge'){ if (!advStill()) t.animate([{rotate: '0deg'}, {rotate: '-6deg'}, {rotate: '5deg'}, {rotate: '-3deg'}, {rotate: '0deg'}], {duration: 600}); advBubble(50, 68, advPick(ADV_SLEDGE)); }
  else if (a === 'tree'){ const os = document.querySelectorAll('#xlay img.o'); os.forEach(im => { im.classList.remove('jing'); void im.offsetWidth; im.classList.add('jing'); setTimeout(() => im.classList.remove('jing'), 720); }); if (!os.length) advBubble(20, 30, 'Тут поки порожньо. Відкрий лист.'); }
  else if (a === 'fire') ADV.burst = 40;
  else if (a === 'window'){ ADV.gust = 4; advHop(document.getElementById('xcat'), false); }
});
