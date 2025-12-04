import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Brain, BookOpen, BookMarked, Video, Sparkles } from 'lucide-react';
import { useApp } from '../contexts/AppContext';
import { translations } from '../translations';
import { Header } from '../components/Header';
import { ActionCard } from '../components/ActionCard';

export function HomeLearning() {
  const { language } = useApp();
  const t = translations[language];
  const navigate = useNavigate();

  const actions = [
    { 
      icon: Brain, 
      color: 'bg-[#a855f7]', 
      title: t.takeThinkingTest,
      path: '/thinking-test'
    },
    { 
      icon: BookOpen, 
      color: 'bg-[#3b82f6]', 
      title: t.selectTextbook,
      path: '/book-selection'
    },
    { 
      icon: BookMarked, 
      color: 'bg-[#22c55e]', 
      title: t.myGeneratedBook,
      path: '/generated-book'
    },
    { 
      icon: Video, 
      color: 'bg-[#f97316]', 
      title: t.videoLessons,
      path: '#videos'
    },
    { 
      icon: Sparkles, 
      color: 'bg-[#ec4899]', 
      title: t.aiBook,
      path: '/ai-book-generator'
    },
  ];

  const videos = [
    { 
      id: 1, 
      title: language === 'ru' ? 'Математика: Сложение и вычитание для начальных классов' : 'Математика: Бастауыш сыныптарға қосу және азайту',
      subject: t.mathematics,
      youtubeId: 'UtJEXMvrfRs'
    },
    { 
      id: 2, 
      title: language === 'ru' ? 'Русский язык: Алфавит для детей' : 'Орыс тілі: Балаларға арналған әліпби',
      subject: t.russian,
      youtubeId: 'k4_XRojg3GE'
    },
    { 
      id: 3, 
      title: language === 'ru' ? 'Естествознание: Времена года' : 'Жаратылыстану: Жыл мезгілдері',
      subject: t.naturalScience,
      youtubeId: 'V1508wboZXk'
    },
    { 
      id: 4, 
      title: language === 'ru' ? 'Қазақ тілі: Әліпби үйренеміз' : 'Қазақ тілі: Әліпби үйренеміз',
      subject: t.kazakh,
      youtubeId: '2otMsGIIfLk'
    },
  ];

  const handleNavigate = (path: string) => {
    if (path.startsWith('#')) {
      const element = document.querySelector(path);
      element?.scrollIntoView({ behavior: 'smooth' });
    } else {
      navigate(path);
    }
  };

  return (
    <div className="min-h-screen">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 md:px-8 py-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl text-gray-900 mb-4">
            {t.homeLearningTitle}
          </h2>
          <p className="text-gray-600 text-lg">
            {t.homeLearningSubtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {actions.map((action, index) => (
            <ActionCard
              key={index}
              icon={action.icon}
              iconColor={action.color}
              title={action.title}
              onClick={() => handleNavigate(action.path)}
            />
          ))}
        </div>

        <section id="videos" className="mb-16 scroll-mt-20">
          <h3 className="text-2xl md:text-3xl text-gray-900 mb-6">
            {t.videoSectionTitle}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {videos.map(video => (
              <div
                key={video.id}
                className="bg-white rounded-[20px] shadow-md hover:shadow-xl transition-all overflow-hidden"
              >
                <div className="aspect-video">
                  <iframe
                    src={`https://www.youtube.com/embed/${video.youtubeId}`}
                    title={video.title}
                    className="w-full h-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
                <div className="p-4">
                  <p className="text-xs text-[#6d28d9] mb-1">{video.subject}</p>
                  <p className="text-gray-800">{video.title}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
