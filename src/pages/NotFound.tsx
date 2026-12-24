import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';

export default function NotFound() {
  const { t } = useLanguage();

  return (
    <main className="min-h-screen bg-[#08090A] text-[#F2F2F3] font-sans flex flex-col items-center justify-center px-6 text-center">
      <p className="text-8xl md:text-9xl font-medium tracking-tight text-white/20 mb-6">404</p>
      <h1 className="text-3xl md:text-4xl font-medium tracking-tight mb-4">{t('notFoundTitle')}</h1>
      <p className="text-[#8A8F98] max-w-md mb-10">{t('notFoundDesc')}</p>
      <Link to="/" className="h-12 px-8 rounded-full bg-white text-black font-medium hover:bg-white/90 transition-colors flex items-center gap-2">
        <ArrowLeft className="w-4 h-4" /> {t('backHome')}
      </Link>
    </main>
  );
}
