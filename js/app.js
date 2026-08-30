/**
 * DAWAI Presentation Deck Engine (20-Slide Clean & Uncluttered Edition)
 * Supports 3D perspective, keyboard/clicker navigation,
 * In-depth Arabic speaker notes drawer, thumbnail grid, laser pointer, and fullscreen mode.
 */

class dawayaDeck {
  constructor() {
    this.slides = document.querySelectorAll('.slide');
    this.totalSlides = this.slides.length;
    this.currentIndex = 0;

    // UI Elements
    this.currentNumEl = document.getElementById('currentSlideNum');
    this.totalNumEl = document.getElementById('totalSlidesNum');
    this.progressBar = document.getElementById('progressBar');
    this.btnPrev = document.getElementById('prevBtn');
    this.btnNext = document.getElementById('nextBtn');
    this.btnGrid = document.getElementById('gridBtn');
    this.btnFullscreen = document.getElementById('fullscreenBtn');
    this.btnNotes = document.getElementById('notesBtn');
    this.btnLaser = document.getElementById('laserBtn');
    this.laserPointer = document.getElementById('laserPointer');

    // Drawers & Overlays
    this.thumbnailDrawer = document.getElementById('thumbnailDrawer');
    this.drawerGrid = document.getElementById('drawerGrid');
    this.btnCloseDrawer = document.getElementById('closeDrawerBtn');
    this.notesPanel = document.getElementById('notesPanel');
    this.notesBody = document.getElementById('notesBody');
    this.notesSlideTag = document.getElementById('notesSlideTag');

    // States & Sounds
    this.isLaserActive = false;
    this.isAudioActive = true;
    this.audioCtx = null;

    // Comprehensive Arabic Speaker Notes for all 20 Slides
    this.speakerNotes = [
      // 01
      `🎯 الشريحة 01 — الغلاف والهوية الاستراتيجية (Executive Cover)
• ما تقوله للجنة التحكيم:
"مساء الخير على حضراتكم.. إحنا فريق 'دوائي (DAWAI)'.
التعديل الاستراتيجي الأساسي: دوائي مش مجرد تطبيق صيدلية عادي، دوائي = **Digital Medicine Distribution & Intelligence Network**.
شعارنا ورؤيتنا:
'The medicine may exist. The information doesn’t.'
(الدواء ممكن يكون موجود بالفعل، لكن المعلومة عن مكانه وكميته مش متوفرة).
هدفنا بناء طبقة ذكاء رقمية تربط الصيدليات والمرضى والموزعين في شبكة واحدة."`,

      // 02
      `🎯 الشريحة 02 — المشكلة بالأرقام الرسمية (The Problem & Official EDA Data)
• ما تقوله للجنة التحكيم:
"المشكلة ليست افتراضية؛ هي مدعومة ببيانات هيئة الدواء المصرية:
1. 46,750 زيارة متابعة نواقص سجلتها الهيئة في 2024 لمتابعة 580 دواء استراتيجي و700 صنف تحت التوزيع.
2. 20.3 مليون وحدة دواء منتهية الصلاحية رُصدت في 56,710 صيدلية (70.5% من الصيدليات المحصورة) وتم سحب 17.2 مليون وحدة منها.
3. فجوة معلوماتية: المريض بيلف ساعات على الصيدليات، بينما الدواء موجود في صيدلية على بعد كيلومترات دون أن يدري أحد."`,

      // 03
      `🎯 الشريحة 03 — البدائل الحالية والفجوة في السوق (Existing Alternatives & Gap)
• ما تقوله للجنة التحكيم:
"ليه الحلول الحالية مش قادرة تحل الأزمة؟
- المريض: بيلف مشياً أو يسأل في جروبات واتساب وسوشيال ميديا وبيضيع وقت حرج.
- الصيدلية: بتستخدم POS تقليدي معزول بيسجل المبيعات فقط، ولا يعرف حجم الطلب في الحي المحيط.
- تطبيقات التوصيل: بتركز على عملية بيع منفصلة من متجر واحد، ومش بتبني شبكة ذكاء لرؤية النواقص والهالك.
دوائي بتسد هذه الفجوة بربط المنظومة كلها في شبكة واحدة متزامنة."`,

      // 04
      `🎯 الشريحة 04 — الحل المتكامل: المنظومة الثلاثية (The 3-Layer Solution)
• ما تقوله للجنة التحكيم:
"حل دوائي بيتكون من 3 طبقات هندسية مترابطة:
1. Dawai Patient App: تطبيق بسيط للمريض للبحث عن الدواء وحجزه من الصيدليات المرخصة فوراً.
2. Dawai Pharmacy OS: نظام تشغيل متكامل للصيدلية مع إدارة المخزون والصلاحيات ومحرك الـ MRP.
3. Dawai Control Tower: برج المراقبة الذكي لتحليل الطلب وتوليد إشارات النواقص وإعادة التوزيع."`,

      // 05
      `🎯 الشريحة 05 — نظام الصيدلية ومحرك الـ MRP (Pharmacy OS & MRP Engine)
• ما تقوله للجنة التحكيم:
"قوة نظام الصيدلية بتكمن في محرك الـ MRP (Material Requirements Planning):
النظام بيحسب نقطة إعادة الطلب الحركية:
Reorder Point = (Daily Burn Rate × Lead Time) + Safety Stock
مثال: صيدلية متبقي عندها 20 علبة، ومعدل استهلاكها 8 علب يومياً، ووقت التوريد 4 أيام. دوائي بيحذر الصيدلي من نفاذ المخزون بعد 2.5 يوم، قبل ما الرف يفضى بـ 4 أيام كاملة!
ومع تطبيق FEFO (First-Expire, First-Out)، بنحمي الصيدلية من تراكم الصلاحيات قبل 90 يوماً."`,

      // 06
      `🎯 الشريحة 06 — برج المراقبة وإشارات النقص المبكر (Control Tower & Early Warning)
• ما تقوله للجنة التحكيم:
"برج المراقبة بيعمل كـ Early Warning System:
لو معدل البحث عن دواء في منطقة معينة قفز من 20 إلى 200 بحث يومياً، وتزامن ده مع هبوط المخزون في صيدليات المنطقة، دوائي بيولد 'Shortage Signal' فوري.
النظام بيكتشف فرصة إعادة التوزيع من صيدليات مجاورة لديها فائض عبر الموزعين المعتمدين، قبل أن تتفاقم الأزمة."`,

      // 07
      `🎯 الشريحة 07 — حجم السوق والفرصة الاستثمارية (Market Opportunity & Sizing)
• ما تقوله للجنة التحكيم:
"سوق الدواء المصري من أضخم وأسرع الأسواق نمواً في الشرق الأوسط:
- 422 مليار جنيه قيمة السوق في 2025 بنمو سنوي 37% ومعدل نمو مركب ~15%.
- أكثر من 10,000 منتج دوائي متاح في السوق.
- مصر في المركز 26 عالمياً وتستهدف الدخول ضمن أفضل 20 سوقاً بحلول 2030 مع مشروع التتبع الدوائي القومي.
- TAM: 422 مليار جنيه | SAM: 85 مليار جنيه | SOM: 1.2 مليار جنيه لمرحلة الإطلاق الأولى."`,

      // 08
      `🎯 الشريحة 08 — نموذج العمل ومصادر الإيرادات (Business Model & Monetization)
• ما تقوله للجنة التحكيم:
"نموذج إيرادات مستدام ومتنوع:
1. Pharmacy SaaS: اشتراكات شهرية من الصيدليات (399 إلى 1,899 جنيه شهرياً) مقابل الـ POS والـ MRP والتحليلات.
2. White-Label System: ترخيص النظام لسلاسل الصيدليات الكبرى.
3. Delivery Service Fees: رسوم خدمات التوصيل وحجز الطلبات.
4. B2B Supply Intelligence: تقارير ذكاء العرض والطلب للموزعين المرخصين مستقبلاً."`,

      // 09
      `🎯 الشريحة 09 — الامتثال التنظيمي وهيئة الدواء (Challenges & EDA Compliance)
• ما تقوله للجنة التحكيم:
"دوائي مبنية على الامتثال الصارم لقوانين الدواء المصرية:
1. التحقق الإلزامي من رخصة هيئة الدواء المصرية (EDA) والسجل التجاري لكل صيدلية تنضم للشبكة.
2. التوافق التام مع منظومة التتبع الدوائي القومية القادمة (Track and Trace).
3. منع بيع الأدوية المستعملة أو التبادل العشوائي بين المرضى نهائياً.
4. حماية بيانات المرضى وسجلات الصرف عبر التشفير وفق أعلى المعايير."`,

      // 10
      `🎯 الشريحة 10 — الفئات المستهدفة وأطراف المنظومة (User Personas)
• ما تقوله للجنة التحكيم:
"دوائي تخدم 3 أطراف متكاملة:
1. المريض (مثل عم محمود): مريض مزمن بيلاقي دوائه خلال ثوانٍ بدون إجهاد.
2. الصيدلي (مثل د. طارق): صاحب صيدلية بيقلل الهالك ويرفع أرباحه بمحرك الـ MRP.
3. الموزع والشريك الدوائي: بيشوف خريطة العرض والطلب الحية لتوجيه التوريدات بكفاءة."`,

      // 11
      `🎯 الشريحة 11 — مخطط نموذج العمل (Business Model Canvas)
• ما تقوله للجنة التحكيم:
"الـ BMC يلخص هيكل دوائي المتكامل:
- الشركاء الرئيسيون: الصيدليات المرخصة، هيئة الدواء، الموزعون، أساطيل التوصيل.
- القيمة المضافة: رؤية لحظية للمخزون، تقليل النواقص بـ MRP، درع الصلاحيات FEFO.
- هيكل التكاليف: السحابة والخوادم 35%، المبيعات الميدانية 35%، الامتثال والعمليات 30%."`,

      // 12
      `🎯 الشريحة 12 — المزيج التسويقي (The 4Ps Framework)
• ما تقوله للجنة التحكيم:
"استراتيجية الـ 4Ps:
- Product: شبكة توزيع ذكية مع تطبيق للمريض ونظام صيدلي متكامل.
- Price: مجاني للمرضى؛ وباقات SaaS مرنة للصيدليات مع 30 يوماً فترة تجريبية.
- Place: التركيز على الكثافة الجغرافية في القاهرة والجيزة قبل التوسع.
- Promotion: ملصقات الثقة في الصيدليات، ومجموعات أصحاب الأمراض المزمنة."`,

      // 13
      `🎯 الشريحة 13 — تموضع العلامة التجارية ورسالتها (Brand Positioning)
• ما تقوله للجنة التحكيم:
"رسالتنا: تحويل قلق البحث عن الدواء إلى يقين فوري وموثوق.
دوائي ليست مجرد تطبيق تجاري، بل بنية تحتية رقمية تضمن وصول الدواء لمستحقيه بأعلى معايير الأمان الطبي."`,

      // 14
      `🎯 الشريحة 14 — خطة التوسع والـ Pilot (Go-To-Market & Pilot Roadmap)
• ما تقوله للجنة التحكيم:
"خطة الإطلاق على 3 مراحل بكثافة جغرافية محددة:
- المرحلة 1 (شهور 1–6): Pilot في القاهرة والجيزة بـ 50–100 صيدلية و 10,000 مريض.
- المرحلة 2 (شهور 7–12): التوسع إلى 1,200 صيدلية و 250 ألف مريض في الإسكندرية والدلتا.
- المرحلة 3 (السنة الثانية): تغطية قومية والربط مع منظومة التتبع الدوائي.
- مؤشر النجاح الأساسي (North Star): Medicine Fulfillment Rate."`,

      // 15
      `🎯 الشريحة 15 — البنية السحابية والتقنية (Cloud & System Architecture)
• ما تقوله للجنة التحكيم:
"بنيتنا التقنية مبنية على أحدث معايير الأداء والموثوقية:
- Flutter: لواجهات المريض والصيدلي عبر iOS و Android و Web.
- Spring Boot & Java: لمعالجة العمليات الحسابية والـ MRP بدقة ACID.
- PostgreSQL: لإدارة المخزون والدفعات والـ Audit Logs.
- Redis: للكاش اللحظي والعدادات فائقة السرعة مع هدف 99.9% Uptime."`,

      // 16
      `🎯 الشريحة 16 — النموذج الأولي وشاشات التطبيق (Live Production Prototype)
• ما تقوله للجنة التحكيم:
"النموذج الأولي شغال وجاهز:
1. تطبيق المريض: بحث ذكي، مخزون مؤكد، وحجز فوري.
2. منصة الصيدلية: لوحة مبيعات، تنبيهات الـ MRP، وإدارة الصلاحيات.
3. خريطة الطوارئ: توجيه لأقرب صيدلية نوبتجية 24/7."`,

      // 17
      `🎯 الشريحة 17 — الميزة التنافسية وعجلة البيانات (Competitive Moat & Flywheel)
• ما تقوله للجنة التحكيم:
"الميزة التنافسية لدوائي هي الـ Data Flywheel:
صيدليات أكثر ➔ بيانات مخزون أكثف ➔ تنبؤ وتخطيط MRP أدق ➔ توزيع أفضل وتقليل للهالك ➔ زيادة نسبة توفير الدواء للمرضى ➔ انضمام صيدليات جديدة.
الرسم البياني اللحظي للعرض والطلب (Intelligence Graph) هو الحصن الذي يصعب تقليده."`,

      // 18
      `🎯 الشريحة 18 — فريق التأسيس (Founding Team)
• ما تقوله للجنة التحكيم:
"فريق العمل يجمع بين التصميم وهندسة البرمجيات والذكاء الاصطناعي:
- لجين علي: UI/UX Lead (تصميم تجربة المستخدم والأنظمة الطبية).
- محمد أسعد: Mobile Engineer (تطوير تطبيقات Flutter والمزامنة اللحظية).
- يوسف حسن: Back-End & AI Engineer (معمارية Spring Boot ومحرك الـ MRP).
دافعنا شخصي نابع من معاناة عائلاتنا في البحث عن الأدوية الحيوية."`,

      // 19
      `🎯 الشريحة 19 — طلب الاستثمار ومستهدفات السنة الأولى (Seed Ask: 100K EGP)
• ما تقوله للجنة التحكيم:
"نطلب تمويلاً أولياً بقيمة 100,000 جنيه مصري لتغطية 12 شهراً:
- 40% (40K): الخوادم السحابية، محرك الـ MRP وخوادم Redis.
- 35% (35K): المبيعات الميدانية لربط أول 100 صيدلية وتدريب الصيادلة.
- 25% (25K): التسويق والامتثال والتشغيل القانوني.
المستهدف: 100 صيدلية، 10 آلاف مريض، ونسبة تلبية أدوية تتجاوز 90%."`,

      // 20
      `🎯 الشريحة 20 — الخاتمة وأسئلة لجنة التحكيم (Conclusion & Q&A)
• ما تقوله للجنة التحكيم:
"نختم برؤيتنا:
'The medicine may exist. The information doesn’t.'
دوائي هنا لتحويل المعلومة إلى أداة لإنقاذ الأرواح وتطوير منظومة توزيع الدواء في مصر.
شكراً لحضراتكم، ونحن جاهزون للإجابة عن كافة أسئلتكم."`
    ];

    this.init();
  }

