const courses = () => {
  setTimeout(() => {
    window.location.href = "courses.html";
  }, 800);
};

// Custom language dropdown behavior for `.gtranslate` component
document.addEventListener('DOMContentLoaded', () => {
  const g = document.querySelector('.gtranslate');
  if (!g) return;

  const btn = g.querySelector('.gtranslate-toggle');
  const list = g.querySelector('.gtranslate-options');
  const selectedDisplay = g.querySelector('.gtranslate-selected');
  const options = Array.from(list.querySelectorAll('li[role="option"]'));

  let open = false;

  const openList = () => {
    list.style.display = 'block';
    btn.setAttribute('aria-expanded', 'true');
    open = true;
  }

  const closeList = () => {
    list.style.display = 'none';
    btn.setAttribute('aria-expanded', 'false');
    open = false;
  }

  closeList();

  btn.addEventListener('click', (e) => {
    e.preventDefault();
    open ? closeList() : openList();
  });

  // Click an option
  options.forEach((opt) => {
    opt.tabIndex = 0;
    opt.addEventListener('click', () => {
      options.forEach(o => o.setAttribute('aria-selected', 'false'));
      opt.setAttribute('aria-selected', 'true');
      selectedDisplay.textContent = opt.textContent;
      closeList();

      const value = opt.dataset.value || '';
      // If a global doGTranslate function exists, call it with a fake object similar to <select>
      if (typeof window.doGTranslate === 'function') {
        try {
          window.doGTranslate({ value });
        } catch (e) {
          // swallow errors from external function
        }
      }

      // dispatch change event on container for other code
      g.dispatchEvent(new CustomEvent('change', { detail: { value } }));
    });

    // keyboard navigation on options
    opt.addEventListener('keydown', (e) => {
      const idx = options.indexOf(opt);
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        const next = options[idx + 1] || options[0];
        next.focus();
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        const prev = options[idx - 1] || btn;
        prev.focus();
      } else if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        opt.click();
      }
    });
  });

  // close on outside click
  document.addEventListener('click', (e) => {
    if (!g.contains(e.target)) closeList();
  });

  // open with keyboard (down key) on button
  btn.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown' || e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openList();
      options[0].focus();
    }
  });

  // Keyboard paging (PageUp/PageDown/Home/End) and ensure focused option scrolls into view
  function getStepCount() {
    if (!options.length) return 5;
    const optRect = options[0].getBoundingClientRect();
    const optH = Math.max(24, Math.round(optRect.height || 30));
    const visible = Math.floor(list.clientHeight / optH) || 5;
    return visible;
  }

  list.addEventListener('keydown', (e) => {
    const active = document.activeElement;
    const idx = options.indexOf(active);
    const step = getStepCount();
    if (e.key === 'PageDown') {
      e.preventDefault();
      const nextIdx = Math.min((idx === -1 ? 0 : idx) + step, options.length - 1);
      options[nextIdx].focus();
      options[nextIdx].scrollIntoView({ block: 'nearest' });
    } else if (e.key === 'PageUp') {
      e.preventDefault();
      const prevIdx = Math.max((idx === -1 ? 0 : idx) - step, 0);
      options[prevIdx].focus();
      options[prevIdx].scrollIntoView({ block: 'nearest' });
    } else if (e.key === 'Home') {
      e.preventDefault();
      options[0].focus();
      options[0].scrollIntoView({ block: 'start' });
    } else if (e.key === 'End') {
      e.preventDefault();
      const last = options[options.length - 1];
      last.focus();
      last.scrollIntoView({ block: 'end' });
    } else {
      // let option-level handlers deal with ArrowUp/Down/Enter
    }
  });

  // When an option receives focus (via keyboard), ensure it is visible
  options.forEach(opt => {
    opt.addEventListener('focus', () => {
      opt.scrollIntoView({ block: 'nearest' });
    });
  });

  // Allow footer language links (class .lang-links) to control the dropdown
  function normalizeCode(code) {
    if (!code) return '';
    if (code.toLowerCase() === 'zh') return 'zh-CN';
    return code;
  }

  // Set language by short code (e.g. 'fr', 'zh', 'es')
  window.setGTranslateLanguage = function (code) {
    const mapped = normalizeCode(code);
    const value = 'en|' + mapped;
    // try to find matching option
    const match = options.find(o => (o.dataset.value === value) || (o.dataset.value && o.dataset.value.endsWith('|' + mapped)));
    if (match) {
      // simulate selection
      match.click();
    } else {
      // fallback: call translator directly and update label
      selectedDisplay.textContent = code || 'Select Language';
      if (typeof window.doGTranslate === 'function') {
        window.doGTranslate({ value });
      }
    }
  };

  // attach handlers to footer language links
  document.querySelectorAll('.lang-links').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const lang = link.getAttribute('lang') || link.dataset.lang || '';
      window.setGTranslateLanguage(lang);
    });
  });
});

