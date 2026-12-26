'use strict';
(function () {
  var QB = window.QBANK || {};
  var ORDER = ['english', 'arabic', 'computer'];

  var CONFIG = {
    // Paper sizes and durations. Arabic is 60 questions / 60 minutes on the official
    // university pages (prep sites say 40); change the numbers here, no rebuild needed.
    paper: {
      english:  { questions: 40, minutes: 60 },
      arabic:   { questions: 60, minutes: 60 },
      computer: { questions: 40, minutes: 60 }
    },
    key: 'qbn.v2',
    oldKey: 'qbn.v1',
    graceDays: 7,          // how long a verified device may work offline before it must reach the server again
    supabaseUrl: 'https://fmfcgvsqaydarsvuxtql.supabase.co',
    supabaseKey: 'sb_publishable_1-S7bkO46TAiymsrrsMzDw_o2nvfVgI',
    sample: 10,              // free questions per paper, no code needed
    price: 5000,             // IQD, one subscription for all three papers
    zaincash: '1020426928',
    whatsapp: '9647705059149'
  };

  var NAME = {
    english:  { ar: 'اللغة الإنكليزية', en: 'English' },
    arabic:   { ar: 'اللغة العربية', en: 'Arabic' },
    computer: { ar: 'الحاسوب', en: 'Computer' }
  };

  var TOPIC = {
    ar: { grammar: 'قواعد', comprehension: 'استيعاب', reading: 'قراءة', nahw: 'نحو', sarf: 'صرف', imla: 'إملاء وأخطاء لغوية', culture: 'ثقافة لغوية', hardware: 'عتاد الحاسوب', software: 'برمجيات', networks: 'شبكات', office: 'تطبيقات مكتبية', security: 'أمن المعلومات', numbering: 'أنظمة العد' },
    en: { grammar: 'Grammar', comprehension: 'Comprehension', reading: 'Reading', nahw: 'Nahw', sarf: 'Sarf', imla: 'Spelling & errors', culture: 'Language culture', hardware: 'Hardware', software: 'Software', networks: 'Networks', office: 'Office apps', security: 'Security', numbering: 'Numbering systems' }
  };

  var T = {
    ar: {
      monogram: 'و', brand: 'الامتحان الوطني', tag: 'الدراسات العليا · العراق',
      eyebrow: 'للمتقدمين للدراسات العليا في العراق',
      hero: 'المواد الثلاث',
      heroSub: 'الإنكليزي والعربي والحاسوب، بنفس نمط الامتحان الوطني. أسئلة أصلية مع شرح لكل جواب، وتقدّمك محفوظ على جهازك.',
      strip: ['٣ مواد', '{n} سؤالاً', 'شرح لكل جواب'],
      newBadge: 'جديد',
      practice: 'تدريب', exam: 'امتحان تجريبي', nQuestions: '{n} سؤالاً',
      progress: 'التقدّم', lastScore: 'آخر نتيجة', notStarted: 'لم تبدأ',
      topics: 'المواضيع', all: 'الكل',
      qOf: 'سؤال {a} من {b}', next: 'التالي', finish: 'إنهاء', back: 'رجوع',
      correct: 'إجابة صحيحة', wrong: 'إجابة خاطئة', answerLabel: 'الإجابة الصحيحة:',
      why: 'الشرح', passage: 'النص',
      startExam: 'ابدأ الامتحان', examInfo: '{n} سؤالاً · {m} دقيقة',
      arabicNote: 'الورقة العربية ٦٠ سؤالاً في ٦٠ دقيقة، وأقسامها: النحو والصرف، الأخطاء اللغوية والإملاء، الثقافة اللغوية. البنك هنا ٦٠ سؤالاً موزعة على الأقسام الثلاثة.',
      infoTitle: 'كل ما تحتاج تعرفه',
      infoEyebrow: 'الامتحان الوطني · العراق',
      infoIntro: 'ما تنشره مراكز الاختبار ودائرة البحث والتطوير عن الامتحان، كل بند مع مصدره. هذه الصفحة للتعريف، والمصدر الرسمي يبقى مركز الاختبار.',
      passTitle: 'درجة النجاح حسب تخصصك',
      passNote: 'هذه الدرجات كما نشرتها جداول مراكز الاختبار، وليست نصاً من التعميم. الشرطة تعني أن الدرجة لم تُنشر في الجداول التي راجعناها.',
      passConfirm: 'تأكد من درجة النجاح وموعدك من مركز الاختبار الذي ستحجز فيه، فالضوابط تتحدث كل عام.',
      sourcesTitle: 'المصادر',
      infoEntry: 'كل ما تحتاج تعرفه عن الامتحان',
      infoEntrySub: 'الحجز، الأجور، صلاحية الشهادة، ودرجة النجاح لتخصصك.',
      sampleBadge: 'عينة مجانية', sampleNote: 'تشاهد {n} أسئلة من {m} في هذه المادة. البنك الكامل والامتحان التجريبي والتقرير بعد رمز الفتح.', unlockCta: 'افتح البنك الكامل',
      subEyebrow: 'الاشتراك', subTitle: 'افتح البنك الكامل', subLead: 'اشتراك واحد يفتح المواد الثلاث على جهازك.',
      subBenefits: ['كل أسئلة المواد الثلاث، {n} سؤالاً بشرح لكل جواب', 'امتحان تجريبي بمؤقته، بلا حد لعدد المرات', 'تقرير أضعف المواضيع بعد كل امتحان', 'يبقى مفتوحاً على جهازك'],
      subFreeLabel: 'مجاناً', subFreeText: 'عينة {s} أسئلة من كل مادة، وصفحة «كل ما تحتاج تعرفه».',
      subPaidLabel: 'بالاشتراك', subPaidText: 'كل الأسئلة ({n})، والامتحان التجريبي، والتقرير بعد كل امتحان.',
      subStepsTitle: 'كيف تشترك', subSteps: ['حوّل المبلغ على سوبر كي.', 'انتظر — نبعثلك كود خاص بك على واتساب.', 'اكتب الكود بالخانة، وينفتح البنك.'],
      subCta: 'اشترك الآن', subUnlocked: 'البنك الكامل مفتوح على هذا الجهاز',
      study: 'الدراسة', studyEntry: 'الدراسة: القاعدة ثم التطبيق',
      studyEntrySub: '{n} درساً قصيراً · القاعدة، مثال محلول، ثم أسئلة القسم',
      studyIntro: 'دروس قصيرة بترتيب الامتحان: اقرأ القاعدة، شوف مثالاً محلولاً، وبعدها انتقل لأسئلة القسم.',
      ruleLabel: 'القاعدة', exLabel: 'مثال محلول', lessonPractice: 'جرّب أسئلة هذا القسم',
      lessonFreeTag: 'درس مفتوح', lessonLockedTag: 'مع الاشتراك',
      lessonLockedMsg: 'الدرس الأول من كل مادة مفتوح للجميع، وبقية الدروس تفتح مع رمز الاشتراك.',
      lessonLockedCta: 'افتح الدروس كلها', studyBack: 'كل الدروس',
      studyNote: 'الشروح مكتوبة على القواعد المتعارف عليها في النحو العربي القياسي وأساسيات الحاسوب، وما نقلناها من كتاب بعينه. وأسماء الأقسام على ترتيب الاختبار الوطني: النحو، الأخطاء اللغوية والإملاء، الثقافة اللغوية · Grammar, Comprehension, Reading · أساسيات النظام، Word، Excel، PowerPoint، الإنترنت والبريد، الشبكات، حماية الحاسبات.',
      insideEntry: 'شنو داخل المنصة', insideEntrySub: '{n} سؤالاً الآن · عينة {s} مجاناً من كل مادة',
      insideTitle: 'شنو داخل المنصة', insideSub: 'الأرقام من البنك نفسه، مو مكتوبة بيد. كل ما نضيف أسئلة تتغير وحدها.',
      insideFree: 'مجاناً', insidePaid: 'بالاشتراك', insideTotal: 'المجموع',
      insideGrow: 'البنك في نمو.', insideTarget: 'الهدف ٣٠٠ سؤال لكل مادة، ونضيف على دفعات. المتوفر الآن هو الرقم المذكور أعلاه، وما نعلن رقم ما عندنا.',
      insideFeatTitle: 'شنو يحصل المشترك',
      insideFeatures: ['كل أسئلة المواد الثلاث بشرح لكل جواب', 'امتحان تجريبي بمؤقته، بلا حد لعدد المرات', 'تقرير أضعف المواضيع بعد كل امتحان', 'تقدّمك محفوظ على جهازك', 'يفتح على جهاز واحد', 'يشتغل بلا إنترنت بعد أول زيارة'],
      insideCta: 'شوف الاشتراك', insideLink: 'شنو داخل المنصة؟',
      offerTitle: 'افتح البنك الكامل', offerSub: 'رمز واحد يفتح كل شي على هذا الجهاز.',
      offerItems: ['كل أسئلة المواد الثلاث، {n} سؤالاً بشرح لكل جواب', 'الامتحان التجريبي بمؤقته', 'تقرير أضعف المواضيع بعد كل امتحان', 'تقدّمك محفوظ على جهازك', 'الرمز يعمل على جهاز واحد فقط'],
      priceLabel: 'سعر الإطلاق', priceTba: 'يُعلن قريباً', priceTbaNote: 'راسلنا على واتساب', priceCur: 'دينار عراقي', launchNote: 'لأول ٥٠ طالباً · اشتراك واحد يفتح المواد الثلاث',
      qrLabel: 'امسح الكيو آر وادفع', zainLabel: 'أو حوّل على رقم سوبر كي', copyLabel: 'انسخ الرقم', copied: 'تم النسخ', waLabel: 'راسلنا على واتساب',
      stepLabel: 'الخطوات', steps: ['حوّل المبلغ على سوبر كي.', 'انتظر — نبعثلك كود خاص بك على واتساب.', 'اكتب الكود بالخانة، وينفتح البنك.'],
      ticker: ['رمزك مربوط برقمك. لا تعطيه لصديق — مشاركته تعرّض حسابك للإيقاف.', 'الامتحان 60 دقيقة: وزّع وقتك ولا تخلّي سؤال ياخذ وقت الباقي.', 'راجع أخطاءك بعد كل امتحان تجريبي — هذا أسرع طريق للدرجة.', 'إذا صديقك يريد يشترك، خليه يجيب رمزه هو — رمزك ما يفتح عنده.', 'سؤال تحيّر فيه؟ سجّل ملاحظة ورجع له، لا توقف عند سؤال واحد.', 'عشر دقائق مراجعة كل يوم أحسن من ست ساعات ليلة الامتحان.'],
      shareWarn: 'رمزك ورقمك إلك أنت وحدك. لا تعطيهما لصديق — الرمز مربوط برقمك، ومشاركته تعرّض حسابك للإيقاف. وإذا تريد تساعد صديقك، خليه يجيب رمزه هو.',
      codeLabel: 'رمز الفتح', phoneLabel: 'رقم الموبايل', phoneHint: 'نفس الرقم الذي أرسلته على واتساب. الرمز يفتح مع رقمك فقط، وعلى أي جهاز تستخدمه.', changedNum: 'غيّرت رقمك؟ راسلنا على واتساب.',
      codeBtn: 'اضغط هنا لفتح كل الميزات', msgInvalid: 'الرمز غير صحيح. تأكد من كتابته كاملاً.', msgOther: 'هذا الرمز مسجل على رقم ثاني. تأكد من رقمك، وإذا غيّرت رقمك راسلنا على واتساب.', msgPhone: 'اكتب رقم الموبايل الذي أرسلته على واتساب.', msgRevoked: 'الرمز المسجل على هذا الجهاز ما عاد صالحاً. اكتب رمزك ورقمك مرة ثانية، وإذا صار خطأ راسلنا على واتساب.', msgNet: 'ما قدرنا نتصل بالخادم. تحقق من الإنترنت وحاول مرة أخرى.',
      fromSample: 'خلصت العينة المجانية. الباقي بانتظارك.', fromExam: 'الامتحان التجريبي يحتاج رمز الفتح.', unlockedNote2: 'تقدر الآن تدرس كل الأسئلة وتدخل الامتحان التجريبي وتشوف تقرير أضعف المواضيع.',
      degreeLabel: 'الدرجة',
      groupLabel: 'التخصص',
      notPublished: '—',
      passUnit: 'من ١٠٠',
      timeLeft: 'الوقت', submit: 'تسليم', submitAsk: 'تريد تسليم الامتحان الآن؟', cancel: 'إلغاء',
      result: 'النتيجة', score: 'الدرجة', timeUsed: 'الوقت المستغرق', weak: 'أضعف المواضيع',
      review: 'مراجعة الأخطاء', again: 'إعادة المحاولة', home: 'الرئيسية',
      answeredCount: '{n} من {m} مجاب', skipped: 'بلا إجابة', noMistakes: 'ما عندك أخطاء بهاي الجولة.',
      unlock: 'فتح البنك الكامل', unlockTitle: 'رمز الفتح',
      unlockHint: 'أدخل الرمز الذي وصلك بعد الدفع.',
      unlockBtn: 'فتح', unlockBad: 'هذا الرمز غير صحيح.',
      unlocked: 'البنك الكامل مفتوح على هذا الجهاز.',
      unlockedNote: 'الدفع غير مفعّل في هذه النسخة بعد، والبنك الكامل قيد الإضافة.',
      demo: 'رمز تجريبي للعرض فقط: DEMO-2026',
      disclaimer: 'موقع تدريب مستقل أعده طالب، <b>غير تابع لوزارة التعليم العالي والبحث العلمي ولا لأي جامعة</b>. الأسئلة من تأليفنا للتدريب وليست أسئلة رسمية مسرّبة، ولا نضمن مطابقتها للامتحان.',
      langSwitch: 'EN', practiceDone: 'خلصت الجولة', ofTotal: 'من',
      creditBy: 'من إعداد', creditName: 'ميلاد محمد حسين', creditHandle: '@just_mela', about: 'عن الموقع'
    },
    en: {
      monogram: 'W', brand: 'National Exam', tag: 'Postgraduate · Iraq',
      eyebrow: 'For postgraduate applicants in Iraq',
      hero: 'The three papers',
      heroSub: 'English, Arabic and Computer in the exam\u2019s own style. Original questions with an explanation for every answer; your progress stays on this device.',
      strip: ['3 papers', '{n} questions', 'Explained answers'],
      newBadge: 'New',
      practice: 'Practice', exam: 'Mock exam', nQuestions: '{n} questions',
      progress: 'Progress', lastScore: 'Last score', notStarted: 'Not started',
      topics: 'Topics', all: 'All',
      qOf: 'Question {a} of {b}', next: 'Next', finish: 'Finish', back: 'Back',
      correct: 'Correct', wrong: 'Not quite', answerLabel: 'Correct answer:',
      why: 'Explanation', passage: 'Passage',
      startExam: 'Start exam', examInfo: '{n} questions · {m} minutes',
      arabicNote: 'The Arabic paper is 60 questions in 60 minutes: nahw and sarf, spelling and language errors, and language culture. The bank here holds 60 questions across those three sections.',
      infoTitle: 'What you need to know',
      infoEyebrow: 'National exam · Iraq',
      infoIntro: 'What exam centres and the Research and Development Department publish about the exam, each item with its source. The exam centre remains the official reference.',
      passTitle: 'Your pass mark',
      passNote: 'These marks are as published in the exam centres tables, not quoted from the circular. A dash means the mark was not published in the tables we checked.',
      passConfirm: 'Confirm your pass mark and date with the centre you book at; the rules are updated every year.',
      sourcesTitle: 'Sources',
      infoEntry: 'What you need to know about the exam',
      infoEntrySub: 'Booking, fees, certificate validity and your pass mark.',
      sampleBadge: 'Free sample', sampleNote: 'You are seeing {n} of {m} questions in this paper. The full bank, the mock exam and the report come with an unlock code.', unlockCta: 'Unlock the full bank',
      subEyebrow: 'Subscription', subTitle: 'Unlock the full bank', subLead: 'One subscription opens all three papers on your device.',
      subBenefits: ['Every question in all three papers, {n} with an explanation each', 'The timed mock exam, as many times as you like', 'The weak-topic report after each exam', 'It stays open on your device'],
      subFreeLabel: 'Free', subFreeText: 'A {s}-question sample from each paper, plus the "What you need to know" page.',
      subPaidLabel: 'Subscribed', subPaidText: 'Every question ({n}), the mock exam and the report after each exam.',
      subStepsTitle: 'How to subscribe', subSteps: ['Transfer the amount with SuperQi.', 'Wait — we send you your own code on WhatsApp.', 'Enter the code in the box and the bank opens.'],
      subCta: 'Subscribe now', subUnlocked: 'The full bank is unlocked on this device',
      study: 'Study', studyEntry: 'Study: the rule, then practice',
      studyEntrySub: '{n} short lessons · the rule, a worked example, then that section\'s questions',
      studyIntro: 'Short lessons in exam order: read the rule, see a worked example, then go to that section\'s questions.',
      ruleLabel: 'The rule', exLabel: 'Worked example', lessonPractice: 'Practise this section',
      lessonFreeTag: 'Open lesson', lessonLockedTag: 'With subscription',
      lessonLockedMsg: 'The first lesson of each paper is open to everyone; the rest open with a subscription code.',
      lessonLockedCta: 'Open all lessons', studyBack: 'All lessons',
      studyNote: 'These notes follow standard Arabic grammar and standard computing fundamentals; they are not taken from any single book. Section names follow the national test order: Grammar, Comprehension, Reading · النحو، الأخطاء اللغوية والإملاء، الثقافة اللغوية · Windows basics, Word, Excel, PowerPoint, internet and email, networks, computer protection.',
      insideEntry: 'What is inside', insideEntrySub: '{n} questions now, {s} free from each paper',
      insideTitle: 'What is inside the platform', insideSub: 'These numbers are counted from the bank itself, not typed by hand, so they change on their own as questions are added.',
      insideFree: 'Free', insidePaid: 'Subscribed', insideTotal: 'Total',
      insideGrow: 'The bank is growing.', insideTarget: 'The target is 300 questions per paper, added in batches. What is available today is the number above; we do not advertise a number we do not have.',
      insideFeatTitle: 'What a subscriber gets',
      insideFeatures: ['Every question in all three papers, each with an explanation', 'The timed mock exam, as many times as you like', 'The weak-topic report after each exam', 'Your progress saved on your device', 'Opens on one device', 'Works offline after the first visit'],
      insideCta: 'See the subscription', insideLink: 'What is inside?',
      offerTitle: 'Unlock the full bank', offerSub: 'One code opens everything on this device.',
      offerItems: ['Every question in all three papers, {n} with explanations', 'The timed mock exam', 'The weak-topic report after each exam', 'Your progress saved on this device', 'The code works on one device only'],
      priceLabel: 'Launch price', priceTba: 'Announced soon', priceTbaNote: 'Message us on WhatsApp', priceCur: 'Iraqi dinars', launchNote: 'for the first 50 students · one subscription covers all three papers',
      qrLabel: 'Scan the QR and pay', zainLabel: 'Or transfer to the SuperQi number', copyLabel: 'Copy number', copied: 'Copied', waLabel: 'Message us on WhatsApp',
      stepLabel: 'How it works', steps: ['Transfer the amount with SuperQi.', 'Wait — we send you your own code on WhatsApp.', 'Enter the code in the box and the bank opens.'],
      ticker: ['Your code is tied to your number. Do not share it — sharing can get your account blocked.', 'The paper is 60 minutes: pace yourself; no single question should eat the rest.', 'Review your mistakes after every mock — it is the fastest way to a higher score.', 'If a friend wants in, they need their own code — yours will not open on their device.', 'Stuck on a question? Flag it and move on, then come back at the end.', 'Ten minutes of review a day beats six hours the night before.'],
      shareWarn: 'Your code and number are yours alone. Do not give them to a friend — the code is tied to your number, and sharing it can get your account blocked. If you want to help a friend, let them get their own code.',
      codeLabel: 'Unlock code', phoneLabel: 'Your phone number', phoneHint: 'The same number you sent on WhatsApp. The code opens with your number only, on any device you use.', changedNum: 'Changed your number? Message us on WhatsApp.',
      codeBtn: 'Press here to open all the features', msgInvalid: 'That code is not valid. Check that you typed all of it.', msgOther: 'This code is registered to a different number. Check your number, or message us on WhatsApp if you changed it.', msgPhone: 'Enter the phone number you sent on WhatsApp.', msgRevoked: 'The code saved on this device is no longer valid. Enter your code and number again, or message us on WhatsApp.', msgNet: 'We could not reach the server. Check your connection and try again.',
      fromSample: 'You finished the free sample. The rest is waiting.', fromExam: 'The mock exam needs an unlock code.', unlockedNote2: 'You can now study every question, take the mock exam and see your weak-topic report.',
      degreeLabel: 'Degree',
      groupLabel: 'Specialisation',
      notPublished: '—',
      passUnit: 'out of 100',
      timeLeft: 'Time', submit: 'Submit', submitAsk: 'Submit the exam now?', cancel: 'Cancel',
      result: 'Result', score: 'Score', timeUsed: 'Time used', weak: 'Weakest topics',
      review: 'Review mistakes', again: 'Try again', home: 'Home',
      answeredCount: '{n} of {m} answered', skipped: 'Skipped', noMistakes: 'No mistakes in this round.',
      unlock: 'Unlock full bank', unlockTitle: 'Unlock code',
      unlockHint: 'Enter the code you received after paying.',
      unlockBtn: 'Unlock', unlockBad: 'That code is not valid.',
      unlocked: 'The full bank is unlocked on this device.',
      unlockedNote: 'Payment is not live in this version yet, and the full bank is still being added.',
      demo: 'Demo code, display only: DEMO-2026',
      disclaimer: 'An independent practice site built by a student, <b>not affiliated with the Ministry of Higher Education and Scientific Research or any university</b>. The questions are written by us for practice; they are not official leaked questions, and we do not promise they match the exam.',
      langSwitch: 'ع', practiceDone: 'Round complete', ofTotal: 'of',
      creditBy: 'Built by', creditName: 'Milad Mohammed Hussein', creditHandle: '@just_mela', about: 'About'
    }
  };

  /* ---------- state ---------- */
  var saved = {};
  try { saved = JSON.parse(localStorage.getItem(CONFIG.key) || '{}') || {}; } catch (e) { saved = {}; }

  // One-time carry-over from the old key: study progress and language only.
  // The old "unlocked" flag is deliberately never copied, so a device that was
  // unlocked by the old demo code has to redeem a real code once.
  if (!saved.migrated) {
    var old = {};
    try { old = JSON.parse(localStorage.getItem(CONFIG.oldKey) || '{}') || {}; } catch (e) { old = {}; }
    if (!saved.progress && old.progress) saved.progress = old.progress;
    if (!saved.lang && old.lang) saved.lang = old.lang;
    if (!saved.last && old.last) saved.last = old.last;
    saved.migrated = 1;
  }

  var state = {
    lang: saved.lang === 'en' ? 'en' : 'ar',
    unlocked: !!saved.unlocked,
    code: saved.code || null,
    phone: saved.phone || null,
    verifiedAt: saved.verifiedAt || 0,
    progress: saved.progress || {},
    last: saved.last || {}
  };

  function persist() {
    try {
      localStorage.setItem(CONFIG.key, JSON.stringify({
        lang: state.lang, unlocked: state.unlocked, code: state.code, phone: state.phone,
        verifiedAt: state.verifiedAt, progress: state.progress, last: state.last, migrated: 1
      }));
    } catch (e) {}
  }

  function graceLeft() {
    if (!state.verifiedAt) return 0;
    return state.verifiedAt + CONFIG.graceDays * 86400000 - Date.now();
  }

  function lockDevice() {
    state.unlocked = false; state.code = null; state.phone = null; state.verifiedAt = 0;
    persist();
  }

  // Ask the server whether this code still belongs to this phone.
  function verifyUnlock(done) {
    if (!state.code || !state.phone || !window.fetch) { done(false, 'none'); return; }
    fetchTimeout(CONFIG.supabaseUrl + '/rest/v1/rpc/check_unlock', {
      method: 'POST',
      headers: { 'apikey': CONFIG.supabaseKey, 'Authorization': 'Bearer ' + CONFIG.supabaseKey, 'Content-Type': 'application/json' },
      body: JSON.stringify({ p_code: state.code, p_phone: state.phone })
    }, 12000).then(function (r) { return r.json(); }).then(function (j) {
      if (j && j.ok) { state.unlocked = true; state.verifiedAt = Date.now(); persist(); done(true, 'ok'); }
      else { lockDevice(); done(false, 'revoked'); }
    }).catch(function () { done(false, 'offline'); });
  }

  var route = { name: 'home' };
  var practice = null;
  var exam = null;
  var tick = null;

  /* ---------- helpers ---------- */
  function t(key, vars) {
    var s = (T[state.lang] && T[state.lang][key] != null) ? T[state.lang][key] : (T.ar[key] != null ? T.ar[key] : key);
    var v = vars || { n: num(totalQ()), s: num(CONFIG.sample) };
    function fill(x) {
      x = String(x);
      Object.keys(v).forEach(function (k) { x = x.split('{' + k + '}').join(v[k]); });
      return x;
    }
    return Array.isArray(s) ? s.map(fill) : fill(s);
  }
  function deviceId() {
    var id = null;
    try { id = localStorage.getItem('qbn.dev'); } catch (e) {}
    if (!id) {
      id = 'dev-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 10) + Math.random().toString(36).slice(2, 6);
      try { localStorage.setItem('qbn.dev', id); } catch (e) {}
    }
    return id;
  }
  function deviceLabel() {
    var ua = navigator.userAgent || '';
    var os = /iPhone|iPod/.test(ua) ? 'iPhone'
      : /iPad/.test(ua) ? 'iPad'
      : /Android/.test(ua) ? 'Android'
      : /Windows/.test(ua) ? 'Windows'
      : /Macintosh|Mac OS X/.test(ua) ? 'Mac'
      : /Linux/.test(ua) ? 'Linux' : 'Other';
    var br = /Edg\//.test(ua) ? 'Edge'
      : /OPR\/|Opera/.test(ua) ? 'Opera'
      : /SamsungBrowser/.test(ua) ? 'Samsung Internet'
      : /Chrome\//.test(ua) ? 'Chrome'
      : /Firefox\//.test(ua) ? 'Firefox'
      : /Safari\//.test(ua) ? 'Safari' : 'Browser';
    return os + ' · ' + br;
  }

  function fetchTimeout(url, opts, ms) {
    if (!window.AbortController) return window.fetch(url, opts);
    var ctl = new AbortController();
    var timer = setTimeout(function () { try { ctl.abort(); } catch (e) {} }, ms || 12000);
    var o = {};
    for (var k in opts) o[k] = opts[k];
    o.signal = ctl.signal;
    return window.fetch(url, o).then(function (r) { clearTimeout(timer); return r; },
      function (e) { clearTimeout(timer); throw e; });
  }

  function redeemCode(code, phone, cb) {
    if (!window.fetch) { cb({ ok: false, reason: 'network' }); return; }
    fetchTimeout(CONFIG.supabaseUrl + '/rest/v1/rpc/redeem_code', {
      method: 'POST',
      headers: { 'apikey': CONFIG.supabaseKey, 'Authorization': 'Bearer ' + CONFIG.supabaseKey, 'Content-Type': 'application/json' },
      body: JSON.stringify({ p_code: code, p_phone: phone, p_device: deviceId(), p_device_label: deviceLabel() })
    }, 12000).then(function (r) { return r.json(); }).then(function (j) { cb(j || { ok: false, reason: 'network' }); })
      .catch(function () { cb({ ok: false, reason: 'network' }); });
  }
  function freePool(subject) { return state.unlocked ? qs(subject) : qs(subject).slice(0, CONFIG.sample); }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function topicLabel(topic) { return (TOPIC[state.lang] && TOPIC[state.lang][topic]) || topic; }
  function subjectName(s) { return NAME[s][state.lang] || NAME[s].ar; }
  function qs(subject) { return (QB[subject] && QB[subject].questions) || []; }
  function totalQ() {
    var n = 0;
    ORDER.forEach(function (s) { n += qs(s).length; });
    return n;
  }
  function num(n) { return Number(n || 0).toLocaleString('en-US'); }
  function passageOf(subject, id) {
    var ps = (QB[subject] && QB[subject].passages) || [];
    for (var i = 0; i < ps.length; i++) { if (ps[i].id === id) return ps[i]; }
    return null;
  }
  function shuffle(a) {
    var arr = a.slice();
    for (var i = arr.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = arr[i]; arr[i] = arr[j]; arr[j] = tmp;
    }
    return arr;
  }
  function topicsOf(subject) {
    var seen = {}, out = [];
    qs(subject).forEach(function (q) { if (!seen[q.topic]) { seen[q.topic] = 1; out.push(q.topic); } });
    return out;
  }
  function pct(a, b) { return b > 0 ? Math.round(a / b * 100) : 0; }
  function fmtTime(sec) {
    if (sec < 0) sec = 0;
    var m = Math.floor(sec / 60), s = sec % 60;
    return (m < 10 ? '0' : '') + m + ':' + (s < 10 ? '0' : '') + s;
  }
  function humanTime(sec) {
    var m = Math.round(sec / 60);
    return m < 1 ? '< 1 min' : (state.lang === 'ar' ? m + ' دقيقة' : m + ' min');
  }
  function isLatin(text) { return /[A-Za-z]/.test(text) && !/[\u0600-\u06FF]/.test(text); }
  function lettersFor(q) { return isLatin(q.question) ? ['A', 'B', 'C', 'D'] : (state.lang === 'ar' ? ['أ', 'ب', 'ج', 'د'] : ['A', 'B', 'C', 'D']); }
  function ratio(a, b) { return '<bdi dir="ltr">' + a + ' / ' + b + '</bdi>'; }

  /* ---------- icons ---------- */
  function icon(s) {
    var p = {
      english: '<path d="M12 6.5C10.6 5.2 8.6 4.5 6 4.5H4v12h2.4c2.6 0 4.6.7 5.6 2"/><path d="M12 6.5c1.4-1.3 3.4-2 6-2h2v12h-2.4c-2.6 0-4.6.7-5.6 2"/><path d="M12 6.5v12"/>',
      arabic: '<path d="M15.5 4.5 19 8l-9.5 9.5L5 19l1.5-4.5z"/><path d="M13.5 6.5 17 10"/>',
      computer: '<rect x="3" y="4.5" width="18" height="12" rx="2.5"/><path d="M9 20.5h6M12 16.5v4"/>'
    }[s] || '';
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + p + '</svg>';
  }
  function markIcon() {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">' +
      '<path d="M5 6.5h14M5 12h9M5 17.5h6"/></svg>';
  }
  function chevron() {
    return '<svg width="9" height="16" viewBox="0 0 9 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M1.5 1.5 7 8l-5.5 6.5"/></svg>';
  }
  function backIcon() {
    return '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>';
  }
  function infoIcon() {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="M12 11v5.5"/><path d="M12 7.8h.01"/></svg>';
  }
  function insideIcon() {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 6.5h16"/><path d="M4 12h16"/><path d="M4 17.5h10"/></svg>';
  }
  function lockIcon() {
    return '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="10.5" width="16" height="10" rx="2.5"/><path d="M8 10.5V7.8a4 4 0 0 1 8 0v2.7"/></svg>';
  }

  /* ---------- chrome ---------- */
  function bookIcon() {
    return '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H19v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M4 18.5V5.5"/><path d="M8 7h7M8 11h5"/></svg>';
  }

  function tickerHTML() {
    var msgs = t('ticker') || [];
    if (!msgs.length) return '';
    var n = msgs.length, slot = 6;               /* seconds each message; CSS keyframes assume 6 items */
    var items = msgs.map(function (m, i) {
      return '<span class="ticker-item" style="animation-duration:' + (n * slot) + 's;animation-delay:' + (i * slot) + 's">' + esc(m) + '</span>';
    }).join('');
    return '<div class="ticker" aria-label="' + esc(state.lang === 'ar' ? 'تنبيهات ونصائح' : 'Tips and notices') + '">' + items + '</div>';
  }

  function topbar(opts) {
    opts = opts || {};
    var left = opts.back
      ? '<button class="iconbtn" data-act="back" aria-label="' + esc(t('back')) + '">' + backIcon() + '</button>'
      : '<button class="brand" data-act="home" aria-label="' + esc(t('brand')) + '">' +
        '<span class="mark" aria-hidden="true">' + markIcon() + '</span>' +
        '<span><h1>' + esc(t('brand')) + '</h1><p>' + esc(opts.title || t('tag')) + '</p></span></button>';
    var right = '<div class="lang" role="group">' +
      '<button data-act="lang" data-lang="ar" aria-pressed="' + (state.lang === 'ar') + '">ع</button>' +
      '<button data-act="lang" data-lang="en" aria-pressed="' + (state.lang === 'en') + '">EN</button></div>';
    if (!opts.hideUnlock) {
      right = '<button class="iconbtn" data-act="unlock" aria-label="' + esc(t('unlock')) + '">' + lockIcon() + '</button>' + right;
    }
    return '<header class="topbar">' + left + '<span class="grow"></span>' + right + '</header>';
  }

  /* ---------- home ---------- */
  function viewHome() {
    var cards = ORDER.map(function (s) {
      var total = qs(s).length;
      var mins = (CONFIG.paper[s] || {}).minutes || 60;
      var p = state.progress[s] || {};
      var seen = p.seen ? Object.keys(p.seen).length : 0;
      var last = state.last[s];
      var badge = last
        ? '<span class="state has" dir="ltr">' + last.score + '/' + last.total + '</span>'
        : '<span class="state">' + esc(t('newBadge')) + '</span>';
      return '<button class="subj card" data-act="practice" data-subject="' + s + '">' +
        '<span class="tile">' + icon(s) + '</span>' +
        '<span class="subj-main">' +
          '<span class="subj-name">' + esc(subjectName(s)) + '</span>' +
          '<span class="subj-meta">' + t('nQuestions', { n: total }) + ' · ' + mins + (state.lang === 'ar' ? ' دقيقة' : ' min') + '</span>' +
          '<span class="bar"><i style="width:' + pct(seen, total) + '%"></i></span>' +
        '</span>' +
        badge +
      '</button>';
    }).join('');

    var strip = '<div class="strip">' + t('strip').map(function (x) { return '<span>' + esc(x) + '</span>'; }).join('') + '</div>';

    var sub = state.unlocked
      ? '<div class="card subok"><span class="oktick">✓</span><span>' + esc(t('subUnlocked')) + '</span></div>'
      : '<div class="card subblock">' +
          '<span class="sk">' + esc(t('subEyebrow')) + '</span>' +
          '<h3>' + esc(t('subTitle')) + '</h3>' +
          '<p class="slead">' + esc(t('subLead')) + '</p>' +
          '<ul class="offer">' + t('subBenefits').map(function (x) {
            return '<li><span class="tick">✓</span><span>' + esc(x) + '</span></li>';
          }).join('') + '</ul>' +
          '<div class="subprice"><span class="pl">' + esc(t('priceLabel')) + '</span>' +
            '<b dir="ltr">' + CONFIG.price.toLocaleString('en-US') + '</b>' +
            '<span class="cur">' + esc(t('priceCur')) + '</span>' +
            '<span class="lnote">' + esc(t('launchNote')) + '</span></div>' +
          '<div class="fvp">' +
            '<div class="r free"><b>' + esc(t('subFreeLabel')) + '</b><span>' + esc(t('subFreeText')) + '</span></div>' +
            '<div class="r paid"><b>' + esc(t('subPaidLabel')) + '</b><span>' + esc(t('subPaidText')) + '</span></div>' +
          '</div>' +
          '<div><h3 class="sec">' + esc(t('subStepsTitle')) + '</h3><ul class="steps">' + t('subSteps').map(function (x, i) {
            return '<li><span class="num">' + (i + 1) + '</span><span>' + esc(x) + '</span></li>';
          }).join('') + '</ul><p class="hint" style="margin:10px 2px 0">' + esc(t('shareWarn')) + '</p></div>' +
          '<button class="btn btn-primary" data-act="unlock">' + esc(t('subCta')) + '</button>' +
          '<button class="linkbtn" data-act="inside" style="justify-self:center">' + esc(t('insideLink')) + '</button>' +
        '</div>';

    var mock = '<div class="card mockcta">' +
      '<h3>' + esc(t('exam')) + '</h3>' +
      '<p>' + esc(state.lang === 'ar'
        ? 'امتحان كامل بمؤقت، بلا تصحيح إلا في النهاية، وبعدها نتيجة وتحليل لأضعف المواضيع.'
        : 'A full timed paper with no feedback until the end, then a score and a breakdown of your weakest topics.') + '</p>' +
      '<div class="row">' + ORDER.map(function (s) {
        return '<button class="pill" data-act="examintro" data-subject="' + s + '">' + esc(subjectName(s)) + '</button>';
      }).join('') + '</div></div>';

    return '<div class="screen">' + topbar({}) +
      '<span class="eyebrow">' + esc(t('eyebrow')) + '</span>' +
      '<h2 class="hero">' + esc(t('hero')) + '</h2>' +
      '<p class="sub">' + esc(t('heroSub')) + '</p>' + strip +
      '<div class="stack mt16">' + cards + '</div>' + sub + mock +
      '<button class="subj card mt16" data-act="study">' +
        '<span class="subj-ico">' + bookIcon() + '</span>' +
        '<span class="subj-main"><span class="subj-name">' + esc(t('studyEntry')) + '</span>' +
        '<span class="subj-meta">' + t('studyEntrySub', { n: lessonsAll().length }) + '</span></span>' +
      '</button>' +
      '<button class="subj card mt16" data-act="inside">' +
        '<span class="tile">' + insideIcon() + '</span>' +
        '<span class="subj-main"><span class="subj-name">' + esc(t('insideEntry')) + '</span>' +
        '<span class="subj-meta">' + esc(t('insideEntrySub')) + '</span></span>' +
        '<span class="chev">' + chevron() + '</span></button>' +
      '<button class="subj card mt16" data-act="info">' +
        '<span class="tile">' + infoIcon() + '</span>' +
        '<span class="subj-main"><span class="subj-name">' + esc(t('infoEntry')) + '</span>' +
        '<span class="subj-meta">' + esc(t('infoEntrySub')) + '</span></span>' +
        '<span class="chev">' + chevron() + '</span></button>' +
      '<div class="about">' +
        '<p class="credit">' + esc(t('creditBy')) + ' <b>' + esc(t('creditName')) + '</b> · ' +
          '<a href="https://www.instagram.com/just_mela" target="_blank" rel="noopener">' + esc(t('creditHandle')) + '</a></p>' +
        '<p class="fineprint">' + t('disclaimer') + '</p>' +
      '</div>' +
    '</div>';
  }

  /* ---------- what is inside ---------- */
  /* ---------- study ---------- */
  function lessonsAll() { return (window.LESSONS || []); }
  function lessonsOf(subject) { return lessonsAll().filter(function (l) { return l.subject === subject; }); }
  function lessonById(id) {
    var a = lessonsAll();
    for (var i = 0; i < a.length; i++) if (a[i].id === id) return a[i];
    return null;
  }
  function lessonIsFree(l) { return lessonsOf(l.subject)[0] && lessonsOf(l.subject)[0].id === l.id; }
  function lessonTitle(l) { return (state.lang === 'en' && l.title_en) ? l.title_en : l.title; }
  function sectionName(l) { return (state.lang === 'en' && l.section_en) ? l.section_en : l.section_ar; }

  function viewStudy() {
    var groups = ['arabic', 'english', 'computer'].map(function (sub) {
      var ls = lessonsOf(sub);
      if (!ls.length) return '';
      var secs = [], order = [];
      ls.forEach(function (l) {
        var n = sectionName(l);
        if (order.indexOf(n) < 0) { order.push(n); secs.push({ name: n, items: [] }); }
        secs[order.indexOf(n)].items.push(l);
      });
      var body = secs.map(function (sec) {
        return '<h3 class="sec">' + esc(sec.name) + '</h3><div class="lgrid">' + sec.items.map(function (l) {
          var locked = !state.unlocked && !lessonIsFree(l);
          return '<button class="lrow" data-act="lesson" data-id="' + l.id + '">' +
            '<span class="ltitle">' + esc(lessonTitle(l)) + '</span>' +
            '<span class="lmeta">' + esc(locked ? t('lessonLockedTag') : t('lessonFreeTag')) + '</span></button>';
        }).join('') + '</div>';
      }).join('');
      return '<div class="card mt16" style="padding:18px"><h2 class="hero2">' + esc(subjectName(sub)) + '</h2>' +
        '<p class="sub">' + esc(ls.length + ' ' + (state.lang === 'ar' ? 'درساً' : 'lessons')) + '</p>' + body + '</div>';
    }).join('');
    return '<div class="screen">' + topbar({ back: true, title: t('study') }) +
      '<span class="eyebrow">' + esc(t('study')) + '</span>' +
      '<h2 class="hero">' + esc(t('studyEntry')) + '</h2>' +
      '<p class="sub">' + esc(t('studyIntro')) + '</p>' + groups +
      '<p class="fineprint">' + esc(t('studyNote')) + '</p>' +
      '<p class="fineprint">' + t('disclaimer') + '</p></div>';
  }

  function viewLesson() {
    var l = lessonById(route.id);
    if (!l) return viewStudy();
    var locked = !state.unlocked && !lessonIsFree(l);
    var head = '<div class="screen">' + topbar({ back: true, title: t('study') }) +
      '<span class="eyebrow">' + esc(subjectName(l.subject) + ' · ' + sectionName(l)) + '</span>' +
      '<h2 class="hero">' + esc(lessonTitle(l)) + '</h2>';
    if (locked) {
      return head + '<div class="card mt16" style="padding:18px">' +
        '<p class="sub">' + esc(t('lessonLockedMsg')) + '</p>' +
        '<button class="btn btn-primary mt16" data-act="unlock">' + esc(t('lessonLockedCta')) + '</button></div>' +
        '<button class="linkbtn mt16" data-act="study" style="justify-self:center">' + esc(t('studyBack')) + '</button></div>';
    }
    var paras = (l.body || []).map(function (p) { return '<p class="ltext">' + esc(p) + '</p>'; }).join('');
    return head +
      '<div class="card mt16" style="padding:18px"><h3 class="sec">' + esc(t('ruleLabel')) + '</h3>' + paras + '</div>' +
      '<div class="card mt16" style="padding:18px"><h3 class="sec">' + esc(t('exLabel')) + '</h3>' +
        '<p class="lex" dir="auto">' + esc(l.ex || '') + '</p></div>' +
      '<button class="btn btn-primary mt16" data-act="lessonpractice" data-subject="' + l.subject + '" data-topic="' + l.topic + '">' + esc(t('lessonPractice')) + '</button>' +
      '<button class="linkbtn mt16" data-act="study" style="justify-self:center">' + esc(t('studyBack')) + '</button>' +
      '<p class="fineprint">' + esc(t('studyNote')) + '</p></div>';
  }

  function viewInside() {
    var rows = ORDER.map(function (s) {
      var total = qs(s).length;
      var free = Math.min(CONFIG.sample, total);
      var paid = Math.max(0, total - free);
      var topics = {};
      qs(s).forEach(function (q) { topics[q.topic] = (topics[q.topic] || 0) + 1; });
      var tl = Object.keys(topics).map(function (k) { return topicLabel(k) + ' ' + num(topics[k]); }).join(' · ');
      return '<div class="card insidecard">' +
        '<div class="ih"><span class="iname">' + esc(subjectName(s)) + '</span>' +
          '<span class="itot" dir="ltr">' + num(total) + '</span></div>' +
        '<div class="isplit">' +
          '<span class="ifree">' + esc(t('insideFree')) + ' <b dir="ltr">' + num(free) + '</b></span>' +
          '<span class="ipaid">' + esc(t('insidePaid')) + ' <b dir="ltr">' + num(paid) + '</b></span>' +
        '</div>' +
        '<p class="itopics">' + esc(tl) + '</p>' +
      '</div>';
    }).join('');
    var feats = t('insideFeatures').map(function (x) {
      return '<li><span class="tick">✓</span><span>' + esc(x) + '</span></li>';
    }).join('');
    return '<div class="screen">' + topbar({ back: true, title: t('insideEntry') }) +
      '<h2 class="hero">' + esc(t('insideTitle')) + '</h2>' +
      '<p class="sub">' + esc(t('insideSub')) + '</p>' +
      '<div class="stack mt16">' + rows + '</div>' +
      '<div class="growbox"><b>' + esc(t('insideGrow')) + '</b><span>' + esc(t('insideTarget')) + '</span></div>' +
      '<div class="card mt16" style="padding:18px"><h3 class="sec">' + esc(t('insideFeatTitle')) + '</h3>' +
        '<ul class="offer mt8">' + feats + '</ul></div>' +
      '<button class="btn btn-primary mt16" data-act="unlock">' + esc(t('insideCta')) + '</button>' +
      '<p class="fineprint">' + t('disclaimer') + '</p></div>';
  }

  /* ---------- practice ---------- */
  function startPractice(subject, topic) {
    var pool = freePool(subject).filter(function (q) { return topic === 'all' || q.topic === topic; });
    practice = { subject: subject, topic: topic, list: shuffle(pool), i: 0, picks: {}, revealed: false };
    route = { name: 'practice' };
    render();
  }

  function practiceAnswer(idx) {
    if (!practice || practice.revealed) return;
    var q = practice.list[practice.i];
    practice.picks[practice.i] = idx;
    practice.revealed = true;
    var p = state.progress[practice.subject] || (state.progress[practice.subject] = { seen: {}, correct: {} });
    p.seen = p.seen || {}; p.correct = p.correct || {};
    p.seen[q.id] = 1;
    if (idx === q.correct_index) p.correct[q.id] = 1; else delete p.correct[q.id];
    persist();
    render();
  }

  function practiceNext() {
    if (!practice) return;
    if (practice.i + 1 >= practice.list.length) { finishPractice(); return; }
    practice.i += 1;
    practice.revealed = false;
    render();
  }

  function finishPractice() {
    var answers = Object.keys(practice.picks).length;
    var correct = 0, per = {}, wrong = [];
    practice.list.forEach(function (q, i) {
      var pick = practice.picks[i];
      var ok = pick === q.correct_index;
      per[q.topic] = per[q.topic] || { c: 0, t: 0 };
      if (pick != null) { per[q.topic].t += 1; if (ok) { per[q.topic].c += 1; correct += 1; } }
      if (pick != null && !ok) wrong.push({ q: q, pick: pick });
    });
    if (!state.unlocked) {
      practice = null;
      route = { name: 'subscribe', fromSample: true };
      render();
      window.scrollTo(0, 0);
      return;
    }
    state.last[practice.subject] = { score: correct, total: answers, at: Date.now() };
    persist();
    result = {
      subject: practice.subject, kind: 'practice',
      total: answers, correct: correct, seconds: 0, perTopic: per, wrong: wrong
    };
    practice = null;
    route = { name: 'result' };
    render();
  }

  function viewPractice() {
    var subject = practice.subject;
    var q = practice.list[practice.i];
    var chips = '<div class="chips">' +
      ['all'].concat(topicsOf(subject)).map(function (tp) {
        return '<button class="chip" data-act="topic" data-topic="' + tp + '" aria-pressed="' + (practice.topic === tp) + '">' +
          esc(tp === 'all' ? t('all') : topicLabel(tp)) + '</button>';
      }).join('') + '</div>';

    var passage = '';
    if (q.passage_id) {
      var p = passageOf(subject, q.passage_id);
      if (p) passage = '<div class="passage"><b>' + esc(t('passage')) + ' · ' + esc(p.title || '') + '</b>' + esc(p.text) + '</div>';
    }

    var L = lettersFor(q);
    var odir = isLatin(q.question) ? ' dir="ltr"' : '';
    var opts = q.options.map(function (o, i) {
      var cls = 'opt';
      if (practice.revealed) {
        if (i === q.correct_index) cls += ' is-correct';
        else if (i === practice.picks[practice.i]) cls += ' is-wrong';
        else cls += ' is-dim';
      }
      return '<button class="' + cls + '"' + odir + ' data-act="answer" data-idx="' + i + '"' + (practice.revealed ? ' disabled' : '') + '>' +
        '<span class="k">' + L[i] + '</span><span class="v" dir="auto">' + esc(o) + '</span></button>';
    }).join('');

    var fb = '';
    if (practice.revealed) {
      var pick = practice.picks[practice.i];
      var ok = pick === q.correct_index;
      fb = '<div class="fb ' + (ok ? 'good' : 'bad') + '">' +
        '<div class="tag">' + (ok ? '✓ ' + esc(t('correct')) : '✕ ' + esc(t('wrong'))) + '</div>' +
        (ok ? '' : '<p class="answer">' + esc(t('answerLabel')) + ' <bdi dir="auto">' + esc(q.options[q.correct_index]) + '</bdi></p>') +
        '<p class="why"><b>' + esc(t('why')) + '</b><span dir="auto">' + esc(q.explanation) + '</span></p></div>';
    }

    var isLast = practice.i + 1 >= practice.list.length;
    var dock = practice.revealed
      ? '<div class="dock"><button class="btn btn-primary" data-act="next">' + esc(isLast ? t('finish') : t('next')) + '</button></div>'
      : '';

    return '<div class="screen">' + topbar({ back: true, title: subjectName(subject) }) +
      chips +
      '<div class="qhead"><span class="eyebrow">' + esc(subjectName(subject)) + '</span>' +
      '<span class="qcount">' + ratio(practice.i + 1, practice.list.length) + '</span></div>' +
      (state.unlocked ? '' :
        '<div class="samplenote"><b>' + esc(t('sampleBadge')) + '</b><span>' + esc(t('sampleNote', { n: CONFIG.sample, m: qs(subject).length })) + '</span>' +
        '<button class="linkbtn" data-act="unlock">' + esc(t('unlockCta')) + '</button></div>') +
      '<div class="progressline"><i style="width:' + pct(practice.i + 1, practice.list.length) + '%"></i></div>' +
      '<div class="card qbody mt16">' + passage +
        '<p class="qtext" dir="auto">' + esc(q.question) + '</p>' +
        '<div class="opts">' + opts + '</div>' + fb +
      '</div>' + dock +
    '</div>';
  }

  /* ---------- router ---------- */
  var result = null;
  var app = document.getElementById('app');
  /* the strip stays off the question and exam screens so nothing moves while reading */
  var TICKER_ROUTES = { home: 1, unlock: 1, subscribe: 1, info: 1, inside: 1, result: 1, study: 1 };

  function render() {
    document.documentElement.lang = state.lang;
    document.documentElement.dir = state.lang === 'ar' ? 'rtl' : 'ltr';
    var html = '';
    if (route.name === 'home') html = viewHome();
    else if (route.name === 'practice' && practice) html = viewPractice();
    else if (route.name === 'examintro') html = viewExamIntro();
    else if (route.name === 'exam' && exam) html = viewExam();
    else if (route.name === 'result' && result) html = viewResult();
    else if (route.name === 'unlock') html = viewSubscribe();
    else if (route.name === 'subscribe') html = viewSubscribe();
    else if (route.name === 'info') html = viewInfo();
    else if (route.name === 'inside') html = viewInside();
    else if (route.name === 'study') html = viewStudy();
    else if (route.name === 'lesson') html = viewLesson();
    else html = viewHome();
    app.innerHTML = html;
    if (TICKER_ROUTES[route.name]) {
      var hdr = app.querySelector('.topbar');
      if (hdr && hdr.parentNode) hdr.insertAdjacentHTML('afterend', tickerHTML());
    }
    if (route.name === 'exam' && exam) syncTimer();
  }
  /* ---------- exam ---------- */
  function viewExamIntro() {
    var s = route.subject;
    var cfg = CONFIG.paper[s] || { questions: 40, minutes: 60 };
    var n = Math.min(cfg.questions, qs(s).length);
    var note = s === 'arabic' ? '<div class="note">' + esc(t('arabicNote')) + '</div>' : '';
    var bullets = state.lang === 'ar'
      ? ['مؤقت يبدأ مع أول سؤال ويُسلّم تلقائياً عند انتهاء الوقت.',
         'بلا تصحيح أثناء الامتحان؛ النتيجة والشرح بعد التسليم.',
         'تقدر تتنقل بين الأسئلة وتعدّل إجاباتك قبل التسليم.']
      : ['The timer starts with the paper and submits automatically when it runs out.',
         'No feedback during the paper; score and explanations come after you submit.',
         'Move between questions freely and change answers before submitting.'];
    return '<div class="screen">' + topbar({ back: true, title: subjectName(s) }) +
      '<span class="eyebrow">' + esc(t('exam')) + '</span>' +
      '<h2 class="hero">' + esc(subjectName(s)) + '</h2>' +
      '<p class="sub">' + esc(t('examInfo', { n: n, m: cfg.minutes })) + '</p>' +
      '<div class="card" style="padding:20px">' +
        '<div class="stat"><span>' + esc(t('nQuestions', { n: n })) + '</span><b>' + n + '</b></div>' +
        '<div class="stat mt8"><span>' + esc(t('timeLeft')) + '</span><b>' + cfg.minutes + ' ' + (state.lang === 'ar' ? 'دقيقة' : 'min') + '</b></div>' +
        '<div style="display:grid;gap:9px;margin-top:16px">' + bullets.map(function (b) {
          return '<div style="display:flex;gap:9px;font-size:14px;color:var(--ink-2);line-height:1.6">' +
            '<span style="color:var(--accent);font-weight:700">•</span><span>' + esc(b) + '</span></div>';
        }).join('') + '</div>' +
      '</div>' + note +
      '<div class="dock"><button class="btn btn-primary" data-act="startexam">' + esc(t('startExam')) + '</button></div>' +
    '</div>';
  }

  function startExam(subject) {
    var cfg = CONFIG.paper[subject] || { questions: 40, minutes: 60 };
    var pool = shuffle(qs(subject)).slice(0, Math.min(cfg.questions, qs(subject).length));
    if (!pool.length) { route = { name: 'subscribe', fromExam: true }; render(); return; }
    var now = Date.now();
    exam = {
      subject: subject, list: pool, answers: {}, i: 0,
      startedAt: now, endsAt: now + cfg.minutes * 60000, minutes: cfg.minutes, confirm: false
    };
    route = { name: 'exam' };
    startTick();
    render();
  }

  function startTick() {
    stopTick();
    tick = setInterval(function () {
      if (!exam) { stopTick(); return; }
      var left = Math.max(0, Math.round((exam.endsAt - Date.now()) / 1000));
      syncTimer();
      if (left <= 0) { stopTick(); submitExam(); }
    }, 1000);
  }
  function stopTick() { if (tick) { clearInterval(tick); tick = null; } }

  function syncTimer() {
    var el = document.getElementById('timer');
    if (!el || !exam) return;
    var left = Math.max(0, Math.round((exam.endsAt - Date.now()) / 1000));
    var b = el.querySelector('b');
    if (b) b.textContent = fmtTime(left);
    if (left <= 300) el.classList.add('warn');
  }

  function viewExam() {
    var q = exam.list[exam.i];
    var L = lettersFor(q);
    var odir = isLatin(q.question) ? ' dir="ltr"' : '';
    var picked = exam.answers[exam.i];
    var opts = q.options.map(function (o, i) {
      var cls = 'opt' + (picked === i ? ' is-picked' : '');
      return '<button class="' + cls + '"' + odir + ' data-act="examanswer" data-idx="' + i + '">' +
        '<span class="k">' + L[i] + '</span><span class="v" dir="auto">' + esc(o) + '</span></button>';
    }).join('');

    var passage = '';
    if (q.passage_id) {
      var p = passageOf(exam.subject, q.passage_id);
      if (p) passage = '<div class="passage"><b>' + esc(t('passage')) + ' · ' + esc(p.title || '') + '</b>' + esc(p.text) + '</div>';
    }

    var dots = exam.list.map(function (_, i) {
      var cls = 'dot' + (exam.answers[i] != null ? ' done' : '') + (i === exam.i ? ' cur' : '');
      return '<button class="' + cls + '" data-act="goto" data-idx="' + i + '">' + (i + 1) + '</button>';
    }).join('');

    var answered = Object.keys(exam.answers).length;
    var confirmBox = exam.confirm
      ? '<div class="card sheet mt16"><h3 style="margin:0 0 4px;font-size:17px">' + esc(t('submitAsk')) + '</h3>' +
        '<p class="hint" style="margin:0 0 14px">' + esc(t('answeredCount', { n: answered, m: exam.list.length })) + '</p>' +
        '<div class="row-btns"><button class="btn btn-ghost" data-act="cancelSubmit">' + esc(t('cancel')) + '</button>' +
        '<button class="btn btn-primary" data-act="doSubmit">' + esc(t('submit')) + '</button></div></div>'
      : '';

    return '<div class="screen">' + topbar({ back: true, title: subjectName(exam.subject) }) +
      '<div class="exambar"><span class="eyebrow">' + esc(subjectName(exam.subject)) + '</span>' +
        '<div class="timer" id="timer">' + esc(t('timeLeft')) + ' <b dir="ltr">--:--</b></div></div>' +
      '<div class="progressline"><i style="width:' + pct(answered, exam.list.length) + '%"></i></div>' +
      '<div class="card qbody mt16">' + passage +
        '<div class="qhead" style="margin-top:0">' +
          '<span class="qcount">' + ratio(exam.i + 1, exam.list.length) + '</span>' +
          '<span class="qcount">' + esc(t('answeredCount', { n: answered, m: exam.list.length })) + '</span></div>' +
        '<p class="qtext" dir="auto">' + esc(q.question) + '</p>' +
        '<div class="opts">' + opts + '</div></div>' +
      '<h3 class="sec">' + esc(state.lang === 'ar' ? 'تنقّل بين الأسئلة' : 'Jump to a question') + '</h3>' +
      '<div class="dots">' + dots + '</div>' + confirmBox +
      '<div class="dock"><div class="row-btns">' +
        '<button class="btn btn-ghost" data-act="prev"' + (exam.i === 0 ? ' disabled' : '') + '>' + esc(t('back')) + '</button>' +
        '<button class="btn btn-ghost" data-act="nextq"' + (exam.i >= exam.list.length - 1 ? ' disabled' : '') + '>' + esc(t('next')) + '</button>' +
      '</div>' +
      '<button class="btn btn-primary mt8" data-act="askSubmit">' + esc(t('submit')) + '</button></div>' +
    '</div>';
  }

  function submitExam() {
    if (!exam) return;
    stopTick();
    var correct = 0, per = {}, wrong = [];
    exam.list.forEach(function (q, i) {
      var pick = exam.answers[i];
      var ok = pick === q.correct_index;
      per[q.topic] = per[q.topic] || { c: 0, t: 0 };
      per[q.topic].t += 1;
      if (ok) { per[q.topic].c += 1; correct += 1; }
      if (!ok) wrong.push({ q: q, pick: pick == null ? null : pick });
    });
    var seconds = Math.min(Math.round((Date.now() - exam.startedAt) / 1000), exam.minutes * 60);
    state.last[exam.subject] = { score: correct, total: exam.list.length, at: Date.now() };
    persist();
    result = {
      subject: exam.subject, kind: 'exam', total: exam.list.length,
      correct: correct, seconds: seconds, perTopic: per, wrong: wrong
    };
    exam = null;
    route = { name: 'result' };
    render();
  }

  /* ---------- result ---------- */
  function viewResult() {
    var r = result;
    var p = pct(r.correct, r.total);
    var deg = p * 3.6;
    var ringStyle = 'background:conic-gradient(var(--accent) ' + deg + 'deg, var(--paper-2) ' + deg + 'deg)';

    var topics = Object.keys(r.perTopic).map(function (tp) {
      var d = r.perTopic[tp];
      return { tp: tp, pp: pct(d.c, d.t), c: d.c, t: d.t };
    }).sort(function (a, b) { return a.pp - b.pp; });

    var weak = topics.filter(function (x) { return x.t >= 2 && x.pp < 80; }).slice(0, 3);
    var weakHtml = weak.length
      ? '<h3 class="sec">' + esc(t('weak')) + '</h3><div class="card" style="padding:16px">' + weak.map(function (x) {
          return '<div class="topicrow weak"><div class="lab"><span>' + esc(topicLabel(x.tp)) + '</span><b>' + x.c + '/' + x.t + '</b></div>' +
            '<div class="bar"><i style="width:' + x.pp + '%"></i></div></div>';
        }).join('') + '</div>'
      : '';

    var allTopics = '<h3 class="sec">' + esc(t('topics')) + '</h3><div class="card" style="padding:16px">' +
      topics.map(function (x) {
        return '<div class="topicrow"><div class="lab"><span>' + esc(topicLabel(x.tp)) + '</span><b>' + x.c + '/' + x.t + '</b></div>' +
          '<div class="bar"><i style="width:' + x.pp + '%"></i></div></div>';
      }).join('') + '</div>';

    var review = r.wrong.length
      ? '<details class="rev"><summary>' + esc(t('review')) + ' (' + r.wrong.length + ')</summary>' +
        r.wrong.map(function (w) {
          return '<div class="revitem"><p class="q" dir="auto">' + esc(w.q.question) + '</p>' +
            '<div class="a" dir="auto">✓ ' + esc(w.q.options[w.q.correct_index]) + '</div>' +
            (w.pick != null ? '<div class="p" dir="auto">✕ ' + esc(w.q.options[w.pick]) + '</div>' : '<div class="p">' + esc(t('skipped')) + '</div>') +
            '<p class="ex" dir="auto">' + esc(w.q.explanation) + '</p></div>';
        }).join('') + '</details>'
      : '<div class="note">' + esc(t('noMistakes')) + '</div>';

    return '<div class="screen">' + topbar({ back: true, title: subjectName(r.subject) }) +
      '<span class="eyebrow">' + esc(t('result')) + ' · ' + esc(subjectName(r.subject)) + '</span>' +
      '<h2 class="hero" style="margin-bottom:14px">' + esc(r.kind === 'exam' ? t('exam') : t('practiceDone')) + '</h2>' +
      '<div class="card scorewrap">' +
        '<div class="ring" style="' + ringStyle + '"><div class="in"><div class="n">' + p + '%</div><div class="d">' + esc(t('score')) + '</div></div></div>' +
        '<div class="stats">' +
          '<div class="stat"><span>' + esc(state.lang === 'ar' ? 'صحيحة' : 'Correct') + '</span><b dir="ltr">' + r.correct + ' / ' + r.total + '</b></div>' +
          (r.kind === 'exam' ? '<div class="stat"><span>' + esc(t('timeUsed')) + '</span><b>' + humanTime(r.seconds) + '</b></div>' : '') +
          '<div class="stat"><span>' + esc(t('lastScore')) + '</span><b dir="ltr">' + r.correct + '/' + r.total + '</b></div>' +
        '</div>' +
      '</div>' + weakHtml + allTopics + review +
      '<div class="dock"><div class="row-btns">' +
        '<button class="btn btn-ghost" data-act="home">' + esc(t('home')) + '</button>' +
        '<button class="btn btn-primary" data-act="again">' + esc(t('again')) + '</button>' +
      '</div></div>' +
    '</div>';
  }


  /* ---------- subscribe / unlock ---------- */
  var unlockErr = false;
  var redeemMsg = '';
  var copyDone = false;

  function viewSubscribe() {
    if (state.unlocked) {
      return '<div class="screen">' + topbar({ back: true, title: t('unlock') }) +
        '<h2 class="hero">' + esc(t('offerTitle')) + '</h2>' +
        '<div class="card sheet"><div class="okbox"><b>' + esc(t('unlocked')) + '</b><br>' + esc(t('unlockedNote2')) + '</div>' +
        '<button class="btn btn-primary mt16" data-act="home">' + esc(t('home')) + '</button></div>' +
        '<p class="fineprint">' + t('disclaimer') + '</p></div>';
    }
    var lead = route.fromSample ? t('fromSample') : (route.fromExam ? t('fromExam') : '');
    var items = t('offerItems').map(function (x) {
      return '<li><span class="tick">✓</span><span>' + esc(x) + '</span></li>';
    }).join('');
    var steps = t('steps').map(function (x, i) {
      return '<li><span class="num">' + (i + 1) + '</span><span>' + esc(x) + '</span></li>';
    }).join('');
    var price = CONFIG.price == null
      ? '<div class="pricebox"><span class="pl">' + esc(t('priceLabel')) + '</span><b class="tba">' + esc(t('priceTba')) + '</b><span class="pn">' + esc(t('priceTbaNote')) + '</span></div>'
      : '<div class="pricebox"><span class="pl">' + esc(t('priceLabel')) + '</span><b dir="ltr">' + CONFIG.price.toLocaleString('en-US') + '</b><span class="pn">' + esc(t('priceCur')) + '</span><span class="pn">' + esc(t('launchNote')) + '</span></div>';
    var msg = redeemMsg ? '<p class="err">' + esc(redeemMsg) + '</p>' : '';

    return '<div class="screen">' + topbar({ back: true, title: t('unlock') }) +
      (lead ? '<div class="note">' + esc(lead) + '</div>' : '') +
      '<h2 class="hero">' + esc(t('offerTitle')) + '</h2>' +
      '<p class="sub">' + esc(t('offerSub')) + '</p>' +
      '<div class="card" style="padding:18px"><ul class="offer">' + items + '</ul></div>' +
      price +
      '<div class="card paycard">' +
        '<div class="qrwrap"><img class="qr" src="qr-superqi.jpg" alt="SuperQi QR"><p class="qrcap">' + esc(t('qrLabel')) + '</p></div>' +
        '<div class="zain"><span class="pl">' + esc(t('zainLabel')) + '</span>' +
          '<div class="zainrow"><b dir="ltr" class="zainnum">' + esc(CONFIG.zaincash) + '</b>' +
          '<button class="btn btn-ghost btn-sm" data-act="copyzain">' + esc(copyDone ? t('copied') : t('copyLabel')) + '</button></div></div>' +
        '<a class="btn btn-primary mt16" href="https://wa.me/' + CONFIG.whatsapp + '" target="_blank" rel="noopener">' + esc(t('waLabel')) + '</a>' +
        '<h3 class="sec" style="margin-top:22px">' + esc(t('stepLabel')) + '</h3><ul class="steps">' + steps + '</ul>' +
      '</div>' +
      '<div class="card sheet mt16">' +
        '<p class="hint" style="margin:0 0 14px">' + esc(t('shareWarn')) + '</p>' +
        '<div class="field"><label for="code">' + esc(t('codeLabel')) + '</label>' +
          '<input id="code" type="text" inputmode="text" autocomplete="off" spellcheck="false" placeholder="WAT-XXXX-XXXX" dir="ltr"></div>' +
        '<div class="field"><label for="phone">' + esc(t('phoneLabel')) + '</label>' +
          '<input id="phone" type="tel" inputmode="tel" autocomplete="tel" spellcheck="false" placeholder="07XX XXX XXXX" dir="ltr">' +
          '<p class="hint">' + esc(t('phoneHint')) + '</p></div>' + msg +
        '<p class="priceline"><b dir="ltr">' + CONFIG.price.toLocaleString('en-US') + '</b> ' + esc(t('priceCur')) + ' · ' + esc(t('launchNote')) + '</p>' +
        '<button class="btn btn-primary" data-act="unlockSubmit">' + esc(t('codeBtn')) + '</button>' +
        '<p class="changenum"><a href="https://wa.me/' + CONFIG.whatsapp + '?text=' + encodeURIComponent(state.lang === 'ar' ? 'غيرت رقمي، أحتاج مساعدة برمز الفتح' : 'I changed my number, I need help with my unlock code') + '" target="_blank" rel="noopener">' + esc(t('changedNum')) + '</a></p>' +
      '</div>' +
      '<p class="fineprint">' + t('disclaimer') + '</p>' +
    '</div>';
  }

  function doUnlock() {
    var inp = document.getElementById('code');
    var pin = document.getElementById('phone');
    var val = ((inp && inp.value) || '').trim().toUpperCase();
    var ph = ((pin && pin.value) || '').trim();
    if (!val) { redeemMsg = t('msgInvalid'); render(); return; }
    if (ph.replace(/\D/g, '').length < 7) { redeemMsg = t('msgPhone'); render(); return; }
    redeemMsg = '';
    redeemCode(val, ph, function (res) {
      if (res && res.ok) {
        state.unlocked = true;
        state.code = val;
        state.phone = ph;
        state.verifiedAt = Date.now();
        unlockErr = false;
        persist();
        route = { name: 'subscribe' };
        render();
        window.scrollTo(0, 0);
      } else {
        var reason = (res && res.reason) || 'invalid';
        redeemMsg = reason === 'other_phone' || reason === 'other_device' ? t('msgOther')
          : reason === 'bad_phone' ? t('msgPhone')
          : reason === 'network' ? t('msgNet') : t('msgInvalid');
        render();
      }
    });
  }

  /* ---------- info page ---------- */
  var passSel = { degree: 'master', group: 'human' };

  var DEGREES = [
    { k: 'diploma', ar: 'دبلوم عالي', en: 'Higher diploma' },
    { k: 'master', ar: 'ماجستير', en: 'Master' },
    { k: 'phd', ar: 'دكتوراه', en: 'PhD' }
  ];
  var GROUPS = [
    { k: 'human', ar: 'إنسانية', en: 'Humanities' },
    { k: 'science', ar: 'علمية', en: 'Sciences' },
    { k: 'computing', ar: 'حاسوب', en: 'Computing' },
    { k: 'arabicLang', ar: 'لغة عربية', en: 'Arabic' },
    { k: 'englishLang', ar: 'إنكليزي وترجمة', en: 'English & translation' },
    { k: 'medical', ar: 'طبية', en: 'Medical' }
  ];
  // As published in the exam centres tables. null = not published in the tables we checked.
  var PASS = {
    human:       { diploma: { en: 50, ar: 50, cs: 50 }, master: { en: 50, ar: 50, cs: 50 }, phd: { en: 55, ar: 50, cs: 55 } },
    science:     { diploma: { en: 50, ar: 50, cs: 50 }, master: { en: '60–65', ar: 60, cs: 60 }, phd: { en: '65–70', ar: 65, cs: 65 } },
    computing:   { diploma: { en: 50, ar: 50, cs: 50 }, master: { en: 70, ar: 70, cs: 70 }, phd: { en: 75, ar: 75, cs: 75 } },
    arabicLang:  { diploma: { en: 50, ar: 50, cs: 50 }, master: { en: null, ar: 60, cs: null }, phd: { en: null, ar: 70, cs: null } },
    englishLang: { diploma: { en: 50, ar: 50, cs: 50 }, master: { en: 70, ar: null, cs: null }, phd: { en: 75, ar: null, cs: null } },
    medical:     { diploma: { en: 50, ar: 50, cs: 50 }, master: { en: 70, ar: null, cs: null }, phd: { en: 75, ar: null, cs: null } }
  };

  var SRC = {
    book: { href: 'https://inpt.rdd.edu.iq', label: 'inpt.rdd.edu.iq — الحجز' },
    baghdad: { href: 'https://dcec.uobaghdad.edu.iq/?page_id=28276', label: 'مركز التعليم المستمر — جامعة بغداد' },
    samarra: { href: 'https://uosamarra.edu.iq/uos-inpt/', label: 'دليل جامعة سامراء للامتحانات الوطنية' },
    pdf: { href: 'https://tca.ntu.edu.iq/wp-content/uploads/2026/06/%D8%B6%D9%88%D8%A7%D8%A8%D8%B7-%D8%A7%D9%84%D8%AA%D9%82%D8%AF%D9%8A%D9%85-%D8%B9%D9%84%D9%89-%D8%A7%D9%84%D8%AF%D8%B1%D8%A7%D8%B3%D8%A7%D8%AA-%D8%A7%D9%84%D8%B9%D9%84%D9%8A%D8%A7-%D8%B4%D8%B1%D8%B7%D9%8A-%D8%A7%D9%84%D8%B9%D9%85%D8%B1-%D9%88%D8%A7%D9%84%D9%85%D8%B9%D8%AF%D9%84_%D9%A0%D9%A1%D9%A1%D9%A5%D9%A0%D9%A2.pdf', label: 'ضوابط التقديم والقبول في الدراسات العليا 2026–2027 — دائرة البحث والتطوير (PDF)' }
  };

  var FACTS = [
    ['الحجز إلكترونياً عبر inpt.rdd.edu.iq، ويجب تأكيد الحجز في المركز خلال ٧٢ ساعة من موعد الاختبار، وإلا يُعدّ الحجز لاغياً.', ['book', 'baghdad']],
    ['الامتحان اختيار من متعدد (MCQ)، ويُؤدى إلكترونياً على الحاسوب في مركز جامعي معتمد.', ['samarra']],
    ['الأجور: ٣٠٠٠٠ دينار للمحاولة الأولى و٢٠٠٠٠ دينار لكل محاولة لاحقة، عن كل مادة.', ['baghdad', 'samarra']],
    ['الشهادة صالحة سنتين من تاريخ أداء الاختبار.', ['baghdad', 'samarra']],
    ['ورقة الإنكليزي: ٤٠ سؤالاً في ٦٠ دقيقة، ومواضيعها Grammar وComprehension وReading.', ['samarra']],
    ['ورقة العربي: ٦٠ سؤالاً في ٦٠ دقيقة، وأقسامها: النحو والصرف، الأخطاء اللغوية والإملاء، الثقافة اللغوية.', ['baghdad', 'samarra']],
    ['ورقة الحاسوب: ٤٠ سؤالاً في ٦٠ دقيقة وأسئلتها باللغة الإنكليزية؛ مواضيعها أساسيات الحاسوب وويندوز ١٠، وWord وPowerPoint وExcel ٢٠١٦، والإنترنت والبريد الإلكتروني.', ['samarra']],
    ['يُحضر مستمسك رسمي أصلي ويُمنع إدخال الهواتف والأجهزة الذكية، ويُعدّ ضبط أي جهاز غشاً.', ['baghdad', 'samarra']],
    ['اجتياز الاختبارات الوطنية الثلاثة شرط أساسي للتقديم على الدراسات العليا داخل العراق.', ['pdf']]
  ];

  function viewInfo() {
    var facts = FACTS.map(function (f) {
      var links = f[1].map(function (k) {
        return '<a class="src" href="' + SRC[k].href + '" target="_blank" rel="noopener">' + esc(SRC[k].label) + '</a>';
      }).join('');
      return '<div class="card fact"><p>' + esc(f[0]) + '</p><div class="srcrow">' + links + '</div></div>';
    }).join('');

    var row = PASS[passSel.group][passSel.degree];
    var names = { en: 'الإنكليزي', ar: 'العربي', cs: 'الحاسوب' };
    var marks = ['en', 'ar', 'cs'].map(function (k) {
      var v = row[k];
      return '<div class="stat"><span>' + esc(names[k]) + '</span><b dir="ltr">' +
        (v == null ? esc(t('notPublished')) : v + ' <span class="unit">' + esc(t('passUnit')) + '</span>') + '</b></div>';
    }).join('');

    var picker = '<h3 class="sec">' + esc(t('passTitle')) + '</h3>' +
      '<div class="card" style="padding:16px">' +
        '<div class="picklab">' + esc(t('degreeLabel')) + '</div>' +
        '<div class="chips">' + DEGREES.map(function (d) {
          return '<button class="chip" data-act="degree" data-k="' + d.k + '" aria-pressed="' + (passSel.degree === d.k) + '">' + esc(d[state.lang]) + '</button>';
        }).join('') + '</div>' +
        '<div class="picklab">' + esc(t('groupLabel')) + '</div>' +
        '<div class="chips">' + GROUPS.map(function (g) {
          return '<button class="chip" data-act="group" data-k="' + g.k + '" aria-pressed="' + (passSel.group === g.k) + '">' + esc(g[state.lang]) + '</button>';
        }).join('') + '</div>' +
        '<div class="passtable">' + marks + '</div>' +
        '<p class="hint">' + esc(t('passNote')) + '</p>' +
      '</div>';

    var sources = '<h3 class="sec">' + esc(t('sourcesTitle')) + '</h3><div class="card fact">' +
      ['book', 'baghdad', 'samarra', 'pdf'].map(function (k) {
        return '<a class="srcline" href="' + SRC[k].href + '" target="_blank" rel="noopener">' + esc(SRC[k].label) + ' ↗</a>';
      }).join('') + '</div>';

    return '<div class="screen">' + topbar({ back: true, title: t('infoTitle') }) +
      '<span class="eyebrow">' + esc(t('infoEyebrow')) + '</span>' +
      '<h2 class="hero">' + esc(t('infoTitle')) + '</h2>' +
      '<p class="sub">' + esc(t('infoIntro')) + '</p>' +
      '<div class="stack">' + facts + '</div>' +
      picker + sources +
      '<p class="fineprint">' + esc(t('passConfirm')) + '<br>' + t('disclaimer') + '</p>' +
    '</div>';
  }

  /* ---------- navigation ---------- */
  function setLang(l) {
    if (l !== 'ar' && l !== 'en') return;
    state.lang = l;
    persist();
    render();
  }

  function goHome() {
    stopTick();
    exam = null;
    practice = null;
    result = null;
    unlockErr = false;
    route = { name: 'home' };
    render();
    window.scrollTo(0, 0);
  }

  function goBack() {
    if (route.name === 'exam' && exam) { exam.confirm = true; render(); return; }
    goHome();
  }

  app.addEventListener('click', function (e) {
    var el = e.target.closest('[data-act]');
    if (!el) return;
    var act = el.getAttribute('data-act');
    if (act === 'lang') setLang(el.getAttribute('data-lang'));
    else if (act === 'home') goHome();
    else if (act === 'back') goBack();
    else if (act === 'practice') { startPractice(el.getAttribute('data-subject'), 'all'); window.scrollTo(0, 0); }
    else if (act === 'topic') { startPractice(practice.subject, el.getAttribute('data-topic')); window.scrollTo(0, 0); }
    else if (act === 'answer') practiceAnswer(Number(el.getAttribute('data-idx')));
    else if (act === 'next') practiceNext();
    else if (act === 'examintro') {
      if (!state.unlocked) { route = { name: 'subscribe', fromExam: true }; render(); window.scrollTo(0, 0); return; }
      route = { name: 'examintro', subject: el.getAttribute('data-subject') }; render(); window.scrollTo(0, 0);
    }
    else if (act === 'copyzain') {
      var txt = CONFIG.zaincash;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(txt).then(function () { copyDone = true; render(); });
      }
    }
    else if (act === 'startexam') startExam(route.subject);
    else if (act === 'examanswer') { if (exam) { exam.answers[exam.i] = Number(el.getAttribute('data-idx')); render(); } }
    else if (act === 'goto') { if (exam) { exam.i = Number(el.getAttribute('data-idx')); render(); window.scrollTo(0, 0); } }
    else if (act === 'nextq') { if (exam && exam.i < exam.list.length - 1) { exam.i += 1; render(); window.scrollTo(0, 0); } }
    else if (act === 'prev') { if (exam && exam.i > 0) { exam.i -= 1; render(); window.scrollTo(0, 0); } }
    else if (act === 'askSubmit') { if (exam) { exam.confirm = true; render(); } }
    else if (act === 'cancelSubmit') { if (exam) { exam.confirm = false; render(); } }
    else if (act === 'doSubmit') submitExam();
    else if (act === 'unlock') { route = { name: 'subscribe' }; unlockErr = false; render(); window.scrollTo(0, 0); }
    else if (act === 'unlockSubmit') doUnlock();
    else if (act === 'info') { route = { name: 'info' }; render(); window.scrollTo(0, 0); }
    else if (act === 'inside') { route = { name: 'inside' }; render(); window.scrollTo(0, 0); }
    else if (act === 'study') { route = { name: 'study' }; render(); window.scrollTo(0, 0); }
    else if (act === 'lesson') { route = { name: 'lesson', id: el.getAttribute('data-id') }; render(); window.scrollTo(0, 0); }
    else if (act === 'lessonpractice') { startPractice(el.getAttribute('data-subject'), el.getAttribute('data-topic')); window.scrollTo(0, 0); }
    else if (act === 'degree') { passSel.degree = el.getAttribute('data-k'); render(); }
    else if (act === 'group') { passSel.group = el.getAttribute('data-k'); render(); }
    else if (act === 'again') {
      var subj = result ? result.subject : null;
      var kind = result ? result.kind : 'practice';
      if (!subj) { goHome(); return; }
      if (kind === 'exam') startExam(subj); else startPractice(subj, 'all');
      window.scrollTo(0, 0);
    }
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' && route.name === 'unlock') { e.preventDefault(); doUnlock(); }
  });

  /* ---------- boot ---------- */
  render();
  if (state.code && state.phone) {
    verifyUnlock(function (ok, why) {
      if (ok) return;
      if (why === 'offline' && graceLeft() > 0) return;   // still inside the offline window
      if (why === 'offline') { redeemMsg = t('msgNet'); route = { name: 'subscribe' }; render(); window.scrollTo(0, 0); return; }
      redeemMsg = t('msgRevoked'); route = { name: 'subscribe' }; render(); window.scrollTo(0, 0);
    });
  }
  if ('serviceWorker' in navigator && location.protocol === 'https:') {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('sw.js').catch(function () {});
    });
  }
})();
