# Discover Jordan — اكتشف الأردن

تطبيق ويب سياحي متعدد الوسائط (**University Multimedia Project**) يستعرض **8 وجهات سياحية وتاريخية أيقونية في الأردن** بتصميم عصري دافئ وتجربة بصرية تفاعلية تجمع بين الصور والفيديو والصوت والرسوم المتحركة.

---

## الوجهات السياحية الثمانية

| # | الوجهة (بالإنجليزية) | الوجهة (بالعربية) | المحافظة |
| :-: | :--- | :--- | :--- |
| 1 | **Petra** | البتراء | معان (`Ma'an`) |
| 2 | **Jerash** | جرش | جرش (`Jerash`) |
| 3 | **Wadi Rum** | وادي رم | العقبة (`Aqaba`) |
| 4 | **Dead Sea** | البحر الميت | البلقاء ومادبا (`Balqa & Madaba`) |
| 5 | **Ajloun** | عجلون | عجلون (`Ajloun`) |
| 6 | **Umm Qais** | أم قيس | إربد (`Irbid`) |
| 7 | **As-Salt** | السلط | البلقاء (`Balqa`) |
| 8 | **Amman** | عمّان | عمّان (`Amman`) |

---

## التقنيات المستخدمة (Tech Stack)

- **إطار العمل:** `Next.js` (App Router) مع `React 19` و `TypeScript`
- **التنسيق والألوان:** `Tailwind CSS v4` مع متغيرات CSS الدلالية (بدون استخدام ألوان `gray` أو `slate` الافتراضية الباردة)
- **الوضع النهاري والليلي:** `next-themes` للتبديل السلس بين الفاتح والداكن بدون وميض (`Zero Hydration Flicker`)
- **الأيقونات:** `lucide-react`
- **استضافة الصور:** `Cloudflare R2` مع تحسين تلقائي للصور عبر `next/image`

---

## لوحة الألوان المعتمدة (Color Palette)

تم تصميم الهوية البصرية بقاعدة **60-30-10** المستوحاة من طبيعة الأردن بين رمال النهار وسماء وادي رم الليلية:

| الدور اللوني (Token) | متغير CSS | الوضع الفاتح — نهار الأردن (`Light`) | الوضع الداكن — ليل وادي رم (`Dark`) | الاستخدام |
| :--- | :--- | :--- | :--- | :--- |
| **الخلفية الرئيسية** | `--background` | `#FAF7F2` *(رملي دافئ)* | `#111622` *(أزرق ليلي عميق)* | خلفية الصفحات الرئيسية |
| **الأسطح والبطاقات** | `--surface` | `#FFFFFF` *(أبيض نقي)* | `#1B2232` *(كحلي داكن)* | البطاقات، الهيدر، والفوتر |
| **اللون الأساسي** | `--primary` | `#B84A27` *(تيراكوتا البتراء)* | `#E87A54` *(مرجاني الغروب)* | الأزرار، الروابط النشطة، وعناصر التفاعل |
| **نص الأزرار الأساسية** | `--primary-foreground` | `#FFFFFF` *(أبيض)* | `#111622` *(داكن لتباين WCAG)* | النص فوق الأزرار الأساسية |
| **اللون الثانوي** | `--secondary` | `#4A6B46` *(زيتي عجلون)* | `#7FA677` *(زيتي ناعم)* | شارات المحافظات والعناوين الفرعية |
| **النص الرئيسي** | `--text` | `#26211E` *(بني صخري داكن)* | `#F5F0E8` *(كريمي دافئ)* | العناوين والنصوص الأساسية |
| **النص الهادئ** | `--muted` | `#6B625B` *(رملي داكن)* | `#9CA6B8` *(رمادي ليلي فاتح)* | الأوصاف والنصوص الثانوية |
| **الحدود والفواصل** | `--border` | `#E8E0D5` *(حدود رملية ناعمة)* | `#2A3347` *(حدود ليلية هادئة)* | إطارات البطاقات والفواصل |
| **أيقونة الشمس/الهلال** | `--celestial` | `#E09B1B` *(ذهبي دافئ)* | `#F7C95C` *(ذهبي مضيء)* | زر التبديل بين الوضع الفاتح والداكن |

---

## ما تم إنجازه حتى الآن

