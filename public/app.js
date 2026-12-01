(() => {
  'use strict';

  const copy = {
    en: {
      title: 'University of Illinois Milkdragon-Champaign',
      description: 'Orange. Blue. Milkdragon. A playful, unofficial Illinois fan page, with a link to the real university.',
      skipLink: 'Skip to content',
      eyebrow: 'UNIVERSITY OF ILLINOIS MILKDRAGON-CHAMPAIGN',
      heroLineOne: 'Orange. Blue.',
      heroLineTwo: 'Milkdragon.',
      intro: 'A little campus spirit. A very big Milkdragon. A playful stop on your way to the real Illinois.',
      officialAction: 'Visit Illinois',
      poseAction: 'Make it laugh',
      poseActionLaughing: 'Keep a straight face',
      stageCaption: 'A little more orange. A little less serious.',
      footerNote: 'An unofficial fan-made parody. Not affiliated with the University of Illinois or Milkdragon.',
      sourceLink: 'Source on GitHub',
      locationLabel: 'Urbana-Champaign, Illinois',
      languageLabel: 'Language',
      themeToggle: 'Change color theme',
      mascotToggle: "Change the Milkdragon’s expression",
      mascotStandingAlt: 'An orange-and-blue Milkdragon standing with an Illinois mark on its belly.',
      mascotLaughingAlt: 'An orange-and-blue Milkdragon laughing with its hands on its belly.',
      standingAnnouncement: 'Milkdragon is keeping a straight face.',
      laughingAnnouncement: 'Milkdragon is laughing.',
      themeSystem: 'System',
      themeLight: 'Light',
      themeDark: 'Dark',
      themeLabel: (current, next) => `Theme: ${current}. Switch to ${next.toLowerCase()}.`,
    },
    'zh-CN': {
      title: '伊利诺伊大学奶龙香槟分校',
      description: '橙色，蓝色，还有奶龙。伊利诺伊大学奶龙香槟分校，非官方校园趣味创作。',
      skipLink: '跳到主要内容',
      eyebrow: '伊利诺伊大学奶龙香槟分校',
      heroLineOne: '橙色，蓝色，',
      heroLineTwo: '还有奶龙。',
      intro: '把一点校园精神，装进一只大奶龙。先在这里逛逛，再去真正的伊利诺伊。',
      officialAction: '前往 UIUC 官网',
      poseAction: '让奶龙笑一下',
      poseActionLaughing: '让奶龙正经一下',
      stageCaption: '多一点橙色，少一点严肃。',
      footerNote: '非官方趣味创作，与伊利诺伊大学及奶龙版权方无隶属关系。',
      sourceLink: 'GitHub 源码',
      locationLabel: '美国伊利诺伊州 · 厄巴纳—香槟',
      languageLabel: '语言',
      themeToggle: '切换明暗模式',
      mascotToggle: '切换奶龙的表情',
      mascotStandingAlt: '橙蓝配色的奶龙站着，肚皮上有 Illinois 标识。',
      mascotLaughingAlt: '橙蓝配色的奶龙捧着肚子大笑。',
      standingAnnouncement: '奶龙又正经起来了。',
      laughingAnnouncement: '奶龙笑起来了。',
      themeSystem: '跟随系统',
      themeLight: '浅色',
      themeDark: '深色',
      themeLabel: (current, next) => `当前主题：${current}。点击切换为${next}。`,
    },
    'zh-TW': {
      title: '伊利諾伊大學奶龍香檳分校',
      description: '橙色、藍色，還有奶龍。伊利諾伊大學奶龍香檳分校，非官方校園趣味創作。',
      skipLink: '跳到主要內容',
      eyebrow: '伊利諾伊大學奶龍香檳分校',
      heroLineOne: '橙色、藍色，',
      heroLineTwo: '還有奶龍。',
      intro: '把一點校園精神，裝進一隻大奶龍。先在這裡逛逛，再去真正的伊利諾伊。',
      officialAction: '前往 UIUC 官網',
      poseAction: '讓奶龍笑一下',
      poseActionLaughing: '讓奶龍正經一下',
      stageCaption: '多一點橙色，少一點嚴肅。',
      footerNote: '非官方趣味創作，與伊利諾伊大學及奶龍版權方無隸屬關係。',
      sourceLink: 'GitHub 原始碼',
      locationLabel: '美國伊利諾伊州 · 厄巴納—香檳',
      languageLabel: '語言',
      themeToggle: '切換明暗模式',
      mascotToggle: '切換奶龍的表情',
      mascotStandingAlt: '橙藍配色的奶龍站著，肚皮上有 Illinois 標誌。',
      mascotLaughingAlt: '橙藍配色的奶龍捧著肚子大笑。',
      standingAnnouncement: '奶龍又正經起來了。',
      laughingAnnouncement: '奶龍笑起來了。',
      themeSystem: '跟隨系統',
      themeLight: '淺色',
      themeDark: '深色',
      themeLabel: (current, next) => `目前主題：${current}。點擊切換為${next}。`,
    },
  };

  const root = document.documentElement;
  const themeOrder = ['system', 'light', 'dark'];
  const media = window.matchMedia('(prefers-color-scheme: dark)');
  const storage = {
    get(key) { try { return localStorage.getItem(key); } catch { return null; } },
    set(key, value) { try { localStorage.setItem(key, value); } catch { /* Preferences are optional. */ } },
  };

  function detectLanguage() {
    const preferred = (navigator.languages?.[0] || navigator.language || 'en').toLowerCase();
    if (/^zh(-hant|-tw|-hk|-mo)/.test(preferred)) return 'zh-TW';
    return preferred.startsWith('zh') ? 'zh-CN' : 'en';
  }

  const storedLanguage = storage.get('milkdragon-language');
  let language = Object.hasOwn(copy, storedLanguage) ? storedLanguage : detectLanguage();
  const storedTheme = storage.get('milkdragon-theme');
  let theme = themeOrder.includes(storedTheme) ? storedTheme : 'system';
  let pose = 'standing';

  function updateTheme() {
    const resolved = theme === 'system' ? (media.matches ? 'dark' : 'light') : theme;
    root.dataset.theme = resolved;
    root.dataset.themeMode = theme;
    root.style.colorScheme = resolved;
    const strings = copy[language];
    const nextTheme = themeOrder[(themeOrder.indexOf(theme) + 1) % themeOrder.length];
    const currentLabel = strings[`theme${theme[0].toUpperCase()}${theme.slice(1)}`];
    const nextLabel = strings[`theme${nextTheme[0].toUpperCase()}${nextTheme.slice(1)}`];
    const button = document.getElementById('theme-toggle');
    const label = strings.themeLabel(currentLabel, nextLabel);
    button.setAttribute('aria-label', label);
    button.title = label;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', resolved === 'dark' ? '#13294B' : '#F6F7FA');
  }

  function updatePose(announce = false) {
    const stage = document.getElementById('mascot-stage');
    stage.dataset.pose = pose;
    stage.setAttribute('aria-pressed', String(pose === 'laughing'));
    document.getElementById('mascot-standing').setAttribute('aria-hidden', String(pose !== 'standing'));
    document.getElementById('mascot-laughing').setAttribute('aria-hidden', String(pose !== 'laughing'));
    document.querySelector('[data-i18n="poseAction"]').textContent = copy[language][pose === 'laughing' ? 'poseActionLaughing' : 'poseAction'];
    document.getElementById('pose-toggle').setAttribute('aria-pressed', String(pose === 'laughing'));
    if (announce) {
      document.getElementById('site-announcement').textContent = copy[language][`${pose}Announcement`];
    }
  }

  function updateLanguage() {
    const strings = copy[language];
    root.lang = language === 'zh-CN' ? 'zh-Hans' : language === 'zh-TW' ? 'zh-Hant' : 'en';
    root.dataset.language = language;
    document.title = strings.title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', strings.description);
    document.querySelectorAll('[data-i18n]').forEach(element => {
      const value = strings[element.dataset.i18n];
      if (typeof value === 'string') element.textContent = value;
    });
    for (const [attribute, dataKey] of [['aria-label', 'i18nAria'], ['alt', 'i18nAlt']]) {
      document.querySelectorAll(`[data-${dataKey.replace(/[A-Z]/g, letter => `-${letter.toLowerCase()}`)}]`).forEach(element => {
        const value = strings[element.dataset[dataKey]];
        if (typeof value === 'string') element.setAttribute(attribute, value);
      });
    }
    document.getElementById('language-select').value = language;
    updateTheme();
    updatePose();
  }

  function togglePose() {
    pose = pose === 'standing' ? 'laughing' : 'standing';
    updatePose(true);
  }

  document.getElementById('language-select').addEventListener('change', event => {
    if (!Object.hasOwn(copy, event.target.value)) return;
    language = event.target.value;
    storage.set('milkdragon-language', language);
    updateLanguage();
  });
  document.getElementById('theme-toggle').addEventListener('click', () => {
    theme = themeOrder[(themeOrder.indexOf(theme) + 1) % themeOrder.length];
    storage.set('milkdragon-theme', theme);
    updateTheme();
  });
  document.getElementById('pose-toggle').addEventListener('click', togglePose);
  document.getElementById('mascot-stage').addEventListener('click', togglePose);
  media.addEventListener('change', () => { if (theme === 'system') updateTheme(); });
  updateLanguage();
})();
