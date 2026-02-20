
import React from 'react';
import { BOM_DATA, BOM_ELETRICO_DATA, ASSEMBLY_STEPS, DIAGRAM_STUBS, MANUAL_VERSION } from '../constants.tsx';

export const Capa: React.FC = () => (
  <div className="relative text-center py-4 min-h-[60vh] flex flex-col items-center justify-start">
    <div className="absolute top-0 left-0 md:-left-10">
      <img 
        src="https://img.icons8.com/color/512/eagle.png" 
        alt="Logo SESI Eagles" 
        className="w-24 h-24 object-contain drop-shadow-lg opacity-80"
      />
    </div>

    <div className="mb-4 mt-8">
      <span className="bg-cyan-500 text-slate-950 px-4 py-1.5 rounded-full text-[10px] font-black tracking-[0.2em] uppercase shadow-lg shadow-cyan-500/20">
        Versão {MANUAL_VERSION} | Edition 2026
      </span>
    </div>

    <div className="mt-4">
      <h1 className="text-6xl md:text-7xl font-black text-slate-950 mb-2 tracking-tighter leading-tight uppercase">
        Arqueo<span className="text-cyan-500 italic">Sift</span>
      </h1>
      
      <p className="text-lg text-slate-500 font-bold uppercase tracking-widest mt-4 max-w-xl mx-auto leading-tight">
        Peneira Automática, Portátil e Sustentável
      </p>
    </div>
    
    <div className="max-w-md mx-auto mt-20 border-t-2 border-slate-100 pt-10">
      <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
        <h4 className="text-slate-950 font-black text-xs uppercase mb-1 tracking-widest">Desenvolvimento de Engenharia</h4>
        <p className="text-cyan-600 text-sm font-black tracking-widest uppercase italic">SESI EAGLES TEAM</p>
      </div>
      <p className="mt-4 text-[10px] text-slate-400 font-bold uppercase tracking-widest">Aviso: Equipamento para uso técnico e profissional</p>
    </div>

    <div className="mt-auto pt-20">
      <div className="h-1 w-12 bg-cyan-500/30 rounded-full mx-auto"></div>
    </div>
  </div>
);

export const Apresentacao: React.FC = () => (
  <article className="prose prose-slate lg:prose-lg max-w-none">
    <h3 className="text-4xl font-black mb-6 text-slate-950 border-b-4 border-cyan-500 inline-block pb-2 uppercase tracking-tighter">Objetivo do Projeto</h3>
    <p className="text-slate-800 leading-relaxed mb-6 font-medium text-lg">
      A <strong>ArqueoSift</strong> foi projetada pela equipe SESI Eagles para revolucionar a eficiência no campo. Através de automação sustentável, reduzimos o esforço humano e aumentamos a precisão na coleta de dados arqueológicos.
    </p>
    <div className="grid md:grid-cols-2 gap-8 my-10">
      <div className="bg-slate-950 p-8 rounded-3xl text-white shadow-xl border-b-4 border-cyan-500">
        <h4 className="text-cyan-400 font-black text-xl mb-3 uppercase italic">Problema Central</h4>
        <p className="text-sm text-cyan-100 opacity-90 leading-relaxed font-medium">
          O tempo gasto com a peneiração manual, devido à falta de automatização do processo de escavação, resultando em maior esforço físico dos trabalhadores e menor produtividade no processo.
        </p>
      </div>
      <div className="bg-white p-8 rounded-3xl border-2 border-cyan-500 shadow-xl">
        <h4 className="text-slate-950 font-black text-xl mb-3 uppercase italic">Inovação Eagles</h4>
        <ul className="text-sm text-slate-700 space-y-2 font-bold uppercase tracking-tight">
          <li className="flex items-center gap-2"><span className="text-cyan-500 font-black">▶</span> Peneira automática</li>
          <li className="flex items-center gap-2"><span className="text-cyan-500 font-black">▶</span> Portatibilidade</li>
          <li className="flex items-center gap-2"><span className="text-cyan-500 font-black">▶</span> Sustentabilidade</li>
        </ul>
      </div>
    </div>
  </article>
);

