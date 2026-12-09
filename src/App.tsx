import { useEffect, useMemo, useState, type ChangeEvent, type FormEvent, type ReactNode } from "react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  Instagram,
  Menu,
  MessageCircle,
  Ruler,
  Sparkles,
  Truck,
  Upload,
  X,
} from "lucide-react";

const instagramUrl = "https://www.instagram.com/sag_xl_marvarid_navoiy/";
const instagramDirectUrl = "https://ig.me/m/sag_xl_marvarid_navoiy";
const publicAsset = (path: string) => `${import.meta.env.BASE_URL}${path.replace(/^\/+/, "")}`;
const heroImages = [publicAsset("images/rug-soft.jpg"), publicAsset("images/rug-hero.jpg"), publicAsset("images/rug-modern.jpg")] as const;

type Language = "uz" | "ru" | "en";
type Filter = "all" | "classic" | "modern" | "soft";
type Room = "living" | "bedroom" | "children";
type Pattern = "classic" | "modern" | "soft";
type OrderStatus = "idle" | "saved";

const rugs = [
  { id: 1, image: publicAsset("images/rug-hero.jpg"), alt: "Bej rangli naqshli gilam namunasi", style: "classic" },
  { id: 2, image: publicAsset("images/rug-classic.jpg"), alt: "Yorug‘ xonadagi neytral tusli gilam", style: "soft" },
  { id: 3, image: publicAsset("images/rug-modern.jpg"), alt: "Zamonaviy interyerda soddaroq ko‘rinishdagi gilam", style: "modern" },
  { id: 4, image: publicAsset("images/rug-soft.jpg"), alt: "Shinam xona uchun och tusdagi gilam", style: "soft" },
] as const;

