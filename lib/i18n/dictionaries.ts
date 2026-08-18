import type { Lang } from "./types";

/**
 * Central i18n dictionary — single source of truth for ALL UI strings.
 * `en` is the canonical shape; `ru` and `uz` are typed as `Dictionary`,
 * so the typechecker enforces identical key structure across languages.
 */
const en = {
  meta: {
    title: "Books, Business & Beyond: The TOPAR Journey — TEAM University",
    description:
      "An intimate Business Lunch with the people behind the businesses, ideas and stories that inspire the next generation. 25 August, 13:00, Bon! Cafe. Only 20 seats.",
    registerTitle:
      "Reserve Your Seat — Books, Business & Beyond: The TOPAR Journey",
    registerDescription:
      "Reserve one of only 20 seats at the TEAM University Business Lunch with Abbos Xalmuratov, Founder & CEO of TOPAR.UZ. 25 August, 13:00, Bon! Cafe.",
  },
  languages: {
    en: "English",
    ru: "Русский",
    uz: "O‘zbekcha",
  },
  nav: {
    about: "About",
    speakers: "Speakers",
    event: "The Event",
    team: "TEAM University",
    register: "Register",
    cta: "Reserve Your Seat",
    openMenu: "Open menu",
    closeMenu: "Close menu",
  },
  hero: {
    eyebrow: "TEAM University Presents",
    titleTop: "Books, Business & Beyond:",
    titleBottom: "The TOPAR Journey",
    subtitle:
      "An intimate Business Lunch with the people behind the businesses, ideas and stories that inspire the next generation.",
    dateLine: "25 August · 13:00",
    venueLine: "Bon! Cafe",
    dateLabel: "Date",
    timeLabel: "Time",
    venueLabel: "Venue",
    seatBadge: "Only 20 seats",
    cta: "Reserve Your Seat",
    limitedNote: "Limited places available",
  },
  concept: {
    eyebrow: "The Concept",
    heading: "One Lunch. Two Perspectives. A Lot to Talk About.",
    body: "Books shape ideas. Business turns ideas into reality. This Business Lunch brings both worlds together through an honest conversation with people who have built their own paths.",
  },
  speakers: {
    eyebrow: "The Speakers",
    heading: "Two Perspectives, One Table",
    cards: [
      {
        index: "01",
        name: "Abbos Xalmuratov",
        role: "Founder & CEO of TOPAR.UZ",
        positioning: "From books to business.",
        description:
          "A conversation about building TOPAR, taking an idea into the real world, making business decisions and creating a brand around something you believe in.",
        linkLabel: "topar.uz",
        linkHref: "https://topar.uz/",
      },
      {
        index: "02",
        name: "Dr. Zarina Levy-Forsythe",
        role: "IFC Course Leader",
        positioning: "",
        description: "[Speaker bio will be added soon]",
        photoPlaceholder: "[Speaker Photo — To Be Added]",
        linkLabel: "teamuni.uz",
        linkHref: "https://www.teamuni.uz/",
      },
    ],
  },
  topics: {
    eyebrow: "Why This Conversation",
    heading: "Beyond the Business",
    intro: "This conversation is not only about how to build a company.",
    cards: [
      {
        title: "Starting From Zero",
        text: "How ideas become real projects.",
      },
      {
        title: "Books & Ideas",
        text: "How reading influences thinking, decisions and personal growth.",
      },
      {
        title: "Building a Brand",
        text: "What it takes to create something people remember.",
      },
      {
        title: "Lessons From the Journey",
        text: "Mistakes, challenges, unexpected turns and important decisions.",
      },
      {
        title: "The Future",
        text: "What young people should pay attention to as they build their careers and businesses.",
      },
    ],
  },
  audience: {
    eyebrow: "Who Is This For?",
    heading: "Who Should Join?",
    cards: [
      {
        title: "Aspiring Entrepreneurs",
        text: "People interested in starting their own business.",
      },
      {
        title: "Future Leaders",
        text: "Young people who want to develop leadership and decision-making skills.",
      },
      {
        title: "Book Lovers",
        text: "People who believe books can change the way they think.",
      },
      {
        title: "Curious Minds",
        text: "People who enjoy meaningful conversations and new perspectives.",
      },
      {
        title: "School Graduates",
        text: "Young people who are thinking about their next chapter.",
      },
      {
        title: "Ambitious Young People",
        text: "Those who want to surround themselves with people who think bigger.",
      },
    ],
  },
  team: {
    eyebrow: "TEAM University",
    heading: "Learning Beyond the Classroom",
    body: "At TEAM University, we believe that some of the most valuable lessons happen outside the classroom — through conversations, experiences, mentorship and connections with people who are building the real world.",
    linkLabel: "teamuni.uz",
  },
  details: {
    eyebrow: "The Event",
    day: "25",
    month: "August",
    time: "13:00",
    venue: "Bon! Cafe",
    seatsNote: "Only 20 seats available",
    photoPlaceholder: "[Venue photo to be added]",
    photoAlt: "Bon! Cafe",
    cta: "Reserve Your Seat",
  },
  seats: {
    big: {
      line1: "20 Seats",
      line2: "One Conversation",
    },
    tagline:
      "A founder. A university professor. One table. A conversation about books, business and everything beyond.",
  },
  footer: {
    tagline: "Education for those who dare to be first.",
    navHeading: "Explore",
    linksHeading: "Links",
    teamWebsite: "TEAM University Website",
    topar: "TOPAR.UZ",
    copyright: "© 2026 TEAM University. All rights reserved.",
  },
  register: {
    title: "Reserve Your Seat",
    subtitle: "Only 20 places are available for this Business Lunch.",
    fields: {
      firstName: "First Name",
      lastName: "Last Name",
      phone: "Phone Number",
      age: "Age",
      telegram: "Telegram Username",
      telegramOptional: "optional",
      telegramPlaceholder: "@username",
    },
    consent:
      "I agree to the processing of my personal data for event registration purposes.",
    submit: "Reserve My Seat",
    submitting: "Reserving your seat...",
    validation: {
      firstNameRequired: "Please enter your first name.",
      lastNameRequired: "Please enter your last name.",
      phoneRequired: "Please enter your phone number.",
      phoneInvalid: "Please enter a valid phone number.",
      ageRequired: "Please enter your age.",
      ageInvalid: "Please enter a valid age.",
      telegramInvalid: "Please enter a valid Telegram username.",
      consentRequired: "Please confirm your consent to continue.",
    },
    apiError:
      "Something went wrong while reserving your seat. Please try again in a moment.",
    success: {
      title: "You’re In.",
      text: "Your seat for Books, Business & Beyond: The TOPAR Journey has been reserved.",
      details: "25 August · 13:00 · Bon! Cafe",
      seeYou: "See you there.",
      back: "Back to Event",
    },
    full: {
      title: "All Seats Are Taken",
      text: "Thank you for your interest. All 20 seats for this Business Lunch have been reserved.",
      note: "Stay connected with TEAM University for future events and opportunities.",
      back: "Back to Event",
    },
  },
};

