import { useEffect } from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Navigation } from './components/Navigation';
import { Home } from './pages/Home';
import { Learn } from './pages/Learn';
import { Quiz } from './pages/Quiz';
import { Flashcards } from './pages/Flashcards';
import { Profile } from './pages/Profile';
import { PersonalVocabulary } from './pages/PersonalVocabulary';
import { useUserStore } from './store/userStore';

function App() {
  const syncFromFirestore = useUserStore((state) => state.syncFromFirestore);

  useEffect(() => {
    syncFromFirestore();
  }, [syncFromFirestore]);

  return (
    <Router>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50">
        <Navigation />
        <main className="pt-16 min-h-screen">
          <div className="container mx-auto px-4 py-4 md:py-8">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/personal" element={<PersonalVocabulary />} />
              <Route path="/learn" element={<Learn />} />
              <Route path="/quiz" element={<Quiz />} />
              <Route path="/flashcards" element={<Flashcards />} />
              <Route path="/profile" element={<Profile />} />
              {/* Old login page and unknown paths go back to the start page */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </div>
        </main>
      </div>
    </Router>
  );
}

export default App;
