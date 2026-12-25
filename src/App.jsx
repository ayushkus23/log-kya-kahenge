import { useCallback, useEffect, useRef, useState } from 'react';
import ErrorBoundary from './components/ErrorBoundary.jsx';
import Masthead from './components/Masthead.jsx';
import Footer from './components/Footer.jsx';
import HomePage from './pages/HomePage.jsx';
import VerdictPage from './pages/VerdictPage.jsx';
import HistoryModal from './components/HistoryModal.jsx';
import { generateVerdictReport } from './utils/rishtedaarEngine.js';

const HISTORY_KEY = 'lkk_history_v1';

function generateCaseNumber() {
  const randomDigits = Math.floor(1000 + Math.random() * 9000);
  return `LKK-${randomDigits}`;
}

function loadHistory() {
  try {
    const raw = localStorage.getItem(HISTORY_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveHistory(items) {
  try {
    localStorage.setItem(HISTORY_KEY, JSON.stringify(items));
  } catch {
    // Ignore storage quota / privacy mode errors cleanly
  }
}

function App() {
  const [view, setView] = useState('home');
  const [resetKey, setResetKey] = useState(0);
  const [confession, setConfession] = useState('');
  const [caseNumber, setCaseNumber] = useState(generateCaseNumber);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [instantReport, setInstantReport] = useState(null);
  const [history, setHistory] = useState(loadHistory);
  const [historyOpen, setHistoryOpen] = useState(false);
  const analyzeTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (analyzeTimerRef.current) {
        clearTimeout(analyzeTimerRef.current);
      }
    };
  }, []);

  const handleSubmitConfession = useCallback((submittedText) => {
    if (analyzeTimerRef.current) {
      clearTimeout(analyzeTimerRef.current);
    }

    const newCase = generateCaseNumber();
    setConfession(submittedText);
    setCaseNumber(newCase);
    setView('home');
    setIsAnalyzing(true);

    analyzeTimerRef.current = setTimeout(() => {
      const generated = generateVerdictReport(submittedText, 'auto');
      setInstantReport(generated);
      setIsAnalyzing(false);

      const topReply = generated.heroReplies[0] || {
        speaker: 'Bua Ji',
        text: generated.finalPunchline,
      };
      const entry = {
        id: `${Date.now()}`,
        caseNumber: newCase,
        confession: submittedText,
        speaker: topReply.speaker,
        replyText: topReply.text,
        riskScore: generated.riskScore,
      };

      setHistory((prev) => {
        const filtered = prev.filter((item) => item.confession !== submittedText);
        const updated = [entry, ...filtered].slice(0, 15);
        saveHistory(updated);
        return updated;
      });
    }, 950);
  }, []);

  const handleStartNew = useCallback((clearText = false) => {
    if (analyzeTimerRef.current) {
      clearTimeout(analyzeTimerRef.current);
    }
    setView('home');
    setIsAnalyzing(false);
    setInstantReport(null);
    if (clearText) {
      setConfession('');
      setResetKey((prev) => prev + 1);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleBackHome = useCallback(() => {
    handleStartNew(true);
  }, [handleStartNew]);

  const handleSelectHistory = useCallback((entry) => {
    if (analyzeTimerRef.current) {
      clearTimeout(analyzeTimerRef.current);
    }
    const generated = generateVerdictReport(entry.confession, 'auto');
    setConfession(entry.confession);
    setCaseNumber(entry.caseNumber || generateCaseNumber());
    setInstantReport(generated);
    setIsAnalyzing(false);
    setView('home');
  }, []);

  const handleClearHistory = useCallback(() => {
    setHistory([]);
    saveHistory([]);
  }, []);

  const handleOpenFullReport = useCallback(() => {
    setView('verdict');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <ErrorBoundary onReset={handleBackHome}>
      <div className="app-shell">
        <Masthead
          onLogoClick={handleBackHome}
          historyCount={history.length}
          onOpenHistory={() => setHistoryOpen(true)}
        />

        <main className="app-main">
          {view === 'home' && (
            <HomePage
              caseNumber={caseNumber}
              resetKey={resetKey}
              lastConfession={confession}
              isAnalyzing={isAnalyzing}
              report={instantReport}
              onSubmitConfession={handleSubmitConfession}
              onStartNew={handleStartNew}
              onOpenFullReport={handleOpenFullReport}
            />
          )}

          {view === 'verdict' && (
            <VerdictPage
              confession={confession}
              selectedCategory="auto"
              caseNumber={caseNumber}
              onNewConfession={handleBackHome}
              onEditConfession={() => handleStartNew(false)}
            />
          )}
        </main>

        <Footer />

        <HistoryModal
          isOpen={historyOpen}
          onClose={() => setHistoryOpen(false)}
          history={history}
          onSelectEntry={handleSelectHistory}
          onClearHistory={handleClearHistory}
        />
      </div>
    </ErrorBoundary>
  );
}

export default App;
