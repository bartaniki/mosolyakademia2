import React, { useState, FormEvent, Key } from "react";
import { createRoot } from "react-dom/client";

// --- TRANSLATION ---
const translations = {
  hu: {
    nav_home: "Főoldal",
    nav_content: "Tartalmak",
    nav_membership: "Tagság",
    nav_contact: "Kapcsolat",
    home_motto1: "A mosoly ereje - mert egy apró gesztus is változást hozhat.",
    home_motto2: "A boldogság nem luxus - csak választás.",
    home_intro_p1: "Sokan azt hiszik, a boldogság szerencse kérdése, vagy valami, ami másoknak jár. Pedig ez nem így van.",
    home_intro_p2: "A boldogság nem ritka kincs, amit csak a kiváltságosok találnak meg. A boldogság döntés kérdése.",
    home_for_you_title: "Ez az oldal neked szól, ha szeretnél:",
    home_for_you_li1: "Tudatosan örömöt találni a mindennapokban, és megtanulni, hogyan teremts tudatosan jó pillanatokat.",
    home_for_you_li2: "Megérteni, mi tart vissza attól, hogy jól érezd magad valójában és ne csak felszínesen.",
    home_for_you_li3: "Szeretnéd csökkenteni a stresszt – egy apró mosoly a napod jobbá tételéhez vezethet.",
    home_for_you_li4: "Kipróbálni egyszerű, gyakorlatias eszközöket, amik segítenek abban, hogy jól érezd magad.",
    home_for_you_li5: "Tudatosabban szeretnéd élni az életed, figyelni a pillanatokra, amik valóban örömöt adnak.",
    home_for_you_li6: "Szeretnél inspiráló, egyszerű gyakorlatokat, amikkel gyorsan feldobhatod a napod és másokét is.",
    home_section1_title: "1. A mosoly ereje - egy apró gesztus, ami nagy változást hozhat.",
    home_section1_p1: "Észreveszed a pillanatokat, amikor a mosoly, a nevetés, a vidámság ott van előtted? Jobban érzed magad vidám emberek között? A mosolynak nagy ereje van, egy eszköz, amellyel Te alakíthatod a saját boldogságod és a környezetedét is.",
    home_section2_title: "2. Az érzés ereje",
    home_section2_p1: "Az érzéseid nem ellenségek, hanem iránytűk. A tartalmak segítenek abban, hogyan hallgathatsz rájuk, és hogyan alakíthatod őket a saját előnyödre.",
    home_section3_title: "3. Kis lépések, nagy változás - a tudatos pillanat ereje.",
    home_section3_p1: "Könnyű azt hinni, hogy csak a nagy dolgok hozhatnak boldogságot, pedig gyakran a mindennapi apró örömök adják az igazi értéket az életünknek. Ha engeded magadnak, hogy megállj egy pillanatra és hálát adj olyan egyszerű dolgokért, mint egy finom kávé illata vagy a napfény az ablakon, egy jó dal, máris közelebb kerülsz a valódi belső derűhöz. Amikor erre fordítod tudatosan a figyelmed, észre sem veszed, de önkéntelenül boldogság jelenik meg. Ahogy ezt többször megteszed, tudatosabbá válsz az érzelmeidre, és egyre többször választod a boldog pillanatokat. És ezek az apró, mindennapi döntések, szokások és gondolatok segítenek abban, hogy a boldogság ne csak pillanatnyi élmény legyen, hanem életstílus.",
    home_section4_title: "4. Inspiráció és eszközök",
    home_section4_p1: "Tippek, gyakorlatok, ötletek, amik motiválnak, hogy minden nap a jobb érzéseket válaszd a negatív gondolatok helyett. A pozitív gondolatoknak hatalmas ereje van. Merj boldog lenni, válaszd a pozitív gondolatokat, érzéseket.",
    home_conclusion_title: "Itt megtanulhatod, hogyan válik a tudatosság a boldogság kulcsává.",
    home_conclusion_p1: "Ne várj a tökéletes pillanatra, az most van. Figyelj tudatosan az érzéseidre, így felismerheted mi vált ki örömöt, stresszt vagy feszültséget. Hogyan kezeld a negatív érzéseket, amiket nem elnyomni, hanem érteni és irányítani kell. A pozitív élmények erősítése, hogyan legyél napról napra boldogabb. Ez a weboldal segít, hogy a boldogság ne legyen luxus, hanem a Te tudatos választásod eredménye. Érezd, ami jó - engedd el, ami nem.",
    home_conclusion_p2: "Egyszóval: ez az oldal Neked szól, mert a boldogság benned kezdődik, ha engeded és tudatosan választhatod minden nap. Mosolyogj, érezd jól magad, és tapasztald meg a pozitív változást.",
    content_title: "Videós tartalmak",
    content_free: "Szabadon elérhető",
    content_private: "Privát tartalmak (tagsággal)",
    video_1_title: "Reggeli meditáció",
    video_2_title: "Stresszoldó légzőgyakorlat",
    video_3_title: "Elengedés vizualizáció (Privát)",
    video_4_title: "Önbizalom növelő megerősítések (Privát)",
    membership_title: "Csatlakozz a közösséghez",
    membership_benefits_title: "Tagsági előnyök",
    membership_benefit_1: "Hozzáférés az összes privát videóhoz",
    membership_benefit_2: "Zárt közösségi csoport",
    membership_benefit_3: "Havi online találkozó",
    membership_info_title: "Hogyan csatlakozz?",
    membership_info_p1: "Jelezd nekem e-mail üzenetben tagsági szándékodat! A tagság díját banki átutalással tudod rendezni az alábbi adatok segítségével.",
    contact_title: "Kapcsolat",
    contact_info_title: "Lépj velem kapcsolatba",
    contact_info_p1: "Kérdéseddel, észrevételeddel keress bizalommal az alábbi e-mail címen:",
    contact_info_email: "mosolyakademia@gmail.com",
    payment_name: "Számlatulajdonos: Minta Kft.",
    payment_account: "Számlaszám: 12345678-12345678-12345678",
    footer_copyright: "© 2024 Önerő. Minden jog fenntartva.",
  },
  en: {
    nav_home: "Home",
    nav_content: "Content",
    nav_membership: "Membership",
    nav_contact: "Contact",
    home_motto1: "The power of a smile - because a small gesture can bring about change.",
    home_motto2: "Happiness is not a luxury - it's a choice.",
    home_intro_p1: "Many people think happiness is a matter of luck, or something that happens to others. But that's not the case.",
    home_intro_p2: "Happiness is not a rare treasure that only the privileged find. Happiness is a decision.",
    home_for_you_title: "This page is for you if you want to:",
    home_for_you_li1: "Consciously find joy in everyday life and learn how to create good moments intentionally.",
    home_for_you_li2: "Understand what's holding you back from feeling genuinely good, not just superficially.",
    home_for_you_li3: "Reduce stress – a small smile can lead to a better day.",
    home_for_you_li4: "Try simple, practical tools that help you feel good.",
    home_for_you_li5: "Live your life more consciously, paying attention to the moments that truly bring joy.",
    home_for_you_li6: "Get inspiring, simple exercises to quickly brighten your day and the day of others.",
    home_section1_title: "1. The power of a smile - a small gesture that can bring great change.",
    home_section1_p1: "Do you notice the moments when a smile, laughter, and cheerfulness are right in front of you? Do you feel better among cheerful people? A smile has great power; it's a tool with which you can shape your own happiness and that of your environment.",
    home_section2_title: "2. The power of feeling",
    home_section2_p1: "Your feelings are not enemies; they are compasses. The content here helps you listen to them and turn them to your advantage.",
    home_section3_title: "3. Small steps, big changes - the power of the conscious moment.",
    home_section3_p1: "It's easy to think that only big things can bring happiness, but often it's the small, everyday joys that give real value to our lives. If you allow yourself to pause for a moment and be grateful for simple things like the smell of a delicious coffee or the sunlight through the window, a good song, you are already closer to true inner serenity. When you consciously focus on this, you don't even notice, but happiness appears spontaneously. As you do this more often, you become more aware of your emotions and increasingly choose happy moments. And these small, everyday decisions, habits, and thoughts help make happiness not just a fleeting experience, but a lifestyle.",
    home_section4_title: "4. Inspiration and tools",
    home_section4_p1: "Tips, exercises, and ideas that motivate you to choose better feelings over negative thoughts every day. Positive thoughts have immense power. Dare to be happy, choose positive thoughts and feelings.",
    home_conclusion_title: "Here you can learn how consciousness becomes the key to happiness.",
    home_conclusion_p1: "Don't wait for the perfect moment; it is now. Pay conscious attention to your feelings to recognize what triggers joy, stress, or tension. Learn how to manage negative feelings, which should not be suppressed but understood and guided. Strengthen positive experiences and become happier day by day. This website helps ensure that happiness is not a luxury, but the result of your conscious choice. Feel what is good - let go of what is not.",
    home_conclusion_p2: "In short: this page is for you because happiness begins within you, if you allow it and consciously choose it every day. Smile, feel good, and experience the positive change.",
    content_title: "Video Content",
    content_free: "Freely available",
    content_private: "Private Content (with membership)",
    video_1_title: "Morning Meditation",
    video_2_title: "Stress-relief Breathing Exercise",
    video_3_title: "Letting Go Visualization (Private)",
    video_4_title: "Self-confidence Affirmations (Private)",
    membership_title: "Join the Community",
    membership_benefits_title: "Membership Benefits",
    membership_benefit_1: "Access to all private videos",
    membership_benefit_2: "Closed community group",
    membership_benefit_3: "Monthly online meeting",
    membership_info_title: "How to Join?",
    membership_info_p1: "Please indicate your intention to become a member in an email! You can settle the membership fee via bank transfer using the following details.",
    contact_title: "Contact",
    contact_info_title: "Get in Touch",
    contact_info_p1: "For your questions and comments, feel free to contact me at the following email address:",
    contact_info_email: "mosolyakademia@gmail.com",
    payment_name: "Account Holder: Sample Ltd.",
    payment_account: "Account Number: 12345678-12345678-12345678",
    footer_copyright: "© 2024 Self-Power. All rights reserved.",
  },
};

