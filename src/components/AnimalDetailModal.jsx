import React from 'react';
import { X, Calendar, Scale, TrendingUp, Activity, FileText, Download } from 'lucide-react';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js';

ChartJS.register(
  CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, Filler
);

const AnimalDetailModal = ({ isOpen, onClose, animal, isDark }) => {
  if (!isOpen || !animal) return null;

  // --- MOCK DATA PARA O GRÁFICO DE EVOLUÇÃO ---
  // Simulando histórico baseado no peso atual do animal
  const currentWeight = animal.peso;
  const historyData = [
    currentWeight * 0.7, // 3 meses atrás
    currentWeight * 0.8, // 2 meses atrás
    currentWeight * 0.9, // 1 mês atrás
    currentWeight        // Atual
  ];

  const chartData = {
    labels: ['90 dias', '60 dias', '30 dias', 'Hoje'],
    datasets: [
      {
        label: 'Evolução de Peso (kg)',
        data: historyData,
        borderColor: '#00A896', // Pecus Teal
        backgroundColor: 'rgba(0, 168, 150, 0.1)',
        tension: 0.4, // Curva suave
        fill: true,
        pointRadius: 6,
        pointBackgroundColor: '#fff',
        pointBorderColor: '#00A896',
        pointBorderWidth: 2,
      }
    ]
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: isDark ? '#1e293b' : '#fff',
        titleColor: isDark ? '#fff' : '#111',
        bodyColor: isDark ? '#ccc' : '#666',
        borderColor: isDark ? '#334155' : '#e2e8f0',
        borderWidth: 1,
        displayColors: false,
      }
    },
    scales: {
      y: {
        grid: { color: isDark ? '#334155' : '#f1f5f9' },
        ticks: { color: isDark ? '#94a3b8' : '#64748b' }
      },
      x: {
        grid: { display: false },
        ticks: { color: isDark ? '#94a3b8' : '#64748b' }
      }
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop (Fundo escuro) */}
      <div 
        className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity" 
        onClick={onClose}
      ></div>

      {/* Modal Content */}
      <div className={`relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl shadow-2xl transition-all ${isDark ? 'bg-slate-800 text-white' : 'bg-white text-gray-800'}`}>
        
        {/* Header */}
        <div className={`sticky top-0 z-10 flex items-center justify-between px-6 py-4 border-b ${isDark ? 'bg-slate-800 border-slate-700' : 'bg-white border-gray-100'}`}>
          <div className="flex items-center gap-3">
             <div className={`p-2 rounded-lg ${isDark ? 'bg-teal-500/20 text-teal-400' : 'bg-teal-50 text-teal-700'}`}>
                <Activity size={20} />
             </div>
             <div>
               <h2 className="text-xl font-bold">Prontuário Digital</h2>
               <p className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>ID: {animal.id} • RFID: {animal.rfid}</p>
             </div>
          </div>
          <button 
            onClick={onClose}
            className={`p-2 rounded-full transition-colors ${isDark ? 'hover:bg-slate-700 text-gray-400' : 'hover:bg-gray-100 text-gray-500'}`}
          >
            <X size={24} />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Coluna da Esquerda: Perfil e Stats */}
          <div className="space-y-6">
            {/* Foto do Animal */}
            <div className="aspect-video w-full rounded-xl overflow-hidden shadow-sm relative group">
              <img 
                src="https://dicas.boisaude.com.br/wp-content/uploads/2020/03/rac%CC%A7a-Nelore.jpg" 
                alt="Foto do Animal" 
                className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute bottom-2 right-2 bg-black/70 text-white text-xs px-2 py-1 rounded">
                Nelore
              </div>
            </div>

            {/* Cards de Métricas Rápidas */}
            <div className="grid grid-cols-2 gap-3">
              <div className={`p-3 rounded-xl border ${isDark ? 'bg-slate-700/50 border-slate-600' : 'bg-gray-50 border-gray-100'}`}>
                <p className="text-xs text-gray-500 mb-1">Entrada</p>
                <div className="flex items-center gap-2">
                   <Calendar size={14} className="text-blue-500" />
                   <span className="font-semibold text-sm">12/05/23</span>
                </div>
              </div>
              <div className={`p-3 rounded-xl border ${isDark ? 'bg-slate-700/50 border-slate-600' : 'bg-gray-50 border-gray-100'}`}>
                <p className="text-xs text-gray-500 mb-1">Idade</p>
                <div className="flex items-center gap-2">
                   <Activity size={14} className="text-purple-500" />
                   <span className="font-semibold text-sm">22 Meses</span>
                </div>
              </div>
            </div>

            {/* Status Sanitário */}
             <div className={`p-4 rounded-xl border border-l-4 ${isDark ? 'bg-slate-700/30 border-slate-600 border-l-emerald-500' : 'bg-emerald-50 border-emerald-100 border-l-emerald-500'}`}>
                <h4 className="font-bold text-sm mb-2 flex items-center gap-2">
                  <FileText size={14} /> Histórico Sanitário
                </h4>
                <ul className="space-y-2 text-xs opacity-80">
                  <li className="flex justify-between">
                    <span>Vacina Aftosa</span>
                    <span className="text-emerald-500 font-bold">OK</span>
                  </li>
                  <li className="flex justify-between">
                    <span>Vermífugo</span>
                    <span className="text-emerald-500 font-bold">OK</span>
                  </li>
                </ul>
             </div>
          </div>

          {/* Coluna da Direita: Gráficos e Detalhes */}
          <div className="lg:col-span-2 space-y-6">
            
            {/* Header de Peso */}
            <div className="flex items-end justify-between">
               <div>
                 <p className="text-sm text-gray-500">Peso Atual</p>
                 <h3 className="text-4xl font-bold tracking-tight text-teal-600 dark:text-teal-400">
                    {animal.peso} <span className="text-lg text-gray-400 font-medium">kg</span>
                 </h3>
               </div>
               <div className="text-right">
                 <p className="text-sm text-gray-500">GMD Médio</p>
                 <div className="flex items-center gap-1 text-emerald-500 font-bold text-lg">
                    <TrendingUp size={20} />
                    {animal.gmd} kg/dia
                 </div>
               </div>
            </div>

            {/* Gráfico */}
            <div className={`p-4 rounded-xl border h-64 ${isDark ? 'bg-slate-700/30 border-slate-600' : 'bg-white border-gray-100 shadow-sm'}`}>
               <Line data={chartData} options={chartOptions} />
            </div>

            {/* Diagnóstico da IA */}
            <div className={`p-5 rounded-xl border ${isDark ? 'bg-slate-700/30 border-slate-600' : 'bg-blue-50 border-blue-100'}`}>
               <h4 className="font-bold text-blue-600 dark:text-blue-400 mb-2">Diagnóstico PecusNet AI</h4>
               <p className={`text-sm leading-relaxed ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                 Animal apresenta excelente conversão alimentar nos últimos 30 dias. A curva de crescimento está <strong>12% acima da média</strong> do lote "{animal.lote}". Recomenda-se manter dieta atual e programar pesagem de confirmação em 15 dias.
               </p>
            </div>

          </div>
        </div>

        {/* Footer */}
        <div className={`px-6 py-4 border-t flex justify-end gap-3 ${isDark ? 'bg-slate-800 border-slate-700' : 'bg-gray-50 border-gray-100'}`}>
           <button 
             onClick={onClose}
             className={`px-4 py-2 text-sm font-medium rounded-lg border ${isDark ? 'border-slate-600 hover:bg-slate-700' : 'bg-white border-gray-300 hover:bg-gray-50'}`}
           >
             Fechar
           </button>
           <button className="px-4 py-2 text-sm font-medium rounded-lg bg-blue-600 text-white hover:bg-blue-700 flex items-center gap-2 shadow-sm">
             <Download size={16} /> Baixar Relatório Completo
           </button>
        </div>

      </div>
    </div>
  );
};

export default AnimalDetailModal;