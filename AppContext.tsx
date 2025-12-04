import React, { createContext, useContext, useState, ReactNode } from 'react';

type Language = 'ru' | 'kz';
type ThinkingStyle = 'visual' | 'auditory' | 'kinesthetic' | 'reading' | null;

interface LearningFeatures {
  vision: boolean;
  hearing: boolean;
  motor: boolean;
  speech: boolean;
  home: boolean;
}

interface AppContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  features: LearningFeatures;
  toggleFeature: (feature: keyof LearningFeatures) => void;
  thinkingStyle: ThinkingStyle;
  setThinkingStyle: (style: ThinkingStyle) => void;
  selectedGrade: number | null;
  setSelectedGrade: (grade: number | null) => void;
  selectedSubject: string | null;
  setSelectedSubject: (subject: string | null) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>('ru');
  const [features, setFeatures] = useState<LearningFeatures>({
    vision: false,
    hearing: false,
    motor: false,
    speech: false,
    home: false,
  });
  const [thinkingStyle, setThinkingStyle] = useState<ThinkingStyle>(null);
  const [selectedGrade, setSelectedGrade] = useState<number | null>(null);
  const [selectedSubject, setSelectedSubject] = useState<string | null>(null);

  const toggleFeature = (feature: keyof LearningFeatures) => {
    setFeatures(prev => ({
      ...prev,
      [feature]: !prev[feature],
    }));
  };

  return (
    <AppContext.Provider
      value={{
        language,
        setLanguage,
        features,
        toggleFeature,
        thinkingStyle,
        setThinkingStyle,
        selectedGrade,
        setSelectedGrade,
        selectedSubject,
        setSelectedSubject,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