type Language = "hu" | "en";
type Page = "home" | "content" | "membership" | "contact";

const useTranslation = (language: Language) => {
  return (key: keyof typeof translations.hu) => translations[language][key];
};

// --- COMPONENTS ---

const Header = ({
  language,
  setLanguage,
  page,
  setPage,
}: {
  language: Language;
  setLanguage: (lang: Language) => void;
  page: Page;
  setPage: (page: Page) => void;
}) => {
  const t = useTranslation(language);
  const navItems: { key: Page; label: string }[] = [
    { key: "home", label: t("nav_home") },
    { key: "content", label: t("nav_content") },
    { key: "membership", label: t("nav_membership") },
    { key: "contact", label: t("nav_contact") },
  ];

  return (
    <header>
      <div className="language-switcher">
        <button
          onClick={() => setLanguage("hu")}
          className={language === "hu" ? "active" : ""}
        >
          HU
        </button>
        <button
          onClick={() => setLanguage("en")}
          className={language === "en" ? "active" : ""}
        >
          EN
        </button>
      </div>
      <nav>
        {navItems.map((item) => (
          <a
            key={item.key}
            href="#"
            className={page === item.key ? "active" : ""}
            onClick={(e) => {
              e.preventDefault();
              setPage(item.key);
            }}
          >
            {item.label}
          </a>
        ))}
      </nav>
    </header>
  );
};