1. **تأسيس البنية التحتية للمشروع:**
   - إعداد `Next.js App Router` مع `TypeScript` و `Tailwind CSS v4`، وتجهيز `next.config.ts` لدعم صور `Cloudflare R2` وتحسينها بصيغة `WebP`.
   - بناء نظام الأنواع (`Place`) ودالة معالجة روابط الوسائط (`getMediaUrl`) وبيانات الوجهات الثمانية مع صور الغلاف على `Cloudflare R2`.
2. **التخطيط الثابت والوضع الليلي/النهاري (`Persistent Layout`):**
   - **الهيدر (`Navbar`):** شريط علوي ثابت بخلفية ضبابية شفافة، يحتوي شعار **Discover Jordan** (باستيراد ستاتيكي محسّن)، روابط التنقل السلسة، قائمة متجاوبة للموبايل (`MobileMenu`)، وزر التبديل الذهبي بين الليل والنهار (`ThemeToggle`).
   - **الفوتر (`Footer`):** تذييل ثابت يضم نبذة عن المشروع، روابط صفحات التعريف والفريق والتواصل، وروابط سريعة لجميع الوجهات الثمانية.
3. **المشهد البانورامي المتحرك في الواجهة الرئيسية (`Animated Day/Night Hero`):**
   - مبني بالكامل بـ **CSS و SVG نقي** كـ `Server Component` بدون أي عبء JavaScript على المتصفح:
   - **في الوضع النهاري (`Light Mode`):** شمس مشرقة بأشعة ناعمة متدرجة بدون حواف حادة، غيوم متحركة بهدوء، ذرات رمل ذهبية، وصحراء وادي رم ثلاثية الأبعاد يمشي فوق كثبانها **جمل عربي ببطء**.
   - **في الوضع الليلي (`Dark Mode`):** تتحول نفس الصحراء لإضاءة القمر الليلية، وتختفي الغيوم والشمس ليحل مكانها **هلال مضيء** مع **نجوم متلألئة وشهب متحركة**، ويكون **الجمل باركاً ونائماً على الرمل** مع تصاعد حروف **`zzzz`** بهدوء.
4. **شبكة الوجهات السياحية وخريطة الأردن التفاعلية:**
   - **شبكة البطاقات (`PlacesGrid`):** عرض متوازن من **بطاقتين في كل صف (`2 × 4`)** على التابلت والديسكتوب وعمود واحد على الموبايل، مع صور الوجهات الثمانية، شارة المحافظة باللون الزيتي، ووصف مختصر ورابط لصفحة الوجهة (`/places/[slug]`).
   - **خريطة الأردن التفاعلية وجولات `360°` (`JordanMap` + `StreetViewModal` + `MapSection`):** خريطة SVG دقيقة مبنية من الحدود الجغرافية الحقيقية للأردن والمحافظات الـ 12 مع البحر الميت وخليج العقبة ونهر الأردن، تضم علامات (`Map Markers`) للوجهات الثمانية مرتبطة بخط مسار منقّط من الشمال للجنوب، إضاءة تلقائية للمحافظة المختارة، وبوّابة جولة افتراضية `360°` (`Google Street View`) تفتح بملء الشاشة عبر تحميل كسول (`next/dynamic`) عند الضغط فقط بدون أي تأثير على سرعة الصفحة.
5. **صفحات تفاصيل الوجهات السياحية (`/places/[slug]`):**
   - بناء الصفحات الديناميكية للوجهات الثمانية بتوليد ستاتيك (`generateStaticParams`) مع شاشات تحميل مخصّصة (`loading.tsx` عام و `Skeleton` خاص لصفحة الوجهة).
   - إضافة وصف تفصيلي كامل وصورة غلاف عالية الجودة لكل وجهة.
   - **معرض الصور التفاعلي (`PlaceGallery`):** يضم **48 صورة محلية بصيغة `WebP`** (6 صور لكل وجهة داخل `public/images/`) مع عارض مكبّر (`Lightbox`) يدعم التنقل بالأسهم ولوحة المفاتيح (`Esc` / `ArrowLeft` / `ArrowRight`)، السحب بالإصبع على الموبايل، وشريط صور مصغّرة.
   - **فيديوهات يوتيوب (`YouTubeEmbed`):** تضمين فيديو تعريفي لكل وجهة بتحميل كسول (`Lazy Loading` عبر `IntersectionObserver`) للحفاظ على سرعة التنقل بين الصفحات.
