import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { BookOpen, ArrowRight } from 'lucide-react';
import { useApp } from '../contexts/AppContext';
import { translations } from '../translations';
import { Header } from '../components/Header';
import { Button } from '../components/ui/button';

export function BookSelection() {
  const { language, setSelectedGrade, setSelectedSubject, thinkingStyle } = useApp();
  const t = translations[language];
  const navigate = useNavigate();
  
  const [grade, setGrade] = useState<number | null>(null);
  const [subject, setSubject] = useState<string | null>(null);

  const grades = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];
  
  const subjects = [
    { value: 'mathematics', label: t.mathematics },
    { value: 'russian', label: t.russian },
    { value: 'kazakh', label: t.kazakh },
    { value: 'naturalScience', label: t.naturalScience },
    { value: 'reading', label: t.reading },
    { value: 'english', label: t.english },
    { value: 'history', label: t.history },
    { value: 'geography', label: t.geography },
  ];

  const handleGenerate = () => {
    if (grade && subject) {
      setSelectedGrade(grade);
      setSelectedSubject(subject);
      navigate('/generated-book');
    }
  };

  return (
    <div className="min-h-screen">
      <Header />
      
      <main className="max-w-4xl mx-auto px-4 md:px-8 py-8">
        <div className="text-center mb-12">
          <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#a855f7] to-[#6d28d9] flex items-center justify-center mx-auto mb-6 shadow-xl">
            <BookOpen className="w-10 h-10 text-white" />
          </div>
          <h2 className="text-3xl md:text-4xl text-gray-900 mb-4">
            {t.bookSelectionTitle}
          </h2>
          <p className="text-gray-600 text-lg">
            {t.bookSelectionSubtitle}
          </p>
        </div>

        <div className="bg-white rounded-[20px] shadow-xl p-6 md:p-10">
          {thinkingStyle && (
            <div className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-xl p-4 mb-8 border border-purple-200">
              <p className="text-sm text-gray-700">
                {language === 'ru' 
                  ? `✨ Книга будет адаптирована под ваш ${
                      thinkingStyle === 'visual' ? 'визуальный' :
                      thinkingStyle === 'auditory' ? 'аудиальный' :
                      thinkingStyle === 'kinesthetic' ? 'кинестетический' :
                      'текстовый'
                    } стиль обучения`
                  : `✨ Кітап сіздің ${
                      thinkingStyle === 'visual' ? 'визуалды' :
                      thinkingStyle === 'auditory' ? 'аудиалды' :
                      thinkingStyle === 'kinesthetic' ? 'кинестетикалық' :
                      'мәтіндік'
                    } оқыту стиліңізге бейімделеді`
                }
              </p>
            </div>
          )}

          <div className="mb-8">
            <label className="block text-gray-800 mb-3">
              {t.selectGrade}
            </label>
            <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-11 gap-2">
              {grades.map(g => (
                <button
                  key={g}
                  onClick={() => setGrade(g)}
                  className={`p-3 rounded-xl transition-all ${
                    grade === g
                      ? 'bg-gradient-to-r from-[#6d28d9] to-[#3b82f6] text-white shadow-lg scale-105'
                      : 'bg-gray-100 hover:bg-gray-200 text-gray-800'
                  }`}
                >
                  {g}
                </button>
              ))}
            </div>
          </div>

          <div className="mb-8">
            <label className="block text-gray-800 mb-3">
              {t.selectSubject}
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {subjects.map(s => (
                <button
                  key={s.value}
                  onClick={() => setSubject(s.value)}
                  className={`p-4 rounded-xl text-left transition-all ${
                    subject === s.value
                      ? 'bg-gradient-to-r from-[#6d28d9] to-[#3b82f6] text-white shadow-lg'
                      : 'bg-gray-100 hover:bg-gray-200 text-gray-800'
                  }`}
                >
                  {s.label}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <Button
              onClick={handleGenerate}
              disabled={!grade || !subject}
              className="flex-1 bg-gradient-to-r from-[#6d28d9] to-[#3b82f6] text-white disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-lg"
            >
              {t.generateBook}
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
            
            <Button
              onClick={() => navigate('/')}
              variant="outline"
              className="border-[#6d28d9] text-[#6d28d9] hover:bg-purple-50"
            >
              {t.backToMenu}
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
}