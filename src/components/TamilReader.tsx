"use client";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
type LocalTranslator = {
  translate: (s: string) => Promise<string>;
  destroy: () => void;
};
type LanguagePair = { sourceLanguage: string; targetLanguage: string };
type TranslatorFactory = {
  availability: (pair: LanguagePair) => Promise<string>;
  create: (pair: LanguagePair) => Promise<LocalTranslator>;
};
const guide: Record<string, string> = {
  "/": "நான் நந்தா பொறியியல் கல்லூரியில் மூன்றாம் ஆண்டு சைபர் பாதுகாப்பு படிக்கிறேன். என் பயணம், குழுவுடன் உருவாக்கிய செயலிகள், சாதனைகளை இங்கே பார்க்கலாம்.",
  "/security":"மாணவரின் போட்டி முடிவு கிடைக்காதபோது, வருகையை எப்படி உறுதி செய்வது? யாருக்கு அறிக்கையைப் பதிவிறக்க அனுமதி உள்ளது? மூன்று எடுத்துக்காட்டுகளில் உள்ளீட்டை மாற்றி முடிவைப் பாருங்கள்.",
  "/releases":"நான் உருவாக்கிய செயலிகளின் பதிப்புகள் இங்கே உள்ளன. ஒவ்வொரு செயலிக்கும் GitHub விவரங்களையும் திட்டத்தின் பின்னணியையும் பார்க்கலாம்.",
  "/blog/contest-attendance":"இணைப்பு துண்டிக்கப்பட்டால் மாணவர் போட்டியில் கலந்துகொள்ளவில்லை என்று பொருளல்ல. முடிவு கிடைக்கும்வரை பதிவை நிலுவையில் வைத்திருக்கிறோம்.",
  "/blog/tamil-ledger":"மொத்தக் கூலியிலிருந்து முன்பணம், செலவு, கொடுத்த தொகை ஆகியவற்றைக் கழித்து மீதியைத் தமிழில் கேட்கலாம்.",
  "/desk":
    "மேசையில் உள்ள பொருட்களைத் தொட்டு என் திட்டங்கள், சாதனைகள், சான்றுகள் மற்றும் சுயவிவரத்தைப் பாருங்கள்.",
  "/projects":
    "என் 22 திட்டங்களையும் துறை அல்லது கருவி மூலம் தேடலாம். விருப்பமானவற்றைச் சேமித்து ஒப்பிடலாம்.",
  "/journey":
    "தருமபுரியில் தொடங்கிய என் பயணம், ஈரோட்டில் பொறியியல் படிப்பு, இணையப் பாதுகாப்புப் பயிற்சி, மாணவர் தலைமை ஆகியவற்றை இங்கு பகிர்கிறேன்.",
  "/credentials":
    "Innovation Day 2026-ல் கல்விக்கான AI பிரிவில் முதல் பரிசு பெற்றோம். பயிற்சி, விருது, தலைமைப் பொறுப்பு ஆகியவற்றின் விவரங்களை ஒவ்வொரு அட்டையிலும் காணலாம்.",
  "/labs":
    "மாணவர் வருகை, குறிப்புகளின் தனியுரிமை, வாரக் கூலி ஆகியவற்றில் நீங்கள் எடுக்கும் முடிவுகளை என் முடிவுகளுடன் ஒப்பிடலாம்.",
  "/systems":
    "ஒரு செயலைத் தேர்ந்தெடுத்து தரவு எவ்வாறு சரிபார்க்கப்படுகிறது என்பதைப் படிப்படியாகப் பார்க்கலாம்.",
  "/studio":
    "என் தொழில்நுட்பத் திறன்கள், கருவிகள், நிரலாக்கத் தளங்கள் மற்றும் செயலிகளின் காட்சித் தொகுப்பு.",
  "/profile":
    "2028-ல் பட்டப்படிப்பை முடிக்க உள்ளேன். மூவர் கொண்ட போட்டிக் கண்காணிப்புக் குழுவை வழிநடத்தினேன். பணிவாய்ப்பு பற்றிப் பேச இந்தியா, அமீரகம், அமெரிக்க நேரங்களை ஒப்பிடலாம்.",
  "/contact":
    "பெயர், மின்னஞ்சல் முகவரி, தலைப்பு, செய்தி ஆகியவற்றை உள்ளிடவும். தனிப்பட்ட தகவல்களைத் தவிர்க்கவும். நேரடியாகவும் மின்னஞ்சல் அனுப்பலாம்.",
  "/blog":
    "இணையப் பாதுகாப்பு, அணுகல் அனுமதி மற்றும் பொறுப்பான தொழில்நுட்பப் பயன்பாடு பற்றிய என் குறிப்புகள்.",
  "/blog/demystifying-jwt-security":
    "இணையச் செயலிகளில் பயனரின் அணுகல் அடையாளத்தைப் பாதுகாப்பது பற்றிய கட்டுரை.",
  "/blog/ai-in-penetration-testing":
    "அனுமதி பெற்ற பாதுகாப்புச் சோதனைகளில் செயற்கை நுண்ணறிவை பொறுப்புடன் பயன்படுத்துவது பற்றிய கட்டுரை.",
  "/projects/contest-tracker":
    "தேர்வில் பங்கேற்றதற்கான ஆதாரம் கிடைக்காதபோது முடிவை நிலுவையில் வைத்து மீண்டும் சரிபார்க்கிறோம்.",
  "/projects/mestri-ledger":
    "வருகை, முன்பணம், செலவுகள், ஏற்கெனவே கொடுத்த பணம் ஆகியவற்றைக் கணக்கிட்டு மீதிக் கூலியைத் தமிழில் கேட்கலாம்.",
  "/projects/cybertrack-nexus":
    "ஆசிரியருக்கு ஒதுக்கப்பட்ட மாணவர்களின் அறிக்கைகளை மட்டுமே எடுக்க முடியும். தனிப்பட்ட குறிப்புகள் அதில் இடம்பெறாது.",
  "/projects/career-advisory":
    "மாணவர்கள் தங்கள் திறன்களை மதிப்பிட்டு, படிப்பு, வேலை மற்றும் உதவித்தொகை வாய்ப்புகளைத் தேடலாம்.",
};
export default function TamilReader() {
  const path = usePathname();
  const box = useRef<HTMLDialogElement>(null);
  const [status, show] = useState(""),
    [text, write] = useState<string[]>([]);
  const current = useRef<LocalTranslator | null>(null),
    generation = useRef(0);
  function stop() {
    generation.current++;
    current.current?.destroy();
    current.current = null;
  }
  useEffect(() => () => stop(), [path]);
  async function read() {
    stop();
    const id = generation.current;
    write([]);
    box.current?.showModal();
    show("இந்தப் பக்கத்தின் தமிழ் சுருக்கம்");
    const factory = (window as Window & { Translator?: TranslatorFactory })
      .Translator;
    if (!factory) return;
    const pair = { sourceLanguage: "en", targetLanguage: "ta" };
    try {
      if (
        (await factory.availability(pair)) !== "available" ||
        generation.current !== id
      )
        return;
      const engine = await factory.create(pair);
      if (generation.current !== id) {
        engine.destroy();
        return;
      }
      current.current = engine;
      show("இந்தச் சாதனத்தில் மொழிபெயர்க்கப்படுகிறது…");
      const lines = Array.from(
        document.querySelectorAll<HTMLElement>(
          "main h1,main h2,main h3,main p,main li,main blockquote,main figcaption",
        ),
      )
        .filter(
          (el) =>
            el.getClientRects().length &&
            !el.closest("dialog,[aria-hidden=true],form"),
        )
        .map((el) => el.innerText.trim())
        .filter(Boolean);
      for (const line of lines) {
        if (generation.current !== id) return;
        const next =
          /[a-z]{2}/i.test(line) && !/[\u0b80-\u0bff]/.test(line)
            ? await engine.translate(line)
            : line;
        if (generation.current === id) write((old) => old.concat(next));
      }
      if (generation.current === id)
        show("இந்தச் சாதனத்தில் தானாக மொழிபெயர்க்கப்பட்ட உரை");
    } catch {
      if (generation.current === id)
        show("முழு மொழிபெயர்ப்பு கிடைக்கவில்லை. தமிழ் சுருக்கம் கீழே உள்ளது.");
    } finally {
      if (generation.current === id) stop();
    }
  }
  return (
    <>
      <button className="langPick" onClick={read} lang="ta">
        தமிழில் படிக்க
      </button>
      <dialog
        className="taReader"
        ref={box}
        onClose={stop}
        lang="ta"
        aria-label="தமிழில் படிக்க"
      >
        <button className="langPick" onClick={() => box.current?.close()}>
          மூடு ×
        </button>
        <h2 aria-live="polite">{status}</h2>
        <p>{guide[path]}</p>
        <nav>
          {[
            ["/", "முகப்பு"],
            ["/desk", "என் மேசை"],
            ["/projects#library", "திட்டங்கள்"],
            ["/#ride", "பயணம்"],
            ["/credentials", "சான்றுகள்"],
            ["/profile", "சுயவிவரம்"],
            ["/contact", "தொடர்பு"],
          ].map(([url, label]) => (
            <a
              key={label}
              href={url}
              onClick={() => {
                box.current?.close();
                try {
                  localStorage.setItem("story-language", "ta");
                } catch {}
              }}
            >
              {label} ↗
            </a>
          ))}
        </nav>
        {text.map((line, i) => (
          <p key={i}>{line}</p>
        ))}
      </dialog>
    </>
  );
}