  init() {
    if (this.totalNumEl) {
      this.totalNumEl.textContent = String(this.totalSlides).padStart(2, '0');
    }
    this.goToSlide(0);
    this.bindEvents();
    this.buildThumbnailDrawer();
    this.init3DParallax();
  }

  goToSlide(index) {
    if (index < 0 || index >= this.totalSlides) return;

    const prevIndex = this.currentIndex;
    this.currentIndex = index;

    // Update Slide DOM Classes for 3D Carousel
    this.slides.forEach((slide, i) => {
      slide.classList.remove('active', 'prev', 'next');
      if (i === index) {
        slide.classList.add('active');
      } else if (i < index) {
        slide.classList.add('prev');
      } else {
        slide.classList.add('next');
      }
    });

    // Update UI Counters & Progress
    if (this.currentNumEl) {
      this.currentNumEl.textContent = String(index + 1).padStart(2, '0');
    }
    if (this.progressBar) {
      const progressPercent = ((index + 1) / this.totalSlides) * 100;
      this.progressBar.style.width = `${progressPercent}%`;
    }

    // Update drawer active highlight
    if (this.drawerGrid) {
      const drawerCards = this.drawerGrid.querySelectorAll('.drawer-card');
      drawerCards.forEach((c, i) => {
        c.classList.toggle('active', i === index);
      });
    }

    // Update Presenter Notes
    if (this.notesBody) {
      this.notesBody.innerHTML = (this.speakerNotes[index] || "شرح الشريحة جاهز.").replace(/\n/g, '<br>');
    }
    if (this.notesSlideTag) {
      this.notesSlideTag.textContent = `الشريحة ${String(index + 1).padStart(2, '0')} / ${this.totalSlides}`;
    }

    // Play subtle futuristic click sound
    if (this.isAudioActive && prevIndex !== index) {
      this.playBeep();
    }
  }