6. **صفحات التعريف والفريق والتواصل (`/about` و `/contact`):**
   - **صفحة About Us (`/about`):** مشهد كرتوني مرسوم بـ SVG + CSS نقي (`0 KB JS`) يجمع **خزنة البتراء** (مع شموع «البتراء ليلاً» في الوضع الداكن)، **منطاد وادي رم الطائر**، سرب طيور محلّقة، و**قلعة عجلون وأعمدة جرش** فوق التلال الزيتية (بنوافذ مضاءة ليلاً)، مع نبذة عن المشروع وقسم **Our Team** (`/about#team`) لأعضاء الفريق الأربعة بشبكة `2 × 2`.
   - **صفحة Contact Us (`/contact`):** مشهد كرتوني مرسوم بـ SVG + CSS نقي يضم **طائرات ورقية تحلّق** على مسارات مقوّسة، **ظرف رسائل مجنّح**، **خيمة ضيافة أردنية بدلة قهوة عربية متصاعد منها البخار** (مع نار مخيم وفانوس مضيء ليلاً)، و**صندوق بريد كرتوني** فوق تلال إربد الزيتية، مع شبكة بطاقات تواصل `2 × 2`.
7. **الجودة والتحقق التلقائي (`CI`):**
   - إعداد `GitHub Actions` (`.github/workflows/ci.yml`) لتثبيت الحزم، فحص أنواع `TypeScript`، وبناء نسخة الإنتاج تلقائياً مع كل `push` أو `pull request`.

---

## هيكل المشروع (Project Structure)

```text
Discover_Jordan/
├── .github/
│   └── workflows/
│       └── ci.yml
├── public/
│   ├── logo.png
│   └── images/
│       ├── ajloun/          (6 WebP images)
│       ├── amman/           (6 WebP images)
│       ├── as-salt/         (6 WebP images)
│       ├── dead-sea/        (6 WebP images)
│       ├── jerash/          (6 WebP images)
│       ├── petra/           (6 WebP images)
│       ├── umm-qais/        (6 WebP images)
│       └── wadi-rum/        (6 WebP images)
├── .env.example
├── .gitignore
├── AGENTS.md
├── next.config.ts
├── package.json
├── package-lock.json
├── postcss.config.mjs
├── tsconfig.json
├── README.md
└── src/
    ├── app/
    │   ├── about/
    │   │   └── page.tsx
    │   ├── contact/
    │   │   └── page.tsx
    │   ├── places/
    │   │   └── [slug]/
    │   │       ├── loading.tsx
    │   │       └── page.tsx
    │   ├── globals.css
    │   ├── layout.tsx
    │   ├── loading.tsx
    │   └── page.tsx
    ├── components/
    │   ├── about/
    │   │   └── AboutHeroArt.tsx
    │   ├── contact/
    │   │   └── ContactHeroArt.tsx
    │   ├── home/
    │   │   ├── HeroSection.tsx
    │   │   ├── DaySky.tsx
    │   │   ├── StarField.tsx
    │   │   ├── DesertHorizon.tsx
    │   │   ├── DesertCamels.tsx
    │   │   ├── PlacesGrid.tsx
    │   │   ├── PlaceCard.tsx
    │   │   ├── JordanMap.tsx
    │   │   ├── StreetViewModal.tsx
    │   │   └── MapSection.tsx
    │   ├── layout/
    │   │   ├── Navbar.tsx
    │   │   ├── MobileMenu.tsx
    │   │   ├── ThemeToggle.tsx
    │   │   └── Footer.tsx
    │   ├── providers/
    │   │   └── ThemeProvider.tsx
    │   ├── ui/
    │   │   └── SectionHeading.tsx
    │   ├── PlaceGallery.tsx
    │   └── YouTubeEmbed.tsx
    ├── data/
    │   ├── contact.ts
    │   ├── navigation.ts
    │   ├── places.ts
    │   └── team.ts
    ├── lib/
    │   ├── jordanMap.ts
    │   └── media.ts
    └── types/
        └── place.ts
```

### شرح مبسّط للمجلدات والملفات