const HomePage = ({ t }: { t: (key: any) => string }) => (
    <div className="home-content-wrapper">
        <p className="motto">{t("home_motto1")}</p>
        <h1 className="motto">{t("home_motto2")}</h1>
        
        <p>{t("home_intro_p1")}</p>
        <p>{t("home_intro_p2")}</p>

        <h3>{t("home_for_you_title")}</h3>
        <ul>
            <li>{t("home_for_you_li1")}</li>
            <li>{t("home_for_you_li2")}</li>
            <li>{t("home_for_you_li3")}</li>
            <li>{t("home_for_you_li4")}</li>
            <li>{t("home_for_you_li5")}</li>
            <li>{t("home_for_you_li6")}</li>
        </ul>

        <h2>{t("home_section1_title")}</h2>
        <p>{t("home_section1_p1")}</p>
        
        <h2>{t("home_section2_title")}</h2>
        <p>{t("home_section2_p1")}</p>
        
        <h2>{t("home_section3_title")}</h2>
        <p>{t("home_section3_p1")}</p>
        
        <h2>{t("home_section4_title")}</h2>
        <p>{t("home_section4_p1")}</p>
        
        <h2>{t("home_conclusion_title")}</h2>
        <p>{t("home_conclusion_p1")}</p>
        <p>{t("home_conclusion_p2")}</p>
    </div>
);


