import React from 'react';
import { useApp } from '../contexts/AppContext';

export function LanguageSwitcher() {
  const { language, setLanguage } = useApp();

  return (
    <div className="inline-flex rounded-full bg-white/80 backdrop-blur-sm p-1 shadow-sm border border-purple-100">
      <button
        onClick={() => setLanguage('ru')}
        className={`px-4 py-2 rounded-full transition-all ${
          language === 'ru'
            ? 'bg-gradient-to-r from-[#6d28d9] to-[#3b82f6] text-white shadow-md'
            : 'text-gray-600 hover:text-gray-900'
        }`}
        aria-label="Русский язык"
      >
        Русский
      </button>
      <button
        onClick={() => setLanguage('kz')}
        className={`px-4 py-2 rounded-full transition-all ${
          language === 'kz'
            ? 'bg-gradient-to-r from-[#6d28d9] to-[#3b82f6] text-white shadow-md'
            : 'text-gray-600 hover:text-gray-900'
        }`}
        aria-label="Қазақ тілі"
      >
        Қазақша
      </button>
    </div>
  );
}
