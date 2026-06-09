/* =========================================================
   PULSE — internationalisation (EN · RU · CN · KZ)

   Self-contained: holds the translation dictionaries, a tiny
   apply() that swaps every [data-i18n] node's innerHTML, and the
   nav language-switcher (dropdown) wiring.

   This script is loaded BEFORE script.js, so its DOMContentLoaded
   handler runs first — the hero headline is already translated
   before GSAP splits it into animated characters.

   Brand names (Lumen, Nova Fitness, platforms, the PULSE logo)
   are intentionally left untranslated.
   ========================================================= */
(function () {
  "use strict";

  /* Internal code → <html lang> code → button label */
  var SUPPORTED = ["en", "ru", "zh", "kk"];
  var HTML_LANG = { en: "en", ru: "ru", zh: "zh", kk: "kk" };
  var LABEL = { en: "EN", ru: "RU", zh: "CN", kk: "KZ" };
  var STORAGE_KEY = "pulse_lang";

  var I18N = {
    /* ---------------- ENGLISH ---------------- */
    en: {
      meta_title: "PULSE — Social Media Marketing Agency",
      meta_desc: "PULSE is a social-first marketing studio. We grow audiences, ship scroll-stopping content, and turn followers into revenue.",
      nav_work: "Work",
      nav_services: "Services",
      nav_process: "Process",
      nav_reviews: "Reviews",
      cta_start: "Start a project",
      hero_eyebrow: "Social-first marketing studio",
      hero_t1: "WE MAKE",
      hero_t2: "BRANDS WORTH",
      hero_t3: "FOLLOWING",
      hero_sub: "We grow audiences, ship scroll-stopping content, and turn followers into revenue — across Instagram, TikTok, LinkedIn &amp; YouTube.",
      hero_see: `See our work <span aria-hidden="true">↗</span>`,
      scroll: "Scroll",
      fc_a_tag: "Skincare",
      fc_a_metric: "+212% engagement",
      fc_b_tag: "TikTok",
      fc_b_metric: "1.2M followers / 90 days",
      fc_c_tag: "Paid social",
      fc_c_metric: "4.8× ROAS",
      marquee_trusted: "Trusted by ambitious brands",
      stats_kicker: "Results, 2025",
      stats_title: "Numbers that<br />actually move",
      stat_1: "Organic impressions delivered",
      stat_2: "Brands launched &amp; scaled",
      stat_3: "Followers grown for clients",
      stat_4: "Average return on ad spend",
      sv_kicker: "What we do",
      sv_title: "Full-stack social,<br />one obsessed team",
      sv_lead: "Everything you need to build a brand people follow — strategy, content, paid and community, under one roof.",
      sv1_h: "Social Media Management",
      sv1_p: "End-to-end account management across Instagram, TikTok, LinkedIn &amp; X — calendars, copy, publishing and reporting.",
      sv2_h: "Content Production",
      sv2_p: "Scroll-stopping short-form video, photography and motion design — produced in-house and built for the feed.",
      sv3_h: "Paid Social",
      sv3_p: "Performance ad campaigns engineered for ROAS, not vanity metrics — creative testing, funnels and tracking.",
      sv4_h: "Influencer Marketing",
      sv4_p: "Creator partnerships that feel native and actually convert — sourcing, briefs, contracts and performance tracking.",
      sv5_h: "Brand &amp; Strategy",
      sv5_p: "Positioning, tone of voice and a content engine that scales — the foundation everything else is built on.",
      sv6_h: "Community Management",
      sv6_p: "Real-time engagement, DMs and moderation that turn passive followers into loyal, vocal fans.",
      work_kicker: "Selected work",
      work_title: "Brands we<br />made famous",
      work1_cat: "Skincare · Organic + Paid",
      work1_metric: "+212% engagement in 4 months",
      work2_cat: "Fitness · TikTok",
      work2_metric: "1.2M followers in 90 days",
      work3_cat: "F&amp;B · Paid Social",
      work3_metric: "4.8× ROAS, 3 sold-out drops",
      work4_cat: "Wellness · Content",
      work4_metric: "60M organic views",
      work5_cat: "Fintech · LinkedIn",
      work5_metric: "+340% qualified leads",
      work6_cat: "Apparel · Launch",
      work6_metric: "3 drops sold out in minutes",
      proc_kicker: "How we work",
      proc_title: "A system,<br />not a guess",
      proc1_h: "Discover",
      proc1_p: "We dig into your brand, audience and competitors to find the angle nobody else is using.",
      proc2_h: "Strategy",
      proc2_p: "A channel plan, content pillars and KPIs — a clear roadmap mapped to real business goals.",
      proc3_h: "Create",
      proc3_p: "Our studio produces a steady stream of scroll-stopping content, on brand and on schedule.",
      proc4_h: "Amplify",
      proc4_p: "We put budget behind what works with precision targeting and creative built to convert.",
      proc5_h: "Optimize",
      proc5_p: "Weekly reporting and relentless testing — we double down on winners and cut the rest.",
      rev_kicker: "Reviews",
      rev_title: "Clients who<br />stuck around",
      rev1_q: "“PULSE rebuilt our whole social presence in a quarter. We went from posting into the void to a genuine waitlist for every drop.”",
      rev1_role: "Founder, Mode Apparel",
      rev2_q: "“The first agency that actually understood performance. ROAS nearly doubled and the reporting is the clearest we've ever had.”",
      rev2_role: "Head of Growth, Drip Coffee",
      rev3_q: "“They feel like an in-house team, not a vendor. Fast, creative, and obsessed with the numbers. We've worked with them for two years.”",
      rev3_role: "CMO, Verda Wellness",
      cta_kicker: "Let's talk",
      cta_title: `Ready to build<br />something worth<br /><span class="cta__title-accent">following?</span>`,
      cta_sub: "Tell us about your brand. We'll come back with a plan in 48 hours — no fluff, no retainer trap.",
      cta_book: "Book a call",
      foot_brand: "Social-first marketing studio. We make brands worth following.",
      foot_studio: "Studio",
      foot_social: "Social",
      foot_sayhi: "Say hi",
      foot_bottom_l: "© 2025 PULSE Studio. All rights reserved.",
      foot_bottom_r: "Made for brands that move fast.",
    },

    /* ---------------- РУССКИЙ ---------------- */
    ru: {
      meta_title: "PULSE — агентство social media маркетинга",
      meta_desc: "PULSE — маркетинговая студия с фокусом на соцсети. Растим аудиторию, создаём контент, который невозможно пролистать, и превращаем подписчиков в выручку.",
      nav_work: "Кейсы",
      nav_services: "Услуги",
      nav_process: "Процесс",
      nav_reviews: "Отзывы",
      cta_start: "Начать проект",
      hero_eyebrow: "Маркетинговая студия с фокусом на соцсети",
      hero_t1: "МЫ ДЕЛАЕМ",
      hero_t2: "БРЕНДЫ, ЗА КОТОРЫМИ",
      hero_t3: "СЛЕДЯТ",
      hero_sub: "Растим аудиторию, создаём контент, который невозможно пролистать, и превращаем подписчиков в выручку — в Instagram, TikTok, LinkedIn и YouTube.",
      hero_see: `Смотреть работы <span aria-hidden="true">↗</span>`,
      scroll: "Листайте",
      fc_a_tag: "Уход за кожей",
      fc_a_metric: "+212% вовлечённости",
      fc_b_tag: "TikTok",
      fc_b_metric: "1,2 млн подписчиков / 90 дней",
      fc_c_tag: "Платный трафик",
      fc_c_metric: "4,8× ROAS",
      marquee_trusted: "Нам доверяют амбициозные бренды",
      stats_kicker: "Результаты, 2025",
      stats_title: "Цифры, которые<br />реально работают",
      stat_1: "Органических показов получено",
      stat_2: "Брендов запущено и масштабировано",
      stat_3: "Подписчиков набрано для клиентов",
      stat_4: "Средний возврат на рекламу",
      sv_kicker: "Что мы делаем",
      sv_title: "Полный цикл соцсетей,<br />одна одержимая команда",
      sv_lead: "Всё, что нужно, чтобы построить бренд, за которым следят — стратегия, контент, реклама и комьюнити, под одной крышей.",
      sv1_h: "Ведение соцсетей",
      sv1_p: "Полное ведение аккаунтов в Instagram, TikTok, LinkedIn и X — контент-планы, тексты, публикации и отчётность.",
      sv2_h: "Производство контента",
      sv2_p: "Короткие видео, фото и моушн-дизайн, которые невозможно пролистать — продакшн внутри студии, заточенный под ленту.",
      sv3_h: "Платный трафик",
      sv3_p: "Перформанс-кампании, заточенные под ROAS, а не под метрики ради метрик — тесты креативов, воронки и аналитика.",
      sv4_h: "Инфлюенс-маркетинг",
      sv4_p: "Партнёрства с авторами, которые выглядят естественно и реально конвертят — подбор, брифы, договоры и трекинг результатов.",
      sv5_h: "Бренд и стратегия",
      sv5_p: "Позиционирование, tone of voice и контент-движок, который масштабируется — фундамент, на котором держится всё остальное.",
      sv6_h: "Комьюнити-менеджмент",
      sv6_p: "Живое общение, ответы в директе и модерация, которые превращают пассивных подписчиков в преданных фанатов.",
      work_kicker: "Избранные кейсы",
      work_title: "Бренды, которые<br />мы прославили",
      work1_cat: "Уход за кожей · Органика + реклама",
      work1_metric: "+212% вовлечённости за 4 месяца",
      work2_cat: "Фитнес · TikTok",
      work2_metric: "1,2 млн подписчиков за 90 дней",
      work3_cat: "Еда и напитки · Платный трафик",
      work3_metric: "4,8× ROAS, 3 распроданных дропа",
      work4_cat: "Велнес · Контент",
      work4_metric: "60 млн органических просмотров",
      work5_cat: "Финтех · LinkedIn",
      work5_metric: "+340% квалифицированных лидов",
      work6_cat: "Одежда · Запуск",
      work6_metric: "3 дропа распроданы за минуты",
      proc_kicker: "Как мы работаем",
      proc_title: "Система,<br />а не догадки",
      proc1_h: "Анализ",
      proc1_p: "Погружаемся в ваш бренд, аудиторию и конкурентов, чтобы найти угол, который не использует никто.",
      proc2_h: "Стратегия",
      proc2_p: "План по каналам, контент-пиллары и KPI — понятная дорожная карта под реальные бизнес-цели.",
      proc3_h: "Создание",
      proc3_p: "Наша студия выдаёт стабильный поток контента, который невозможно пролистать — в стиле бренда и точно по графику.",
      proc4_h: "Усиление",
      proc4_p: "Вкладываем бюджет в то, что работает — точный таргетинг и креативы, заточенные под конверсию.",
      proc5_h: "Оптимизация",
      proc5_p: "Еженедельная отчётность и непрерывные тесты — усиливаем победителей и отсекаем остальное.",
      rev_kicker: "Отзывы",
      rev_title: "Клиенты, которые<br />остаются с нами",
      rev1_q: "«PULSE перестроили всё наше присутствие в соцсетях за квартал. Мы перешли от постов в пустоту к настоящему листу ожидания на каждый дроп.»",
      rev1_role: "Основательница, Mode Apparel",
      rev2_q: "«Первое агентство, которое реально разбирается в перформансе. ROAS почти удвоился, а отчётность — самая понятная, что у нас была.»",
      rev2_role: "Head of Growth, Drip Coffee",
      rev3_q: "«Они работают как ин-хаус команда, а не подрядчик. Быстрые, креативные и одержимы цифрами. Сотрудничаем уже два года.»",
      rev3_role: "Директор по маркетингу, Verda Wellness",
      cta_kicker: "Давайте обсудим",
      cta_title: `Готовы построить<br />бренд, за которым<br /><span class="cta__title-accent">будут следить?</span>`,
      cta_sub: "Расскажите о своём бренде. Вернёмся с планом в течение 48 часов — без воды и кабальных контрактов.",
      cta_book: "Заказать звонок",
      foot_brand: "Маркетинговая студия с фокусом на соцсети. Создаём бренды, за которыми следят.",
      foot_studio: "Студия",
      foot_social: "Соцсети",
      foot_sayhi: "Напишите нам",
      foot_bottom_l: "© 2025 PULSE Studio. Все права защищены.",
      foot_bottom_r: "Сделано для брендов, которые двигаются быстро.",
    },

    /* ---------------- 中文 ---------------- */
    zh: {
      meta_title: "PULSE — 社交媒体营销机构",
      meta_desc: "PULSE 是一家以社交媒体为核心的营销工作室。我们帮助品牌增长受众、打造让人停不下来的内容，并把粉丝转化为营收。",
      nav_work: "案例",
      nav_services: "服务",
      nav_process: "流程",
      nav_reviews: "评价",
      cta_start: "启动项目",
      hero_eyebrow: "以社交媒体为核心的营销工作室",
      hero_t1: "我们打造",
      hero_t2: "值得关注的",
      hero_t3: "品牌",
      hero_sub: "我们帮助品牌增长受众、打造让人停不下来的内容，并把粉丝转化为营收 —— 覆盖 Instagram、TikTok、LinkedIn 和 YouTube。",
      hero_see: `查看作品 <span aria-hidden="true">↗</span>`,
      scroll: "向下滑动",
      fc_a_tag: "护肤",
      fc_a_metric: "互动 +212%",
      fc_b_tag: "TikTok",
      fc_b_metric: "120万粉丝 / 90天",
      fc_c_tag: "付费推广",
      fc_c_metric: "4.8× ROAS",
      marquee_trusted: "深受有野心的品牌信赖",
      stats_kicker: "成果，2025",
      stats_title: "真正带来<br />改变的数字",
      stat_1: "已交付自然曝光量",
      stat_2: "已启动并规模化的品牌",
      stat_3: "为客户增长的粉丝数",
      stat_4: "平均广告投入回报",
      sv_kicker: "我们的服务",
      sv_title: "全栈社交，<br />一支专注到极致的团队",
      sv_lead: "打造一个让人愿意关注的品牌所需的一切 —— 策略、内容、付费推广与社群，一站式搞定。",
      sv1_h: "社交媒体运营",
      sv1_p: "在 Instagram、TikTok、LinkedIn 和 X 上提供端到端账号运营 —— 内容日历、文案、发布与数据报告。",
      sv2_h: "内容制作",
      sv2_p: "让人停不下来的短视频、摄影与动态设计 —— 全程自有团队制作，专为信息流打造。",
      sv3_h: "付费社交",
      sv3_p: "以 ROAS 为目标、而非虚荣指标的效果广告 —— 创意测试、转化漏斗与数据追踪。",
      sv4_h: "网红营销",
      sv4_p: "自然又能真正转化的达人合作 —— 选号、内容简报、合同与效果追踪。",
      sv5_h: "品牌与策略",
      sv5_p: "定位、品牌语调与可规模化的内容引擎 —— 这是一切的根基。",
      sv6_h: "社群运营",
      sv6_p: "实时互动、私信与审核，把被动的粉丝变成忠实而活跃的拥护者。",
      work_kicker: "精选案例",
      work_title: "被我们<br />捧红的品牌",
      work1_cat: "护肤 · 自然 + 付费",
      work1_metric: "4个月互动 +212%",
      work2_cat: "健身 · TikTok",
      work2_metric: "90天增长120万粉丝",
      work3_cat: "餐饮 · 付费社交",
      work3_metric: "4.8× ROAS，3次售罄发售",
      work4_cat: "健康 · 内容",
      work4_metric: "6000万自然播放",
      work5_cat: "金融科技 · LinkedIn",
      work5_metric: "优质线索 +340%",
      work6_cat: "服饰 · 上新发售",
      work6_metric: "3次发售几分钟售罄",
      proc_kicker: "我们如何工作",
      proc_title: "一套体系，<br />而非凭感觉",
      proc1_h: "洞察",
      proc1_p: "深入研究你的品牌、受众与竞品，找到别人没用过的切入角度。",
      proc2_h: "策略",
      proc2_p: "渠道规划、内容支柱与 KPI —— 一张对齐真实业务目标的清晰路线图。",
      proc3_h: "创作",
      proc3_p: "我们的工作室持续输出让人停不下来的内容，契合品牌、准时上线。",
      proc4_h: "放大",
      proc4_p: "把预算投向真正有效的部分 —— 精准定向与为转化而生的创意。",
      proc5_h: "优化",
      proc5_p: "每周复盘、不停测试 —— 加码赢家，砍掉其余。",
      rev_kicker: "客户评价",
      rev_title: "长期留下来<br />的客户",
      rev1_q: "「PULSE 在一个季度内重建了我们整个社交媒体形象。我们从对着空气发帖，变成每次发售都有真实的候补名单。」",
      rev1_role: "创始人，Mode Apparel",
      rev2_q: "「第一家真正懂效果的代理。ROAS 几乎翻倍，报告也是我们见过最清晰的。」",
      rev2_role: "增长负责人，Drip Coffee",
      rev3_q: "「他们更像内部团队，而不是供应商。快速、有创意、对数字近乎执着。我们已经合作两年了。」",
      rev3_role: "市场总监，Verda Wellness",
      cta_kicker: "聊聊吧",
      cta_title: `准备好打造<br />一个值得<br /><span class="cta__title-accent">关注的品牌了吗？</span>`,
      cta_sub: "和我们聊聊你的品牌。48小时内给你一份方案 —— 不灌水，不套路长约。",
      cta_book: "预约通话",
      foot_brand: "以社交媒体为核心的营销工作室。我们打造值得关注的品牌。",
      foot_studio: "工作室",
      foot_social: "社交媒体",
      foot_sayhi: "打个招呼",
      foot_bottom_l: "© 2025 PULSE Studio. 保留所有权利。",
      foot_bottom_r: "为快速前行的品牌而生。",
    },

    /* ---------------- ҚАЗАҚША ---------------- */
    kk: {
      meta_title: "PULSE — әлеуметтік желі маркетинг агенттігі",
      meta_desc: "PULSE — әлеуметтік желіге негізделген маркетинг студиясы. Аудиторияны өсіреміз, назарды баурайтын контент жасаймыз және жазылушыларды табысқа айналдырамыз.",
      nav_work: "Жобалар",
      nav_services: "Қызметтер",
      nav_process: "Үдеріс",
      nav_reviews: "Пікірлер",
      cta_start: "Жобаны бастау",
      hero_eyebrow: "Әлеуметтік желіге негізделген маркетинг студиясы",
      hero_t1: "БІЗ АРТЫНАН",
      hero_t2: "ЕРГІҢ КЕЛЕТІН",
      hero_t3: "БРЕНД ЖАСАЙМЫЗ",
      hero_sub: "Аудиторияны өсіреміз, назарды баурайтын контент жасаймыз және жазылушыларды табысқа айналдырамыз — Instagram, TikTok, LinkedIn және YouTube арналарында.",
      hero_see: `Жұмыстарды көру <span aria-hidden="true">↗</span>`,
      scroll: "Төмен",
      fc_a_tag: "Тері күтімі",
      fc_a_metric: "+212% қызығушылық",
      fc_b_tag: "TikTok",
      fc_b_metric: "1,2 млн жазылушы / 90 күн",
      fc_c_tag: "Ақылы жарнама",
      fc_c_metric: "4,8× ROAS",
      marquee_trusted: "Алға ұмтылған брендтер сенеді",
      stats_kicker: "Нәтижелер, 2025",
      stats_title: "Шынымен әсер<br />ететін сандар",
      stat_1: "Жеткізілген органикалық көрсетілім",
      stat_2: "Іске қосылған және өсірілген бренд",
      stat_3: "Клиенттерге жиналған жазылушы",
      stat_4: "Жарнамадан орташа қайтарым",
      sv_kicker: "Біз не істейміз",
      sv_title: "Толық циклді әлеуметтік желі,<br />бір берілген команда",
      sv_lead: "Адамдар ерігісі келетін бренд құруға қажеттінің бәрі — стратегия, контент, жарнама және қауымдастық, бір шаңырақ астында.",
      sv1_h: "Әлеуметтік желіні жүргізу",
      sv1_p: "Instagram, TikTok, LinkedIn және X-те аккаунттарды толық жүргізу — жоспар, мәтін, жариялау және есеп.",
      sv2_h: "Контент өндірісі",
      sv2_p: "Назарды баурайтын қысқа видео, фото және моушн-дизайн — студия ішінде жасалып, лентаға арналған.",
      sv3_h: "Ақылы жарнама",
      sv3_p: "Бос көрсеткіш үшін емес, ROAS үшін жасалған перформанс-кампаниялар — креатив тесті, шұңқыр және талдау.",
      sv4_h: "Инфлюенсер-маркетинг",
      sv4_p: "Табиғи көрінетін әрі шынымен нәтиже беретін авторлармен әріптестік — таңдау, бриф, келісімшарт және бақылау.",
      sv5_h: "Бренд және стратегия",
      sv5_p: "Позициялау, үн стилі және масштабталатын контент-қозғалтқыш — қалғанының бәрі осыған сүйенеді.",
      sv6_h: "Қауымдастықты басқару",
      sv6_p: "Жанды қарым-қатынас, директтер және модерация — пассив жазылушыларды адал жанкүйерге айналдырады.",
      work_kicker: "Таңдаулы жобалар",
      work_title: "Біз танымал<br />еткен брендтер",
      work1_cat: "Тері күтімі · Органика + жарнама",
      work1_metric: "4 айда +212% қызығушылық",
      work2_cat: "Фитнес · TikTok",
      work2_metric: "90 күнде 1,2 млн жазылушы",
      work3_cat: "Тамақ және сусын · Ақылы жарнама",
      work3_metric: "4,8× ROAS, 3 сатылып біткен дроп",
      work4_cat: "Велнес · Контент",
      work4_metric: "60 млн органикалық қаралым",
      work5_cat: "Финтех · LinkedIn",
      work5_metric: "+340% сапалы лид",
      work6_cat: "Киім · Шығарылым",
      work6_metric: "3 дроп бірнеше минутта сатылды",
      proc_kicker: "Қалай жұмыс істейміз",
      proc_title: "Жүйе,<br />болжам емес",
      proc1_h: "Талдау",
      proc1_p: "Брендіңізді, аудиторияңызды және бәсекелестерді зерттеп, ешкім қолданбаған қырын табамыз.",
      proc2_h: "Стратегия",
      proc2_p: "Арналар жоспары, контент тіректері және KPI — нақты бизнес мақсатына сай айқын жол картасы.",
      proc3_h: "Жасау",
      proc3_p: "Студиямыз назарды баурайтын контентті тұрақты түрде, бренд стилінде әрі уақытында шығарады.",
      proc4_h: "Күшейту",
      proc4_p: "Жұмыс істейтінге бюджет саламыз — дәл таргетинг және конверсияға арналған креатив.",
      proc5_h: "Оңтайландыру",
      proc5_p: "Апта сайын есеп және үздіксіз тест — жеңімпаздарды күшейтіп, қалғанын кесеміз.",
      rev_kicker: "Пікірлер",
      rev_title: "Бізбен қалған<br />клиенттер",
      rev1_q: "«PULSE бір тоқсанда біздің бүкіл әлеуметтік желідегі бейнемізді қайта құрды. Бос экранға пост жазудан әр шығарылымға нақты кезек тізіміне жеттік.»",
      rev1_role: "Құрылтайшы, Mode Apparel",
      rev2_q: "«Перформансты шынымен түсінген алғашқы агенттік. ROAS екі есеге жуық өсті, ал есептері — біз көрген ең түсініктісі.»",
      rev2_role: "Өсу жөніндегі жетекші, Drip Coffee",
      rev3_q: "«Олар жеткізуші емес, ішкі команда сияқты. Жылдам, креатив әрі сандарға құмар. Олармен екі жыл жұмыс істеп келеміз.»",
      rev3_role: "Маркетинг директоры, Verda Wellness",
      cta_kicker: "Әңгімелесейік",
      cta_title: `Артынан ергің<br />келетін бренд<br /><span class="cta__title-accent">құруға дайынсың ба?</span>`,
      cta_sub: "Брендіңіз туралы айтыңыз. 48 сағат ішінде жоспармен ораламыз — артық сөзсіз, байлап қоятын келісімсіз.",
      cta_book: "Қоңырауға жазылу",
      foot_brand: "Әлеуметтік желіге негізделген маркетинг студиясы. Артынан ергің келетін брендтер жасаймыз.",
      foot_studio: "Студия",
      foot_social: "Әлеуметтік желі",
      foot_sayhi: "Сәлемдесу",
      foot_bottom_l: "© 2025 PULSE Studio. Барлық құқық қорғалған.",
      foot_bottom_r: "Жылдам қозғалатын брендтер үшін жасалған.",
    },
  };

  /* ---------------- helpers ---------------- */
  function normalize(code) {
    return SUPPORTED.indexOf(code) !== -1 ? code : "en";
  }

  function detectLang() {
    try {
      var saved = localStorage.getItem(STORAGE_KEY);
      if (saved && SUPPORTED.indexOf(saved) !== -1) return saved;
    } catch (e) { /* storage blocked — fall through */ }

    var nav = (navigator.language || "en").toLowerCase();
    if (nav.indexOf("ru") === 0) return "ru";
    if (nav.indexOf("zh") === 0) return "zh";
    if (nav.indexOf("kk") === 0 || nav.indexOf("kz") === 0) return "kk";
    return "en";
  }

  var current = detectLang();

  function apply(code) {
    current = normalize(code);
    var dict = I18N[current];

    var nodes = document.querySelectorAll("[data-i18n]");
    for (var i = 0; i < nodes.length; i++) {
      var key = nodes[i].getAttribute("data-i18n");
      if (dict[key] != null) nodes[i].innerHTML = dict[key];
    }

    if (dict.meta_title) document.title = dict.meta_title;
    var meta = document.querySelector('meta[name="description"]');
    if (meta && dict.meta_desc) meta.setAttribute("content", dict.meta_desc);

    document.documentElement.setAttribute("lang", HTML_LANG[current] || "en");

    // reflect in the switcher UI
    var label = document.querySelector(".lang__current");
    if (label) label.textContent = LABEL[current];
    var opts = document.querySelectorAll(".lang__menu [data-lang]");
    for (var j = 0; j < opts.length; j++) {
      opts[j].setAttribute("aria-current", String(opts[j].getAttribute("data-lang") === current));
    }
  }

  function setLang(code) {
    apply(code);
    try { localStorage.setItem(STORAGE_KEY, current); } catch (e) { /* ignore */ }
  }

  /* expose for debugging / external use */
  window.PULSE_I18N = { apply: apply, setLang: setLang, get: function () { return current; }, dict: I18N };

  /* ---------------- wire up the switcher ---------------- */
  function init() {
    apply(current); // localise everything before GSAP (in script.js) runs

    var sw = document.getElementById("langSwitch");
    var btn = document.getElementById("langBtn");
    var menu = document.getElementById("langMenu");
    if (!sw || !btn || !menu) return;

    function close() {
      sw.classList.remove("is-open");
      btn.setAttribute("aria-expanded", "false");
    }

    btn.addEventListener("click", function (e) {
      e.stopPropagation();
      var open = sw.classList.toggle("is-open");
      btn.setAttribute("aria-expanded", String(open));
    });

    var opts = menu.querySelectorAll("[data-lang]");
    for (var i = 0; i < opts.length; i++) {
      opts[i].addEventListener("click", function () {
        setLang(this.getAttribute("data-lang"));
        close();
      });
    }

    document.addEventListener("click", function (e) {
      if (!sw.contains(e.target)) close();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" || e.key === "Esc") close();
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