  next() {
    if (this.currentIndex < this.totalSlides - 1) {
      this.goToSlide(this.currentIndex + 1);
    }
  }

  prev() {
    if (this.currentIndex > 0) {
      this.goToSlide(this.currentIndex - 1);
    }
  }

  buildThumbnailDrawer() {
    if (!this.drawerGrid) return;
    this.drawerGrid.innerHTML = '';

    const slideTitles = [
      "01 · Executive Cover & Vision",
      "02 · The Problem (EDA Data)",
      "03 · Existing Alternatives & Gap",
      "04 · The 3-Layer Solution",
      "05 · Pharmacy OS & MRP Engine",
      "06 · Control Tower & Early Warning",
      "07 · Market Sizing (EGP 422B)",
      "08 · Business Model & Monetization",
      "09 · Risk Management & EDA",
      "10 · User Personas & Segments",
      "11 · Business Model Canvas",
      "12 · Marketing 4Ps Framework",
      "13 · Brand Positioning & Mission",
      "14 · Expansion Roadmap & Pilot",
      "15 · Cloud & Tech Architecture",
      "16 · Live Production Prototype",
      "17 · Competitive Moats & Flywheel",
      "18 · Founding Team Roster",
      "19 · Seed Capital Ask (100K)",
      "20 · Conclusion & Judges Q&A"
    ];

    this.slides.forEach((slide, i) => {
      const card = document.createElement('div');
      card.className = `drawer-card ${i === this.currentIndex ? 'active' : ''}`;
      const titleText = slideTitles[i] || `Slide ${i + 1}`;

      card.innerHTML = `
        <div class="drawer-card-num">SLIDE ${String(i + 1).padStart(2, '0')} / ${this.totalSlides}</div>
        <div class="drawer-card-title">${titleText}</div>
      `;

      card.addEventListener('click', () => {
        this.goToSlide(i);
        this.toggleDrawer(false);
      });

      this.drawerGrid.appendChild(card);
    });
  }

