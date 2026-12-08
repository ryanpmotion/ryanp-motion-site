import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { PortfolioView } from './components/PortfolioView';
import { localPortfolio, saasPortfolio } from './data/portfolios';

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<PortfolioView config={saasPortfolio} />} />
        <Route path="/local" element={<PortfolioView config={localPortfolio} />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
