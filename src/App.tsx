import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { HomePage } from './components/HomePage';
import { DrawPage } from './components/DrawPage';
import { PrayerAnimation } from './components/PrayerAnimation';
import { ResultPage } from './components/ResultPage';
import { useFortuneStore } from './hooks/useFortuneStore';

function App() {
  const { initialize } = useFortuneStore();

  useEffect(() => {
    initialize();
  }, [initialize]);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/draw/:type" element={<DrawPage />} />
        <Route path="/prayer/:type/:cardId" element={<PrayerAnimation />} />
        <Route path="/result/:type/:cardId" element={<ResultPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
