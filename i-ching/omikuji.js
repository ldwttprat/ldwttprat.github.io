/* Translations from the photographed slip; one shared reading panel. */
(() => {
  const root = document.querySelector('.omikuji-annotation');
  if (!root) return;
  const sections = [
  {
    "id": "figure",
    "title": "The printed hexagram",
    "ja": "天水訟",
    "en": "The printed hexagram is Heaven above Water, Conflict. Curiously, the name and reading on this slip describe Water above Wind, hexagram 48, The Well. A printing error may explain the difference."
  },
  {
    "id": "reading",
    "title": "水風井 · The Well",
    "ja": "いうなれば、井戸にツルベをさげて水をくみあげようとする掛です。井戸はくんでもかれるものでもありませんし、またくまずにおいてもあふれることもありません。ですから今週は心を平静にしていれば前週につづいて好調を持続することができます。縁談などもあせらないこと。",
    "en": "The image, so to speak, is of lowering a bucket into a well to draw water. Drawing from the well does not dry it up, and leaving it undrawn does not make it overflow. So this week, if you keep calm, you can continue the favorable course of the previous week. Don’t hurry marriage arrangements, either."
  },
  {
    "id": "hopes",
    "title": "Hopes",
    "ja": "希望\n始に樹てた目的通り懸命に進まれたし、貴方の真面目は必ず好結果を生む。",
    "en": "Work diligently toward the goal you set at the start. Your earnestness will bring good results."
  },
  {
    "id": "marriage",
    "title": "Marriage",
    "ja": "結婚\n時期を問いませんが、ちょっと情に弱い方ですから、冷静な心を持って良縁を選択なさい。",
    "en": "The timing is not restricted, but you are somewhat swayed by feeling. Keep a cool head and choose a good match."
  },
  {
    "id": "health",
    "title": "Health",
    "ja": "病気\n注意して養生なさい。大丈夫です。",
    "en": "Take care and look after your health. You’ll be all right."
  },
  {
    "id": "absent",
    "title": "Someone who has left home",
    "ja": "家出人\n帰って来るが当分の間便りありません。",
    "en": "The person who has left home will return, but there will be no news for a while."
  },
  {
    "id": "lawsuit",
    "title": "Lawsuits",
    "ja": "訴訟\n勝って損をすることになるから、示談がよろしい。",
    "en": "You would win but suffer a loss, so a settlement would be better."
  },
  {
    "id": "travel",
    "title": "Travel",
    "ja": "旅行\n一人でなく連れがあれば尚宜しい。",
    "en": "Better still if you have someone to travel with."
  },
  {
    "id": "birth",
    "title": "Childbirth",
    "ja": "出産\n男の子です。安産ですから安心なさい。",
    "en": "A boy. The birth will be easy, so don’t worry."
  },
  {
    "id": "lost",
    "title": "Lost objects",
    "ja": "紛失\n少々遅れるでしょうが出ます。安心せよ。",
    "en": "The lost item will turn up, though it may take a little time. Don’t worry."
  },
  {
    "id": "move",
    "title": "Moving",
    "ja": "移転\n一寸おくらした方がよろしい。",
    "en": "Better to postpone the move a little."
  },
  {
    "id": "waiting",
    "title": "The person you are waiting for",
    "ja": "待人\n来ますが、当方から尋ねるのもよいでしょう。",
    "en": "The person you are waiting for will come, but you could also seek them out yourself."
  },
  {
    "id": "money",
    "title": "Money arrangements",
    "ja": "金談\n少しは出来ますが全部は一寸困難かも知れません。",
    "en": "You can arrange some of the money, but the full amount may be difficult."
  },
  {
    "id": "exams",
    "title": "Exams",
    "ja": "試験\n大丈夫ですが、今一段の努力を要す。",
    "en": "You’ll be all right, but another push is needed."
  },
  {
    "id": "love",
    "title": "Love",
    "ja": "恋愛\n順調に行きましょう。楽しみにしていなさい。",
    "en": "Things should go smoothly. You can look forward to it."
  },
  {
    "id": "work",
    "title": "Suitable work",
    "ja": "適業\n手先極めて器用な生れですから工芸美術写真師方面、又商業にも才を表わす事が出来ます。会社員も可、婦人の方は専門的技術（洋裁等）を要する仕事ならよろしい。",
    "en": "You were born very dexterous, so you can show talent in crafts, the arts, photography, or business. Company work is also suitable. For women, work requiring specialized skills, such as dressmaking, would be suitable."
  },
  {
    "id": "imprint",
    "title": "The imprint",
    "ja": "高嶋易断所　高嶋秀峯",
    "en": "The divination establishment and name printed at the end of the slip."
  }
];
  const canvas = root.querySelector('.omikuji-canvas');
  const picker = root.querySelector('#omikuji-section');
  const panel = root.querySelector('.omikuji-note');
  const buttons = new Map();
  const advice = sections.filter(item => !['reading','figure','imprint'].includes(item.id));
  const pointers = [
    {id:'reading', number:'1', label:'The reading', x:79.12, y:3.3, path:'M2100 80 V555 H2010'},
    {id:'hopes', number:'2', label:'Topics on the slip', x:43.24, y:3.3, path:'M1081 80 V245'},
    {id:'figure', number:'3', label:'The printed hexagram', x:79.12, y:96, path:'M1978 1160 V910'},
    {id:'imprint', number:'4', label:'The imprint', x:11.04, y:96, path:'M276 1160 V1020'}
  ];
  const svg = document.createElementNS('http://www.w3.org/2000/svg','svg');
  svg.setAttribute('viewBox','0 0 2500 1240');
  svg.classList.add('omikuji-leaders');
  svg.setAttribute('aria-hidden','true');
  svg.innerHTML = '<defs><marker id="omikuji-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M1 1L8 5L1 9" fill="none" stroke="context-stroke" stroke-width="1.3"/></marker></defs>';
  canvas.append(svg);
  function select(id, reveal = false) {
    const section = sections.find(item => item.id === id);
    if (!section) return;
    const isAdvice = advice.includes(section);
    const group = isAdvice ? 'hopes' : id;
    buttons.forEach((button,key) => button.setAttribute('aria-pressed',String(key === group)));
    svg.querySelectorAll('[data-section]').forEach(path => path.classList.toggle('is-active',path.dataset.section === group));
    const japanese = section.ja.split('\n');
    const titleJa = isAdvice ? japanese.shift() : id === 'reading' ? '水風井' : id === 'imprint' ? section.ja : '';
    panel.querySelector('.omikuji-title-ja').textContent = titleJa;
    panel.querySelector('.omikuji-title-en').textContent = id === 'reading' ? 'The Well' : section.title;
    root.querySelector('.omikuji-advice-picker').hidden = !isAdvice;
    root.querySelector('.omikuji-hexagram').hidden = id !== 'figure';
    panel.classList.toggle('has-hexagram',id === 'figure');
    if (isAdvice) picker.value = id;
    panel.querySelector('.omikuji-japanese').textContent = isAdvice ? japanese.join('\n') : id === 'imprint' ? '' : section.ja;
    panel.querySelector('.omikuji-english').textContent = section.en;
    if (reveal) panel.scrollIntoView({block:'nearest',behavior:'instant'});
  }
  pointers.forEach(pointer => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'omikuji-pointer';
    button.setAttribute('aria-label', pointer.label);
    button.setAttribute('aria-controls','omikuji-note');
    button.innerHTML = `<span>${pointer.number}</span>${pointer.label}`;
    Object.assign(button.style,{left:`${pointer.x}%`,top:`${pointer.y}%`});
    button.addEventListener('click',() => select(pointer.id,true));
    canvas.append(button);
    buttons.set(pointer.id,button);
    const path = document.createElementNS('http://www.w3.org/2000/svg','path');
    path.setAttribute('d',pointer.path);
    path.setAttribute('marker-end','url(#omikuji-arrow)');
    path.dataset.section = pointer.id;
    svg.append(path);
  });
  advice.forEach(section => {
    const option = document.createElement('option');
    option.value = section.id;
    option.textContent = `${section.ja.split('\n')[0]} · ${section.title}`;
    picker.append(option);
  });
  picker.addEventListener('change',() => select(picker.value));
  root.querySelectorAll('[data-annotation-ui]').forEach(element => element.hidden = false);
  select('reading');
})();