| المسار | الوظيفة |
| :--- | :--- |
| `.github/workflows/ci.yml` | فحص تلقائي (`CI`) على GitHub Actions مع كل `push` أو `pull request`: يثبّت الحزم، يفحص أنواع `TypeScript`، ويبني نسخة الإنتاج للتأكد إنه المشروع سليم. |
| `public/` | الملفات الثابتة المعروضة مباشرة: شعار الموقع `logo.png`، ومجلد `images/` الذي يحتوي **48 صورة `WebP`** لمعارض الوجهات الثمانية (6 صور لكل وجهة). |
| `.env.example` | مثال لمتغيرات البيئة (`NEXT_PUBLIC_MEDIA_URL`)؛ يُنسخ إلى `.env.local` عند الحاجة. |
| `.gitignore` | الملفات والمجلدات المستبعدة من الرفع على GitHub (مثل `node_modules` و `.next` و `.env.local`). |
| `AGENTS.md` | تعليمات لأدوات الذكاء الاصطناعي حول إصدار Next.js المستخدم بالمشروع. |
| `package.json` / `package-lock.json` | قائمة الحزم وأوامر التشغيل (`dev`، `build`، `start`، `typecheck`) مع تثبيت إصداراتها بدقة. |
| `next.config.ts` | إعدادات Next.js، تحويل الصور إلى `WebP`، والسماح بتحميل الصور الخارجية من `Cloudflare R2`. |
| `src/app/globals.css` | تعريف متغيرات ألوان الوضعين الفاتح والداكن وحركات الـ CSS (النجوم، الشهب، الشمس، الغيوم، والجمل). |
| `src/app/layout.tsx` | القالب العام للموقع؛ يربط الخطوط و `ThemeProvider` والهيدر والفوتر حول كل الصفحات. |
| `src/app/loading.tsx` | شاشة التحميل العامة (`Spinner`) أثناء التنقل بين الصفحات. |
| `src/app/page.tsx` | الصفحة الرئيسية وتجمع المشهد المتحرك العلوي، شبكة الوجهات، وقسم الخريطة. |
| `src/app/about/page.tsx` | صفحة **About Us** (`/about`): نبذة عن المشروع ورسالته، وقسم **Our Team** (`/about#team`) لعرض أعضاء الفريق الأربعة بشبكة `2 × 2`. |
| `src/app/contact/page.tsx` | صفحة **Contact Us** (`/contact`): بطاقات التواصل (البريد، روابط GitHub المتعددة، Discord، والموقع `Irbid, Jordan`) بشبكة `2 × 2`. |
| `src/app/places/[slug]/page.tsx` | صفحة تفاصيل كل وجهة (`/places/[slug]`): تعرض المحافظة، صورة الغلاف، الوصف الكامل، معرض الصور، وفيديو يوتيوب، وتُبنى بشكل ستاتيك عبر `generateStaticParams`. |
| `src/app/places/[slug]/loading.tsx` | شاشة تحميل هيكلية (`Skeleton`) مخصّصة لصفحة تفاصيل الوجهة. |
| `src/components/about/` | المشهد الكرتوني المرسوم لصفحة About Us (`AboutHeroArt.tsx`: البتراء، منطاد، وقلعة عجلون ليلاً ونهاراً) بـ SVG و CSS نقي. |
| `src/components/contact/` | المشهد الكرتوني المرسوم لصفحة Contact Us (`ContactHeroArt.tsx`: طائرات ورقية، ظرف مجنّح، خيمة ضيافة ودلة قهوة، وصندوق بريد في إربد) بـ SVG و CSS نقي. |
| `src/components/home/` | مكوّنات الصفحة الرئيسية: سماء النهار (`DaySky`)، سماء الليل والهلال (`StarField`)، صحراء وادي رم المشتركة (`DesertHorizon`)، الجمل المتحرك/النائم (`DesertCamels`)، شبكة البطاقات (`PlacesGrid` و `PlaceCard`)، وخريطة الأردن التفاعلية مع عارض الـ `360°` (`JordanMap` و `StreetViewModal` و `MapSection`). |
| `src/components/layout/` | عناصر التخطيط الثابتة: `Navbar`، قائمة الموبايل `MobileMenu`، زر الوضع الليلي/النهاري `ThemeToggle`، و `Footer`. |
| `src/components/providers/` | يحتوي `ThemeProvider.tsx` المسؤول عن تفعيل الوضع الفاتح والداكن عبر `next-themes`. |
| `src/components/ui/` | مكوّنات واجهة قابلة لإعادة الاستخدام مثل عنوان الأقسام الموحّد `SectionHeading.tsx`. |
| `src/components/PlaceGallery.tsx` | معرض صور تفاعلي مع `Lightbox` يدعم الأسهم ولوحة المفاتيح والسحب بالإصبع وشريط الصور المصغّرة. |
| `src/components/YouTubeEmbed.tsx` | مشغّل فيديو YouTube بتحميل كسول (`IntersectionObserver`) يُحمَّل فقط عند التمرير لقسم الفيديو. |
| `src/data/` | بيانات الموقع: الوجهات الثمانية مع أوصافها وصورها ومعارضها وفيديوهاتها (`places.ts`)، روابط التنقل (`navigation.ts`)، أعضاء الفريق وأدوارهم (`team.ts`)، وقنوات التواصل (`contact.ts`). |
| `src/lib/jordanMap.ts` | مسارات SVG الدقيقة لحدود الأردن والمحافظات الـ 12 والبحر الميت وخليج العقبة، ودوال إسقاط الإحداثيات وبناء المسار المنقّط بين الوجهات. |
| `src/lib/media.ts` | دالة مساعدة لتجهيز روابط الصور من `Cloudflare R2` أو المجلد المحلي ودعم التحويلات. |
| `src/types/place.ts` | تعريفات TypeScript لبيانات الوجهة السياحية، المعرض، الفيديو، والمحافظات. |

