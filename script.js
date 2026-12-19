/* ===== Літера — скрипт і дані =====
   Усі дані (письменники, терміни, хронологія, тест, завдання) зібрані тут.
   Щоб додати письменника чи питання — додайте об'єкт у відповідний масив. */

const WRITERS = [
  {
    id: "shevchenko", name: "Тарас Шевченко", years: "1814–1861", era: "xix",
    eraLabel: "Класика XIX ст.", genre: "Поезія, живопис", place: "с. Моринці, Київщина",
    color: "c-blue", motif: "m-book", sig: "Кобзар (1840)",
    summary: "Поет і художник, який став символом українського слова. Народився у кріпацькій родині, викуплений з неволі 1838 року.",
    works: ["«Катерина» (1838)", "«Кобзар» (1840)", "«Гайдамаки» (1841)", "«Кавказ» (1845)", "«Заповіт» (1845)"],
    facts: [
      "Перший «Кобзар» вийшов у Петербурзі 1840 року.",
      "«Заповіт» написано 25 грудня 1845 року в Переяславі.",
      "Похований у Каневі, на Чернечій (Тарасовій) горі."
    ],
    focus: "Поєднує фольклорну пісенність з політичною та історичною темою; ключові образи — доля, воля, мати, Україна.",
    study: ["Які образи в «Заповіті» найважливіші і чому?", "Чим «Кобзар» 1840 року змінив українську літературу?", "Як у творах Шевченка поєднано особисте й національне?"]
  },
  {
    id: "lesya", name: "Леся Українка", years: "1871–1913", era: "xx",
    eraLabel: "Межа століть", genre: "Поезія, драма", place: "Новоград-Волинський (нині Звягель)",
    color: "c-lilac", motif: "m-leaf", sig: "Лісова пісня (1911)",
    summary: "Поетеса і драматургиня, справжнє ім'я — Лариса Косач. Писала про силу духу, вибір і відповідальність.",
    works: ["«Contra spem spero!» (1890)", "«Кассандра»", "«Лісова пісня» (1911)"],
    facts: [
      "Псевдонім — Леся Українка; справжнє ім'я — Лариса Петрівна Косач.",
      "Її мати, письменниця Олена Пчілка, підтримувала літературні заняття доньки.",
      "Померла 1913 року в Сурамі (Грузія)."
    ],
    focus: "Драматична поема, символізм, міфологічні й фольклорні образи, тема внутрішньої сили людини.",
    study: ["Як розуміти назву «Contra spem spero!»?", "Які образи природи у «Лісовій пісні» мають символічне значення?", "Чим драматична поема відрізняється від звичайної драми?"]
  },
  {
    id: "hohol", name: "Микола Гоголь", years: "1809–1852", era: "xix",
    eraLabel: "Класика XIX ст.", genre: "Проза, драматургія", place: "Великі Сорочинці, Полтавщина",
    color: "c-night", motif: "m-moon", sig: "Вечори на хуторі біля Диканьки",
    summary: "Письменник українського походження, що писав переважно російською. Українські вірування, пісні та побут пронизують його ранні твори.",
    works: ["«Вечори на хуторі біля Диканьки» (1831–1832)", "«Миргород» (1835): «Тарас Бульба», «Вій»", "«Ревізор» (1836)", "«Мертві душі» (1842)"],
    facts: [
      "Народився 1 квітня 1809 року у Великих Сорочинцях.",
      "У збірці «Вечори на хуторі біля Диканьки» поєднано гумор, фольклор і містику.",
      "Помер 1852 року в Москві."
    ],
    focus: "Контраст святкового й моторошного, народні перекази про нечисту силу, гумор і гротеск.",
    study: ["Які фольклорні мотиви ви бачите у «Вечорах…»?", "Як автор створює атмосферу страшного й смішного водночас?", "Чому Гоголя вважають письменником двох культур?"]
  },
  {
    id: "stus", name: "Василь Стус", years: "1938–1985", era: "xx",
    eraLabel: "XX ст.", genre: "Поезія, переклад", place: "с. Рахнівка, Вінниччина",
    color: "c-sky", motif: "m-tree", sig: "Зимові дерева (1970)",
    summary: "Поет-шістдесятник і правозахисник. Його лірика — про самотність, свободу та вірність собі.",
    works: ["«Зимові дерева» (1970)", "«Веселий цвинтар»", "«Палімпсести»"],
    facts: [
      "Збірка «Зимові дерева» вийшла 1970 року.",
      "Помер 4 вересня 1985 року в таборі в Кучині (Пермська область).",
      "Перепохований у Києві, на Байковому кладовищі, 19 листопада 1989 року."
    ],
    focus: "Філософська лірика, напружений внутрішній монолог, тема волі й особистого вибору.",
    study: ["Що означає образ зимових дерев у назві збірки?", "Як біографія поета впливає на прочитання віршів?", "Чим Стус близький до інших шістдесятників?"]
  },
  {
    id: "kostenko", name: "Ліна Костенко", years: "нар. 1930", era: "xx",
    eraLabel: "XX ст.", genre: "Поезія, роман у віршах", place: "Ржищів, Київщина",
    color: "c-sun", motif: "m-wreath", sig: "Маруся Чурай (1979)",
    summary: "Шістдесятниця, авторка інтелектуальної лірики та історичних творів у віршах.",
    works: ["«Проміння землі» (1957)", "«Маруся Чурай» (1979)", "«Берестечко» (1999)", "«Записки українського самашедшого» (2010)"],
    facts: [
      "«Маруся Чурай» — історичний роман у віршах; за нього авторка отримала Шевченківську премію 1987 року.",
      "У 1960–70-х її книжки довго не друкували.",
      "«Берестечко» присвячено битві 1651 року."
    ],
    focus: "Історична пам'ять, моральний вибір, роздуми про долю митця й народу.",
    study: ["Що таке «роман у віршах» і чим він цікавий?", "Який вибір постає перед героїнею «Марусі Чурай»?", "Як Костенко працює з історичною темою?"]
  },
  {
    id: "drach", name: "Іван Драч", years: "1936–2018", era: "xx",
    eraLabel: "XX ст.", genre: "Поезія, кіносценарії", place: "с. Теліжинці, Київщина",
    color: "c-coral", motif: "m-sun", sig: "Соняшник (1962)",
    summary: "Поетичний лідер шістдесятників, поет-експериментатор. Дебютна збірка «Соняшник» зробила його знаним.",
    works: ["«Соняшник» (1962)", "«Протуберанці серця» (1965)", "«Корінь і крона» (1974)", "«Чорнобильська мадонна» (1987)"],
    facts: [
      "Шевченківську премію отримав 1976 року за збірку «Корінь і крона».",
      "Герой України (2006).",
      "Автор сценаріїв до фільмів «Криниця для спраглих» та «Камінний хрест»."
    ],
    focus: "Яскрава метафоричність, поєднання народнопоетичного й наукового образного ряду, оновлення жанру балади.",
    study: ["Чому «Соняшник» вважають програмною збіркою?", "Які метафори Драча здаються вам найсміливішими?", "Як Драч оновлює жанр балади?"]
  },
  {
    id: "humeniuk", name: "Борис Гуменюк", years: "нар. 1965", era: "now",
    eraLabel: "Сучасність", genre: "Поезія, проза, живопис", place: "с. Острів, Тернопільщина",
    color: "c-mint", motif: "m-lines", sig: "Вірші з війни (2015)",
    summary: "Поет, прозаїк і художник, учасник російсько-української війни (позивний «Кармелюк»). Одна з ключових постатей сучасної ветеранської літератури.",
    works: ["«Спосіб захисту» (1993)", "«Лук'янівка» (2005)", "«Острів» (2006)", "«Вірші з війни» (2015)"],
    facts: [
      "Народився 30 січня 1965 року в селі Острів на Тернопільщині.",
      "Дебютував поетичною збіркою «Спосіб захисту» (1993).",
      "У «Віршах з війни» використовує верлібр — вільний вірш."
    ],
    focus: "Рефлексія й самоаналіз, внутрішні сюжети, верлібр; проза «Соняхи» дослідники називають поезією в прозі.",
    study: ["Чому для розмови про війну обрано верлібр?", "Що змінюється, коли про війну пише той, хто в ній був?", "Що таке «поезія в прозі» на прикладі «Соняхів»?"]
  }
];

