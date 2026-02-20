
import React, { useState } from 'react';
import Layout from './components/Layout';
import { SectionId } from './types';
import AIAssistant from './components/AIAssistant';
import * as Content from './components/Sections';

const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState<SectionId>(SectionId.CAPA);

  const renderContent = () => {
    switch (activeSection) {
      case SectionId.CAPA: return <Content.Capa />;
      case SectionId.APRESENTACAO: return <Content.Apresentacao />;
      case SectionId.BOM: return <Content.BOM />;
      case SectionId.BOM_ELETRICO: return <Content.BOMEletrico />;
      case SectionId.SEGURANCA: return <Content.Seguranca />;
      case SectionId.FERRAMENTAS: return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { name: 'Chave Allen 3mm/4mm', icon: '🔧' },
            { name: 'Nível de bolha', icon: '📏' },
            { name: 'Alicate de bico', icon: '✂️' },
            { name: 'Multímetro digital', icon: '⚡' },
            { name: 'Parafusadeira (Opcional)', icon: '🔩' },
            { name: 'Martelo', icon: '🔨' },
            { name: 'Alicates', icon: '🛠️' },
            { name: 'Ferro de solda', icon: '🌡️' },
            { name: 'Estanho', icon: '🧵' },
            { name: 'Lixa', icon: '🌫️' }
          ].map(tool => (
            <div key={tool.name} className="p-6 bg-white border border-slate-200 rounded-2xl flex items-center gap-4 hover:shadow-md transition-shadow group">
              <span className="text-3xl group-hover:scale-110 transition-transform">{tool.icon}</span>
              <span className="font-semibold text-slate-700 uppercase text-sm tracking-tight">{tool.name}</span>
            </div>
          ))}
        </div>
      );
      case SectionId.MONTAGEM: return <Content.Montagem />;
      case SectionId.DIAGRAMAS: return <Content.Diagramas />;
      case SectionId.TESTES: return <Content.Testes />;
      case SectionId.CONCLUSAO: return <Content.Conclusao />;
      default: return <Content.Capa />;
    }
  };

  return (
    <div className="antialiased">
      <Layout activeSection={activeSection} onSectionChange={setActiveSection}>
        <div className="animate-in fade-in duration-500 slide-in-from-bottom-2">
          {renderContent()}
        </div>
      </Layout>
      <AIAssistant />
    </div>
  );
};

export default App;