---

## طريقة تشغيل المشروع بعد تنزيله من GitHub (شرح تفصيلي)

هذا الدليل خطوة بخطوة لأي شخص بدّه يشغّل المشروع على جهازه لأول مرة، حتى لو ما عنده خبرة سابقة بـ `Next.js`.

### المتطلبات الأساسية (Prerequisites)

قبل ما تبدأ، تأكد إنه البرامج التالية منزّلة على جهازك:

| البرنامج | الإصدار المطلوب | رابط التنزيل | الفائدة |
| :--- | :--- | :--- | :--- |
| **Node.js** | `20.9` أو أحدث (يُفضّل `24 LTS`) | https://nodejs.org | تشغيل المشروع، ويجي معه `npm` تلقائياً |
| **Git** | أي إصدار حديث | https://git-scm.com | تنزيل المشروع من GitHub (اختياري إذا رح تنزله كملف `ZIP`) |
| **محرر أكواد** | — | https://code.visualstudio.com | مثل `VS Code` لفتح الملفات وتعديلها (اختياري) |

للتأكد إنه البرامج منزّلة صح، افتح الـ **Terminal** (على ويندوز: `PowerShell` أو `Command Prompt`) واكتب:

```bash
node -v
npm -v
git -v
```

لازم يطلعلك رقم إصدار لكل أمر (مثلاً `v24.13.0`). إذا طلعلك خطأ زي `'node' is not recognized`، معناها البرنامج مش منزّل أو لازم تسكّر الـ Terminal وتفتحه من جديد بعد التنزيل.

---

### الخطوة 1: تنزيل المشروع من GitHub

اختار **طريقة وحدة** من هدول:

**الطريقة (أ) — باستخدام Git (موصى بها):**

```bash
git clone https://github.com/YousefKasemAlhamad/Discover_Jordan.git
```

**الطريقة (ب) — كملف ZIP بدون Git:**

1. افتح صفحة المشروع: https://github.com/YousefKasemAlhamad/Discover_Jordan
2. اضغط على الزر الأخضر **`Code`** ثم **`Download ZIP`**.
3. فك الضغط عن الملف (`Extract All`) بأي مكان على جهازك.

---

### الخطوة 2: الدخول لمجلد المشروع

```bash
cd Discover_Jordan
```

> إذا نزّلته كـ ZIP، ممكن يكون اسم المجلد `Discover_Jordan-main`، فاكتب `cd Discover_Jordan-main` بدلها.
> أو ببساطة: افتح المجلد في `VS Code` واستخدم الـ Terminal المدمج من القائمة `Terminal → New Terminal`.

