import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { privacy, PRIVACY_CONTACT, PRIVACY_CONTROLLER } from '../data/privacy';

export default function Privacy() {
  const { t, language, setLanguage } = useLanguage();
  const content = privacy[language];

  return (
    <div className="min-h-screen bg-[#08090A] text-[#F2F2F3] font-sans">
      <div className="max-w-3xl mx-auto px-6 py-12">
        <div className="flex items-center justify-between gap-4 mb-16">
          <Link to="/" className="text-sm text-[#8A8F98] hover:text-white transition-colors flex items-center gap-2">
            <ArrowLeft className="w-4 h-4" /> {t('backHome')}
          </Link>
          <button
            onClick={() => setLanguage(language === 'en' ? 'it' : 'en')}
            className="text-sm underline underline-offset-4 hover:text-white/80 transition-colors"
          >
            {language === 'en' ? 'Leggi in italiano' : 'Read in English'}
          </button>
        </div>

        <main>
          <h1 className="text-4xl md:text-5xl font-medium tracking-tight mb-4">{content.title}</h1>
          <p className="text-sm text-[#8A8F98] mb-10">{content.updated}</p>

          <div className="p-6 rounded-2xl bg-[#0F1115] border border-white/8 mb-12 space-y-2">
            <p><span className="text-[#8A8F98]">{content.controllerLabel}:</span> {PRIVACY_CONTROLLER}</p>
            <p>
              <span className="text-[#8A8F98]">{content.contactLabel}:</span>{' '}
              <a href={PRIVACY_CONTACT.url} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">
                {PRIVACY_CONTACT.label}
              </a>
            </p>
          </div>

          {content.sections.map((section) => (
            <section key={section.heading} className="mb-10">
              <h2 className="text-xl font-medium mb-3">{section.heading}</h2>
              {section.paragraphs?.map((text) => (
                <p key={text} className="text-[#A5AAB3] leading-relaxed mb-3">{text}</p>
              ))}
              {section.list && (
                <ul className="list-disc pl-5 space-y-2 text-[#A5AAB3] leading-relaxed">
                  {section.list.map((text) => <li key={text}>{text}</li>)}
                </ul>
              )}
            </section>
          ))}
        </main>
      </div>
    </div>
  );
}