const TERMS = [
  ["Балада", "Ліро-епічний твір із напруженим сюжетом, часто про драматичну подію."],
  ["Верлібр", "Вільний вірш без рими й сталого розміру; тримається на ритмі думки."],
  ["Метафора", "Перенесення ознак одного явища на інше за подібністю."],
  ["Епітет", "Образне означення, що підкреслює ознаку предмета чи явища."],
  ["Порівняння", "Зіставлення двох явищ за спільною ознакою (з прийменниками «як», «мов», «наче»)."],
  ["Символ", "Образ, що має додаткове, узагальнене значення: дерево, сонце, шлях."],
  ["Поема", "Великий віршований твір із сюжетом чи розгорнутим ліричним змістом."],
  ["Роман у віршах", "Великий епічний твір, написаний віршованою мовою."],
  ["Драма-феєрія", "П'єса з фантастичними, казковими елементами."],
  ["Шістдесятники", "Покоління митців, що увійшли в літературу на початку 1960-х і відновили новаторство та національну тему."],
  ["Ліричний герой", "Образ людини, чиї переживання передає вірш; не завжди збігається з автором."],
  ["Фольклоризм", "Використання мотивів, образів і форм народної творчості."],
  ["Поезія в прозі", "Прозовий текст, що має образність, ритм і настрій вірша."],
  ["Тема", "Коло подій і явищ життя, про які йдеться у творі."],
  ["Ідея", "Головна думка твору, яку автор хоче донести до читача."],
  ["Мотив", "Повторюваний сталий елемент змісту: розлука, дорога, вибір."],
  ["Сюжет", "Послідовність подій у творі."],
  ["Конфлікт", "Зіткнення характерів, поглядів чи обставин, що рухає дію."],
  ["Антитеза", "Протиставлення понять чи образів для виразності."],
  ["Гротеск", "Свідоме перебільшення й поєднання реального з фантастичним."]
];