export const Seguranca: React.FC = () => (
  <div className="space-y-6">
    <div className="bg-cyan-50 border-l-8 border-cyan-500 p-8 rounded-2xl shadow-sm">
      <h3 className="text-2xl font-black text-cyan-950 mb-3 uppercase italic">Protocolos de Segurança</h3>
      <p className="text-cyan-900 font-medium">Embora o manual seja técnico, a segurança operacional é prioritária. Use superfícies não condutivas para instalação elétrica.</p>
    </div>
    
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {[
        { name: 'Roupas próprias para uso', icon: '🥼' },
        { name: 'Luvas', icon: '🧤' },
        { name: 'Óculos de proteção', icon: '🥽' }
      ].map(epi => (
        <div key={epi.name} className="flex flex-col items-center p-6 bg-white rounded-2xl border-2 border-slate-100 shadow-sm hover:border-cyan-500 transition-all group">
          <div className="w-16 h-16 bg-cyan-100 rounded-full flex items-center justify-center mb-4 text-3xl group-hover:bg-cyan-500 transition-colors">
             {epi.icon}
          </div>
          <span className="text-sm font-black text-slate-950 uppercase tracking-tight text-center">{epi.name}</span>
        </div>
      ))}
    </div>

    <div className="bg-slate-950 text-white p-8 rounded-3xl shadow-2xl relative overflow-hidden">
      <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/20 rounded-full -mr-10 -mt-10 animate-pulse"></div>
      <h3 className="text-2xl font-black text-cyan-400 mb-4 uppercase italic">Alertas Técnicos</h3>
      <ul className="text-slate-300 list-disc ml-5 space-y-3 font-medium">
        <li>Use ferramentas apropriadas para montagem</li>
        <li>Atenção na conexão dos cabos e estruturas</li>
      </ul>
    </div>
  </div>
);