// Simple local translator (no external API).
// Accepts either a string like "en|fr" or an object with a `value` property.
window.doGTranslate = function (input) {
  const raw = (typeof input === 'string') ? input : (input && input.value) ? input.value : '';
  // raw format is "src|target"; e.g. "en|fr". If empty or target is empty -> reset to English
  const parts = (raw || '').split('|');
  const target = parts[1] || 'en';

  const translations = {
    'en': {
      'nav.select': 'Select Language:',
      'hero.title': 'Learn Languages the Fun Way!',
      'hero.subtitle': 'Start your language journey today.',
      'btn.join': 'Join for Free',
      'btn.signin': 'Sign In',
      'sec2.title': 'Your Language, Your Choice!',
      'sec2.p': 'From popular languages to hidden gems, LinguaPlay puts the world at your fingertips. Just choose a language and let the fun begin',
      'footer.courses': 'Courses Available',
      'footer.about': 'About Us',
      'footer.contact': 'Contact',
      'footer.privacy': 'Privacy Policy',
      'footer.terms': 'Terms of Service'
    },
    'fr': {
      'nav.select': 'Sélectionner la langue:',
      'hero.title': 'Apprenez les langues de façon ludique !',
      'hero.subtitle': "Commencez votre aventure linguistique aujourd'hui.",
      'btn.join': 'Rejoignez gratuitement',
      'btn.signin': 'Se connecter',
      'sec2.title': 'Votre langue, votre choix !',
      'sec2.p': "Des langues populaires aux perles rares, LinguaPlay met le monde à portée de main. Choisissez une langue et amusez-vous",
      'footer.courses': 'Cours disponibles',
      'footer.about': 'À propos',
      'footer.contact': 'Contact',
      'footer.privacy': 'Politique de confidentialité',
      'footer.terms': 'Conditions d\'utilisation'
    },
    'es': {
      'nav.select': 'Seleccionar idioma:',
      'hero.title': '¡Aprende idiomas de forma divertida!',
      'hero.subtitle': 'Comienza tu viaje lingüístico hoy.',
      'btn.join': 'Únete gratis',
      'btn.signin': 'Iniciar sesión',
      'sec2.title': '¡Tu idioma, tu elección!',
      'sec2.p': 'Desde idiomas populares hasta gemas ocultas, LinguaPlay pone el mundo en tus manos. Elige un idioma y diviértete',
      'footer.courses': 'Cursos disponibles',
      'footer.about': 'Sobre nosotros',
      'footer.contact': 'Contacto',
      'footer.privacy': 'Política de privacidad',
      'footer.terms': 'Términos del servicio'
    },
    'de': {
      'nav.select': 'Sprache auswählen:',
      'hero.title': 'Sprachen lernen macht Spaß!',
      'hero.subtitle': 'Beginnen Sie noch heute Ihre Sprachreise.',
      'btn.join': 'Kostenlos mitmachen',
      'btn.signin': 'Anmelden',
      'sec2.title': 'Deine Sprache, deine Wahl!',
      'sec2.p': 'Von beliebten Sprachen bis zu verborgenen Perlen bringt LinguaPlay die Welt zu Ihnen. Wähle eine Sprache und hab Spaß',
      'footer.courses': 'Kurse verfügbar',
      'footer.about': 'Über uns',
      'footer.contact': 'Kontakt',
      'footer.privacy': 'Datenschutz-Bestimmungen',
      'footer.terms': 'Nutzungsbedingungen'
    },
    'ko': {
      'nav.select': '언어 선택:',
      'hero.title': '재미있게 언어 배우기!',
      'hero.subtitle': '오늘부터 언어 여정을 시작하세요.',
      'btn.join': '무료로 가입하기',
      'btn.signin': '로그인',
      'sec2.title': '당신의 언어, 당신의 선택!',
      'sec2.p': '대중적인 언어부터 숨겨진 보석까지, LinguaPlay가 세상을 당신의 손끝에 제공합니다. 언어를 선택하고 즐기세요',
      'footer.courses': '강좌',
      'footer.about': '회사 소개',
      'footer.contact': '문의',
      'footer.privacy': '개인정보처리방침',
      'footer.terms': '이용 약관'
    },
    'ja': {
      'nav.select': '言語を選択:',
      'hero.title': '楽しく言語を学ぼう！',
      'hero.subtitle': '今すぐ言語の旅を始めましょう。',
      'btn.join': '無料で参加',
      'btn.signin': 'サインイン',
      'sec2.title': 'あなたの言語、あなたの選択！',
      'sec2.p': '人気の言語から知られざる名言まで、LinguaPlayは世界をあなたの手元に届けます。言語を選んで楽しもう',
      'footer.courses': '利用可能なコース',
      'footer.about': '私たちに関しては',
      'footer.contact': 'お問い合わせ',
      'footer.privacy': 'プライバシーポリシー',
      'footer.terms': '利用規約'
    },
    'zh-CN': {
      'nav.select': '选择语言：',
      'hero.title': '以有趣的方式学习语言！',
      'hero.subtitle': '今天就开始你的语言旅程。',
      'btn.join': '免费加入',
      'btn.signin': '登录',
      'sec2.title': '你的语言，你的选择！',
      'sec2.p': '从流行语言到隐秘宝石，LinguaPlay将世界呈现在您指尖。选择一种语言，开始乐趣',
      'footer.courses': '可用课程',
      'footer.about': '关于我们',
      'footer.contact': '联系',
      'footer.privacy': '隐私政策',
      'footer.terms': '服务条款'
    },
    'ru': {
      'nav.select': 'Выберите язык:',
      'hero.title': 'Учите языки с удовольствием!',
      'hero.subtitle': 'Начните своё языковое путешествие сегодня.',
      'btn.join': 'Присоединиться бесплатно',
      'btn.signin': 'Войти',
      'sec2.title': 'Ваш язык — ваш выбор!',
      'sec2.p': 'От популярных языков до редких жемчужин — LinguaPlay открывает мир для вас. Выберите язык и получайте удовольствие',
      'footer.courses': 'Доступные курсы',
      'footer.about': 'О нас',
      'footer.contact': 'Контакт',
      'footer.privacy': 'Политика конфиденциальности',
      'footer.terms': 'Условия использования'
    },
    'ar': {
      'nav.select': 'اختر اللغة:',
      'hero.title': 'تعلّم اللغات بطريقة ممتعة!',
      'hero.subtitle': 'ابدأ رحلة اللغة الخاصة بك اليوم.',
      'btn.join': 'انضم مجانًا',
      'btn.signin': 'تسجيل الدخول',
      'sec2.title': 'لغتك، اختيارك!',
      'sec2.p': 'من اللغات الشهيرة إلى الكنوز الخفية، يضعك LinguaPlay في قلب العالم. اختر لغة واستمتع',
      'footer.courses': 'الدورات المتاحة',
      'footer.about': 'معلومات عنا',
      'footer.contact': 'اتصل',
      'footer.privacy': 'سياسة الخصوصية',
      'footer.terms': 'شروط الخدمة'
    },
    'hi': {
      'nav.select': 'भाषा चुनें:',
      'hero.title': 'मज़े में भाषाएँ सीखें!',
      'hero.subtitle': 'आज ही अपनी भाषा यात्रा शुरू करें।',
      'btn.join': 'मुफ्त में शामिल हों',
      'btn.signin': 'साइन इन',
      'sec2.title': 'आपकी भाषा, आपका विकल्प!',
      'sec2.p': 'लोकप्रिय भाषाओं से लेकर छिपे हुए रत्नों तक, LinguaPlay दुनिया को आपकी उंगलियों पर लाता है। एक भाषा चुनें और मज़ा लें',
      'footer.courses': 'उपलब्ध पाठ्यक्रम',
      'footer.about': 'हमारे बारे में',
      'footer.contact': 'संपर्क',
      'footer.privacy': 'गोपनीयता नीति',
      'footer.terms': 'सेवा की शर्तें'
    }
  };

  const dict = translations[target] || translations['en'];

  // set document language and direction
  document.documentElement.lang = target === '' ? 'en' : (target === 'zh-CN' ? 'zh' : target.split('-')[0]);
  document.documentElement.dir = (target === 'ar') ? 'rtl' : 'ltr';

  // apply translations to elements with data-i18n
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (dict[key]) {
      el.textContent = dict[key];
    } else {
      // fallback to English if missing
      el.textContent = translations['en'][key] || el.textContent;
    }
  });
};