const TIMELINE = [
  ["1809", "Народився Микола Гоголь."],
  ["1814", "Народився Тарас Шевченко."],
  ["1831–1832", "Вийшли «Вечори на хуторі біля Диканьки» Гоголя."],
  ["1840", "У Петербурзі вийшов перший «Кобзар» Шевченка."],
  ["1845", "Шевченко пише «Заповіт»."],
  ["1871", "Народилася Леся Українка."],
  ["1911", "Леся Українка завершує «Лісову пісню»."],
  ["1938", "Народився Василь Стус."],
  ["1962", "Дебютна збірка Івана Драча «Соняшник»."],
  ["1970", "Вийшла збірка Василя Стуса «Зимові дерева»."],
  ["1979", "Ліна Костенко видає роман у віршах «Маруся Чурай»."],
  ["1985", "Помер Василь Стус."],
  ["1993", "Борис Гуменюк дебютує збіркою «Спосіб захисту»."],
  ["2005", "Вийшов роман Бориса Гуменюка «Лук'янівка»."],
  ["2015", "Вийшла збірка Бориса Гуменюка «Вірші з війни»."],
  ["2018", "Помер Іван Драч."]
];

const QUIZ = [
  { q: "Хто автор дебютної збірки «Соняшник» (1962)?", o: ["Іван Драч", "Василь Стус", "Борис Гуменюк", "Ліна Костенко"], a: 0, e: "«Соняшник» — перша збірка Івана Драча, поета-шістдесятника." },
  { q: "У якому році вийшов перший «Кобзар» Шевченка?", o: ["1830", "1840", "1845", "1861"], a: 1, e: "Перший «Кобзар» побачив світ 1840 року в Петербурзі." },
  { q: "Де народився Микола Гоголь?", o: ["Диканька", "Миргород", "Великі Сорочинці", "Полтава"], a: 2, e: "Гоголь народився 1809 року у Великих Сорочинцях на Полтавщині." },
  { q: "Яке справжнє ім'я Лесі Українки?", o: ["Олена Пчілка", "Лариса Косач", "Ольга Кобилянська", "Марія Вілінська"], a: 1, e: "Леся Українка — літературний псевдонім Лариси Косач." },
  { q: "Яка книга Ліни Костенко є романом у віршах (1979)?", o: ["«Берестечко»", "«Маруся Чурай»", "«Проміння землі»", "«Лісова пісня»"], a: 1, e: "«Маруся Чурай» — історичний роман у віршах." },
  { q: "Яку форму вірша використовує Борис Гуменюк у «Віршах з війни»?", o: ["Рондо", "Сонет", "Баладу", "Верлібр"], a: 3, e: "У збірці переважає верлібр — вільний вірш без рими й сталого розміру." },
  { q: "Хто автор збірки «Зимові дерева» (1970)?", o: ["Іван Драч", "Тарас Шевченко", "Борис Гуменюк", "Василь Стус"], a: 3, e: "«Зимові дерева» — збірка Василя Стуса." },
  { q: "До якої збірки Гоголя входять «Тарас Бульба» і «Вій»?", o: ["«Вечори на хуторі біля Диканьки»", "«Арабески»", "«Миргород»", "«Мертві душі»"], a: 2, e: "Обидві повісті входять до збірки «Миргород» (1835)." },
  { q: "Який роман Бориса Гуменюка вийшов 2005 року?", o: ["«Лук'янівка»", "«Спосіб захисту»", "«Вірші з війни»", "«Ніж у сонці»"], a: 0, e: "«Лук'янівка» — роман Гуменюка (2005). «Спосіб захисту» — його дебютна поетична збірка." },
  { q: "Коли помер Василь Стус?", o: ["1979", "1985", "1989", "1991"], a: 1, e: "Стус помер 4 вересня 1985 року; 1989-го його перепоховали в Києві." },
  { q: "Хто такі шістдесятники?", o: ["Письменники, яким було за шістдесят", "Автори, що писали лише про село", "Покоління, що ввійшло в літературу в 1960-х і оновило її", "Видавці перших друкованих книг"], a: 2, e: "До шістдесятників належать, зокрема, Драч, Костенко і Стус." },
  { q: "Що таке метафора?", o: ["Точне відтворення чужої мови", "Послідовність подій у часі", "Перенесення ознак одного явища на інше за подібністю", "Головна думка твору"], a: 2, e: "Метафора — прихований порівняльний образ: «соняшник — душа поета»." }
];