export type Dictionary = typeof en;

const ru: Dictionary = {
  meta: {
    title: "Books, Business & Beyond: The TOPAR Journey — TEAM University",
    description:
      "Камерный бизнес-ланч с людьми, которые стоят за бизнесами, идеями и историями, вдохновляющими новое поколение. 25 августа, 13:00, Bon! Cafe. Всего 20 мест.",
    registerTitle:
      "Забронируйте место — Books, Business & Beyond: The TOPAR Journey",
    registerDescription:
      "Забронируйте одно из 20 мест на бизнес-ланче TEAM University с Аббосом Халмуратовым, основателем и CEO TOPAR.UZ. 25 августа, 13:00, Bon! Cafe.",
  },
  languages: {
    en: "English",
    ru: "Русский",
    uz: "O‘zbekcha",
  },
  nav: {
    about: "О событии",
    speakers: "Спикеры",
    event: "Событие",
    team: "TEAM University",
    register: "Регистрация",
    cta: "Забронировать место",
    openMenu: "Открыть меню",
    closeMenu: "Закрыть меню",
  },
  hero: {
    eyebrow: "TEAM University представляет",
    titleTop: "Books, Business & Beyond:",
    titleBottom: "The TOPAR Journey",
    subtitle:
      "Камерный бизнес-ланч с людьми, которые стоят за бизнесами, идеями и историями, вдохновляющими новое поколение.",
    dateLine: "25 августа · 13:00",
    venueLine: "Bon! Cafe",
    dateLabel: "Дата",
    timeLabel: "Время",
    venueLabel: "Место",
    seatBadge: "Всего 20 мест",
    cta: "Забронировать место",
    limitedNote: "Количество мест ограничено",
  },
  concept: {
    eyebrow: "Концепция",
    heading: "Один ланч. Две точки зрения. Есть о чём поговорить.",
    body: "Книги формируют идеи. Бизнес превращает идеи в реальность. Этот бизнес-ланч объединяет оба мира в честном разговоре с людьми, которые построили собственный путь.",
  },
  speakers: {
    eyebrow: "Спикеры",
    heading: "Два взгляда, один стол",
    cards: [
      {
        index: "01",
        name: "Аббос Халмуратов",
        role: "Основатель и CEO TOPAR.UZ",
        positioning: "От книг — к бизнесу.",
        description:
          "Разговор о создании TOPAR, о том, как идея выходит в реальный мир, о бизнес-решениях и о бренде, построенном вокруг того, во что веришь.",
        linkLabel: "topar.uz",
        linkHref: "https://topar.uz/",
      },
      {
        index: "02",
        name: "Dr. Zarina Levy-Forsythe",
        role: "IFC Course Leader",
        positioning: "",
        description: "[Биография спикера будет добавлена в ближайшее время]",
        photoPlaceholder: "[Фото спикера — будет добавлено]",
        linkLabel: "teamuni.uz",
        linkHref: "https://www.teamuni.uz/",
      },
    ],
  },
  topics: {
    eyebrow: "Почему этот разговор",
    heading: "Больше, чем бизнес",
    intro: "Этот разговор — не только о том, как построить компанию.",
    cards: [
      {
        title: "С нуля",
        text: "Как идеи становятся реальными проектами.",
      },
      {
        title: "Книги и идеи",
        text: "Как чтение влияет на мышление, решения и личностный рост.",
      },
      {
        title: "Создание бренда",
        text: "Что нужно, чтобы создать то, что люди запомнят.",
      },
      {
        title: "Уроки пути",
        text: "Ошибки, вызовы, неожиданные повороты и важные решения.",
      },
      {
        title: "Будущее",
        text: "На что молодым людям стоит обратить внимание, строя карьеру и бизнес.",
      },
    ],
  },
  audience: {
    eyebrow: "Для кого это",
    heading: "Кому стоит присоединиться?",
    cards: [
      {
        title: "Начинающие предприниматели",
        text: "Тем, кто думает о запуске собственного дела.",
      },
      {
        title: "Будущие лидеры",
        text: "Молодым людям, которые хотят развивать лидерство и умение принимать решения.",
      },
      {
        title: "Любители книг",
        text: "Тем, кто верит, что книги способны изменить образ мышления.",
      },
      {
        title: "Любознательные",
        text: "Тем, кому близки содержательные разговоры и новые взгляды.",
      },
      {
        title: "Выпускники школ",
        text: "Молодым людям, которые размышляют о следующей главе своей жизни.",
      },
      {
        title: "Амбициозная молодёжь",
        text: "Тем, кто хочет быть среди людей, которые мыслят масштабнее.",
      },
    ],
  },
  team: {
    eyebrow: "TEAM University",
    heading: "Обучение за пределами аудитории",
    body: "В TEAM University мы верим, что самые ценные уроки часто случаются за пределами аудитории — в разговорах, опыте, наставничестве и связях с людьми, которые строят реальный мир.",
    linkLabel: "teamuni.uz",
  },
  details: {
    eyebrow: "Событие",
    day: "25",
    month: "августа",
    time: "13:00",
    venue: "Bon! Cafe",
    seatsNote: "Всего 20 мест",
    photoPlaceholder: "[Фото площадки будет добавлено]",
    photoAlt: "Bon! Cafe",
    cta: "Забронировать место",
  },
  seats: {
    big: {
      line1: "20 мест",
      line2: "Один разговор",
    },
    tagline:
      "Основатель. Университетский профессор. Один стол. Разговор о книгах, бизнесе и обо всём, что за их пределами.",
  },
  footer: {
    tagline: "Образование для тех, кто смеет быть первым.",
    navHeading: "Навигация",
    linksHeading: "Ссылки",
    teamWebsite: "Сайт TEAM University",
    topar: "TOPAR.UZ",
    copyright: "© 2026 TEAM University. Все права защищены.",
  },
  register: {
    title: "Забронируйте место",
    subtitle: "На этот бизнес-ланч доступно всего 20 мест.",
    fields: {
      firstName: "Имя",
      lastName: "Фамилия",
      phone: "Номер телефона",
      age: "Возраст",
      telegram: "Имя пользователя Telegram",
      telegramOptional: "необязательно",
      telegramPlaceholder: "@username",
    },
    consent:
      "Я соглашаюсь на обработку моих персональных данных в целях регистрации на мероприятие.",
    submit: "Забронировать моё место",
    submitting: "Бронируем ваше место...",
    validation: {
      firstNameRequired: "Пожалуйста, укажите ваше имя.",
      lastNameRequired: "Пожалуйста, укажите вашу фамилию.",
      phoneRequired: "Пожалуйста, укажите номер телефона.",
      phoneInvalid: "Пожалуйста, введите корректный номер телефона.",
      ageRequired: "Пожалуйста, укажите ваш возраст.",
      ageInvalid: "Пожалуйста, введите корректный возраст.",
      telegramInvalid:
        "Пожалуйста, введите корректное имя пользователя Telegram.",
      consentRequired: "Пожалуйста, подтвердите согласие, чтобы продолжить.",
    },
    apiError:
      "Не удалось забронировать место. Пожалуйста, повторите попытку чуть позже.",
    success: {
      title: "Вы в списке.",
      text: "Ваше место на Books, Business & Beyond: The TOPAR Journey забронировано.",
      details: "25 августа · 13:00 · Bon! Cafe",
      seeYou: "До встречи.",
      back: "Вернуться к событию",
    },
    full: {
      title: "Все места заняты",
      text: "Благодарим за интерес. Все 20 мест на этот бизнес-ланч уже забронированы.",
      note: "Следите за новостями TEAM University, чтобы не пропустить будущие события и возможности.",
      back: "Вернуться к событию",
    },
  },
};

