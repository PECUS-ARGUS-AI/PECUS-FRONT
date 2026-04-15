import React, { useState, useEffect } from 'react';
import { ArrowLeft, Video, Activity, AlertTriangle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const MonitoringPage = () => {
  const navigate = useNavigate();
  // Estado simples para dark mode (ou você pode usar Context API futuramente)
  const [isDark, setIsDark] = useState(false);

  return (
    <div className={`min-h-screen transition-colors duration-300 ${isDark ? 'bg-slate-900 text-white' : 'bg-slate-50 text-gray-800'}`}>
      
      {/* HEADER SIMPLIFICADO */}
      <nav className={`border-b px-6 py-4 flex justify-between items-center ${isDark ? 'bg-slate-800 border-slate-700' : 'bg-white border-gray-200'}`}>
        <div className="flex items-center gap-4">
          <button 
            onClick={() => navigate('/')} 
            className={`p-2 rounded-lg transition-colors ${isDark ? 'hover:bg-slate-700 text-gray-400' : 'hover:bg-gray-100 text-gray-600'}`}>
            <ArrowLeft size={20} />
          </button>
          <div className="flex items-center gap-2">
            <Video className="text-[#00A896]" size={24} />
            <h1 className="text-xl font-bold">Monitoramento em Tempo Real</h1>
          </div>
        </div>
      </nav>

      {/* CONTEÚDO PRINCIPAL */}
      <main className="p-6 max-w-7xl mx-auto">
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* ÁREA DO VÍDEO (Ocupa 2/3) */}
          <div className="lg:col-span-3 space-y-4">
            <div className={`relative w-full aspect-video rounded-2xl overflow-hidden shadow-lg border-4 ${isDark ? 'border-slate-800 bg-black' : 'border-white bg-black'}`}>
              
              {/* O VÍDEO LOCAL */}
              <video 
                className="w-full h-full object-cover"
                controls
                autoPlay
                muted
                loop
              >
                {/* O caminho começa com / pois está na pasta public */}
                <source src="/videos/monitoramento.mp4" type="video/mp4" />
                Seu navegador não suporta vídeos.
              </video>

            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default MonitoringPage;