const MATCH = [
  ["Тарас Шевченко", "«Кобзар»"],
  ["Леся Українка", "«Лісова пісня»"],
  ["Микола Гоголь", "«Вечори на хуторі біля Диканьки»"],
  ["Ліна Костенко", "«Маруся Чурай»"],
  ["Іван Драч", "«Соняшник»"],
  ["Борис Гуменюк", "«Вірші з війни»"]
];

const TASKS = [
  "Напишіть 5 речень про лірику Івана Драча, використавши терміни «метафора» і «балада».",
  "Оберіть 5 дат із хронології та поясніть, як вони пов'язані між собою.",
  "Підготуйте слайд або інфографіку про одного письменника: 3 факти, 1 цитата (до 15 слів, з джерелом), 1 питання до класу.",
  "Прочитайте уривок із «Вечорів на хуторі біля Диканьки» й знайдіть 3 фольклорні мотиви.",
  "Запишіть 3 аргументи, чому Борис Гуменюк обирає верлібр для «Віршів з війни».",
  "Підготуйте двохвилинну розповідь «Чому цей автор важливий сьогодні»."
];

const QUOTES = [
  ["Борітеся — поборете!", "Тарас Шевченко, «Кавказ»"],
  ["І чужому научайтесь, й свого не цурайтесь.", "Тарас Шевченко, «І мертвим, і живим…»"],
  ["Contra spem spero!", "Леся Українка (1890) — «Без надії сподіваюсь»"],
  ["Учітесь, читайте.", "Тарас Шевченко, «І мертвим, і живим…»"]
];