const ContentPage = ({ t }: { t: (key: any) => string }) => (
    <>
        <h1 className="page-title content-page-title">{t("content_title")}</h1>
        <div className="page-content">
            <h2>{t("content_free")}</h2>
            <div className="video-grid">
                <div className="video-card">
                    <div className="video-container">
                        <iframe src="https://www.youtube.com/embed/inpok4MKVLM" title="YouTube video player" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen></iframe>
                    </div>
                    <div className="info"><h3>{t("video_1_title")}</h3></div>
                </div>
                <div className="video-card">
                    <div className="video-container">
                         <iframe src="https://www.youtube.com/embed/bF_f_inSsA8" title="YouTube video player" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen></iframe>
                    </div>
                    <div className="info"><h3>{t("video_2_title")}</h3></div>
                </div>
            </div>
            <h2 style={{marginTop: '2rem'}}>{t("content_private")}</h2>
            <div className="video-grid">
                 <div className="video-card">
                    <div className="video-container">
                        <iframe src="https://www.youtube.com/embed/v3K3zV5bYxI" title="YouTube video player" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen></iframe>
                    </div>
                    <div className="info"><h3>{t("video_3_title")}</h3></div>
                    <div className="lock-overlay">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C9.243 2 7 4.243 7 7v3H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8a2 2 0 0 0-2-2h-1V7c0-2.757-2.243-5-5-5zm0 2c1.654 0 3 1.346 3 3v3H9V7c0-1.654 1.346-3 3-3z"></path></svg>
                        <span>{t("nav_membership")}</span>
                    </div>
                </div>
                 <div className="video-card">
                    <div className="video-container">
                        <iframe src="https://www.youtube.com/embed/2-WgG85a2_c" title="YouTube video player" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen></iframe>
                    </div>
                    <div className="info"><h3>{t("video_4_title")}</h3></div>
                    <div className="lock-overlay">
                         <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C9.243 2 7 4.243 7 7v3H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8a2 2 0 0 0-2-2h-1V7c0-2.757-2.243-5-5-5zm0 2c1.654 0 3 1.346 3 3v3H9V7c0-1.654 1.346-3 3-3z"></path></svg>
                         <span>{t("nav_membership")}</span>
                    </div>
                </div>
            </div>
        </div>
    </>
);

const MembershipPage = ({ t }: { t: (key: any) => string }) => {
    return (
        <>
            <h1 className="page-title membership-page-title">{t("membership_title")}</h1>
            <div className="page-content">
                <div className="info-block">
                    <h3>{t("membership_benefits_title")}</h3>
                    <ul>
                        <li>{t("membership_benefit_1")}</li>
                        <li>{t("membership_benefit_2")}</li>
                        <li>{t("membership_benefit_3")}</li>
                    </ul>
                </div>
                 <div className="info-block" style={{marginTop: '2rem'}}>
                    <h3>{t("membership_info_title")}</h3>
                    <p>{t("membership_info_p1")}</p>
                    <a href={`mailto:${t("contact_info_email")}`} className="email-link" style={{marginBottom: '1rem'}}>
                        {t("contact_info_email")}
                    </a>
                    <div className="payment-details">
                        <strong>{t("payment_name")}</strong><br/>
                        <strong>{t("payment_account")}</strong>
                    </div>
                </div>
            </div>
        </>
    );
};

const ContactPage = ({ t }: { t: (key: any) => string }) => {
    return (
        <>
            <h1 className="page-title contact-page-title">{t("contact_title")}</h1>
            <div className="page-content">
                 <div className="info-block">
                    <h3>{t("contact_info_title")}</h3>
                    <p>{t("contact_info_p1")}</p>
                     <a href={`mailto:${t("contact_info_email")}`} className="email-link">
                        {t("contact_info_email")}
                    </a>
                </div>
            </div>
        </>
    );
};


