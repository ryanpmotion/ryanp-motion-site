import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { LocalPage } from './pages/LocalPage';
import { SaasPage } from './pages/SaasPage';

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<SaasPage />} />
        <Route path="/local" element={<LocalPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
