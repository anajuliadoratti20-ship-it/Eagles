
import React from 'react';
import { SECTIONS } from '../constants.tsx';
import { SectionId } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  activeSection: SectionId;
  onSectionChange: (id: SectionId) => void;
}

const Layout: React.FC<LayoutProps> = ({ children, activeSection, onSectionChange }) => {
  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden">
      {/* Sidebar */}
      <aside className="w-72 bg-slate-950 text-slate-300 flex flex-col shadow-2xl z-20 transition-all duration-300 md:translate-x-0 -translate-x-full fixed md:relative h-full">
        <div className="p-6 border-b border-cyan-900/30">
          <h1 className="text-2xl font-bold text-white flex items-center gap-2 uppercase">
            <span className="text-cyan-400">Arqueo</span>sift
          </h1>
          <p className="text-xs text-cyan-500/70 mt-1 tracking-widest font-semibold italic uppercase">Manual do Usuário</p>
        </div>
        
        <nav className="flex-1 overflow-y-auto p-4 space-y-1 custom-scrollbar">
          {SECTIONS.map((section) => (
            <button
              key={section.id}
              onClick={() => onSectionChange(section.id)}
              className={`w-full text-left px-4 py-3 rounded-lg transition-all text-sm font-medium ${
                activeSection === section.id
                  ? 'bg-cyan-600 text-white shadow-lg shadow-cyan-900/40'
                  : 'hover:bg-cyan-900/30 hover:text-cyan-400'
              }`}
            >
              {section.title}
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-cyan-900/30">
          <div className="bg-cyan-900/20 rounded-lg p-3 text-[10px] text-cyan-700 font-medium uppercase">
            © 2024 Projeto ArqueoSift. <br/>
            SESI Eagles - Open Hardware.
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 h-full relative">
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-8 sticky top-0 z-10">
          <h2 className="text-slate-950 font-bold tracking-wide text-sm uppercase">
            {SECTIONS.find(s => s.id === activeSection)?.title}
          </h2>
          <div className="flex items-center gap-4">
            <span className="text-xs bg-cyan-100 text-cyan-800 px-3 py-1 rounded-full font-bold border border-cyan-200 uppercase">
              v1.0
            </span>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-8 lg:px-20 pb-24 scroll-smooth">
          <div className="max-w-4xl mx-auto">
            {children}
          </div>
        </div>
      </main>
    </div>
  );
};

export default Layout;
