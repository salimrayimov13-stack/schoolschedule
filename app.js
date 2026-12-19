/* app.js — «Jadval»: язык (UZ/RU), тема и цвет, расписание.
   Статическая версия: без сервера, базы данных и входа. Настройки хранятся в браузере. */
(function () {
  "use strict";

  /* =========================================================
     Данные
     ========================================================= */
  const LS_KEY = "jadval-prefs";
  const DEFAULTS = { theme: "light", accent: "blue", lang: "uz", last_class: null };

  // Цвета для кружков выбора: [светлая тема, тёмная тема]
  const ACCENT_COLORS = {
    blue:   { light: "#3b5bdb", dark: "#1e3a8a" },
    red:    { light: "#e03131", dark: "#7f1d1d" },
    green:  { light: "#2f9e44", dark: "#166534" },
    purple: { light: "#7048e8", dark: "#4c1d95" },
    orange: { light: "#f76707", dark: "#9a3412" },
    teal:   { light: "#0c8599", dark: "#115e69" }
  };

  const BELLS = ["08:00–08:45", "08:55–09:40", "09:50–10:35", "10:55–11:40", "11:50–12:35", "12:45–13:30"];

  const I18N = {
    uz: {
      "nav.schedule": "Jadval",
      "nav.customize": "Moslashtirish",
      "footer.text": () => "© " + new Date().getFullYear() + " Jadval. Barcha huquqlar himoyalangan.",
      "title.schedule": "Jadval — Dars jadvali",
      "title.customize": "Jadval — Moslashtirish",
      "err.data": "Jadval ma'lumotlari (data.js) topilmadi. Fayl index.html bilan bir papkada bo'lishi kerak.",

      "schedule.title": "Dars jadvali",
      "schedule.subtitle": "Parallel va sinfni tanlang — butun hafta jadvali ko'rinadi.",
      "label.grade": "Parallel",
      "label.class": "Sinf",
      "ph.grade": "Parallelni tanlang",
      "ph.class": "Sinfni tanlang",
      "hint.pick": "Jadvalni ko'rish uchun parallel va sinfni tanlang.",
      "table.week": "Haftalik jadval",
      "table.lesson": "Dars",
      "table.today": "Bugun",
      "grade.label": (n) => n + "-sinflar",
      "day.1": "Dushanba",
      "day.2": "Seshanba",
      "day.3": "Chorshanba",
      "day.4": "Payshanba",
      "day.5": "Juma",

      "s.math": "Matematika",
      "s.algebra": "Algebra",
      "s.geometry": "Geometriya",
      "s.native": "Ona tili",
      "s.literature": "Adabiyot",
      "s.english": "Ingliz tili",
      "s.history": "Tarix",
      "s.geography": "Geografiya",
      "s.biology": "Biologiya",
      "s.physics": "Fizika",
      "s.chemistry": "Kimyo",
      "s.informatics": "Informatika",
      "s.pe": "Jismoniy tarbiya",
      "s.art": "Tasviriy san'at",
      "s.music": "Musiqa",
      "s.tech": "Texnologiya",
      "s.classhour": "Sinf soati",
      "s.military": "Chaqiruvgacha harbiy ta'lim",

      "customize.title": "Moslashtirish",
      "customize.subtitle": "Saytning ko'rinishini o'zingizga moslang.",
      "theme.title": "Mavzu",
      "theme.light": "Yorug'",
      "theme.dark": "Qorong'i",
      "accent.title": "Rang",
      "accent.note": "Qorong'i mavzuda rang chuqur tusga o'tadi, masalan to'q qizil yoki to'q ko'k.",
      "accent.blue": "Ko'k",
      "accent.red": "Qizil",
      "accent.green": "Yashil",
      "accent.purple": "Binafsha",
      "accent.orange": "To'q sariq",
      "accent.teal": "Firuza",
      "lang.title": "Til",
      "note.local": "Sozlamalar shu brauzerda saqlanadi.",
      "toast.local": "Brauzerda saqlandi"
    },

    ru: {
      "nav.schedule": "Jadval",
      "nav.customize": "Кастомизация",
      "footer.text": () => "© " + new Date().getFullYear() + " Jadval. Все права защищены.",
      "title.schedule": "Jadval — Расписание",
      "title.customize": "Jadval — Кастомизация",
      "err.data": "Данные расписания (data.js) не найдены. Файл должен лежать в одной папке с index.html.",

      "schedule.title": "Расписание уроков",
      "schedule.subtitle": "Выберите параллель и класс — появится расписание на всю неделю.",
      "label.grade": "Параллель",
      "label.class": "Класс",
      "ph.grade": "Выберите параллель",
      "ph.class": "Выберите класс",
      "hint.pick": "Выберите параллель и класс, чтобы увидеть расписание.",
      "table.week": "Расписание на неделю",
      "table.lesson": "Урок",
      "table.today": "Сегодня",
      "grade.label": (n) => n + " классы",
      "day.1": "Понедельник",
      "day.2": "Вторник",
      "day.3": "Среда",
      "day.4": "Четверг",
      "day.5": "Пятница",

      "s.math": "Математика",
      "s.algebra": "Алгебра",
      "s.geometry": "Геометрия",
      "s.native": "Родной язык",
      "s.literature": "Литература",
      "s.english": "Английский язык",
      "s.history": "История",
      "s.geography": "География",
      "s.biology": "Биология",
      "s.physics": "Физика",
      "s.chemistry": "Химия",
      "s.informatics": "Информатика",
      "s.pe": "Физкультура",
      "s.art": "ИЗО",
      "s.music": "Музыка",
      "s.tech": "Технология",
      "s.classhour": "Классный час",
      "s.military": "НВП",

      "customize.title": "Кастомизация",
      "customize.subtitle": "Настройте внешний вид сайта под себя.",
      "theme.title": "Тема",
      "theme.light": "Светлая",
      "theme.dark": "Тёмная",
      "accent.title": "Цвет",
      "accent.note": "В тёмной теме цвет становится глубоким, например тёмно-красным или тёмно-синим.",
      "accent.blue": "Синий",
      "accent.red": "Красный",
      "accent.green": "Зелёный",
      "accent.purple": "Фиолетовый",
      "accent.orange": "Оранжевый",
      "accent.teal": "Бирюзовый",
      "lang.title": "Язык",
      "note.local": "Настройки сохраняются в этом браузере.",
      "toast.local": "Сохранено в браузере"
    }
  };

  /* =========================================================
     Состояние и вспомогательные функции
     ========================================================= */
  let prefs = loadLocal();
  let controller = null;

  const $ = (sel, root) => (root || document).querySelector(sel);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => (
    { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]
  ));

  function sanitize(p) {
    const o = Object.assign({}, DEFAULTS, p || {});
    if (o.theme !== "light" && o.theme !== "dark") o.theme = DEFAULTS.theme;
    if (!Object.keys(ACCENT_COLORS).includes(o.accent)) o.accent = DEFAULTS.accent;
    if (!Object.keys(I18N).includes(o.lang)) o.lang = DEFAULTS.lang;
    if (typeof o.last_class !== "string") o.last_class = null;
    return { theme: o.theme, accent: o.accent, lang: o.lang, last_class: o.last_class };
  }

  function loadLocal() {
    try {
      return sanitize(JSON.parse(localStorage.getItem(LS_KEY)));
    } catch (e) {
      return sanitize(null);
    }
  }

  function savePrefs(opts) {
    try { localStorage.setItem(LS_KEY, JSON.stringify(prefs)); } catch (e) { /* ignore */ }
    if (!(opts && opts.silent)) toast(t("toast.local"));
  }

  function applyPrefs() {
    const root = document.documentElement;
    root.dataset.theme = prefs.theme;
    root.dataset.accent = prefs.accent;
    root.lang = prefs.lang;
  }

  // Применяем сохранённые настройки сразу, до отрисовки страницы (без «вспышки»).
  applyPrefs();

  function t(key, ...args) {
    const dict = I18N[prefs.lang] || I18N.uz;
    const v = dict[key];
    if (v === undefined) return key;
    return typeof v === "function" ? v(...args) : v;
  }

  function toast(message) {
    const el = document.createElement("div");
    el.className = "toast";
    el.textContent = message;
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 2400);
  }

  /* =========================================================
     Общий макет: шапка, меню, переключатель языка, подвал
     ========================================================= */
  function renderHeader() {
    const page = document.body.dataset.page;
    $("#site-header").innerHTML =
      '<div class="container header-inner">' +
        '<a class="logo" href="index.html">Jadval</a>' +
        '<nav class="menu">' +
          '<a href="index.html" class="' + (page === "schedule" ? "active" : "") + '" data-i18n="nav.schedule"></a>' +
          '<a href="customize.html" class="' + (page === "customize" ? "active" : "") + '" data-i18n="nav.customize"></a>' +
        '</nav>' +
        '<div class="header-tools">' +
          '<div class="lang-switch" role="group" aria-label="Language">' +
            '<button type="button" data-lang="uz" aria-pressed="' + (prefs.lang === "uz") + '">UZ</button>' +
            '<button type="button" data-lang="ru" aria-pressed="' + (prefs.lang === "ru") + '">RU</button>' +
          '</div>' +
        '</div>' +
      '</div>';
    translate($("#site-header"));
  }

  function renderFooter() {
    const footer = $("#site-footer");
    footer.innerHTML = '<div class="container"><p data-i18n="footer.text"></p></div>';
    translate(footer);
  }

  function translate(root) {
    const scope = root || document;
    scope.querySelectorAll("[data-i18n]").forEach((el) => { el.textContent = t(el.dataset.i18n); });
    document.title = t("title." + document.body.dataset.page);
  }

  function setLang(lang) {
    if (prefs.lang === lang) return;
    prefs.lang = lang;
    applyPrefs();
    renderHeader();
    renderFooter();
    translate();
    if (controller && controller.onLang) controller.onLang();
    savePrefs({ silent: true });
  }

  /* =========================================================
     Страница «Jadval» (расписание)
     ========================================================= */
  function schedulePage() {
    const gradeSel = $("#grade-select");
    const classSel = $("#class-select");
    const out = $("#schedule-out");
    const data = window.JADVAL_DATA;
    let current = null;

    if (!data) {
      out.innerHTML = '<div class="notice error">' + esc(t("err.data")) + "</div>";
      return {};
    }

    function buildGrades() {
      const prev = gradeSel.value;
      gradeSel.innerHTML = '<option value="">' + esc(t("ph.grade")) + "</option>" +
        Object.keys(data).sort((a, b) => a - b)
          .map((g) => '<option value="' + g + '">' + esc(t("grade.label", g)) + "</option>").join("");
      gradeSel.value = prev;
    }

    function buildClasses() {
      const prev = classSel.value;
      const g = gradeSel.value;
      const names = g ? Object.keys(data[g]) : [];
      classSel.disabled = !g;
      classSel.innerHTML = '<option value="">' + esc(t("ph.class")) + "</option>" +
        names.map((c) => '<option value="' + esc(c) + '">' + esc(c) + "</option>").join("");
      classSel.value = names.includes(prev) ? prev : "";
    }

    function tableHtml(cur) {
      const d0 = new Date().getDay();
      const today = d0 >= 1 && d0 <= 5 ? d0 : 0;
      const days = [1, 2, 3, 4, 5];
      const head = days.map((d) =>
        '<th scope="col" class="' + (d === today ? "today" : "") + '">' + esc(t("day." + d)) +
        (d === today ? '<span class="today-tag">' + esc(t("table.today")) + "</span>" : "") + "</th>"
      ).join("");
      const rows = BELLS.map((time, i) => {
        const cells = days.map((d) =>
          '<td class="' + (d === today ? "today" : "") + '">' + esc(t("s." + (cur.lessons[d - 1][i] || ""))) + "</td>"
        ).join("");
        return '<tr style="--i:' + i + '"><th scope="row"><span class="lesson-num">' + (i + 1) +
          '</span><span class="time">' + time + "</span></th>" + cells + "</tr>";
      }).join("");
      return '<div class="schedule-head"><h2>' + esc(cur.class) + '</h2><span class="badge">' +
        esc(t("table.week")) + "</span></div>" +
        '<div class="table-wrap"><table><thead><tr><th scope="col">' + esc(t("table.lesson")) +
        "</th>" + head + "</tr></thead><tbody>" + rows + "</tbody></table></div>";
    }

    function render() {
      out.innerHTML = current
        ? tableHtml(current)
        : '<p class="hint">' + esc(t("hint.pick")) + "</p>";
    }

    function showClass(name, remember) {
      const g = String(parseInt(name, 10));
      current = { class: name, lessons: data[g][name] };
      render();
      if (remember) {
        prefs.last_class = name;
        savePrefs({ silent: true });
      }
    }

    gradeSel.addEventListener("change", () => {
      buildClasses();
      current = null;
      render();
    });
    classSel.addEventListener("change", () => {
      if (classSel.value) showClass(classSel.value, true);
      else { current = null; render(); }
    });

    // Первый показ: восстанавливаем последний выбранный класс
    buildGrades();
    buildClasses();
    const last = prefs.last_class;
    const g = last ? String(parseInt(last, 10)) : "";
    if (last && data[g] && data[g][last]) {
      gradeSel.value = g;
      buildClasses();
      classSel.value = last;
      showClass(last, false);
    } else {
      render();
    }

    return {
      onLang() {
        buildGrades();
        buildClasses();
        render();
      }
    };
  }

  /* =========================================================
     Страница «Кастомизация»
     ========================================================= */
  function customizePage() {
    const themeBox = $("#theme-options");
    const accentBox = $("#accent-options");
    const langBox = $("#lang-options");
    const note = $("#save-note");

    function draw() {
      themeBox.innerHTML = ["light", "dark"].map((th) =>
        '<button type="button" class="theme-option" data-theme-choice="' + th + '" aria-pressed="' + (prefs.theme === th) + '">' +
          '<span class="theme-preview preview-' + th + '"><i></i><i></i><i></i></span>' +
          "<span>" + esc(t("theme." + th)) + "</span></button>"
      ).join("");

      accentBox.innerHTML = Object.keys(ACCENT_COLORS).map((a) =>
        '<button type="button" class="swatch" data-accent-choice="' + a + '" aria-pressed="' + (prefs.accent === a) + '" ' +
          'style="--sw-light:' + ACCENT_COLORS[a].light + ";--sw-dark:" + ACCENT_COLORS[a].dark + '">' +
          '<span class="swatch-dot"></span><span>' + esc(t("accent." + a)) + "</span></button>"
      ).join("");

      langBox.innerHTML = [["uz", "O'zbekcha"], ["ru", "Русский"]].map((l) =>
        '<button type="button" class="chip" data-lang-choice="' + l[0] + '" aria-pressed="' + (prefs.lang === l[0]) + '">' +
          esc(l[1]) + "</button>"
      ).join("");

      note.textContent = t("note.local");
    }

    $("#custom-box").addEventListener("click", (e) => {
      const themeBtn = e.target.closest("[data-theme-choice]");
      const accentBtn = e.target.closest("[data-accent-choice]");
      const langBtn = e.target.closest("[data-lang-choice]");
      if (themeBtn) {
        prefs.theme = themeBtn.dataset.themeChoice;
        applyPrefs(); draw(); savePrefs();
      } else if (accentBtn) {
        prefs.accent = accentBtn.dataset.accentChoice;
        applyPrefs(); draw(); savePrefs();
      } else if (langBtn) {
        setLang(langBtn.dataset.langChoice);
        savePrefs();
      }
    });

    draw();
    return { onLang: draw };
  }

  /* =========================================================
     Запуск
     ========================================================= */
  document.addEventListener("DOMContentLoaded", () => {
    renderHeader();
    renderFooter();
    translate();

    $("#site-header").addEventListener("click", (e) => {
      const langBtn = e.target.closest("[data-lang]");
      if (langBtn) setLang(langBtn.dataset.lang);
    });

    const pages = { schedule: schedulePage, customize: customizePage };
    const init = pages[document.body.dataset.page];
    if (init) controller = init();
  });
})();
