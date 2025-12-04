import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import { AppProvider } from './contexts/AppContext';
import { HomeLearning } from './pages/HomeLearning';
import { ThinkingTest } from './pages/ThinkingTest';
import { BookSelection } from './pages/BookSelection';
import { GeneratedBook } from './pages/GeneratedBook';
import { AIBookGenerator } from './pages/AIBookGenerator';

export default function App() {
  return (
    <AppProvider>
      <Router>
        <Routes>
          <Route path="/" element={<HomeLearning />} />
          <Route path="/thinking-test" element={<ThinkingTest />} />
          <Route path="/book-selection" element={<BookSelection />} />
          <Route path="/generated-book" element={<GeneratedBook />} />
          <Route path="/ai-book-generator" element={<AIBookGenerator />} />
        </Routes>
      </Router>
    </AppProvider>
  );
}