const copy = {
  uz: {
    nav: { collection: "Kolleksiya", matching: "AI bilan tanlash", about: "Xizmatlar", questions: "Savollar" },
    menuOpen: "Menyuni ochish",
    menuClose: "Menyuni yopish",
    orderButton: "Buyurtma",
    heroEyebrow: "SAG XL · NAVOIY",
    heroSlides: [
      { title: <>Har bir xonaga <em>o‘ziga xos</em> iliqlik.</>, description: "Uyingizga mos gilamni toping. O‘lchamni o‘zingiz belgilang — narx tanlangan model va o‘lchamga qarab hisoblanadi." },
      { title: <>Naqsh bilan <em>uyingizga</em> fayz.</>, description: "SAG XL gilamlaridan xonangiz va didingizga mos ko‘rinishni tanlang." },
      { title: <>Uslubni toping, <em>uyingizni</em> yangilang.</>, description: "Xonangizga mos naqshlarni ko‘ring, kerakli o‘lchamni o‘zingiz belgilang." },
    ],
    browse: "Kolleksiyani ko‘rish",
    heroProof: "Bepul o‘lchov va yetkazib berish",
    heroProofText: "O‘zingiz o‘lchang yoki xodimlarimizni chaqiring",
    benefits: ["Bepul o‘lchab beramiz", "Bepul yetkazib berish", "Narx o‘lchamga qarab"],
    benefitNotes: ["Xohlasangiz, mutaxassis boradi", "Buyurtmangizni manzilingizga olib boramiz", "O‘lcham va naqshni o‘zingiz tanlaysiz"],
    collectionEyebrow: "MARVARID · SAG XL",
    collectionTitle: <>Xonangizga mos <em>naqshlar.</em></>,
    collectionText: "Kolleksiyadan uslub tanlang yoki AI yordamchida xonangizga mos ko‘rinishni toping.",
    allModels: "Barcha namunalar",
    filters: { all: "Barchasi", classic: "Klassik", modern: "Zamonaviy", soft: "Yumshoq" },
    sample: "NAMUNA",
    products: [
      { title: "Sharqona naqsh", category: "Klassik", note: "An’anaviy bezaklardan ilhom" },
      { title: "Sokin neytral", category: "Yumshoq", note: "Yorug‘ interyerlar uchun" },
      { title: "Zamonaviy uyg‘unlik", category: "Zamonaviy", note: "Soddalikni sevuvchilar uchun" },
      { title: "Iliq va shinam", category: "Yumshoq", note: "Har kuni yoqimli kayfiyat" },
    ],
    askPrice: "Naqsh tafsilotlarini ko‘rish",
    sampleDisclaimer: "Rasmlar namuna uchun. Aniq naqsh va mavjudlikni buyurtmada belgilang.",
    detailsTitle: "Gilam namunasi",
    galleryLabel: "Kolleksiyadagi gilamlar",
    details: [
      { pattern: "Sharqona, mayda ornament", density: "Zich naqshli ko‘rinish", size: "Mijoz o‘lchamni o‘zi belgilaydi. 3 × 4 m — namuna.", price: "Narx gilam turi va tanlangan naqshga qarab aytiladi." },
      { pattern: "Sokin, klassik uyg‘unlik", density: "O‘rtacha zichlikdagi naqsh", size: "Mijoz o‘lchamni o‘zi belgilaydi. 3 × 4 m — namuna.", price: "Narx gilam turi va tanlangan naqshga qarab aytiladi." },
      { pattern: "Zamonaviy, sodda naqsh", density: "Yirikroq naqshli ko‘rinish", size: "Mijoz o‘lchamni o‘zi belgilaydi. 3 × 4 m — namuna.", price: "Narx gilam turi va tanlangan naqshga qarab aytiladi." },
      { pattern: "Yumshoq, sokin ornament", density: "Nozik naqshli ko‘rinish", size: "Mijoz o‘lchamni o‘zi belgilaydi. 3 × 4 m — namuna.", price: "Narx gilam turi va tanlangan naqshga qarab aytiladi." },
    ],
    detailLabels: { pattern: "Naqsh turi", density: "Naqsh zichligi", size: "O‘lcham", price: "Narx" },
    detailsDisclaimer: "Bu tasviriy namuna. Aniq mahsulot xususiyatlari va mavjud o‘lchamlarni buyurtmadan oldin tasdiqlang.",
    closeDetails: "Yopish",
    aiEyebrow: "XONANGIZGA MOS TANLOV",
    aiTitle: <>Gilamni xonangizda <em>tasavvur qiling.</em></>,
    aiText: "Xona suratini yuklang va xona turini tanlang. Tavsiya tanlangan xona va naqshga qarab beriladi; o‘lcham, rang/naqsh va o‘lchash usulini ham shu yerda belgilang. Suratni haqiqiy AI bilan tahlil qilish uchun alohida xizmat kerak.",
    upload: "Xona suratini yuklash",
    uploaded: "Surat tanlandi",
    roomLabel: "Xona turi",
    rooms: { living: "Mehmonxona", bedroom: "Yotoqxona", children: "Bolalar xonasi" },
    patternLabel: "Yoqtirgan uslubingiz",
    patterns: { classic: "Klassik naqsh", modern: "Zamonaviy", soft: "Yumshoq ranglar" },
    suggestionLabel: "Sizga mos tavsiya",
    suggestionText: "Tanlovingizga mos gilam namunasini ko‘rib chiqing.",
    orderTitle: <>Buyurtmani <em>rasmiylashtiring.</em></>,
    orderIntro: "Tanlagan gilamingiz uchun ism va telefon raqamingizni qoldiring. Narx naqsh va gilam turiga qarab aytiladi.",
    nameLabel: "Ismingiz",
    phoneLabel: "Telefon raqamingiz",
    namePlaceholder: "Ism Familiya",
    phonePlaceholder: "+998 90 123 45 67",
    modelLabel: "Gilam namunasi",
    customPattern: "Kerakli naqsh yoki rang",
    patternPlaceholder: "Masalan: och rang, klassik naqsh",
    sizeLabel: "Kerakli o‘lcham (metrda)",
    lengthLabel: "Uzunligi",
    widthLabel: "Eni",
    meters: "m",
    area: "Maydoni",
    squareMeters: "m²",
    example: "Masalan, 3 × 4 m. O‘lchamni o‘zingiz kiriting.",
    priceNote: "Narx tanlangan gilam turi va naqshiga qarab aytiladi.",
    measuringLabel: "O‘lchash usuli",
    selfMeasure: "O‘zim o‘lchayman",
    staffMeasure: "Xodim kelib bepul o‘lchab ketsin",
    deliveryFree: "Yetkazib berish bepul",
    deliveryText: "Tayyor buyurtmangizni manzilingizga yetkazib beramiz.",
    extraNote: "Qo‘shimcha izoh",
    notePlaceholder: "Manzil yoki buyurtma haqida izoh",
    submitOrder: "Buyurtma so‘rovini saqlash",
    saveNotice: "So‘rov ushbu qurilmada saqlandi. Hozircha do‘kon serveriga yuborilmaydi — buning uchun server manzili ulanishi kerak.",
    savedHeading: "So‘rov tayyor",
    savedAction: "Yana buyurtma berish",
    servicesEyebrow: "SIZ UCHUN QULAY",
    servicesTitle: <>Gilam tanlash <em>osonroq.</em></>,
    freeMeasureTitle: "Bepul o‘lchov",
    freeMeasureText: "O‘lchamni o‘zingiz kiriting yoki xodimlarimiz kelib bepul o‘lchab ketishini tanlang.",
    freeDeliveryTitle: "Bepul yetkazib berish",
    freeDeliveryText: "Buyurtmangizni manzilingizga bepul olib boramiz.",
    fitTitle: "Xonaga mos naqsh",
    fitText: "Xona turi, ranglar va o‘lchamni buyurtma formasida ko‘rsating.",
    faqEyebrow: "KO‘P SO‘RALADIGAN SAVOLLAR",
    faqTitle: <>Siz so‘raysiz, <em>javob beramiz.</em></>,
    faqs: [
      { question: "O‘lchamni kim belgilaydi?", answer: "O‘lchamni buyurtmada o‘zingiz tanlaysiz. Masalan, 3 × 4 metr — bu faqat namuna. Xohlasangiz, xodimlarimiz bepul o‘lchab ketadi." },
      { question: "Narx qanday hisoblanadi?", answer: "Narx tanlangan naqsh va gilam o‘lchamiga bog‘liq. O‘lchamni kiriting, yakuniy narxni buyurtma tasdiqlanishidan oldin aniqlashtiramiz." },
      { question: "O‘lchov va yetkazib berish pullikmi?", answer: "O‘lchab berish ham, yetkazib berish ham bepul. O‘lchamni o‘zingiz kiritishingiz yoki xodim kelishini tanlashingiz mumkin." },
    ],
    aboutTitle: <>Navoiydagi <em>Marvarid.</em></>,
    aboutText: "SAG XL gilamlari va uyingizga mos naqsh tanlash bo‘yicha yordam. Buyurtma so‘rovini shu sahifada qoldiring.",
    aboutCta: "Buyurtma berish",
    instagramTitle: "Instagram sahifamiz",
    instagramText: "Yangi naqshlar va kolleksiya yangiliklarini ko‘ring.",
    instagramCta: "Instagram’ni ochish",
    footerLine: "Uyga fayz, har bir xonaga o‘z uslubi.",
    footerTop: "Yuqoriga",
    floatingOrder: "Buyurtma",
  },
  ru: {
    nav: { collection: "Коллекция", matching: "Подбор с ИИ", about: "Услуги", questions: "Вопросы" },
    menuOpen: "Открыть меню",
    menuClose: "Закрыть меню",
    orderButton: "Заказать",
    heroEyebrow: "SAG XL · НАВОИ",
    heroSlides: [
      { title: <>Тепло и уют <em>для каждой</em> комнаты.</>, description: "Выберите ковёр для дома. Размер указываете вы, а цена зависит от дизайна и размера." },
      { title: <>Узор добавит <em>дому</em> уюта.</>, description: "Подберите ковёр SAG XL под комнату и свой вкус." },
      { title: <>Найдите стиль, <em>обновите</em> интерьер.</>, description: "Посмотрите узоры для комнаты и укажите нужный размер." },
    ],
    browse: "Смотреть коллекцию",
    heroProof: "Бесплатный замер и доставка",
    heroProofText: "Измерьте сами или пригласите нашего сотрудника",
    benefits: ["Бесплатный замер", "Бесплатная доставка", "Цена зависит от размера"],
    benefitNotes: ["Специалист приедет по желанию", "Доставим заказ по адресу", "Вы выбираете размер и узор"],
    collectionEyebrow: "MARVARID · SAG XL",
    collectionTitle: <>Узоры для <em>вашего дома.</em></>,
    collectionText: "Выберите стиль из коллекции или подберите вариант для комнаты с помощью ИИ-помощника.",
    allModels: "Все варианты",
    filters: { all: "Все", classic: "Классика", modern: "Современные", soft: "Мягкие" },
    sample: "ОБРАЗЕЦ",
    products: [
      { title: "Восточный орнамент", category: "Классика", note: "Вдохновение традиционным узором" },
      { title: "Спокойные оттенки", category: "Мягкие", note: "Для светлого интерьера" },
      { title: "Современная гармония", category: "Современные", note: "Для любителей лаконичности" },
      { title: "Тепло и уют", category: "Мягкие", note: "Приятное настроение каждый день" },
    ],
    askPrice: "Характеристики узора",
    sampleDisclaimer: "Фото приведены как примеры. Укажите нужный узор и наличие в заявке.",
    detailsTitle: "Образец ковра",
    galleryLabel: "Ковры из коллекции",
    details: [
      { pattern: "Восточный мелкий орнамент", density: "Визуально плотный узор", size: "Размер выбирает клиент. 3 × 4 м — пример.", price: "Цена уточняется по виду ковра и выбранному узору." },
      { pattern: "Спокойная классическая композиция", density: "Средняя плотность узора", size: "Размер выбирает клиент. 3 × 4 м — пример.", price: "Цена уточняется по виду ковра и выбранному узору." },
      { pattern: "Современный лаконичный узор", density: "Крупный рисунок", size: "Размер выбирает клиент. 3 × 4 м — пример.", price: "Цена уточняется по виду ковра и выбранному узору." },
      { pattern: "Мягкий спокойный орнамент", density: "Тонкий рисунок", size: "Размер выбирает клиент. 3 × 4 м — пример.", price: "Цена уточняется по виду ковра и выбранному узору." },
    ],
    detailLabels: { pattern: "Узор", density: "Плотность узора", size: "Размер", price: "Цена" },
    detailsDisclaimer: "Это пример для выбора стиля. Уточните точные характеристики и доступные размеры до заказа.",
    closeDetails: "Закрыть",
    aiEyebrow: "ПОДБОР ДЛЯ ВАШЕЙ КОМНАТЫ",
    aiTitle: <>Представьте ковёр <em>в вашем интерьере.</em></>,
    aiText: "Загрузите фото и выберите тип комнаты. Рекомендация зависит от комнаты и узора; здесь же укажите размер, цвет/узор и способ замера. Для анализа фото настоящим ИИ нужен отдельный сервис.",
    upload: "Загрузить фото комнаты",
    uploaded: "Фото выбрано",
    roomLabel: "Тип комнаты",
    rooms: { living: "Гостиная", bedroom: "Спальня", children: "Детская" },
    patternLabel: "Предпочитаемый стиль",
    patterns: { classic: "Классический узор", modern: "Современный", soft: "Спокойные оттенки" },
    suggestionLabel: "Подходящий вариант",
    suggestionText: "Посмотрите образец ковра, подходящий вашему выбору.",
    orderTitle: <>Оформите <em>заказ.</em></>,
    orderIntro: "Оставьте имя и телефон для выбранного ковра. Цена уточняется по виду ковра и выбранному узору.",
    nameLabel: "Ваше имя",
    phoneLabel: "Номер телефона",
    namePlaceholder: "Имя Фамилия",
    phonePlaceholder: "+998 90 123 45 67",
    modelLabel: "Образец ковра",
    customPattern: "Желаемый узор или цвет",
    patternPlaceholder: "Например: светлый цвет, классический узор",
    sizeLabel: "Желаемый размер (в метрах)",
    lengthLabel: "Длина",
    widthLabel: "Ширина",
    meters: "м",
    area: "Площадь",
    squareMeters: "м²",
    example: "Например, 3 × 4 м. Введите нужный размер.",
    priceNote: "Цена уточняется по выбранному виду ковра и узору.",
    measuringLabel: "Замер помещения",
    selfMeasure: "Измерю самостоятельно",
    staffMeasure: "Пусть сотрудник приедет и бесплатно измерит",
    deliveryFree: "Доставка бесплатная",
    deliveryText: "Привезём готовый заказ по вашему адресу.",
    extraNote: "Дополнительный комментарий",
    notePlaceholder: "Адрес или комментарий к заказу",
    submitOrder: "Сохранить заявку на заказ",
    saveNotice: "Заявка сохранена на этом устройстве. Пока она не отправляется в магазин — для этого нужно подключить серверный адрес.",
    savedHeading: "Заявка подготовлена",
    savedAction: "Оформить ещё один заказ",
    servicesEyebrow: "ДЛЯ ВАШЕГО УДОБСТВА",
    servicesTitle: <>Выбрать ковёр <em>проще.</em></>,
    freeMeasureTitle: "Бесплатный замер",
    freeMeasureText: "Введите размер сами или выберите бесплатный выезд сотрудника для замера.",
    freeDeliveryTitle: "Бесплатная доставка",
    freeDeliveryText: "Бесплатно доставим заказ по вашему адресу.",
    fitTitle: "Узор под интерьер",
    fitText: "Укажите тип комнаты, цвет и размер в форме заказа.",
    faqEyebrow: "ЧАСТЫЕ ВОПРОСЫ",
    faqTitle: <>Вы спрашиваете — <em>мы отвечаем.</em></>,
    faqs: [
      { question: "Кто выбирает размер?", answer: "Размер вы указываете сами при заказе. Например, 3 × 4 метра — лишь пример. По желанию наш сотрудник приедет и бесплатно измерит комнату." },
      { question: "Как рассчитывается цена?", answer: "Цена зависит от выбранного узора и размера ковра. Введите размер, а итоговую цену уточним до подтверждения заказа." },
      { question: "Замер и доставка платные?", answer: "И замер, и доставка бесплатные. Вы можете указать размер сами или пригласить сотрудника." },
    ],
    aboutTitle: <>Marvarid в <em>Навои.</em></>,
    aboutText: "Ковры SAG XL и помощь в подборе узора для вашего дома. Оставьте заявку на заказ прямо на сайте.",
    aboutCta: "Оформить заказ",
    instagramTitle: "Мы в Instagram",
    instagramText: "Смотрите новые узоры и новости коллекции.",
    instagramCta: "Открыть Instagram",
    footerLine: "Уют для дома, свой стиль для каждой комнаты.",
    footerTop: "Наверх",
    floatingOrder: "Заказать",
  },
  en: {
    nav: { collection: "Collection", matching: "Room matcher", about: "Services", questions: "FAQ" },
    menuOpen: "Open menu",
    menuClose: "Close menu",
    orderButton: "Order",
    heroEyebrow: "SAG XL · NAVOIY",
    heroSlides: [
      { title: <>A little warmth <em>for every</em> room.</>, description: "Find a rug for your home. Choose the size yourself; price depends on the design and dimensions." },
      { title: <>A pattern that brings <em>home</em> together.</>, description: "Choose a SAG XL look that suits your room and your style." },
      { title: <>Find your style, <em>refresh</em> your room.</>, description: "Explore patterns for your space and choose the dimensions you need." },
    ],
    browse: "Explore collection",
    heroProof: "Free measuring and delivery",
    heroProofText: "Measure it yourself or ask our staff to visit",
    benefits: ["Free measuring", "Free delivery", "Price by size"],
    benefitNotes: ["A staff member can visit", "We deliver to your address", "You choose the size and pattern"],
    collectionEyebrow: "MARVARID · SAG XL",
    collectionTitle: <>Patterns for <em>your room.</em></>,
    collectionText: "Browse the collection or find a room style with the AI assistant.",
    allModels: "View all samples",
    filters: { all: "All", classic: "Classic", modern: "Modern", soft: "Soft" },
    sample: "SAMPLE",
    products: [
      { title: "Eastern ornament", category: "Classic", note: "Inspired by traditional patterns" },
      { title: "Calm neutrals", category: "Soft", note: "For light interiors" },
      { title: "Modern harmony", category: "Modern", note: "For a clean, simple look" },
      { title: "Warm and cosy", category: "Soft", note: "A welcoming feel every day" },
    ],
    askPrice: "View pattern details",
    sampleDisclaimer: "Images are examples. Select the pattern and confirm availability in your order.",
    detailsTitle: "Rug sample",
    galleryLabel: "More rugs in the collection",
    details: [
      { pattern: "Fine eastern ornament", density: "Visually dense pattern", size: "Choose your own size. 3 × 4 m is an example.", price: "Price is quoted by rug type and selected pattern." },
      { pattern: "Calm classic composition", density: "Medium pattern density", size: "Choose your own size. 3 × 4 m is an example.", price: "Price is quoted by rug type and selected pattern." },
      { pattern: "Modern, simple pattern", density: "Larger-scale pattern", size: "Choose your own size. 3 × 4 m is an example.", price: "Price is quoted by rug type and selected pattern." },
      { pattern: "Soft, calm ornament", density: "Fine pattern", size: "Choose your own size. 3 × 4 m is an example.", price: "Price is quoted by rug type and selected pattern." },
    ],
    detailLabels: { pattern: "Pattern", density: "Pattern density", size: "Size", price: "Price" },
    detailsDisclaimer: "This is a visual sample. Confirm exact product details and available sizes before ordering.",
    closeDetails: "Close",
    aiEyebrow: "A MATCH FOR YOUR ROOM",
    aiTitle: <>Picture a rug <em>in your room.</em></>,
    aiText: "Upload a room photo and choose its type. The suggestion follows your room and pattern choices; enter the size, preferred colour/pattern and measuring option here too. Real AI photo analysis needs a separate service.",
    upload: "Upload a room photo",
    uploaded: "Photo selected",
    roomLabel: "Room type",
    rooms: { living: "Living room", bedroom: "Bedroom", children: "Kids’ room" },
    patternLabel: "Your preferred style",
    patterns: { classic: "Classic pattern", modern: "Modern", soft: "Soft neutrals" },
    suggestionLabel: "A style suggestion",
    suggestionText: "Preview a rug sample that fits your selections.",
    orderTitle: <>Place your <em>order.</em></>,
    orderIntro: "Leave your name and phone number for the selected rug. The price is quoted by rug type and pattern.",
    nameLabel: "Your name",
    phoneLabel: "Phone number",
    namePlaceholder: "First and last name",
    phonePlaceholder: "+998 90 123 45 67",
    modelLabel: "Rug sample",
    customPattern: "Preferred pattern or colour",
    patternPlaceholder: "For example: light colour, classic pattern",
    sizeLabel: "Requested size (metres)",
    lengthLabel: "Length",
    widthLabel: "Width",
    meters: "m",
    area: "Area",
    squareMeters: "m²",
    example: "For example, 3 × 4 m. Enter your preferred size.",
    priceNote: "Price is quoted by the selected rug type and pattern.",
    measuringLabel: "Room measuring",
    selfMeasure: "I’ll measure it myself",
    staffMeasure: "Ask a staff member to measure for free",
    deliveryFree: "Free delivery",
    deliveryText: "We’ll deliver your finished order to your address.",
    extraNote: "Additional notes",
    notePlaceholder: "Address or order details",
    submitOrder: "Save order request",
    saveNotice: "Your request is saved on this device. It is not sent to the store yet; a server endpoint is needed to connect delivery.",
    savedHeading: "Request prepared",
    savedAction: "Place another order",
    servicesEyebrow: "MADE FOR YOU",
    servicesTitle: <>Choosing a rug, <em>made easier.</em></>,
    freeMeasureTitle: "Free measuring",
    freeMeasureText: "Enter dimensions yourself or request a free visit from our staff.",
    freeDeliveryTitle: "Free delivery",
    freeDeliveryText: "We’ll deliver your order to your address at no charge.",
    fitTitle: "A pattern for your room",
    fitText: "Choose the room type, colours and size in the order form.",
    faqEyebrow: "FREQUENTLY ASKED QUESTIONS",
    faqTitle: <>Questions? <em>We can help.</em></>,
    faqs: [
      { question: "Who chooses the size?", answer: "You enter the size with your order. For example, 3 × 4 metres is only an example. You can also ask our staff to measure the room for free." },
      { question: "How is the price calculated?", answer: "The price depends on the selected pattern and rug dimensions. Enter a size and we’ll confirm the final price before confirming the order." },
      { question: "Are measuring and delivery free?", answer: "Both measuring and delivery are free. Enter your own dimensions or request a staff visit." },
    ],
    aboutTitle: <>Marvarid in <em>Navoi.</em></>,
    aboutText: "SAG XL rugs and help finding a pattern for your home. Leave an order request right here on the site.",
    aboutCta: "Place an order",
    instagramTitle: "Find us on Instagram",
    instagramText: "See new patterns and collection updates.",
    instagramCta: "Open Instagram",
    footerLine: "A warm home, a style of its own in every room.",
    footerTop: "Back to top",
    floatingOrder: "Order",
  },
} as const;

