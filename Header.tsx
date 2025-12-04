import React from 'react';
import { Volume2, ArrowLeft } from 'lucide-react';
import { useApp } from '../contexts/AppContext';
import { translations } from '../translations';
import { LanguageSwitcher } from './LanguageSwitcher';
import { useNavigate, useLocation } from 'react-router-dom';
import { Button } from './ui/button';

export function Header() {
  const { language } = useApp();
  const t = translations[language];
  const navigate = useNavigate();
  const location = useLocation();
  
  const showBackButton = location.pathname !== '/';

  return (
    <header className="w-full py-6 px-4 md:px-8">
      <div className="max-w-7xl mx-auto">
        {showBackButton && (
          <div className="mb-4">
            <Button
              onClick={() => navigate(-1)}
              variant="ghost"
              className="text-[#6d28d9] hover:bg-purple-50 -ml-2"
            >
              <ArrowLeft className="w-5 h-5 mr-2" />
              {language === 'ru' ? 'Назад' : 'Артқа'}
            </Button>
          </div>
        )}
        <div className="flex items-center justify-between">
          <button 
            onClick={() => navigate('/')}
            className="flex items-center gap-3 hover:opacity-80 transition-opacity"
          >
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#a855f7] to-[#6d28d9] flex items-center justify-center shadow-lg">
              <Volume2 className="w-6 h-6 text-white" />
            </div>
            <div className="text-left">
              <h1 className="text-2xl text-[#6d28d9]">{t.logo}</h1>
              <p className="text-sm text-gray-600">{t.subtitle}</p>
            </div>
          </button>
          
          <LanguageSwitcher />
        </div>
      </div>
    </header>
  );
}