export const BOM: React.FC = () => (
  <div className="overflow-hidden bg-white border-2 border-slate-950 rounded-3xl shadow-[12px_12px_0px_0px_rgba(6,182,212,0.3)]">
    <div className="overflow-x-auto">
      <table className="w-full text-left border-collapse min-w-[800px]">
        <thead className="bg-slate-950 text-white text-xs uppercase tracking-[0.2em]">
          <tr>
            <th className="px-6 py-5 font-black">Categoria</th>
            <th className="px-6 py-5 font-black">Item</th>
            <th className="px-6 py-5 font-black">Qtd.</th>
            <th className="px-6 py-5 font-black">Especificação</th>
            <th className="px-6 py-5 font-black">Lugar</th>
            <th className="px-6 py-5 font-black">Fotos</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100 text-sm">
          {BOM_DATA.map(item => (
            <tr key={item.id} className="hover:bg-cyan-50 transition-colors">
              <td className="px-6 py-4 font-bold text-cyan-700 uppercase">{item.category}</td>
              <td className="px-6 py-4 font-black text-slate-950 uppercase">{item.name}</td>
              <td className="px-6 py-4 text-slate-950 font-mono font-bold">{item.quantity}</td>
              <td className="px-6 py-4 text-slate-500 italic font-medium">{item.description}</td>
              <td className="px-6 py-4 font-bold text-slate-950">{item.location}</td>
              <td className="px-6 py-4 bg-slate-50/50"></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);

export const BOMEletrico: React.FC = () => (
  <div className="overflow-hidden bg-white border-2 border-cyan-500 rounded-3xl shadow-[12px_12px_0px_0px_rgba(15,23,42,0.1)]">
    <div className="overflow-x-auto">
      <table className="w-full text-left border-collapse min-w-[800px]">
        <thead className="bg-cyan-600 text-white text-xs uppercase tracking-[0.2em]">
          <tr>
            <th className="px-6 py-5 font-black">Categoria</th>
            <th className="px-6 py-5 font-black">Item</th>
            <th className="px-6 py-5 font-black">Qtd.</th>
            <th className="px-6 py-5 font-black">Especificação</th>
            <th className="px-6 py-5 font-black">Lugar</th>
            <th className="px-6 py-5 font-black">Fotos</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100 text-sm">
          {BOM_ELETRICO_DATA.map(item => (
            <tr key={item.id} className="hover:bg-cyan-50 transition-colors">
              <td className="px-6 py-4 font-bold text-cyan-700 uppercase">{item.category}</td>
              <td className="px-6 py-4 font-black text-slate-950 uppercase">{item.name}</td>
              <td className="px-6 py-4 text-slate-950 font-mono font-bold">{item.quantity}</td>
              <td className="px-6 py-4 text-slate-500 italic font-medium">{item.description}</td>
              <td className="px-6 py-4 font-bold text-slate-950">{item.location}</td>
              <td className="px-6 py-4 bg-slate-50/50"></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);

export const Montagem: React.FC = () => (
  <div className="space-y-12">
    {ASSEMBLY_STEPS.map((step, idx) => (
      <div key={step.id} className="relative pl-16">
        <div className="absolute left-0 top-0 w-12 h-12 bg-slate-950 text-cyan-400 rounded-2xl flex items-center justify-center font-black text-xl rotate-3 shadow-lg border-2 border-cyan-500/30">
          {idx + 1}
        </div>
        <h3 className="text-2xl font-black text-slate-950 mb-3 uppercase tracking-tight italic">{step.title}</h3>
        <p className="text-slate-700 leading-relaxed mb-6 font-medium text-lg">{step.description}</p>
        
        <div className="flex flex-col gap-6">
          {step.tips && (
            <div className="bg-cyan-950 text-white text-sm p-5 rounded-2xl border-b-4 border-cyan-500 flex gap-4 shadow-lg">
              <span className="text-2xl">💡</span>
              <p className="font-medium">{step.tips}</p>
            </div>
          )}
          {step.diagramReference && (
            <div className="w-full aspect-video bg-white border-2 border-slate-200 rounded-3xl shadow-sm transition-all hover:border-cyan-200">
              {/* Espaço em branco reservado para inserção de imagem */}
            </div>
          )}
        </div>
      </div>
    ))}
  </div>
);

export const Diagramas: React.FC = () => (
  <div className="space-y-12">
    <div className="bg-white p-8 rounded-[2.5rem] border-2 border-slate-100 shadow-sm">
      <h4 className="text-slate-950 font-black text-lg uppercase mb-4 tracking-tight italic border-l-4 border-cyan-500 pl-4">Esquemas de Montagem Mecânica</h4>
      <div className="w-full aspect-[16/9] bg-slate-50 border-2 border-dashed border-slate-200 rounded-[2rem] flex items-center justify-center">
        <span className="text-slate-400 font-bold uppercase tracking-widest text-xs">Aguardando Imagem Técnica</span>
      </div>
    </div>
    
    <div className="bg-white p-8 rounded-[2.5rem] border-2 border-slate-100 shadow-sm">
      <h4 className="text-slate-950 font-black text-lg uppercase mb-4 tracking-tight italic border-l-4 border-cyan-500 pl-4">Esquemas Elétricos e de Potência</h4>
      <div className="w-full aspect-[16/9] bg-slate-50 border-2 border-dashed border-slate-200 rounded-[2rem] flex items-center justify-center">
        <span className="text-slate-400 font-bold uppercase tracking-widest text-xs">Aguardando Imagem Técnica</span>
      </div>
    </div>

    <div className="bg-white p-8 rounded-[2.5rem] border-2 border-slate-100 shadow-sm">
      <h4 className="text-slate-950 font-black text-lg uppercase mb-4 tracking-tight italic border-l-4 border-cyan-500 pl-4">Diagramas eletrônicos do software</h4>
      <p className="text-slate-500 text-sm mb-6 font-medium">Representação das conexões lógicas entre Arduino Nano, Display TFT e sensores de monitoramento.</p>
      <div className="w-full aspect-[16/9] bg-slate-50 border-2 border-dashed border-slate-200 rounded-[2rem] flex items-center justify-center">
        <span className="text-slate-400 font-bold uppercase tracking-widest text-xs">Aguardando Imagem Técnica</span>
      </div>
    </div>
  </div>
);

export const Testes: React.FC = () => (
  <div className="grid gap-6">
    {[
      { title: 'Estabilidade de Frequência', desc: 'Sintonizem o controlador para mante-lo estavel. Verifique se as molas absorvem o impacto e mantém a vibração' },
      { title: 'Carga Máxima Estática', desc: 'Teste com diferentes granulaturas de solo. A estrutura devem se manter estaveis' },
      { title: 'Eficiência Fotovoltaica', desc: 'Posicione o painel no sol. O controlador deve indicar um fluxo estavel' }
    ].map(test => (
      <div key={test.title} className="group bg-white p-8 rounded-3xl border-2 border-slate-100 shadow-md hover:border-cyan-500 hover:shadow-cyan-100 transition-all flex gap-6 items-start">
        <div className="w-8 h-8 rounded-lg border-4 border-cyan-500 flex-shrink-0 group-hover:bg-cyan-500 transition-all"></div>
        <div>
          <h4 className="font-black text-slate-950 text-xl mb-2 uppercase italic">{test.title}</h4>
          <p className="text-slate-600 font-medium leading-relaxed">{test.desc}</p>
        </div>
      </div>
    ))}
  </div>
);

export const Conclusao: React.FC = () => (
  <div className="bg-cyan-500 text-slate-950 p-12 rounded-[3rem] relative overflow-hidden shadow-2xl border-4 border-slate-950">
    <div className="absolute -bottom-10 -right-10 p-8 opacity-10 rotate-12">
      <img src="https://img.icons8.com/color/512/eagle.png" className="w-96 h-96 grayscale invert" alt="" />
    </div>
    <div className="relative z-10">
      <h3 className="text-5xl font-black mb-8 uppercase italic tracking-tighter">Arqueosift em campo</h3>
      <p className="text-xl leading-relaxed mb-8 font-black text-slate-950 drop-shadow-sm">
        O arqueosift é uma ferramenta eficaz em campo, focado na otimização do processo de peneiração e o tempo das escavações
      </p>
      <div className="flex justify-between items-end flex-wrap gap-6">
        <div>
          <p className="font-black text-slate-900 uppercase tracking-widest text-xs mb-1">Status de Sistema:</p>
          <div className="bg-slate-950 text-cyan-400 px-4 py-2 rounded-xl font-mono text-sm inline-block shadow-lg border border-cyan-500/50 uppercase">
            Eagles, EDITION 2026
          </div>
        </div>
      </div>
    </div>
  </div>
);