/* ---------- допоміжне ---------- */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

function writerCard(w) {
  return `<article class="wcard">
    <div class="tile ${w.color} ${w.motif}" role="img" aria-label="Ілюстрація: ${w.name}"></div>
    <div class="wcard-body">
      <h3>${w.name}</h3>
      <div class="years">${w.years} · ${w.place}</div>
      <div class="tags"><span class="tag">${w.eraLabel}</span><span class="tag">${w.genre}</span></div>
      <p>${w.summary}</p>
      <button class="btn btn-ghost btn-sm" data-open="${w.id}">Детальніше</button>
    </div>
  </article>`;
}

/* ---------- меню ---------- */
function initNav() {
  const btn = $(".menu-btn"), nav = $(".nav");
  if (btn && nav) {
    btn.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      btn.setAttribute("aria-expanded", open);
    });
  }
  const here = location.pathname.split("/").pop() || "index.html";
  $$(".nav a:not(.btn)").forEach(a => {
    if (a.getAttribute("href") === here) a.setAttribute("aria-current", "page");
  });
}

/* ---------- головна ---------- */
function initHome() {
  const feat = $("#featured");
  if (feat) feat.innerHTML = WRITERS.filter(w => ["drach", "hohol", "humeniuk"].includes(w.id)).map(writerCard).join("");

  const tabs = $$(".tab");
  tabs.forEach(t => t.addEventListener("click", () => {
    tabs.forEach(x => x.setAttribute("aria-selected", x === t));
    $$(".panel").forEach(p => p.classList.toggle("on", p.id === t.dataset.panel));
  }));

  const q = $("#quote-text"), who = $("#quote-who"), next = $("#quote-next");
  if (q && next) {
    let i = 0;
    next.addEventListener("click", () => {
      i = (i + 1) % QUOTES.length;
      q.textContent = QUOTES[i][0];
      who.textContent = QUOTES[i][1];
    });
  }

  const counts = { writers: WRITERS.length, timeline: TIMELINE.length, quiz: QUIZ.length, terms: TERMS.length };
  $$("[data-count]").forEach(el => { el.textContent = counts[el.dataset.count]; });
}

/* ---------- письменники ---------- */
function initWriters() {
  const grid = $("#writers-grid");
  if (!grid) return;
  const search = $("#w-search"), chips = $$(".chip[data-era]"), dlg = $("#w-dialog");
  let era = "all";

  function render() {
    const term = (search.value || "").trim().toLowerCase();
    const list = WRITERS.filter(w =>
      (era === "all" || w.era === era) &&
      (!term || (w.name + " " + w.works.join(" ") + " " + w.genre).toLowerCase().includes(term)));
    grid.innerHTML = list.length ? list.map(writerCard).join("") : `<p class="empty">Нікого не знайдено. Спробуйте інше слово або скиньте фільтр.</p>`;
    $("#w-count").textContent = `Показано: ${list.length} з ${WRITERS.length}`;
  }

  chips.forEach(c => c.addEventListener("click", () => {
    era = c.dataset.era;
    chips.forEach(x => x.setAttribute("aria-pressed", x === c));
    render();
  }));
  search.addEventListener("input", render);

  function openWriter(id) {
    const w = WRITERS.find(x => x.id === id);
    if (!w) return;
    $("#dlg-top").className = `dlg-top ${w.color}`;
    $("#dlg-top").style.color = ["c-blue", "c-night"].includes(w.color) ? "#fff" : "#0e1330";
    $("#dlg-name").textContent = w.name;
    $("#dlg-meta").textContent = `${w.years} · ${w.place}`;
    $("#dlg-body").innerHTML = `
      <p>${w.summary}</p>
      <h4>Основні твори</h4><ul>${w.works.map(x => `<li>${x}</li>`).join("")}</ul>
      <h4>Факти</h4><ul>${w.facts.map(x => `<li>${x}</li>`).join("")}</ul>
      <h4>Особливості творчості</h4><p>${w.focus}</p>
      <a class="btn btn-primary btn-sm" href="materials.html#${w.id}">Конспект</a>`;
    dlg.showModal();
  }
  grid.addEventListener("click", e => { const b = e.target.closest("[data-open]"); if (b) openWriter(b.dataset.open); });
  $("#dlg-close").addEventListener("click", () => dlg.close());
  dlg.addEventListener("click", e => { if (e.target === dlg) dlg.close(); });

  render();
  const hash = location.hash.slice(1);
  if (hash) openWriter(hash);
}