  toggleDrawer(forceState) {
    if (!this.thumbnailDrawer) return;
    const shouldOpen = forceState !== undefined ? forceState : !this.thumbnailDrawer.classList.contains('open');
    this.thumbnailDrawer.classList.toggle('open', shouldOpen);
  }

  toggleNotes(forceState) {
    if (!this.notesPanel) return;
    const shouldOpen = forceState !== undefined ? forceState : !this.notesPanel.classList.contains('open');
    this.notesPanel.classList.toggle('open', shouldOpen);
  }

  toggleFullscreen() {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(err => {
        console.warn(`Error attempting fullscreen: ${err.message}`);
      });
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen();
      }
    }
  }

  toggleLaserPointer() {
    this.isLaserActive = !this.isLaserActive;
    if (this.btnLaser) {
      this.btnLaser.classList.toggle('active', this.isLaserActive);
    }
    if (this.laserPointer) {
      this.laserPointer.style.display = this.isLaserActive ? 'block' : 'none';
    }
  }

  playBeep() {
    try {
      if (!this.audioCtx) {
        this.audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      }
      if (this.audioCtx.state === 'suspended') {
        this.audioCtx.resume();
      }
      const osc = this.audioCtx.createOscillator();
      const gain = this.audioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(800, this.audioCtx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(1200, this.audioCtx.currentTime + 0.05);
      gain.gain.setValueAtTime(0.04, this.audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, this.audioCtx.currentTime + 0.05);
      osc.connect(gain);
      gain.connect(this.audioCtx.destination);
      osc.start();
      osc.stop(this.audioCtx.currentTime + 0.05);
    } catch (e) {
      // Audio context might be restricted before user interaction
    }
  }

  bindEvents() {
    // Navigation Buttons
    if (this.btnPrev) this.btnPrev.addEventListener('click', () => this.prev());
    if (this.btnNext) this.btnNext.addEventListener('click', () => this.next());
    if (this.btnGrid) this.btnGrid.addEventListener('click', () => this.toggleDrawer());
    if (this.btnCloseDrawer) this.btnCloseDrawer.addEventListener('click', () => this.toggleDrawer(false));
    if (this.btnNotes) this.btnNotes.addEventListener('click', () => this.toggleNotes());
    if (this.btnFullscreen) this.btnFullscreen.addEventListener('click', () => this.toggleFullscreen());
    if (this.btnLaser) this.btnLaser.addEventListener('click', () => this.toggleLaserPointer());

    // Keyboard Shortcuts
    window.addEventListener('keydown', (e) => {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;

      switch (e.key) {
        case 'ArrowRight':
        case 'ArrowDown':
        case 'PageDown':
        case ' ': // Spacebar
          e.preventDefault();
          this.next();
          break;
        case 'ArrowLeft':
        case 'ArrowUp':
        case 'PageUp':
          e.preventDefault();
          this.prev();
          break;
        case 'Home':
          e.preventDefault();
          this.goToSlide(0);
          break;
        case 'End':
          e.preventDefault();
          this.goToSlide(this.totalSlides - 1);
          break;
        case 't':
        case 'T':
          e.preventDefault();
          this.toggleDrawer();
          break;
        case 'n':
        case 'N':
          e.preventDefault();
          this.toggleNotes();
          break;
        case 'f':
        case 'F':
          e.preventDefault();
          this.toggleFullscreen();
          break;
        case 'l':
        case 'L':
          e.preventDefault();
          this.toggleLaserPointer();
          break;
        case 'Escape':
          this.toggleDrawer(false);
          this.toggleNotes(false);
          if (this.isLaserActive) this.toggleLaserPointer();
          break;
      }
    });

    // Laser pointer movement
    window.addEventListener('mousemove', (e) => {
      if (this.isLaserActive && this.laserPointer) {
        this.laserPointer.style.left = `${e.clientX}px`;
        this.laserPointer.style.top = `${e.clientY}px`;
      }
    });
  }

  init3DParallax() {
    const deck = document.querySelector('.deck-container');
    if (!deck) return;

    deck.addEventListener('mousemove', (e) => {
      if (window.innerWidth < 1024) return;
      const x = (e.clientX / window.innerWidth) - 0.5;
      const y = (e.clientY / window.innerHeight) - 0.5;

      const activeSlide = document.querySelector('.slide.active');
      if (activeSlide) {
        activeSlide.style.transform = `translate3d(0, 0, 0) rotateY(${x * 3}deg) rotateX(${-y * 3}deg)`;
      }
    });

    deck.addEventListener('mouseleave', () => {
      const activeSlide = document.querySelector('.slide.active');
      if (activeSlide) {
        activeSlide.style.transform = `translate3d(0, 0, 0) rotateY(0deg) rotateX(0deg)`;
      }
    });
  }
}

// Initialize on DOM load
document.addEventListener('DOMContentLoaded', () => {
  window.dawayaApp = new dawayaDeck();
});