const Footer = ({ t }: { t: (key: any) => string }) => (
  <footer>
    <div className="social-icons">
      <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M12 2C6.477 2 2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.879V14.89h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v7.028C18.343 21.128 22 16.991 22 12c0-5.523-4.477-10-10-10z"></path></svg>
      </a>
      <a href="https://tiktok.com" target="_blank" rel="noopener noreferrer" aria-label="TikTok">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-2.43.03-4.83-.95-6.43-2.8-1.59-1.87-2.32-4.35-2.1-6.87.21-2.52 1.86-4.83 4.08-5.96 2.21-1.12 4.79-1.01 6.85.28v4.02c-1.1-.35-2.28-.56-3.39-.74-1.11-.18-2.22-.04-3.33.2-1.1.24-2.1.65-2.89 1.35-.95.9-1.56 2.14-1.56 3.41 0 2.2 1.72 4.08 3.84 4.11 2.2.02 4.15-1.72 4.15-3.85-.03-2.91.02-5.81.01-8.72z"></path></svg>
      </a>
      <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
       <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M12 2c2.717 0 3.056.01 4.122.06 1.065.05 1.79.217 2.428.465.66.254 1.216.598 1.772 1.153a4.908 4.908 0 0 1 1.153 1.772c.247.637.415 1.363.465 2.428.047 1.066.06 1.405.06 4.122s-.013 3.056-.06 4.122c-.05 1.065-.218 1.79-.465 2.428a4.883 4.883 0 0 1-1.153 1.772 4.915 4.915 0 0 1-1.772 1.153c-.637.247-1.363.415-2.428.465-1.066.047-1.405.06-4.122.06s-3.056-.013-4.122-.06c-1.065-.05-1.79-.218-2.428-.465a4.89 4.89 0 0 1-1.772-1.153 4.904 4.904 0 0 1-1.153-1.772c-.248-.637-.415-1.363-.465-2.428C2.013 15.056 2 14.717 2 12s.013-3.056.06-4.122c.05-1.065.217-1.79.465-2.428a4.88 4.88 0 0 1 1.153-1.772A4.902 4.902 0 0 1 5.45 2.525c.638-.248 1.362-.415 2.428-.465C8.944 2.013 9.283 2 12 2zm0 1.8c-2.649 0-2.984.01-4.04.057-1.07.05-1.63.21-2.02.36-.45.17-.79.39-1.13.73-.34.34-.56.68-.73 1.13-.15.39-.31.95-.36 2.02C3.81 8.016 3.8 8.351 3.8 12s.01 3.984.057 5.04c.05 1.07.21 1.63.36 2.02.17.45.39.79.73 1.13.34.34.68.56 1.13.73.39.15.95.31 2.02.36 1.057.047 1.39.057 4.04.057s3.984-.01 5.04-.057c1.07-.05 1.63-.21 2.02-.36.45-.17.79-.39 1.13-.73.34.34-.56.68.73-1.13.15-.39.31-.95.36-2.02.047-1.056.057-1.39.057-4.04s-.01-3.984-.057-5.04c-.05-1.07-.21-1.63-.36-2.02-.17-.45-.39-.79-.73-1.13-.34-.34-.68-.56-1.13-.73-.39-.15-.95-.31-2.02-.36C15.984 3.81 15.649 3.8 12 3.8zM12 8.25a3.75 3.75 0 1 0 0 7.5 3.75 3.75 0 0 0 0-7.5zM12 14a2 2 0 1 1 0-4 2 2 0 0 1 0 4zm6.406-7.125a.938.938 0 0 0 0 1.875.938.938 0 0 0 0-1.875z"></path></svg>
      </a>
    </div>
    <p>{t("footer_copyright")}</p>
  </footer>
);

const App = () => {
  const [language, setLanguage] = useState<Language>("hu");
  const [page, setPage] = useState<Page>("home");
  const t = useTranslation(language);

  const renderPage = () => {
    switch (page) {
      case "content":
        return <ContentPage t={t} />;
      case "membership":
        return <MembershipPage t={t} />;
      case "contact":
        return <ContactPage t={t} />;
      case "home":
      default:
        return <HomePage t={t} />;
    }
  };

  return (
    <>
      <div className="app-container">
        <Header
          language={language}
          setLanguage={setLanguage}
          page={page}
          setPage={setPage}
        />
        <main>{renderPage()}</main>
      </div>
      <Footer t={t} />
    </>
  );
};

const container = document.getElementById("root");
const root = createRoot(container!);
root.render(<App />);