function SocialLink({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <a className={className} href={instagramUrl} target="_blank" rel="noreferrer">{children}</a>;
}

export default function App() {
  const [language, setLanguage] = useState<Language>("uz");
  const [languageOpen, setLanguageOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSlide, setActiveSlide] = useState(0);
  const [activeFilter, setActiveFilter] = useState<Filter>("all");
  const [room, setRoom] = useState<Room>("living");
  const [pattern, setPattern] = useState<Pattern>("classic");
  const [roomPhoto, setRoomPhoto] = useState("");
  const [selectedRug, setSelectedRug] = useState("1");
  const [customPattern, setCustomPattern] = useState("");
  const [openRugId, setOpenRugId] = useState<number | null>(null);
  const [measuring, setMeasuring] = useState("self");
  const [length, setLength] = useState("");
  const [width, setWidth] = useState("");
  const [orderStatus, setOrderStatus] = useState<OrderStatus>("idle");
  const t = copy[language];

  useEffect(() => () => {
    if (roomPhoto) URL.revokeObjectURL(roomPhoto);
  }, [roomPhoto]);

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % heroImages.length);
    }, 12000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    if (openRugId === null) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpenRugId(null);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [openRugId]);

  const visibleRugs = useMemo(
    () => activeFilter === "all" ? rugs : rugs.filter((rug) => rug.style === activeFilter),
    [activeFilter],
  );
  const matchedRug = room === "children"
    ? rugs[3]
    : pattern === "classic" ? rugs[0] : pattern === "modern" ? rugs[2] : rugs[1];
  const area = Number(length) > 0 && Number(width) > 0 ? (Number(length) * Number(width)).toFixed(2) : "";
  const currentSlide = t.heroSlides[activeSlide];
  const detailRug = openRugId === null ? null : rugs.find((rug) => rug.id === openRugId) ?? null;

  function changePhoto(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;
    setRoomPhoto(URL.createObjectURL(file));
  }

  function saveOrder(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const hasLength = Number(length) > 0;
    const hasWidth = Number(width) > 0;
    if ((measuring === "self" || hasLength || hasWidth) && (!hasLength || !hasWidth)) {
      const missingSize = document.getElementById(!Number(length) ? "rug-length" : "rug-width") as HTMLInputElement | null;
      missingSize?.reportValidity();
      document.getElementById("moslashtirish")?.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }
    const data = new FormData(event.currentTarget);
    const request = {
      name: data.get("name"),
      phone: data.get("phone"),
      rug: selectedRug,
      pattern: customPattern,
      visualStyle: pattern,
      room,
      length,
      width,
      area,
      measuring,
      note: data.get("note"),
      createdAt: new Date().toISOString(),
    };
    try {
      const saved = JSON.parse(localStorage.getItem("marvarid-order-drafts") || "[]") as unknown[];
      localStorage.setItem("marvarid-order-drafts", JSON.stringify([...saved, request]));
    } catch {
      // Keep the on-page request confirmation usable when browser storage is unavailable.
    }
    setOrderStatus("saved");
  }

  return (
    <div className="site-shell">
      <header className="site-header site-header--compact">
        <a className="brand" href="#top" aria-label="Marvarid">
          <img src={publicAsset("images/marvarid-logo.png")} alt="Marvarid" />
          <span className="brand__caption">SAG XL · NAVOIY</span>
        </a>

        <nav className={`main-nav ${menuOpen ? "main-nav--open" : ""}`} aria-label={language === "uz" ? "Asosiy menyu" : language === "ru" ? "Главное меню" : "Main menu"}>
          <a href="#kolleksiya" onClick={() => setMenuOpen(false)}>{t.nav.collection}</a>
          <a href="#moslashtirish" onClick={() => setMenuOpen(false)}>{t.nav.matching}</a>
          <a href="#xizmatlar" onClick={() => setMenuOpen(false)}>{t.nav.about}</a>
          <a href="#savollar" onClick={() => setMenuOpen(false)}>{t.nav.questions}</a>
        </nav>

        <div className="header-actions">
          <div className="language-picker">
            <button className="language-button" type="button" onClick={() => setLanguageOpen(!languageOpen)} aria-expanded={languageOpen} aria-label={language === "uz" ? "Tilni tanlash" : language === "ru" ? "Выбрать язык" : "Choose language"}>
              {language.toUpperCase()} <ChevronDown size={13} />
            </button>
            {languageOpen && (
              <div className="language-menu">
                {(["uz", "ru", "en"] as const).map((code) => (
                  <button key={code} className={language === code ? "language-option language-option--active" : "language-option"} type="button" onClick={() => { setLanguage(code); setLanguageOpen(false); }}>
                    {code === "uz" ? "O‘zbekcha" : code === "ru" ? "Русский" : "English"}
                    {language === code && <Check size={13} />}
                  </button>
                ))}
              </div>
            )}
          </div>
          <a className="button button--dark order-nav-cta" href="#order" onClick={() => setMenuOpen(false)}>{t.orderButton}</a>
          <button className="menu-toggle" type="button" aria-label={menuOpen ? t.menuClose : t.menuOpen} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>

      <main id="top">
        <section className="hero hero--compact" aria-label={t.heroEyebrow} aria-roledescription="carousel">
          <div className="hero__backdrop" aria-hidden="true">
            {heroImages.map((image, index) => (
              <div
                className={`hero__slide ${activeSlide === index ? "hero__slide--active" : ""}`}
                key={image}
                style={{ backgroundImage: `url("${image}")` }}
              />
            ))}
            <div className="hero__overlay" />
          </div>
          <div className="hero__inner">
            <div className="hero__copy" key={activeSlide}>
              <div className="eyebrow eyebrow--light"><span /> {t.heroEyebrow}</div>
              <h1>{currentSlide.title}</h1>
              <p className="hero__description">{currentSlide.description}</p>
              <div className="hero__actions">
                <a className="button button--hero" href="#kolleksiya">{t.browse} <ArrowRight size={16} /></a>
                <a className="hero__order-link" href="#order">{t.orderButton} <ArrowUpRight size={15} /></a>
              </div>
              <div className="hero__proof">
                <div className="proof-mark"><Ruler size={17} /></div>
                <p><strong>{t.heroProof}</strong><span>{t.heroProofText}</span></p>
              </div>
            </div>
            <div className="hero__signature"><span className="hero__signature-star">✳</span><span>SAG XL</span><i /> <span>MARVARID · NAVOIY</span></div>
          </div>
        </section>

        <section className="reassurance" aria-label={t.servicesEyebrow}>
          {t.benefits.map((benefit, index) => (
            <div className="reassurance__item" key={benefit}>
              <span className="reassurance__number">0{index + 1}</span>
              <span><strong>{benefit}</strong><small>{t.benefitNotes[index]}</small></span>
            </div>
          ))}
        </section>

        <section className="collection section-wrap" id="kolleksiya">
          <div className="section-heading">
            <div><div className="eyebrow"><span /> {t.collectionEyebrow}</div><h2>{t.collectionTitle}</h2><p className="section-intro">{t.collectionText}</p></div>
            <a className="text-link section-heading__link" href="#order">{t.allModels} <ArrowRight size={15} /></a>
          </div>
          <div className="collection-tools">
            <div className="filter-list" role="tablist" aria-label={t.collectionEyebrow}>
              {(["all", "classic", "modern", "soft"] as const).map((filter) => (
                <button key={filter} role="tab" type="button" aria-selected={activeFilter === filter} className={`filter-chip ${activeFilter === filter ? "filter-chip--active" : ""}`} onClick={() => setActiveFilter(filter)}>
                  {filter === "all" && <span className="filter-chip__spark">✳</span>}{t.filters[filter]}
                </button>
              ))}
            </div>
            <span className="collection-tools__count">{String(visibleRugs.length).padStart(2, "0")} {t.sample}</span>
          </div>
          <div className="rug-grid">
            {visibleRugs.map((rug) => {
              const product = t.products[rug.id - 1];
              return (
                <article className="rug-card" key={rug.id}>
                  <button className="rug-card__open" type="button" onClick={() => setOpenRugId(rug.id)} aria-label={product.title}>
                    <span className="rug-card__image-link">
                      <img src={rug.image} alt={rug.alt} loading="lazy" />
                      <span className="rug-card__badge">{product.category}</span>
                      <span className="rug-card__arrow"><ArrowUpRight size={17} /></span>
                    </span>
                    <span className="rug-card__meta"><span>{product.category}</span><span>0{rug.id}</span></span>
                    <span className="rug-card__title">{product.title}</span>
                    <span className="rug-card__note">{product.note}</span>
                  </button>
                  <button className="rug-card__ask" type="button" onClick={() => setOpenRugId(rug.id)}>{t.askPrice} <ArrowRight size={14} /></button>
                </article>
              );
            })}
          </div>
          <p className="catalog-note"><span>!</span> {t.sampleDisclaimer}</p>
        </section>

        <section className="matcher" id="moslashtirish">
          <div className="matcher__heading">
            <div className="eyebrow"><span /> {t.aiEyebrow}</div>
            <h2>{t.aiTitle}</h2>
            <p>{t.aiText}</p>
          </div>
          <div className="matcher__workspace">
            <div className="matcher__controls">
              <label className="upload-tile">
                {roomPhoto ? <img src={roomPhoto} alt="Room preview" /> : <span className="upload-tile__icon"><Upload size={18} /></span>}
                <span className="upload-tile__label">{roomPhoto ? t.uploaded : t.upload}</span>
                <input type="file" accept="image/*" onChange={changePhoto} />
              </label>
              <label className="field-label" htmlFor="room-type">{t.roomLabel}</label>
              <select id="room-type" value={room} onChange={(event) => setRoom(event.target.value as Room)}>
                {(["living", "bedroom", "children"] as const).map((value) => <option key={value} value={value}>{t.rooms[value]}</option>)}
              </select>
              <label className="field-label" htmlFor="room-pattern">{t.patternLabel}</label>
              <select id="room-pattern" value={pattern} onChange={(event) => setPattern(event.target.value as Pattern)}>
                {(["classic", "modern", "soft"] as const).map((value) => <option key={value} value={value}>{t.patterns[value]}</option>)}
              </select>
              <div className="form-field matcher__field">
                <label className="field-label" htmlFor="pattern-details">{t.customPattern}</label>
                <input id="pattern-details" type="text" placeholder={t.patternPlaceholder} value={customPattern} onChange={(event) => setCustomPattern(event.target.value)} />
              </div>
              <fieldset className="size-fieldset">
                <legend>{t.sizeLabel}</legend>
                <div className="form-grid form-grid--two">
                  <div className="form-field"><label htmlFor="rug-length">{t.lengthLabel}, {t.meters}</label><input id="rug-length" type="number" min="0.5" max="20" step="0.1" placeholder="3" value={length} onChange={(event) => setLength(event.target.value)} required={measuring === "self" || Boolean(width)} /></div>
                  <div className="form-field"><label htmlFor="rug-width">{t.widthLabel}, {t.meters}</label><input id="rug-width" type="number" min="0.5" max="20" step="0.1" placeholder="4" value={width} onChange={(event) => setWidth(event.target.value)} required={measuring === "self" || Boolean(length)} /></div>
                </div>
                <p className="size-example">{t.example}</p>
                {area && <p className="area-readout">{t.area}: <strong>{area} {t.squareMeters}</strong></p>}
              </fieldset>
              <fieldset className="measure-fieldset">
                <legend>{t.measuringLabel}</legend>
                <label className="radio-row"><input type="radio" name="measuring" value="self" checked={measuring === "self"} onChange={() => setMeasuring("self")} /><span>{t.selfMeasure}</span></label>
                <label className="radio-row"><input type="radio" name="measuring" value="staff" checked={measuring === "staff"} onChange={() => setMeasuring("staff")} /><span>{t.staffMeasure}</span></label>
              </fieldset>
              <a className="button button--dark matcher__order" href="#order" onClick={() => setSelectedRug(String(matchedRug.id))}>{t.orderButton} <ArrowRight size={15} /></a>
            </div>
            <div className="matcher__result">
              <span className="matcher__result-label"><Sparkles size={14} /> {t.suggestionLabel}</span>
              <div className="matcher__result-image"><img src={matchedRug.image} alt={matchedRug.alt} loading="lazy" /></div>
              <h3>{t.products[matchedRug.id - 1].title}</h3>
              <p>{t.suggestionText}</p>
              <div className="price-note matcher__price-note"><span>i</span><p><strong>{t.products[matchedRug.id - 1].category} · {customPattern || t.patterns[pattern]}</strong><br />{t.priceNote}</p></div>
            </div>
          </div>
        </section>

        <section className="order-section" id="order">
          <div className="order-intro">
            <div className="eyebrow"><span /> {t.servicesEyebrow}</div>
            <h2>{t.orderTitle}</h2>
            <p>{t.orderIntro}</p>
            <div className="order-includes"><span><Check size={15} /> {t.deliveryFree}</span><span><Check size={15} /> {t.freeMeasureTitle}</span></div>
            <div className="order-illustration"><img src={publicAsset("images/rug-classic.jpg")} alt="Gilam o‘lchami va xona namunasi" loading="lazy" /><div><Ruler size={17} /><b>3 × 4 m</b><small>{t.example}</small></div></div>
          </div>
          <div className="order-card">
            {orderStatus === "saved" ? (
              <div className="order-confirmation">
                <span className="confirmation-check"><Check size={22} /></span>
                <h3>{t.savedHeading}</h3>
                <p>{t.saveNotice}</p>
                <button className="button button--dark" type="button" onClick={() => setOrderStatus("idle")}>{t.savedAction}</button>
              </div>
            ) : (
              <form onSubmit={saveOrder}>
                <div className="form-grid form-grid--two">
                  <div className="form-field"><label htmlFor="customer-name">{t.nameLabel}</label><input id="customer-name" name="name" placeholder={t.namePlaceholder} autoComplete="name" required /></div>
                  <div className="form-field"><label htmlFor="customer-phone">{t.phoneLabel}</label><input id="customer-phone" name="phone" type="tel" placeholder={t.phonePlaceholder} autoComplete="tel" required /></div>
                </div>
                <div className="form-field"><label htmlFor="rug-model">{t.modelLabel}</label><select id="rug-model" value={selectedRug} onChange={(event) => setSelectedRug(event.target.value)}>{rugs.map((rug) => <option key={rug.id} value={rug.id}>{t.products[rug.id - 1].title}</option>)}</select></div>
                <div className="delivery-note"><Truck size={17} /><span><strong>{t.deliveryFree}</strong><small>{t.deliveryText}</small></span></div>
                <div className="form-field"><label htmlFor="order-note">{t.extraNote}</label><textarea id="order-note" name="note" placeholder={t.notePlaceholder} rows={2} /></div>
                <button className="button button--dark order-submit" type="submit">{t.submitOrder} <ArrowRight size={16} /></button>
                <p className="order-form-disclaimer">{t.saveNotice}</p>
              </form>
            )}
          </div>
        </section>

        <section className="services section-wrap" id="xizmatlar">
          <div className="services-heading"><div className="eyebrow"><span /> {t.servicesEyebrow}</div><h2>{t.servicesTitle}</h2></div>
          <div className="service-grid">
            <article className="service-card"><span className="service-icon"><Ruler size={20} /></span><h3>{t.freeMeasureTitle}</h3><p>{t.freeMeasureText}</p></article>
            <article className="service-card"><span className="service-icon"><Truck size={20} /></span><h3>{t.freeDeliveryTitle}</h3><p>{t.freeDeliveryText}</p></article>
            <article className="service-card"><span className="service-icon"><Sparkles size={20} /></span><h3>{t.fitTitle}</h3><p>{t.fitText}</p></article>
          </div>
        </section>

        <section className="about section-wrap" id="biz-haqimizda">
          <div className="about__photo"><img src={publicAsset("images/rug-soft.jpg")} alt="Gilam bilan uyg‘unlashgan shinam mehmonxona" loading="lazy" /><span className="about__photo-caption">MARVARID · SAG XL · NAVOIY</span></div>
          <div className="about__copy"><div className="eyebrow"><span /> SAG XL · MARVARID</div><h2>{t.aboutTitle}</h2><p className="about__lead">{t.aboutText}</p><a className="button button--dark" href="#order">{t.aboutCta} <ArrowRight size={15} /></a></div>
        </section>

        <section className="faq section-wrap" id="savollar">
          <div className="faq__intro"><div className="eyebrow"><span /> {t.faqEyebrow}</div><h2>{t.faqTitle}</h2><SocialLink className="text-link">{t.instagramTitle} <ArrowUpRight size={15} /></SocialLink></div>
          <div className="faq__list">{t.faqs.map((item, index) => <details className="faq-item" key={item.question} open={index === 0}><summary><span className="faq-item__number">0{index + 1}</span><span>{item.question}</span><ChevronDown size={17} /></summary><p>{item.answer}</p></details>)}</div>
        </section>

        <section className="instagram-feature">
          <div className="instagram-feature__media"><img src={publicAsset("images/rug-room.jpg")} alt="Gilam bilan bezatilgan yorug‘ xona" loading="lazy" /><div className="instagram-feature__tile"><Instagram size={20} /><b>@sag_xl_marvarid_navoiy</b><span>INSTAGRAM</span></div></div>
          <div className="instagram-feature__copy"><div className="eyebrow eyebrow--light"><span /> MARVARID · SAG XL</div><h2>{t.instagramTitle}</h2><p>{t.instagramText}</p><SocialLink className="button button--light"><Instagram size={16} /> {t.instagramCta} <ArrowUpRight size={15} /></SocialLink></div>
        </section>
      </main>

      {detailRug && (
        <div className="rug-modal-backdrop" role="presentation">
          <button className="rug-modal-dismiss" type="button" aria-label={t.closeDetails} onClick={() => setOpenRugId(null)} />
          <section className="rug-modal" role="dialog" aria-modal="true" aria-labelledby="rug-modal-title">
            <button className="rug-modal__close" type="button" aria-label={t.closeDetails} onClick={() => setOpenRugId(null)}><X size={19} /></button>
            <div className="rug-modal__image">
              <div className="rug-modal__main-image"><img src={detailRug.image} alt={detailRug.alt} /></div>
              <div className="rug-modal__gallery" aria-label={t.galleryLabel}>
                {rugs.map((rug) => (
                  <button
                    className={rug.id === detailRug.id ? "rug-modal__thumbnail rug-modal__thumbnail--active" : "rug-modal__thumbnail"}
                    key={rug.id}
                    type="button"
                    aria-label={t.products[rug.id - 1].title}
                    aria-pressed={rug.id === detailRug.id}
                    onClick={() => setOpenRugId(rug.id)}
                  >
                    <img src={rug.image} alt="" loading="lazy" />
                    <span>{t.products[rug.id - 1].title}</span>
                  </button>
                ))}
              </div>
            </div>
            <div className="rug-modal__content">
              <div className="eyebrow"><span /> {t.detailsTitle}</div>
              <h2 id="rug-modal-title">{t.products[detailRug.id - 1].title}</h2>
              <p className="rug-modal__intro">{t.products[detailRug.id - 1].note}</p>
              <dl className="rug-modal__facts">
                <div><dt>{t.detailLabels.pattern}</dt><dd>{t.details[detailRug.id - 1].pattern}</dd></div>
                <div><dt>{t.detailLabels.density}</dt><dd>{t.details[detailRug.id - 1].density}</dd></div>
                <div><dt>{t.detailLabels.size}</dt><dd>{t.details[detailRug.id - 1].size}</dd></div>
                <div><dt>{t.detailLabels.price}</dt><dd>{t.details[detailRug.id - 1].price}</dd></div>
              </dl>
              <p className="rug-modal__disclaimer">{t.detailsDisclaimer}</p>
              <a className="button button--dark rug-modal__order" href="#order" onClick={() => { setSelectedRug(String(detailRug.id)); setOpenRugId(null); }}>{t.orderButton} <ArrowRight size={15} /></a>
            </div>
          </section>
        </div>
      )}

      <footer className="site-footer">
        <a className="footer-brand" href="#top"><img src={publicAsset("images/marvarid-logo.png")} alt="Marvarid" /><span>SAG XL · NAVOIY</span></a>
        <p>{t.footerLine}</p>
        <div className="footer-bottom"><span>© 2026 Marvarid · SAG XL</span><SocialLink><Instagram size={14} /> @sag_xl_marvarid_navoiy <ArrowUpRight size={13} /></SocialLink><a href="#top">{t.footerTop} <ArrowDown className="footer-arrow-up" size={13} /></a></div>
      </footer>

      <a className="floating-direct" href="#order" aria-label={t.floatingOrder}><MessageCircle size={18} /><span>{t.floatingOrder}</span></a>
    </div>
  );
}