/* ---------- матеріали ---------- */
function initMaterials() {
  const notes = $("#notes");
  if (!notes) return;
  notes.innerHTML = WRITERS.map(w => `
    <details class="note" id="${w.id}">
      <summary>${w.name} <span class="years">${w.years}</span></summary>
      <div class="inner two">
        <div>
          <h4>Що запам'ятати</h4>
          <ul>${w.facts.map(f => `<li>${f}</li>`).join("")}</ul>
          <h4>Твори</h4>
          <ul>${w.works.map(f => `<li>${f}</li>`).join("")}</ul>
        </div>
        <div>
          <h4>Особливості</h4><p>${w.focus}</p>
          <h4>Запитання для обговорення</h4>
          <ul>${w.study.map(f => `<li>${f}</li>`).join("")}</ul>
        </div>
      </div>
    </details>`).join("");
  const target = location.hash && $(location.hash);
  if (target && target.tagName === "DETAILS") { target.open = true; target.scrollIntoView(); }

  const terms = $("#terms");
  const termSearch = $("#t-search");
  function renderTerms() {
    const v = termSearch.value.trim().toLowerCase();
    const list = TERMS.filter(t => !v || (t[0] + " " + t[1]).toLowerCase().includes(v));
    terms.innerHTML = list.length ? list.map(t => `<div class="term"><h3>${t[0]}</h3><p>${t[1]}</p></div>`).join("") : `<p class="empty">Такого терміна поки немає.</p>`;
  }
  termSearch.addEventListener("input", renderTerms);
  renderTerms();

  $("#timeline").innerHTML = TIMELINE.map(t => `<li><b>${t[0]}</b><span>${t[1]}</span></li>`).join("");

  const tabs = $$(".tab"), sections = $$("[data-tabpanel]");
  function show(id) {
    tabs.forEach(t => t.setAttribute("aria-selected", t.dataset.tab === id));
    sections.forEach(s => { s.hidden = s.dataset.tabpanel !== id; });
  }
  tabs.forEach(t => t.addEventListener("click", () => show(t.dataset.tab)));
  show("notes");
}

