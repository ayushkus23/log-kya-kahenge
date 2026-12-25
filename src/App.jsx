import { useCallback, useState } from 'react';
import ErrorBoundary from './components/ErrorBoundary.jsx';
import Masthead from './components/Masthead.jsx';
import Footer from './components/Footer.jsx';
import HomePage from './pages/HomePage.jsx';
import InvestigationScreen from './components/InvestigationScreen.jsx';
import VerdictPage from './pages/VerdictPage.jsx';

function generateCaseNumber() {
  const randomDigits = Math.floor(1000 + Math.random() * 9000);
  return `LKK-${randomDigits}`;
}

function App() {
  const [view, setView] = useState('home');
  const [confession, setConfession] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('auto');
  const [caseNumber, setCaseNumber] = useState(generateCaseNumber);

  const handleSubmitConfession = useCallback((submittedText, category = 'auto') => {
    setConfession(submittedText);
    setSelectedCategory(category);
    setCaseNumber(generateCaseNumber());
    setView('investigation');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleInvestigationComplete = useCallback(() => {
    setView('verdict');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleBackHome = useCallback(() => {
    setView('home');
    setConfession('');
    setSelectedCategory('auto');
    setCaseNumber(generateCaseNumber());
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
              lastConfession={confession}
              lastCategory={selectedCategory}
              onSubmitConfession={handleSubmitConfession}
            />
          )}

          {view === 'investigation' && (
            <InvestigationScreen
              confession={confession}
              caseNumber={caseNumber}
              onBackHome={handleBackHome}
              onEditConfession={handleEditConfession}
              onComplete={handleInvestigationComplete}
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