---

### الخطوة 3: تثبيت الحزم (Dependencies)

```bash
npm install
```

- هذا الأمر بنزّل كل المكتبات اللي بيحتاجها المشروع (`Next.js`، `React`، `Tailwind CSS`...) داخل مجلد اسمه `node_modules`.
- بحتاج **اتصال إنترنت**، وممكن ياخذ من دقيقة لعدة دقائق أول مرة.
- بتنفّذ هاي الخطوة **مرة وحدة بس** (أو كل ما يتغيّر ملف `package.json`).

---

### الخطوة 4 (اختيارية): إعداد متغيرات البيئة

المشروع **بشتغل مباشرة بدون أي إعدادات إضافية**، لأنه روابط الصور مكتوبة كاملة داخل البيانات.
لكن إذا بدك تربطه بحساب `Cloudflare R2` خاص فيك، انسخ ملف المثال:

```bash
# على ويندوز (PowerShell)
Copy-Item .env.example .env.local

# على macOS / Linux
cp .env.example .env.local
```

ثم افتح `.env.local` وحط رابط الـ bucket تبعك:

```env
NEXT_PUBLIC_MEDIA_URL=https://pub-xxxxxxxxxxxx.r2.dev
```

---

### الخطوة 5: تشغيل المشروع

```bash
npm run dev
```

لما يشتغل بنجاح رح يطلعلك شي زي هيك:

```text
▲ Next.js 16.x (Turbopack)
- Local:         http://localhost:3000
✓ Ready in 1000ms
```

---

### الخطوة 6: فتح الموقع في المتصفح

افتح المتصفح وروح على الرابط: **http://localhost:3000**

- أي تعديل بتعمله على الملفات بيظهر **تلقائياً** بالمتصفح بدون ما تعيد التشغيل (`Hot Reload`).
- لإيقاف السيرفر: ارجع للـ Terminal واضغط **`Ctrl + C`**.
- لتشغيله مرة ثانية لاحقاً: بس ادخل لمجلد المشروع واكتب `npm run dev` (ما في داعي تعيد `npm install`).

---

### أوامر مفيدة أخرى

| الأمر | الوظيفة |
| :--- | :--- |
| `npm run dev` | تشغيل نسخة التطوير على `http://localhost:3000` |
| `npm run build` | بناء نسخة الإنتاج (Production) المحسّنة |
| `npm run start` | تشغيل نسخة الإنتاج بعد تنفيذ `npm run build` |
| `npm run typecheck` | فحص أخطاء `TypeScript` بدون تشغيل الموقع |

---

### حل المشاكل الشائعة (Troubleshooting)

| المشكلة | الحل |
| :--- | :--- |
| `'npm' is not recognized` أو `command not found` | `Node.js` مش منزّل، أو لازم تسكّر الـ Terminal وتفتحه من جديد بعد تنزيله. |
| `Port 3000 is in use` | في برنامج ثاني (أو نسخة ثانية من المشروع) شغّال على نفس المنفذ. سكّره، أو افتح الرابط اللي بيقترحه Next.js (مثلاً `http://localhost:3001`). |
| `Another next dev server is already running` | المشروع شغّال أصلاً بنافذة ثانية؛ افتح `http://localhost:3000` مباشرة، أو سكّر النسخة القديمة بأمر `taskkill /PID <رقم> /F` اللي بيظهرلك بالرسالة. |
| خطأ بإصدار Node مثل `Node.js version >= 20.9.0 is required` | حدّث `Node.js` لآخر إصدار `LTS` من https://nodejs.org. |
| أخطاء غريبة أثناء `npm install` | احذف مجلد `node_modules` وملف `.next` ثم أعد تنفيذ `npm install`. |
| الصور ما بتظهر | تأكد إنك متصل بالإنترنت، لأنه الصور مستضافة على `Cloudflare R2`. |
| خطأ `running scripts is disabled on this system` بـ PowerShell | نفّذ مرة وحدة: `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned` ثم أعد المحاولة، أو استخدم `Command Prompt` بدل PowerShell. |

---

### ملخص سريع

```bash
git clone https://github.com/YousefKasemAlhamad/Discover_Jordan.git
cd Discover_Jordan
npm install
npm run dev
# ثم افتح http://localhost:3000
```