/* ---------- завдання ---------- */
function initTasks() {
  const quiz = $("#quiz");
  if (!quiz) return;
  let i = 0, score = 0, wrong = [];

  function renderQ() {
    const item = QUIZ[i];
    $("#q-bar").style.width = `${(i / QUIZ.length) * 100}%`;
    quiz.innerHTML = `
      <p class="years">Питання ${i + 1} з ${QUIZ.length}</p>
      <h3>${item.q}</h3>
      <div class="opts">${item.o.map((o, k) => `<button class="opt" data-k="${k}">${o}</button>`).join("")}</div>
      <p class="feedback" id="fb" aria-live="polite"></p>
      <button class="btn btn-primary" id="next" disabled>${i === QUIZ.length - 1 ? "Показати результат" : "Далі"}</button>`;
    $$(".opt", quiz).forEach(b => b.addEventListener("click", () => {
      const k = +b.dataset.k;
      $$(".opt", quiz).forEach(x => x.disabled = true);
      $$(".opt", quiz)[item.a].classList.add("ok");
      if (k === item.a) { score++; $("#fb").textContent = "Правильно. " + item.e; }
      else { b.classList.add("bad"); wrong.push(item); $("#fb").textContent = "Не зовсім. " + item.e; }
      $("#next").disabled = false;
      $("#next").focus();
    }));
    $("#next").addEventListener("click", () => { i++; i < QUIZ.length ? renderQ() : renderResult(); });
  }

  function renderResult() {
    $("#q-bar").style.width = "100%";
    const pct = Math.round((score / QUIZ.length) * 100);
    const note = pct >= 85 ? "Чудовий результат." : pct >= 60 ? "Добре. Повторіть конспекти й спробуйте ще раз." : "Почніть з розділу «Матеріали» і повертайтеся.";
    quiz.innerHTML = `
      <p class="score">${score} / ${QUIZ.length}</p>
      <p>${note}</p>
      ${wrong.length ? `<h4>Над чим попрацювати</h4><ul>${wrong.map(w => `<li><b>${w.q}</b><br>${w.o[w.a]} — ${w.e}</li>`).join("")}</ul>` : ""}
      <button class="btn btn-primary" id="again">Пройти ще раз</button>`;
    $("#again").addEventListener("click", () => { i = 0; score = 0; wrong = []; renderQ(); });
  }
  renderQ();

  /* відповідність */
  const box = $("#match");
  const left = MATCH.map(m => m[0]);
  const right = MATCH.map(m => m[1]).sort(() => Math.random() - 0.5);
  let picked = null, done = 0;
  box.innerHTML = `<div class="match-col" style="display:grid;gap:12px">${left.map(l => `<button data-side="l">${l}</button>`).join("")}</div>
                   <div class="match-col" style="display:grid;gap:12px">${right.map(r => `<button data-side="r">${r}</button>`).join("")}</div>`;
  box.classList.add("match");
  box.addEventListener("click", e => {
    const b = e.target.closest("button");
    if (!b || b.classList.contains("done")) return;
    if (b.dataset.side === "l") {
      $$("button[data-side=l]", box).forEach(x => x.classList.remove("sel"));
      b.classList.add("sel"); picked = b; return;
    }
    if (!picked) { $("#match-msg").textContent = "Спершу оберіть письменника ліворуч."; return; }
    const pair = MATCH.find(m => m[0] === picked.textContent);
    if (pair[1] === b.textContent) {
      picked.classList.remove("sel"); picked.classList.add("done"); b.classList.add("done");
      picked = null; done++;
      $("#match-msg").textContent = done === MATCH.length ? "Усі пари знайдено." : `Знайдено пар: ${done} з ${MATCH.length}`;
    } else {
      b.classList.add("wrong");
      $("#match-msg").textContent = "Це не та пара. Спробуйте ще.";
      setTimeout(() => b.classList.remove("wrong"), 700);
    }
  });

  /* творчі завдання */
  const list = $("#todo"), KEY = "litera-tasks";
  let saved = [];
  try { saved = JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { saved = []; }
  list.innerHTML = TASKS.map((t, k) => `<li><label><input type="checkbox" data-k="${k}" ${saved.includes(k) ? "checked" : ""}><span>${t}</span></label></li>`).join("");
  function progress() {
    const n = $$("input:checked", list).length;
    $("#todo-count").textContent = `Виконано: ${n} з ${TASKS.length}`;
    $("#todo-bar").style.width = `${(n / TASKS.length) * 100}%`;
    try { localStorage.setItem(KEY, JSON.stringify($$("input:checked", list).map(x => +x.dataset.k))); } catch (e) { /* без збереження */ }
  }
  list.addEventListener("change", progress);
  progress();
}

/* ---------- джерела ---------- */
function initSources() {
  $$("[data-copy]").forEach(b => b.addEventListener("click", async () => {
    const text = b.closest(".cite").querySelector("p").textContent.trim();
    try { await navigator.clipboard.writeText(text); b.textContent = "Скопійовано"; }
    catch (e) { b.textContent = "Виділіть і скопіюйте вручну"; }
    setTimeout(() => { b.textContent = "Копіювати"; }, 1800);
  }));
}

document.addEventListener("DOMContentLoaded", () => {
  initNav(); initHome(); initWriters(); initMaterials(); initTasks(); initSources();
});
