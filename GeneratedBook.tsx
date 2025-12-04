import React from 'react';
import { useNavigate } from 'react-router-dom';
import { BookOpen, Volume2, Hand, FileText, ArrowLeft } from 'lucide-react';
import { useApp } from '../contexts/AppContext';
import { translations } from '../translations';
import { Header } from '../components/Header';
import { Button } from '../components/ui/button';

export function GeneratedBook() {
  const { language, thinkingStyle, selectedGrade, selectedSubject } = useApp();
  const t = translations[language];
  const navigate = useNavigate();

  // If no book selected, redirect to selection
  React.useEffect(() => {
    if (!selectedGrade || !selectedSubject) {
      navigate('/book-selection');
    }
  }, [selectedGrade, selectedSubject, navigate]);

  const getSubjectName = () => {
    const subjects: Record<string, string> = {
      mathematics: t.mathematics,
      russian: t.russian,
      kazakh: t.kazakh,
      naturalScience: t.naturalScience,
      reading: t.reading,
      english: t.english,
      history: t.history,
      geography: t.geography,
    };
    return subjects[selectedSubject || ''] || t.mathematics;
  };

  const getStyleName = () => {
    if (!thinkingStyle) return t.visualLearning;
    const styles = {
      visual: t.visualLearning,
      auditory: t.auditoryLearning,
      kinesthetic: t.kinestheticLearning,
      reading: t.readingLearning,
    };
    return styles[thinkingStyle];
  };

  const getStyleIcon = () => {
    const icons = {
      visual: <BookOpen className="w-5 h-5" />,
      auditory: <Volume2 className="w-5 h-5" />,
      kinesthetic: <Hand className="w-5 h-5" />,
      reading: <FileText className="w-5 h-5" />,
    };
    return icons[thinkingStyle || 'visual'];
  };

  // Sample content based on thinking style
  const renderContent = () => {
    const style = thinkingStyle || 'visual';

    if (style === 'visual') {
      return (
        <div className="space-y-10">
          <div className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-xl p-8 border-2 border-purple-200">
            <h3 className="text-2xl text-[#6d28d9] mb-6 flex items-center gap-3">
              <span className="text-3xl">📊</span>
              {t.chapter} 1: {language === 'ru' ? 'Числа от 1 до 10. Знакомство с числами' : '1-ден 10-ға дейінгі сандар. Сандармен танысу'}
            </h3>
            
            <div className="mb-6">
              <h4 className="text-xl text-gray-900 mb-4">
                {language === 'ru' ? '👁️ Учимся считать с помощью картинок' : '👁️ Суреттер арқылы санауды үйренеміз'}
              </h4>
              <p className="text-gray-700 mb-4 leading-relaxed">
                {language === 'ru' 
                  ? 'Числа — это то, что помогает нам считать всё вокруг: яблоки, игрушки, друзей! Давай познакомимся с числами от 1 до 10. Каждое число можно увидеть и представить в виде картинки.'
                  : 'Сандар — бұл біздің айналамыздағы барлығын санауға көмектесетін нәрсе: алмалар, ойыншықтар, достар! 1-ден 10-ға дейінгі сандармен танысайық. Әр санды көріп, сурет түрінде елестетуге болады.'}
              </p>
            </div>

            <div className="grid grid-cols-5 gap-4 mb-6">
              {[
                { num: 1, emoji: '🍎', label: language === 'ru' ? 'яблоко' : 'алма' },
                { num: 2, emoji: '🍎🍎', label: language === 'ru' ? 'яблока' : 'алма' },
                { num: 3, emoji: '🍎🍎🍎', label: language === 'ru' ? 'яблока' : 'алма' },
                { num: 4, emoji: '🍎🍎🍎🍎', label: language === 'ru' ? 'яблока' : 'алма' },
                { num: 5, emoji: '🍎🍎🍎🍎🍎', label: language === 'ru' ? 'яблок' : 'алма' },
              ].map(item => (
                <div key={item.num} className="bg-white rounded-xl p-4 text-center shadow-lg hover:shadow-xl transition-shadow">
                  <div className="text-5xl mb-2 text-[#6d28d9]">{item.num}</div>
                  <div className="text-2xl mb-2">{item.emoji}</div>
                  <p className="text-sm text-gray-600">{item.num} {item.label}</p>
                </div>
              ))}
            </div>

            <div className="bg-white rounded-xl p-6 mb-6">
              <h5 className="text-lg text-gray-900 mb-4">
                {language === 'ru' ? '🎨 Цветная числовая линия' : '🎨 Түрлі-түсті сандық желі'}
              </h5>
              <div className="flex gap-2 mb-4">
                {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(num => (
                  <div 
                    key={num} 
                    className="flex-1 aspect-square rounded-lg flex items-center justify-center text-white shadow-md"
                    style={{ 
                      backgroundColor: `hsl(${(num - 1) * 36}, 70%, 60%)` 
                    }}
                  >
                    <span className="text-2xl">{num}</span>
                  </div>
                ))}
              </div>
              <p className="text-sm text-gray-600">
                {language === 'ru' 
                  ? '💡 Каждое число имеет свой цвет. Это поможет тебе их запомнить!'
                  : '💡 Әр санның өз түсі бар. Бұл оларды есте сақтауға көмектеседі!'}
              </p>
            </div>
          </div>

          <div className="bg-white rounded-xl p-8 shadow-lg">
            <h4 className="text-xl text-gray-900 mb-6 flex items-center gap-2">
              <span className="text-2xl">📝</span>
              {t.exercise} 1: {language === 'ru' ? 'Посчитай и раскрась' : 'Сана және бояу'}
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-xl p-6 border-2 border-green-300">
                <div className="text-5xl mb-4 text-center">🍎🍎🍎</div>
                <p className="text-center text-gray-800 mb-3">{language === 'ru' ? 'Сколько яблок?' : 'Қанша алма?'}</p>
                <div className="bg-white rounded-lg p-3 text-center">
                  <span className="text-3xl text-[#22c55e]">3</span>
                </div>
              </div>
              <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-xl p-6 border-2 border-orange-300">
                <div className="text-5xl mb-4 text-center">⭐⭐⭐⭐⭐</div>
                <p className="text-center text-gray-800 mb-3">{language === 'ru' ? 'Сколько звёзд?' : 'Қанша жұлдыз?'}</p>
                <div className="bg-white rounded-lg p-3 text-center">
                  <span className="text-3xl text-[#f97316]">5</span>
                </div>
              </div>
              <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-6 border-2 border-blue-300">
                <div className="text-5xl mb-4 text-center">🎈🎈🎈🎈🎈🎈🎈</div>
                <p className="text-center text-gray-800 mb-3">{language === 'ru' ? 'Сколько шариков?' : 'Қанша шар?'}</p>
                <div className="bg-white rounded-lg p-3 text-center">
                  <span className="text-3xl text-[#3b82f6]">7</span>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-yellow-50 to-orange-50 rounded-xl p-8 border-2 border-yellow-300">
            <h4 className="text-xl text-gray-900 mb-6 flex items-center gap-2">
              <span className="text-2xl">🎯</span>
              {t.exercise} 2: {language === 'ru' ? 'Найди пару' : 'Жұпты тап'}
            </h4>
            <p className="text-gray-700 mb-6">
              {language === 'ru'
                ? 'Соедини число с правильным количеством предметов. Посмотри внимательно на картинки!'
                : 'Санды дұрыс заттар санымен байланыстыр. Суреттерді мұқият қара!'}
            </p>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
              <div className="bg-white rounded-lg p-4 text-center border-2 border-purple-300">
                <div className="text-4xl text-[#6d28d9] mb-2">2</div>
                <div className="text-3xl">🐱🐱</div>
              </div>
              <div className="bg-white rounded-lg p-4 text-center border-2 border-blue-300">
                <div className="text-4xl text-[#3b82f6] mb-2">4</div>
                <div className="text-3xl">🌸🌸🌸🌸</div>
              </div>
              <div className="bg-white rounded-lg p-4 text-center border-2 border-green-300">
                <div className="text-4xl text-[#22c55e] mb-2">6</div>
                <div className="text-3xl">🍓🍓🍓🍓🍓🍓</div>
              </div>
              <div className="bg-white rounded-lg p-4 text-center border-2 border-orange-300">
                <div className="text-4xl text-[#f97316] mb-2">8</div>
                <div className="text-3xl text-sm">🦋🦋🦋🦋🦋🦋🦋🦋</div>
              </div>
              <div className="bg-white rounded-lg p-4 text-center border-2 border-pink-300">
                <div className="text-4xl text-[#ec4899] mb-2">10</div>
                <div className="text-3xl text-sm">🌟🌟🌟🌟🌟🌟🌟🌟🌟🌟</div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-8 shadow-lg">
            <h4 className="text-xl text-gray-900 mb-6">
              {language === 'ru' ? '🎓 Что мы узнали:' : '🎓 Біз не үйрендік:'}
            </h4>
            <ul className="space-y-3 text-gray-700">
              <li className="flex items-start gap-3">
                <span className="bg-purple-100 text-[#6d28d9] rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0 mt-0.5">✓</span>
                <span>{language === 'ru' ? 'Числа от 1 до 10 помогают нам считать предметы' : '1-ден 10-ға дейінгі сандар заттарды санауға көмектеседі'}</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="bg-purple-100 text-[#6d28d9] rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0 mt-0.5">✓</span>
                <span>{language === 'ru' ? 'Каждое число можно показать с помощью картинок и предметов' : 'Әр санды суреттер мен заттар арқылы көрсетуге болады'}</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="bg-purple-100 text-[#6d28d9] rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0 mt-0.5">✓</span>
                <span>{language === 'ru' ? 'Чем больше число, тем больше предметов оно обозначает' : 'Сан неғұрлым үлкен болса, соғұрлым көп затты білдіреді'}</span>
              </li>
            </ul>
          </div>
        </div>
      );
    }

    if (style === 'auditory') {
      return (
        <div className="space-y-10">
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-8 border-2 border-blue-200">
            <h3 className="text-2xl text-[#3b82f6] mb-6 flex items-center gap-3">
              <Volume2 className="w-8 h-8" />
              {t.chapter} 1: {language === 'ru' ? 'Числа от 1 до 10. Учимся через звуки и ритмы' : '1-ден 10-ға дейінгі сандар. Дыбыстар мен ритмдер арқылы үйренеміз'}
            </h3>
            
            <div className="mb-6">
              <p className="text-gray-700 mb-4 leading-relaxed text-lg">
                {language === 'ru' 
                  ? '👂 Привет! Сегодня мы будем учиться считать с помощью звуков, песенок и ритмов. Это очень весело! Когда ты читаешь число, произноси его вслух — так ты лучше запомнишь.'
                  : '👂 Сәлем! Бүгін біз дыбыстар, әндер және ритмдер арқылы санауды үйренеміз. Бұл өте қызықты! Санды оқығанда, оны дауыстап айт — сонда жақсырақ есте қаласың.'}
              </p>
            </div>

            <div className="bg-white rounded-xl p-6 mb-6 shadow-lg">
              <div className="flex items-center gap-3 mb-4">
                <Button className="bg-[#3b82f6] hover:bg-[#2563eb]">
                  <Volume2 className="w-4 h-4 mr-2" />
                  {t.listenToAudio}
                </Button>
                <span className="text-gray-600">🎵 {language === 'ru' ? 'Песенка про числа' : 'Сандар туралы ән'}</span>
              </div>
              <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-6 border-l-4 border-[#3b82f6]">
                <p className="text-gray-900 leading-relaxed text-lg whitespace-pre-line">
                  {language === 'ru' 
                    ? `🎤 ОДИН, ДВА, ТРИ, ЧЕТЫРЕ, ПЯТЬ —
Вышел зайчик погулять!
ШЕСТЬ, СЕМЬ, ВОСЕМЬ, ДЕВЯТЬ, ДЕСЯТЬ —
Можно всех пересчитать!

Повтори эту песенку 3 раза!
Хлопай в ладоши на каждое число! 👏`
                    : `🎤 БІР, ЕКІ, ҮШ, ТӨРТ, БЕС —
Саналар жақсы, біл әркез!
АЛТЫ, ЖЕТІ, СЕГІЗ, ТОҒЫЗ, ОН —
Сана бірге, бол дайын!

Бұл әнді 3 рет қайтала!
Әр санда қол соқ! 👏`}
                </p>
              </div>
            </div>

            <div className="bg-yellow-50 rounded-xl p-6 border-2 border-yellow-300 mb-6">
              <h5 className="text-lg text-gray-900 mb-4 flex items-center gap-2">
                <span className="text-2xl">🔊</span>
                {language === 'ru' ? 'Учимся произносить числа правильно' : 'Сандарды дұрыс айтуды үйренеміз'}
              </h5>
              <div className="space-y-3">
                {[
                  { num: 1, ru: 'О-ДИН (один хлопок)', kz: 'БІР (бір қол соғу)' },
                  { num: 2, ru: 'ДВА (два хлопка)', kz: 'ЕКІ (екі қол соғу)' },
                  { num: 3, ru: 'ТРИ (три хлопка)', kz: 'ҮШ (үш қол соғу)' },
                  { num: 4, ru: 'ЧЕ-ТЫ-РЕ (четыре хлопка)', kz: 'ТӨРТ (төрт қол соғу)' },
                  { num: 5, ru: 'ПЯТЬ (пять хлопков)', kz: 'БЕС (бес қол соғу)' },
                ].map(item => (
                  <div key={item.num} className="bg-white rounded-lg p-4 flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-[#3b82f6] text-white flex items-center justify-center text-xl flex-shrink-0">
                      {item.num}
                    </div>
                    <p className="text-gray-800">{language === 'ru' ? item.ru : item.kz}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-8 shadow-lg">
            <h4 className="text-xl text-gray-900 mb-6 flex items-center gap-2">
              <span className="text-2xl">🎵</span>
              {t.exercise} 1: {language === 'ru' ? 'Ритмическое упражнение' : 'Ритмдік жаттығу'}
            </h4>
            <div className="bg-gradient-to-r from-orange-50 to-red-50 rounded-xl p-6 mb-6 border-2 border-orange-300">
              <p className="text-gray-800 mb-4 leading-relaxed">
                {language === 'ru'
                  ? '👏 Давай посчитаем с помощью хлопков! Произноси число вслух и хлопай столько раз, сколько показывает число.'
                  : '👏 Қол шапалақтау арқылы санайық! Санды дауыстап айт және сан көрсеткендей қол соқ.'}
              </p>
              <div className="space-y-3">
                <div className="bg-white rounded-lg p-4">
                  <p className="text-gray-900">1️⃣ {language === 'ru' ? 'ОДИН' : 'БІР'} → 👏</p>
                </div>
                <div className="bg-white rounded-lg p-4">
                  <p className="text-gray-900">2️⃣ {language === 'ru' ? 'ДВА' : 'ЕКІ'} → 👏👏</p>
                </div>
                <div className="bg-white rounded-lg p-4">
                  <p className="text-gray-900">3️⃣ {language === 'ru' ? 'ТРИ' : 'ҮШ'} → 👏👏👏</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-8 border-2 border-purple-200">
            <h4 className="text-xl text-gray-900 mb-6 flex items-center gap-2">
              <span className="text-2xl">📢</span>
              {t.exercise} 2: {language === 'ru' ? 'Расскажи историю с числами' : 'Сандармен әңгіме айт'}
            </h4>
            <div className="bg-white rounded-xl p-6 mb-4">
              <p className="text-gray-800 mb-4 leading-relaxed">
                {language === 'ru'
                  ? '📖 Прочитай эту историю вслух. Когда видишь число, произноси его громко и чётко!'
                  : '📖 Бұл әңгімені дауыстап оқы. Санды көргенде, оны дауыстап және нақты айт!'}
              </p>
              <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg p-5 border-l-4 border-[#3b82f6]">
                <p className="text-gray-900 leading-relaxed text-lg">
                  {language === 'ru'
                    ? 'У Маши было ТРИ яблока. 🍎🍎🍎 Мама дала ей ещё ДВА яблока. 🍎🍎 Теперь у Маши ПЯТЬ яблок! 🍎🍎🍎🍎🍎 Маша очень рада!'
                    : 'Машаның ҮШ алмасы болды. 🍎��🍎 Анасы оған тағы ЕКІ алма берді. 🍎🍎 Енді Машаның БЕС алмасы бар! 🍎🍎🍎🍎🍎 Маша қуанышты!'}
                </p>
              </div>
            </div>
            <div className="bg-yellow-50 rounded-lg p-4 border-l-4 border-yellow-400">
              <p className="text-gray-700">
                💡 {language === 'ru' 
                  ? 'Совет: После прочтения перескажи историю своими словами!'
                  : 'Кеңес: Оқып болғаннан кейін әңгімені өз сөзіңмен айтып бер!'}
              </p>
            </div>
          </div>

          <div className="bg-white rounded-xl p-8 shadow-lg">
            <h4 className="text-xl text-gray-900 mb-6">
              {language === 'ru' ? '🎓 Что мы узнали:' : '🎓 Біз не үйрендік:'}
            </h4>
            <ul className="space-y-3 text-gray-700 text-lg">
              <li className="flex items-start gap-3">
                <span className="bg-blue-100 text-[#3b82f6] rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0 mt-1">✓</span>
                <span>{language === 'ru' ? 'Числа можно произносить вслух и запоминать через песенки' : 'Сандарды дауыстап айтып, әндер арқылы есте сақтауға болады'}</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="bg-blue-100 text-[#3b82f6] rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0 mt-1">✓</span>
                <span>{language === 'ru' ? 'Ритм и хлопки помогают понять, сколько это — «три» или «пять»' : 'Ритм және қол шапалақтау «үш» немесе «бес» екенін түсінуге көмектеседі'}</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="bg-blue-100 text-[#3b82f6] rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0 mt-1">✓</span>
                <span>{language === 'ru' ? 'Рассказывая истории с числами, мы лучше их запоминаем' : 'Сандармен әңгімелер айту арқылы оларды жақсырақ есте сақтаймыз'}</span>
              </li>
            </ul>
          </div>
        </div>
      );
    }

    if (style === 'kinesthetic') {
      return (
        <div className="space-y-10">
          <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-8 border-2 border-green-200">
            <h3 className="text-2xl text-[#22c55e] mb-6 flex items-center gap-3">
              <Hand className="w-8 h-8" />
              {t.chapter} 1: {language === 'ru' ? 'Числа от 1 до 10. Учимся через движение и действие' : '1-ден 10-ға дейінгі сандар. Қозғалыс пен әрекет арқылы үйренеміз'}
            </h3>
            
            <div className="mb-6">
              <p className="text-gray-700 mb-4 leading-relaxed text-lg">
                {language === 'ru' 
                  ? '✋ Привет! Самый лучший способ научиться считать — это делать это руками и всем телом! Приготовься двигаться, трогать предметы и выполнять упражнения. Так ты точно всё запомнишь!'
                  : '✋ Сәлем! Санауды үйренудің ең жақсы жолы — оны қолдармен және бүкіл денемен жасау! Қозғалуға, заттарды ұстауға және жаттығулар орындауға дайын бол. Сонда барлығын есте сақтайсың!'}
              </p>
            </div>

            <div className="bg-white rounded-xl p-6 mb-6 shadow-lg border-l-4 border-[#22c55e]">
              <h4 className="text-xl text-gray-900 mb-4 flex items-center gap-2">
                <span className="text-2xl">✋</span>
                {t.tryThis}: {language === 'ru' ? 'Упражнение с пальцами' : 'Саусақтармен жаттығу'}
              </h4>
              <div className="space-y-4">
                <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg p-5">
                  <p className="text-gray-900 mb-3 leading-relaxed">
                    {language === 'ru'
                      ? '👆 Давай посчитаем на пальцах! Это самый простой способ понять числа.'
                      : '👆 Саусақтарда санайық! Бұл сандарды түсінудің ең оңай жолы.'}
                  </p>
                  <ol className="space-y-3 text-gray-800">
                    <li className="flex items-start gap-3">
                      <span className="bg-[#22c55e] text-white rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0 mt-0.5">1</span>
                      <span>{language === 'ru' ? 'Подними ОДИН палец на правой руке → Скажи «ОДИН»' : 'Оң қолыңда БІР саусақты көтер → «БІР» де'}</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="bg-[#22c55e] text-white rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0 mt-0.5">2</span>
                      <span>{language === 'ru' ? 'Подними ДВА пальца → Скажи «ДВА»' : 'ЕКІ саусақты көтер → «ЕКІ» де'}</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="bg-[#22c55e] text-white rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0 mt-0.5">3</span>
                      <span>{language === 'ru' ? 'Подними ТРИ пальца → Скажи «ТРИ»' : 'ҮШ саусақты көтер → «ҮШ» де'}</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="bg-[#22c55e] text-white rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0 mt-0.5">4</span>
                      <span>{language === 'ru' ? 'Подними ЧЕТЫРЕ пальца → Скажи «ЧЕТЫРЕ»' : 'ТӨРТ саусақты көтер → «ТӨРТ» де'}</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="bg-[#22c55e] text-white rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0 mt-0.5">5</span>
                      <span>{language === 'ru' ? 'Раскрой всю ладонь → Скажи «ПЯТЬ»' : 'Барлық алақанды аш → «БЕС» де'}</span>
                    </li>
                  </ol>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-8 shadow-lg">
            <h4 className="text-xl text-gray-900 mb-6 flex items-center gap-2">
              <span className="text-2xl">🎯</span>
              {t.exercise} 1: {language === 'ru' ? 'Собери и посчитай' : 'Жина және сана'}
            </h4>
            <div className="bg-gradient-to-r from-yellow-50 to-orange-50 rounded-xl p-6 mb-4 border-2 border-yellow-300">
              <p className="text-gray-800 mb-4 leading-relaxed text-lg">
                {language === 'ru'
                  ? '📦 Найди дома разные предметы и посчитай их! Возьми предметы в руки — так ты лучше запомнишь.'
                  : '📦 Үйден әртүрлі заттарды тап және оларды сана! Заттарды қолыңа ал — сонда жақсырақ есте сақтайсың.'}
              </p>
              <div className="space-y-4">
                <div className="bg-white rounded-lg p-5 border-l-4 border-[#22c55e]">
                  <h5 className="text-lg text-[#22c55e] mb-3">
                    {language === 'ru' ? 'Задание 1: Три карандаша' : 'Тапсырма 1: Үш қарындаш'}
                  </h5>
                  <ol className="space-y-2 text-gray-700">
                    <li>✏️ {language === 'ru' ? 'Найди 3 карандаша' : '3 қарындаш тап'}</li>
                    <li>✋ {language === 'ru' ? 'Положи их в ряд на стол' : 'Оларды үстелге қатарға қой'}</li>
                    <li>👆 {language === 'ru' ? 'Коснись каждого пальцем и считай: ОДИН, ДВА, ТРИ' : 'Әрқайсысына саусағыңмен тие отырып сана: БІР, ЕКІ, ҮШ'}</li>
                    <li>🎉 {language === 'ru' ? 'Всего: ТРИ карандаша!' : 'Барлығы: ҮШ қарындаш!'}</li>
                  </ol>
                </div>

                <div className="bg-white rounded-lg p-5 border-l-4 border-[#3b82f6]">
                  <h5 className="text-lg text-[#3b82f6] mb-3">
                    {language === 'ru' ? 'Задание 2: Пять игрушек' : 'Тапсырма 2: Бес ойыншық'}
                  </h5>
                  <ol className="space-y-2 text-gray-700">
                    <li>🧸 {language === 'ru' ? 'Собери 5 игрушек' : '5 ойыншық жина'}</li>
                    <li>🔢 {language === 'ru' ? 'Переставляй их из одной кучки в другую' : 'Оларды бір үйіндіден екінші үйіндіге ауыстыр'}</li>
                    <li>📢 {language === 'ru' ? 'Каждый раз говори число вслух' : 'Әр жолы санды дауыстап айт'}</li>
                    <li>✅ {language === 'ru' ? 'Сделай это 3 раза подряд!' : 'Мұны қатар 3 рет жаса!'}</li>
                  </ol>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-orange-50 to-red-50 rounded-xl p-8 border-2 border-orange-300">
            <h4 className="text-xl text-gray-900 mb-6 flex items-center gap-2">
              <span className="text-2xl">🏃</span>
              {t.exercise} 2: {language === 'ru' ? 'Физкульт-минутка с числами' : 'Сандармен дене шынықтыру'}
            </h4>
            <p className="text-gray-700 mb-6 leading-relaxed">
              {language === 'ru'
                ? '💪 Давай подвигаемся! Выполняй упражнения и считай в��лух. Движение помогает запомнить числа!'
                : '💪 Қозғалайық! Жаттығуларды орында және дауыстап сана. Қозғалыс сандарды есте сақтауға көмектеседі!'}
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-white rounded-xl p-5">
                <div className="text-5xl mb-3">🦘</div>
                <h5 className="text-lg text-gray-900 mb-2">
                  {language === 'ru' ? 'Подпрыгни 4 раза' : '4 рет секір'}
                </h5>
                <p className="text-gray-700">
                  {language === 'ru' ? 'Считай: РАЗ, ДВА, ТРИ, ЧЕТЫРЕ!' : 'Сана: БІР, ЕКІ, ҮШ, ТӨРТ!'}
                </p>
              </div>
              
              <div className="bg-white rounded-xl p-5">
                <div className="text-5xl mb-3">👏</div>
                <h5 className="text-lg text-gray-900 mb-2">
                  {language === 'ru' ? 'Хлопни 7 раз' : '7 рет қол соқ'}
                </h5>
                <p className="text-gray-700">
                  {language === 'ru' ? 'Громко считай каждй хлопок!' : 'Әр қол шапалақты дауыстап сан��!'}
                </p>
              </div>

              <div className="bg-white rounded-xl p-5">
                <div className="text-5xl mb-3">🙌</div>
                <h5 className="text-lg text-gray-900 mb-2">
                  {language === 'ru' ? 'Подними руки 6 раз' : '6 рет қол көтер'}
                </h5>
                <p className="text-gray-700">
                  {language === 'ru' ? 'Поднимай и опускай, считая вслух' : 'Көтеріп, түсіре отырып, дауыстап сана'}
                </p>
              </div>

              <div className="bg-white rounded-xl p-5">
                <div className="text-5xl mb-3">👣</div>
                <h5 className="text-lg text-gray-900 mb-2">
                  {language === 'ru' ? 'Сделай 10 шагов' : '10 қадам бас'}
                </h5>
                <p className="text-gray-700">
                  {language === 'ru' ? 'Шагай и считай до десяти!' : 'Жүріп, онға дейін сана!'}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-8 border-2 border-purple-200">
            <h4 className="text-xl text-gray-900 mb-6 flex items-center gap-2">
              <span className="text-2xl">🎨</span>
              {t.exercise} 3: {language === 'ru' ? 'Построй числовую башню' : 'Сандық мұнара құр'}
            </h4>
            <div className="bg-white rounded-xl p-6">
              <p className="text-gray-800 mb-4 leading-relaxed">
                {language === 'ru'
                  ? '🧱 Возьми кубики, конструктор или книги. Построй башни разной высоты!'
                  : '🧱 Кубиктерді, конструкторды немесе кітаптарды ал. Әртүрлі биіктіктегі мұнаралар құр!'}
              </p>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-start gap-3">
                  <span className="text-2xl">1️⃣</span>
                  <span>{language === 'ru' ? 'Башня из 1 кубика — самая маленькая' : '1 кубиктен мұнара — ең кішкентай'}</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-2xl">3️⃣</span>
                  <span>{language === 'ru' ? 'Башня из 3 кубиков — средняя' : '3 кубиктен мұнара — орташа'}</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-2xl">5️⃣</span>
                  <span>{language === 'ru' ? 'Башня из 5 кубиков — высокая!' : '5 кубиктен мұнара — биік!'}</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="bg-white rounded-xl p-8 shadow-lg">
            <h4 className="text-xl text-gray-900 mb-6">
              {language === 'ru' ? '🎓 Что мы узнали:' : '🎓 Біз не үйрендік:'}
            </h4>
            <ul className="space-y-3 text-gray-700 text-lg">
              <li className="flex items-start gap-3">
                <span className="bg-green-100 text-[#22c55e] rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0 mt-1">✓</span>
                <span>{language === 'ru' ? 'Числа можно показать на пальцах и с помощью предметов' : 'Сандарды саусақтарда және заттар арқылы көрсетуге болады'}</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="bg-green-100 text-[#22c55e] rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0 mt-1">✓</span>
                <span>{language === 'ru' ? 'Когда мы двигаемся и считаем, мы лучше запоминаем' : 'Қозғалып, санағанда жақсырақ есте сақтаймыз'}</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="bg-green-100 text-[#22c55e] rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0 mt-1">✓</span>
                <span>{language === 'ru' ? 'Прикасаясь к предметам и считая их, мы учимся быстрее' : 'Заттарға тие отырып, оларды санай отырып, тезірек үйренеміз'}</span>
              </li>
            </ul>
          </div>
        </div>
      );
    }

    // Reading style (default)
    return (
      <div className="space-y-10">
        <div className="bg-gradient-to-r from-slate-50 to-gray-50 rounded-xl p-8 border-2 border-gray-300">
          <h3 className="text-2xl text-gray-900 mb-6 flex items-center gap-3">
            <FileText className="w-8 h-8 text-[#f97316]" />
            {t.chapter} 1: {language === 'ru' ? 'Числа от 1 до 10. Основные понятия и определения' : '1-ден 10-ға дейінгі сандар. Негізгі ұғымдар мен анықтамалар'}
          </h3>
          
          <div className="mb-8">
            <h4 className="text-xl text-[#f97316] mb-4">
              {language === 'ru' ? '📋 1.1. Что такое число?' : '📋 1.1. Сан дегеніміз не?'}
            </h4>
            <p className="text-gray-800 leading-relaxed mb-4 text-lg">
              {language === 'ru' 
                ? 'Число — это математическое понятие, которое используется для счёта, измерения и обозначения количества предметов или явлений. Числа помогают нам понимать «сколько» чего-либо.'
                : 'Сан — бұл санау, өлшеу және заттар немесе құбылыстар санын белгілеу үшін қолданылатын математикалық ұғым. Сандар бізге бір нәрсенің «қанша» екенін түсінуге көмектеседі.'}
            </p>
            <div className="bg-blue-50 rounded-xl p-5 border-l-4 border-[#3b82f6] mb-4">
              <p className="text-gray-800">
                <strong>{t.remember}:</strong> {language === 'ru' 
                  ? 'Число отвечает на вопрос «Сколько?»' 
                  : 'Сан «Қанша?» деген сұраққа жауап береді'}
              </p>
            </div>
          </div>

          <div className="mb-8">
            <h4 className="text-xl text-[#f97316] mb-4">
              {language === 'ru' ? '📋 1.2. Однозначные числа' : '📋 1.2. Бір таңбалы сандар'}
            </h4>
            <p className="text-gray-800 leading-relaxed mb-4 text-lg">
              {language === 'ru'
                ? 'Числа от 1 до 9 называются однозначными, потому что они записываются с помощью одной цифры. Число 10 — это первое двузначное число.'
                : '1-ден 9-ға дейінгі сандар бір таңбалы деп аталады, өйткені олар бір цифрмен жазылады. 10 саны — бұл бірінші екі таңбалы сан.'}
            </p>
            <div className="bg-white rounded-xl p-6 shadow-md">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b-2 border-gray-200">
                    <th className="py-3 px-4 text-gray-900">{language === 'ru' ? 'Число' : 'Сан'}</th>
                    <th className="py-3 px-4 text-gray-900">{language === 'ru' ? 'Название' : 'Атауы'}</th>
                    <th className="py-3 px-4 text-gray-900">{language === 'ru' ? 'Количество цифр' : 'Цифр саны'}</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { num: 1, name: language === 'ru' ? 'Один' : 'Бір', digits: 1 },
                    { num: 2, name: language === 'ru' ? 'Два' : 'Екі', digits: 1 },
                    { num: 5, name: language === 'ru' ? 'Пять' : 'Бес', digits: 1 },
                    { num: 9, name: language === 'ru' ? 'Девять' : 'Тоғыз', digits: 1 },
                    { num: 10, name: language === 'ru' ? 'Десять' : 'Он', digits: 2 },
                  ].map((item, index) => (
                    <tr key={index} className="border-b border-gray-100">
                      <td className="py-3 px-4 text-[#6d28d9] text-xl">{item.num}</td>
                      <td className="py-3 px-4 text-gray-700">{item.name}</td>
                      <td className="py-3 px-4 text-gray-700">{item.digits}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-8 shadow-lg">
          <h4 className="text-xl text-gray-900 mb-6">
            {language === 'ru' ? '📝 1.3. Свойства чисел' : '📝 1.3. Сандардың қасиеттері'}
          </h4>
          <div className="space-y-6">
            <div className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-xl p-6 border-l-4 border-[#6d28d9]">
              <h5 className="text-lg text-gray-900 mb-3">
                {language === 'ru' ? 'Свойство 1: Порядок чисел' : 'Қасиет 1: Сандардың реті'}
              </h5>
              <p className="text-gray-700 leading-relaxed mb-3">
                {language === 'ru'
                  ? 'Каждое следующее число больше предыдущего ровно на единицу. Это называется «натуральный ряд чисел».'
                  : 'Әрбір келесі сан алдыңғыдан дәл бір бірлікке артық. Бұл «натурал сандар қатары» деп аталады.'}
              </p>
              <div className="bg-white rounded-lg p-4">
                <p className="text-gray-800 font-mono">1 → 2 → 3 → 4 → 5 → 6 → 7 → 8 → 9 → 10</p>
              </div>
            </div>

            <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-6 border-l-4 border-[#22c55e]">
              <h5 className="text-lg text-gray-900 mb-3">
                {language === 'ru' ? 'Свойство 2: Сравнение чисел' : 'Қасиет 2: Сандарды салыстыру'}
              </h5>
              <p className="text-gray-700 leading-relaxed mb-3">
                {language === 'ru'
                  ? 'Числа можно сравнивать. Используются знаки: > (больше), < (меньше), = (равно).'
                  : 'Сандарды салыстыруға болады. Белгілер қолданылады: > (артық), < (кем), = (тең).'}
              </p>
              <div className="bg-white rounded-lg p-4 space-y-2">
                <p className="text-gray-800">5 {'>'} 3 ({language === 'ru' ? 'пять больше трёх' : 'бес үштен артық'})</p>
                <p className="text-gray-800">2 {'<'} 7 ({language === 'ru' ? 'два меньше семи' : 'екі жетіден кем'})</p>
                <p className="text-gray-800">4 = 4 ({language === 'ru' ? 'четыре равно четырём' : 'төрт төртке тең'})</p>
              </div>
            </div>

            <div className="bg-gradient-to-r from-orange-50 to-red-50 rounded-xl p-6 border-l-4 border-[#f97316]">
              <h5 className="text-lg text-gray-900 mb-3">
                {language === 'ru' ? 'Свойство 3: Чётность' : 'Қасиет 3: Жұптық'}
              </h5>
              <p className="text-gray-700 leading-relaxed mb-3">
                {language === 'ru'
                  ? 'Числа делятся на чётные и нечётные. Чётные числа делятся на 2 без остатка.'
                  : 'Сандар жұп және тақ болып бөлінеді. Жұп сандар 2-ге қалдықсыз бөлінеді.'}
              </p>
              <div className="bg-white rounded-lg p-4">
                <p className="text-gray-800 mb-2">
                  <strong>{language === 'ru' ? 'Чётные:' : 'Жұп:'}</strong> 2, 4, 6, 8, 10
                </p>
                <p className="text-gray-800">
                  <strong>{language === 'ru' ? 'Нечётные:' : 'Тақ:'}</strong> 1, 3, 5, 7, 9
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-8 shadow-lg">
          <h4 className="text-xl text-gray-900 mb-6">
            {t.exercise}: {language === 'ru' ? 'Проверь себя' : 'Өзіңді тексер'}
          </h4>
          <div className="space-y-4">
            <div className="bg-gray-50 rounded-xl p-5">
              <p className="text-gray-900 mb-2">
                <strong>{language === 'ru' ? 'Вопрос 1:' : 'Сұрақ 1:'}</strong> {language === 'ru' 
                  ? 'Какое число идёт после числа 7?' 
                  : '7 саннан кейін қай сан келеді?'}
              </p>
              <div className="bg-white rounded-lg p-3 mt-2">
                <p className="text-[#22c55e]">✓ {language === 'ru' ? 'Ответ: 8' : 'Жауабы: 8'}</p>
              </div>
            </div>

            <div className="bg-gray-50 rounded-xl p-5">
              <p className="text-gray-900 mb-2">
                <strong>{language === 'ru' ? 'Вопрос 2:' : 'Сұрақ 2:'}</strong> {language === 'ru' 
                  ? 'Какое число больше: 4 или 9?' 
                  : 'Қай сан үлкен: 4 немесе 9?'}
              </p>
              <div className="bg-white rounded-lg p-3 mt-2">
                <p className="text-[#22c55e]">✓ {language === 'ru' ? 'Ответ: 9 больше, чем 4' : 'Жауабы: 9 4-тен үлкен'}</p>
              </div>
            </div>

            <div className="bg-gray-50 rounded-xl p-5">
              <p className="text-gray-900 mb-2">
                <strong>{language === 'ru' ? 'Вопрос 3:' : 'Сұрақ 3:'}</strong> {language === 'ru' 
                  ? 'Назовите три чётных числа' 
                  : 'Үш жұп санды атаңыз'}
              </p>
              <div className="bg-white rounded-lg p-3 mt-2">
                <p className="text-[#22c55e]">✓ {language === 'ru' ? 'Ответ: 2, 4, 6 (или 4, 6, 8 или 6, 8, 10)' : 'Жауабы: 2, 4, 6 (немесе 4, 6, 8 немесе 6, 8, 10)'}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-8 border-2 border-blue-200">
          <h4 className="text-xl text-gray-900 mb-6">
            {language === 'ru' ? '🎓 Основные выводы главы' : '🎓 Тараудың негізгі қорытындылары'}
          </h4>
          <ul className="space-y-4 text-gray-800 text-lg">
            <li className="flex items-start gap-3">
              <span className="bg-[#f97316] text-white rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0 mt-1">1</span>
              <span>{language === 'ru' 
                ? 'Числа от 1 до 9 — однозначные, число 10 — двузначное' 
                : '1-ден 9-ға дейінгі сандар бір таңбалы, 10 саны екі таңбалы'}</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="bg-[#f97316] text-white rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0 mt-1">2</span>
              <span>{language === 'ru' 
                ? 'Каждое следующее число больше предыдущего на 1' 
                : 'Әрбір келесі сан алдыңғыдан 1-ге артық'}</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="bg-[#f97316] text-white rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0 mt-1">3</span>
               <span>{language === 'ru' 
                 ? 'Числа можно сравнивать с помощью знаков &gt;, &lt;, =' 
                 : 'Сандарды &gt;, &lt;, = белгілерімен салыстыруға болады'}</span>
             </li>
            
            <li className="flex items-start gap-3">
              <span className="bg-[#f97316] text-white rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0 mt-1">4</span>
              <span>{language === 'ru' 
                ? 'Числа делятся на чётные (2, 4, 6, 8, 10) и нечётные (1, 3, 5, 7, 9)' 
                : 'Сандар жұп (2, 4, 6, 8, 10) және тақ (1, 3, 5, 7, 9) болып бөлінеді'}</span>
            </li>
          </ul>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen">
      <Header />
      
      <main className="max-w-5xl mx-auto px-4 md:px-8 py-8">
        <div className="mb-8">
          <div className="bg-white rounded-[20px] shadow-lg p-6 mb-6">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div>
                <h2 className="text-3xl text-gray-900 mb-2">
                  {getSubjectName()} — {selectedGrade} {t.grade}
                </h2>
                <div className="flex items-center gap-2 text-[#6d28d9]">
                  {getStyleIcon()}
                  <span>{t.adaptedFor} {getStyleName()}</span>
                </div>
              </div>
              <div className="flex gap-2">
                <Button
                  onClick={() => navigate('/book-selection')}
                  variant="outline"
                  className="border-[#6d28d9] text-[#6d28d9] hover:bg-purple-50"
                >
                  {t.selectAnotherBook}
                </Button>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-[20px] shadow-lg p-6 md:p-10">
          {renderContent()}
        </div>

        <div className="mt-8 text-center">
          <Button
            onClick={() => navigate('/')}
            variant="outline"
            className="border-[#6d28d9] text-[#6d28d9] hover:bg-purple-50"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            {t.backToMenu}
          </Button>
        </div>
      </main>
    </div>
  );
}