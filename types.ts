
export enum SectionId {
  CAPA = 'capa',
  APRESENTACAO = 'apresentacao',
  BOM = 'bom',
  BOM_ELETRICO = 'bom_eletrico',
  SEGURANCA = 'seguranca',
  FERRAMENTAS = 'ferramentas',
  MONTAGEM = 'montagem',
  DIAGRAMAS = 'diagramas',
  TESTES = 'testes',
  CONCLUSAO = 'conclusao'
}

export interface BOMItem {
  id: string;
  category: string;
  name: string;
  quantity: string;
  description: string;
  location: string;
}

export interface AssemblyStep {
  id: number;
  title: string;
  description: string;
  tips?: string;
  diagramReference?: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}
