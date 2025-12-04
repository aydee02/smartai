import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, ChevronRight, CheckCircle } from 'lucide-react';
import { useApp } from '../contexts/AppContext';
import { translations } from '../translations';
import { Header } from '../components/Header';
import { Button } from '../components/ui/button';

type Answer = 'visual' | 'auditory' | 'kinesthetic' | 'reading';

export function ThinkingTest() {
  const { language, setThinkingStyle } = useApp();
  const t = translations[language];
  const navigate = useNavigate();
  
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Answer[]>([]);
  const [showResults, setShowResults] = useState(false);

  const questions = [
    {
      question: t.q1,
      options: [
        { text: t.q1a1, value: 'visual' as Answer },
        { text: t.q1a2, value: 'auditory' as Answer },
        { text: t.q1a3, value: 'kinesthetic' as Answer },
        { text: t.q1a4, value: 'reading' as Answer },
      ],
    },
    {
      question: t.q2,
      options: [
        { text: t.q2a1, value: 'visual' as Answer },
        { text: t.q2a2, value: 'auditory' as Answer },
        { text: t.q2a3, value: 'kinesthetic' as Answer },
        { text: t.q2a4, value: 'reading' as Answer },
      ],
    },
    {
      question: t.q3,
      options: [
        { text: t.q3a1, value: 'visual' as Answer },
        { text: t.q3a2, value: 'auditory' as Answer },
        { text: t.q3a3, value: 'kinesthetic' as Answer },
        { text: t.q3a4, value: 'reading' as Answer },
      ],
    },
    {
      question: t.q4,
      options: [
        { text: t.q4a1, value: 'visual' as Answer },
        { text: t.q4a2, value: 'auditory' as Answer },
        { text: t.q4a3, value: 'kinesthetic' as Answer },
        { text: t.q4a4, value: 'reading' as Answer },
      ],
    },
    {
      question: t.q5,
      options: [
        { text: t.q5a1, value: 'visual' as Answer },
        { text: t.q5a2, value: 'auditory' as Answer },
        { text: t.q5a3, value: 'kinesthetic' as Answer },
        { text: t.q5a4, value: 'reading' as Answer },
      ],
    },
  ];

  const handleAnswer = (answer: Answer) => {
    const newAnswers = [...answers];
    newAnswers[currentQuestion] = answer;
    setAnswers(newAnswers);
  };

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      calculateResults();
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const calculateResults = () => {
    const counts = answers.reduce((acc, answer) => {
      acc[answer] = (acc[answer] || 0) + 1;
      return acc;
    }, {} as Record<Answer, number>);

    const result = Object.keys(counts).reduce((a, b) => 
      counts[a as Answer] > counts[b as Answer] ? a : b
    ) as Answer;

    setThinkingStyle(result);
    setShowResults(true);
  };

  const handleRetake = () => {
    setCurrentQuestion(0);
    setAnswers([]);
    setShowResults(false);
  };

  const getResultInfo = (style: Answer) => {
    const styles = {
      visual: { title: t.visualStyle, desc: t.visualDesc, color: 'bg-[#a855f7]', icon: '👁️' },
      auditory: { title: t.auditoryStyle, desc: t.auditoryDesc, color: 'bg-[#3b82f6]', icon: '👂' },
      kinesthetic: { title: t.kinestheticStyle, desc: t.kinestheticDesc, color: 'bg-[#22c55e]', icon: '✋' },
      reading: { title: t.readingStyle, desc: t.readingDesc, color: 'bg-[#f97316]', icon: '📚' },
    };
    return styles[style];
  };

  if (showResults && answers.length === questions.length) {
    const counts = answers.reduce((acc, answer) => {
      acc[answer] = (acc[answer] || 0) + 1;
      return acc;
    }, {} as Record<Answer, number>);

    const result = Object.keys(counts).reduce((a, b) => 
      counts[a as Answer] > counts[b as Answer] ? a : b
    ) as Answer;

    const resultInfo = getResultInfo(result);

    return (
      <div className="min-h-screen">
        <Header />
        
        <main className="max-w-3xl mx-auto px-4 md:px-8 py-8">
          <div className="bg-white rounded-[20px] shadow-xl p-8 md:p-12 text-center">
            <div className={`w-24 h-24 rounded-full ${resultInfo.color} flex items-center justify-center text-5xl mx-auto mb-6`}>
              {resultInfo.icon}
            </div>
            
            <h2 className="text-3xl md:text-4xl text-gray-900 mb-4">
              {t.resultTitle}
            </h2>
            
            <h3 className="text-2xl text-[#6d28d9] mb-6">
              {resultInfo.title}
            </h3>
            
            <p className="text-gray-700 text-lg mb-8 leading-relaxed">
              {resultInfo.desc}
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                onClick={() => navigate('/book-selection')}
                className="bg-gradient-to-r from-[#6d28d9] to-[#3b82f6] text-white hover:shadow-lg"
              >
                {t.continueToBooks}
              </Button>
              <Button
                onClick={handleRetake}
                variant="outline"
                className="border-[#6d28d9] text-[#6d28d9] hover:bg-purple-50"
              >
                {t.retakeTest}
              </Button>
            </div>
          </div>
        </main>
      </div>
    );
  }

  const progress = ((currentQuestion + 1) / questions.length) * 100;
  const currentQ = questions[currentQuestion];
  const currentAnswer = answers[currentQuestion];

  return (
    <div className="min-h-screen">
      <Header />
      
      <main className="max-w-3xl mx-auto px-4 md:px-8 py-8">
        <div className="text-center mb-8">
          <h2 className="text-3xl md:text-4xl text-gray-900 mb-4">
            {t.thinkingTestTitle}
          </h2>
          <p className="text-gray-600 text-lg">
            {t.thinkingTestSubtitle}
          </p>
        </div>

        <div className="bg-white rounded-[20px] shadow-xl p-6 md:p-10">
          <div className="mb-6">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm text-gray-600">
                {t.question} {currentQuestion + 1} / {questions.length}
              </span>
              <span className="text-sm text-[#6d28d9]">
                {Math.round(progress)}%
              </span>
            </div>
            <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-[#6d28d9] to-[#3b82f6] transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          <h3 className="text-xl md:text-2xl text-gray-900 mb-6">
            {currentQ.question}
          </h3>

          <div className="space-y-3 mb-8">
            {currentQ.options.map((option, index) => (
              <button
                key={index}
                onClick={() => handleAnswer(option.value)}
                className={`w-full p-4 rounded-xl text-left transition-all ${
                  currentAnswer === option.value
                    ? 'bg-gradient-to-r from-[#6d28d9] to-[#3b82f6] text-white shadow-lg'
                    : 'bg-gray-50 hover:bg-gray-100 text-gray-800'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span>{option.text}</span>
                  {currentAnswer === option.value && (
                    <CheckCircle className="w-5 h-5" />
                  )}
                </div>
              </button>
            ))}
          </div>

          <div className="flex justify-between gap-4">
            <Button
              onClick={handlePrevious}
              disabled={currentQuestion === 0}
              variant="outline"
              className="border-[#6d28d9] text-[#6d28d9] disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ChevronLeft className="w-5 h-5 mr-2" />
              {t.previousQuestion}
            </Button>
            
            <Button
              onClick={handleNext}
              disabled={!currentAnswer}
              className="bg-gradient-to-r from-[#6d28d9] to-[#3b82f6] text-white disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {currentQuestion === questions.length - 1 ? t.showResults : t.nextQuestion}
              <ChevronRight className="w-5 h-5 ml-2" />
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
}