const uz: Dictionary = {
  meta: {
    title: "Books, Business & Beyond: The TOPAR Journey — TEAM University",
    description:
      "Yangi avlodga ilhom beruvchi bizneslar, g‘oyalar va hikoyalar ortidagi insonlar bilan samimiy biznes-lanch. 25-avgust, 13:00, Bon! Cafe. Atigi 20 ta joy.",
    registerTitle:
      "Joyingizni band qiling — Books, Business & Beyond: The TOPAR Journey",
    registerDescription:
      "TEAM University biznes-lanchida TOPAR.UZ asoschisi va CEOsi Abbos Xalmuratov bilan bo‘ladigan uchrashuvdagi 20 ta joydan birini band qiling. 25-avgust, 13:00, Bon! Cafe.",
  },
  languages: {
    en: "English",
    ru: "Русский",
    uz: "O‘zbekcha",
  },
  nav: {
    about: "Tadbir haqida",
    speakers: "Spikerlar",
    event: "Tadbir",
    team: "TEAM University",
    register: "Ro‘yxatdan o‘tish",
    cta: "Joyingizni band qiling",
    openMenu: "Menyuni ochish",
    closeMenu: "Menyuni yopish",
  },
  hero: {
    eyebrow: "TEAM University taqdim etadi",
    titleTop: "Books, Business & Beyond:",
    titleBottom: "The TOPAR Journey",
    subtitle:
      "Yangi avlodga ilhom beruvchi bizneslar, g‘oyalar va hikoyalar ortidagi insonlar bilan samimiy biznes-lanch.",
    dateLine: "25-avgust · 13:00",
    venueLine: "Bon! Cafe",
    dateLabel: "Sana",
    timeLabel: "Vaqt",
    venueLabel: "Joy",
    seatBadge: "Atigi 20 ta joy",
    cta: "Joyingizni band qiling",
    limitedNote: "Joylar soni cheklangan",
  },
  concept: {
    eyebrow: "Konsepsiya",
    heading: "Bitta lanch. Ikki nuqtai nazar. Gaplashadigan gap ko‘p.",
    body: "Kitoblar g‘oyalarni shakllantiradi. Biznes esa g‘oyalarni haqiqatga aylantiradi. Bu biznes-lanch o‘z yo‘lini yaratgan insonlar bilan samimiy suhbat orqali ikkala olamni birlashtiradi.",
  },
  speakers: {
    eyebrow: "Spikerlar",
    heading: "Ikki qarash, bitta stol",
    cards: [
      {
        index: "01",
        name: "Abbos Xalmuratov",
        role: "TOPAR.UZ asoschisi va CEOsi",
        positioning: "Kitoblardan biznesga.",
        description:
          "TOPARni yaratish, g‘oyani real hayotga olib chiqish, biznes qarorlari va ishonch bildirgan ish atrofida brend qurish haqida suhbat.",
        linkLabel: "topar.uz",
        linkHref: "https://topar.uz/",
      },
      {
        index: "02",
        name: "Dr. Zarina Levy-Forsythe",
        role: "IFC Course Leader",
        positioning: "",
        description: "[Spiker biografiyasi tez orada qo‘shiladi]",
        photoPlaceholder: "[Spiker fotosurati — qo‘shiladi]",
        linkLabel: "teamuni.uz",
        linkHref: "https://www.teamuni.uz/",
      },
    ],
  },
  topics: {
    eyebrow: "Nima uchun aynan bu suhbat",
    heading: "Biznesdan tashqari",
    intro: "Bu suhbat faqat kompaniya qurish haqida emas.",
    cards: [
      {
        title: "Noldan boshlash",
        text: "G‘oyalar qanday qilib real loyihalarga aylanadi.",
      },
      {
        title: "Kitoblar va g‘oyalar",
        text: "O‘qish fikrlash, qarorlar va shaxsiy o‘sishga qanday ta’sir qiladi.",
      },
      {
        title: "Brend yaratish",
        text: "Odamlar eslab qoladigan narsani yaratish uchun nima kerak.",
      },
      {
        title: "Yo‘ldagi saboqlar",
        text: "Xatolar, qiyinchiliklar, kutilmagan burilishlar va muhim qarorlar.",
      },
      {
        title: "Kelajak",
        text: "Yoshlar karyera va biznes qurar ekan, nimaga e’tibor berishi kerak.",
      },
    ],
  },
  audience: {
    eyebrow: "Kimlar uchun",
    heading: "Kimlar qo‘shilishi kerak?",
    cards: [
      {
        title: "Kelajak tadbirkorlari",
        text: "O‘z biznesini boshlashga qiziquvchilar uchun.",
      },
      {
        title: "Kelajak yetakchilari",
        text: "Yetakchilik va qaror qabul qilish ko‘nikmalarini rivojlantirmoqchi bo‘lgan yoshlar uchun.",
      },
      {
        title: "Kitob ixlosmandlari",
        text: "Kitoblar fikrlash tarzini o‘zgartirishi mumkinligiga ishonganlar uchun.",
      },
      {
        title: "Qiziqqon ziyolilar",
        text: "Ma’noli suhbatlar va yangi qarashlarni qadrlovchilar uchun.",
      },
      {
        title: "Maktab bitiruvchilari",
        text: "Hayotining keyingi bobini o‘ylayotgan yoshlar uchun.",
      },
      {
        title: "Intiluvchan yoshlar",
        text: "Kattaroq o‘ylaydigan insonlar bilan birga bo‘lishni xohlaganlar uchun.",
      },
    ],
  },
  team: {
    eyebrow: "TEAM University",
    heading: "Sinfxonadan tashqaridagi ta’lim",
    body: "TEAM Universityda biz eng qimmatli saboqlar ko‘pincha sinfxonadan tashqarida — suhbatlar, tajribalar, murabbiylik va real dunyoni qurayotgan insonlar bilan aloqalar orqali o‘zlashtirilishiga ishonamiz.",
    linkLabel: "teamuni.uz",
  },
  details: {
    eyebrow: "Tadbir",
    day: "25",
    month: "avgust",
    time: "13:00",
    venue: "Bon! Cafe",
    seatsNote: "Atigi 20 ta joy mavjud",
    photoPlaceholder: "[Tadbir joyi fotosurati qo‘shiladi]",
    photoAlt: "Bon! Cafe",
    cta: "Joyingizni band qiling",
  },
  seats: {
    big: {
      line1: "20 ta joy",
      line2: "Bitta suhbat",
    },
    tagline:
      "Bitta asoschi. Bitta universitet professori. Bitta stol. Kitoblar, biznes va undan ham ortiq narsalar haqida suhbat.",
  },
  footer: {
    tagline: "Birinchi bo‘lishga jur’at etganlar uchun ta’lim.",
    navHeading: "Sahifalar",
    linksHeading: "Havolalar",
    teamWebsite: "TEAM University sayti",
    topar: "TOPAR.UZ",
    copyright: "© 2026 TEAM University. Barcha huquqlar himoyalangan.",
  },
  register: {
    title: "Joyingizni band qiling",
    subtitle: "Ushbu biznes-lanch uchun atigi 20 ta joy mavjud.",
    fields: {
      firstName: "Ism",
      lastName: "Familiya",
      phone: "Telefon raqami",
      age: "Yosh",
      telegram: "Telegram foydalanuvchi nomi",
      telegramOptional: "ixtiyoriy",
      telegramPlaceholder: "@username",
    },
    consent:
      "Tadbirga ro‘yxatdan o‘tish maqsadida shaxsiy ma’lumotlarim qayta ishlanishiga roziman.",
    submit: "Joyimni band qilish",
    submitting: "Joyingiz band qilinmoqda...",
    validation: {
      firstNameRequired: "Iltimos, ismingizni kiriting.",
      lastNameRequired: "Iltimos, familiyangizni kiriting.",
      phoneRequired: "Iltimos, telefon raqamingizni kiriting.",
      phoneInvalid: "Iltimos, to‘g‘ri telefon raqami kiriting.",
      ageRequired: "Iltimos, yoshingizni kiriting.",
      ageInvalid: "Iltimos, to‘g‘ri yosh kiriting.",
      telegramInvalid:
        "Iltimos, to‘g‘ri Telegram foydalanuvchi nomini kiriting.",
      consentRequired: "Davom etish uchun roziligingizni tasdiqlang.",
    },
    apiError:
      "Joyni band qilishda xatolik yuz berdi. Iltimos, birozdan so‘ng qayta urinib ko‘ring.",
    success: {
      title: "Siz ro‘yxatdasiz.",
      text: "Books, Business & Beyond: The TOPAR Journey tadbiri uchun joyingiz band qilindi.",
      details: "25-avgust · 13:00 · Bon! Cafe",
      seeYou: "Uchrashuvgacha.",
      back: "Tadbirga qaytish",
    },
    full: {
      title: "Barcha joylar band",
      text: "Qiziqishingiz uchun rahmat. Ushbu biznes-lanch uchun barcha 20 ta joy band qilingan.",
      note: "Kelgusi tadbirlar va imkoniyatlar uchun TEAM University yangiliklarini kuzatib boring.",
      back: "Tadbirga qaytish",
    },
  },
};

export const dictionaries: Record<Lang, Dictionary> = { en, ru, uz };
