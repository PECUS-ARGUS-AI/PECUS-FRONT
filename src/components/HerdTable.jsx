import React, { useState } from 'react';
import { Search, Filter, MoreHorizontal, ArrowUpDown, Beef, ChevronLeft, ChevronRight, Download, Eye } from 'lucide-react';
import AnimalDetailModal from './AnimalDetailModal'; // <--- IMPORTANTE

const HerdTable = ({ isDark }) => {
  // --- MOCK DATA ---
  const initialData = [
    { id: 'BR-8821', rfid: '982.123.441', peso: 512.4, gmd: 1.45, lote: 'Terminação A', status: 'pronto', ultPesagem: '14/10/2023' },
    { id: 'BR-8825', rfid: '982.123.445', peso: 498.2, gmd: 1.32, lote: 'Terminação A', status: 'pronto', ultPesagem: '14/10/2023' },
    { id: 'BR-9012', rfid: '982.123.512', peso: 345.0, gmd: 0.85, lote: 'Recria B', status: 'atencao', ultPesagem: '10/10/2023' },
    { id: 'BR-9100', rfid: '982.123.600', peso: 410.5, gmd: 1.10, lote: 'Engorda C', status: 'engorda', ultPesagem: '12/10/2023' },
    { id: 'BR-9102', rfid: '982.123.602', peso: 422.1, gmd: 1.15, lote: 'Engorda C', status: 'engorda', ultPesagem: '12/10/2023' },
    { id: 'BR-8899', rfid: '982.123.555', peso: 505.3, gmd: 1.28, lote: 'Terminação A', status: 'pronto', ultPesagem: '14/10/2023' },
    { id: 'BR-9055', rfid: '982.123.567', peso: 290.0, gmd: 0.60, lote: 'Recria B', status: 'atencao', ultPesagem: '10/10/2023' },
  ];

  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('todos');
  
  // ESTADO PARA O MODAL
  const [selectedAnimal, setSelectedAnimal] = useState(null);

  // Função para abrir o modal
  const handleRowClick = (animal) => {
    setSelectedAnimal(animal);
  };

  // Função para fechar o modal
  const handleCloseModal = () => {
    setSelectedAnimal(null);
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'pronto':
        return (
          <span className="inline-flex items-center gap-1.5 py-1 px-2.5 rounded-full text-xs font-medium bg-emerald-100 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-500/20">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span> Pronto para Abate
          </span>
        );
      case 'engorda':
        return (
          <span className="inline-flex items-center gap-1.5 py-1 px-2.5 rounded-full text-xs font-medium bg-blue-100 text-blue-700 dark:bg-blue-500/10 dark:text-blue-400 border border-blue-200 dark:border-blue-500/20">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span> Em Engorda
          </span>
        );
      case 'atencao':
        return (
          <span className="inline-flex items-center gap-1.5 py-1 px-2.5 rounded-full text-xs font-medium bg-amber-100 text-amber-700 dark:bg-amber-500/10 dark:text-amber-400 border border-amber-200 dark:border-amber-500/20">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-500"></span> Atenção (GMD Baixo)
          </span>
        );
      default: return null;
    }
  };

  const filteredData = initialData.filter(item => {
    const matchesSearch = item.id.toLowerCase().includes(searchTerm.toLowerCase()) || item.rfid.includes(searchTerm);
    return matchesSearch;
  });

  return (
    <>
      <div className={`rounded-2xl shadow-sm border transition-colors duration-300 ${isDark ? 'bg-slate-800 border-slate-700' : 'bg-white border-gray-200'}`}>
        
        {/* HEADER */}
        <div className="p-5 border-b border-gray-100 dark:border-slate-700 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h3 className={`text-lg font-bold ${isDark ? 'text-white' : 'text-gray-800'}`}>Gerenciamento Individual</h3>
            <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Clique na linha para ver o prontuário completo.</p>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input 
                type="text" 
                placeholder="Buscar Brinco ou RFID..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className={`pl-9 pr-4 py-2 text-sm rounded-lg border focus:ring-2 focus:ring-opacity-50 outline-none transition-all w-full sm:w-64
                  ${isDark 
                    ? 'bg-slate-900 border-slate-600 text-white placeholder-gray-500 focus:border-teal-500 focus:ring-teal-500/20' 
                    : 'bg-gray-50 border-gray-200 text-gray-800 focus:border-blue-500 focus:ring-blue-500/20'}`}
              />
            </div>
            <button className={`flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg border transition-colors ${isDark ? 'bg-slate-700 border-slate-600 text-gray-200 hover:bg-slate-600' : 'bg-white border-gray-200 text-gray-700 hover:bg-gray-50'}`}>
              <Download className="w-4 h-4" />
              <span className="hidden sm:inline">CSV</span>
            </button>
          </div>
        </div>

        {/* TABELA */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className={`text-xs uppercase tracking-wider border-b ${isDark ? 'border-slate-700 text-gray-400 bg-slate-800/50' : 'border-gray-100 text-gray-500 bg-gray-50/50'}`}>
                <th className="px-6 py-4 font-semibold">Identificação</th>
                <th className="px-6 py-4 font-semibold">Status</th>
                <th className="px-6 py-4 font-semibold">Peso (kg)</th>
                <th className="px-6 py-4 font-semibold">GMD</th>
                <th className="px-6 py-4 font-semibold">Lote</th>
                <th className="px-6 py-4 font-semibold text-right">Detalhes</th>
              </tr>
            </thead>
            <tbody className={`divide-y ${isDark ? 'divide-slate-700' : 'divide-gray-100'}`}>
              {filteredData.map((animal) => (
                <tr 
                  key={animal.id} 
                  onClick={() => handleRowClick(animal)} // <--- CLICK NA LINHA
                  className={`group transition-colors cursor-pointer ${isDark ? 'hover:bg-slate-700/50' : 'hover:bg-blue-50/50'}`}
                >
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className={`p-2 rounded-lg ${isDark ? 'bg-slate-700 text-teal-400' : 'bg-blue-50 text-blue-600'}`}>
                        <Beef className="w-5 h-5" />
                      </div>
                      <div>
                        <p className={`font-bold text-sm ${isDark ? 'text-white' : 'text-gray-800'}`}>{animal.id}</p>
                        <p className="text-xs text-gray-400 font-mono">{animal.rfid}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">{getStatusBadge(animal.status)}</td>
                  <td className="px-6 py-4">
                    <p className={`font-semibold ${isDark ? 'text-gray-200' : 'text-gray-700'}`}>{animal.peso} kg</p>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`text-sm font-medium ${animal.gmd < 0.9 ? 'text-red-500' : 'text-emerald-500'}`}>
                      {animal.gmd} kg/d
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-500">{animal.lote}</td>
                  <td className="px-6 py-4 text-right">
                    <button className={`p-2 rounded-lg transition-colors ${isDark ? 'text-gray-500 group-hover:bg-slate-600 group-hover:text-white' : 'text-gray-400 group-hover:bg-blue-100 group-hover:text-blue-600'}`}>
                      <Eye className="w-5 h-5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* RENDERIZAÇÃO DO MODAL FORA DA TABELA */}
      <AnimalDetailModal 
        isOpen={!!selectedAnimal} 
        onClose={handleCloseModal} 
        animal={selectedAnimal} 
        isDark={isDark} 
      />
    </>
  );
};

export default HerdTable;