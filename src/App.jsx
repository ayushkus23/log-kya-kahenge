import { useCallback, useEffect, useRef, useState } from 'react';
import ErrorBoundary from './components/ErrorBoundary.jsx';
import Masthead from './components/Masthead.jsx';
import Footer from './components/Footer.jsx';
import HomePage from './pages/HomePage.jsx';
import VerdictPage from './pages/VerdictPage.jsx';
import { generateVerdictReport } from './utils/rishtedaarEngine.js';

function generateCaseNumber() {
  const randomDigits = Math.floor(1000 + Math.random() * 9000);
  return `LKK-${randomDigits}`;
}

function App() {
  const [view, setView] = useState('home');
  const [resetKey, setResetKey] = useState(0);
  const [confession, setConfession] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('auto');
  const [caseNumber, setCaseNumber] = useState(generateCaseNumber);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [instantReport, setInstantReport] = useState(null);
  const analyzeTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (analyzeTimerRef.current) {
        clearTimeout(analyzeTimerRef.current);
      }
    };
  }, []);

  const handleSubmitConfession = useCallback((submittedText, category = 'auto') => {
    if (analyzeTimerRef.current) {
      clearTimeout(analyzeTimerRef.current);
    }

    setConfession(submittedText);
    setSelectedCategory(category);
    setCaseNumber(generateCaseNumber());
    setView('home');
    setIsAnalyzing(true);

    // Quick playful 1s pause showing "Rishtedaar soch rahe hain... 🤔" before popping the meme card
    analyzeTimerRef.current = setTimeout(() => {
      const generated = generateVerdictReport(submittedText, category);
      setInstantReport(generated);
      setIsAnalyzing(false);
    }, 1050);
  }, []);

  const handleOpenFullReport = useCallback(() => {
    setView('verdict');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleBackHome = useCallback(() => {
    if (analyzeTimerRef.current) {
      clearTimeout(analyzeTimerRef.current);
    }
    setView('home');
    setConfession('');
    setSelectedCategory('auto');
    setCaseNumber(generateCaseNumber());
    setIsAnalyzing(false);
    setInstantReport(null);
    setResetKey((prev) => prev + 1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleEditConfession = useCallback(() => {
    setView('home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <ErrorBoundary onReset={handleBackHome}>
      <div className="app-shell">
        <Masthead onLogoClick={handleBackHome} />

        <main className="app-main">
          {view === 'home' && (
            <HomePage
              caseNumber={caseNumber}
              resetKey={resetKey}
              lastConfession={confession}
              lastCategory={selectedCategory}
              isAnalyzing={isAnalyzing}
              report={instantReport}
              onSubmitConfession={handleSubmitConfession}
              onOpenFullReport={handleOpenFullReport}
            />
          )}

          {view === 'verdict' && (
            <VerdictPage
              confession={confession}
              selectedCategory={selectedCategory}
              caseNumber={caseNumber}
              onNewConfession={handleBackHome}
              onEditConfession={handleEditConfession}
            />
          )}
        </main>

        <Footer />
      </div>
    </ErrorBoundary>
  );
}

export default App;
