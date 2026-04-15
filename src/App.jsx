import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Dashboard from './components/Dashboard'; // Ajuste o caminho se necessário
import MonitoringPage from './components/MonitoringPage'; // Ajuste o caminho

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Rota Principal (Dashboard) */}
        <Route path="/" element={<Dashboard />} />
        
        {/* Rota do Vídeo */}
        <Route path="/monitoramento" element={<MonitoringPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;