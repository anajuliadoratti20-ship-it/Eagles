
import React from 'react';
import { BOMItem, AssemblyStep, SectionId } from './types';

export const MANUAL_VERSION = "v1.0";

export const SECTIONS = [
  { id: SectionId.CAPA, title: 'Capa' },
  { id: SectionId.APRESENTACAO, title: 'Apresentação' },
  { id: SectionId.BOM, title: 'Lista de componentes estrutura' },
  { id: SectionId.BOM_ELETRICO, title: 'Lista de componentes elétricos' },
  { id: SectionId.SEGURANCA, title: 'Segurança' },
  { id: SectionId.FERRAMENTAS, title: 'Ferramentas' },
  { id: SectionId.MONTAGEM, title: 'Passo a Passo' },
  { id: SectionId.DIAGRAMAS, title: 'Esquemas Técnicos' },
  { id: SectionId.TESTES, title: 'Testes Pós-Montagem' },
  { id: SectionId.CONCLUSAO, title: 'Considerações Finais' },
];

export const BOM_DATA: BOMItem[] = [
  { id: 'S1', category: 'ESTRUTURA', name: 'Tubos cilíndricos de Aço', quantity: '12', description: '56cm de altura, 16mm de espessura.', location: 'Loja de materiais de construção, Depósitos de ferro e aço e serralherias' },
  { id: 'S2', category: 'ESTRUTURA', name: 'Parafuso Allen normal', quantity: '24', description: 'Especificação 4mm.', location: 'Loja de materiais de construção, Depósitos de ferro e aço e serralherias' },
  { id: 'S3', category: 'ESTRUTURA', name: 'Parafuso ALLEN CABEÇA CHATA', quantity: '4', description: 'Especificação 3mm.', location: 'Loja de materiais de construção, Depósitos de ferro e aço e serralherias' },
  { id: 'S4', category: 'ESTRUTURA', name: 'Porca Sextavada', quantity: '4', description: 'Especificação 15mm.', location: 'Loja de materiais de construção, Depósitos de ferro e aço e serralherias' },
  { id: 'S5', category: 'ESTRUTURA', name: 'Botão de aperto de mão estrela', quantity: '4', description: 'Especificação 44mm por 26mm.', location: 'Loja de materiais de construção, Depósitos de ferro e aço e serralherias' },
  { id: 'S6', category: 'ESTRUTURA', name: 'Molas de suspenção', quantity: '4', description: '13mm de espessura e 3cm de altura.', location: 'Loja de materiais de construção, Depósitos de ferro e aço e serralherias' },
  { id: 'S7', category: 'ESTRUTURA', name: 'suporte para motor', quantity: '4', description: 'prototipagem na impressora.', location: 'Link' },
  { id: 'S8', category: 'ESTRUTURA', name: 'CONEXÃO TUBULAR', quantity: '4', description: 'prototipagem na impressora.', location: 'Link' },
  { id: 'S9', category: 'ESTRUTURA', name: 'Malha feijão', quantity: '1', description: 'malha de 2mm, 48cm, material nylon.', location: 'lojas de ferragens, agropecurárias e varejistas online' },
];

export const BOM_ELETRICO_DATA: BOMItem[] = [
  { id: 'E1', category: 'Energia', name: 'Painel solar portatil', quantity: '2', description: '12v e 500w', location: 'Mercado livre' },
  { id: 'E2', category: 'Controle', name: 'Motor de rotação', quantity: '4', description: '6500rpm', location: 'Mercado Livre' },
  { id: 'E3', category: 'Armazenamento', name: 'Bateria de litium', quantity: '1', description: '1 bateria com 3 células', location: 'Mercado Livre' },
  { id: 'V1', category: 'visor', name: 'Display TFT', quantity: '1', description: '3.5 polegadas', location: 'Mercado livre' },
  { id: 'E4', category: 'Controle', name: 'arduino', quantity: '1', description: 'Arduino NANO', location: 'Mercado livre' },
  { id: 'E5', category: 'Proteção', name: 'placa BMS', quantity: '1', description: 'Proteção contra acidentes', location: 'Mercado Livre' },
];

export const ASSEMBLY_STEPS: AssemblyStep[] = [
  {
    id: 1,
    title: 'Montagem da Estrutura Base',
    description: 'Una os tubos cilíndricos de aço utilizando as conexões tubulares impressas em 3D e os parafusos Allen de 4mm. Certifique-se de manter o alinhamento vertical conforme o projeto.',
    tips: 'Não aperte os parafusos totalmente até que todos os tubos estejam conectados às juntas.',
    diagramReference: 'IMG-01'
  },
  {
    id: 2,
    title: 'Instalação dos Pés Reguláveis',
    description: 'Rosqueie os botões de aperto nos tubos verticais. Eles permitem o nivelamento em terrenos irregulares.',
    diagramReference: 'IMG-02'
  },
  {
    id: 3,
    title: 'Instalação do sistema de vibração',
    description: "Instale os motores nos suportes impressos em 3D e encaixe as molas 'em cima' do motor, utilizando os parafusos Allen 3mm.",
    tips: 'Certifique-se de que os motores estejam firmemente fixados para evitar ruídos excessivos.',
    diagramReference: 'IMG-03'
  },
  {
    id: 4,
    title: 'Fixação da Peneira',
    description: 'Posicione o quadro da peneira sobre as molas instaladas. Fixe a malha feijão de nylon no quadro utilizando os parafusos Allen de 4mm, garantindo uma superfície plana e tensionada.',
    tips: 'A malha deve estar bem esticada para otimizar o processo de filtragem.',
    diagramReference: 'IMG-04'
  },
  {
    id: 5,
    title: 'Conexão do sistema de energia',
    description: 'Conecte o motor ao controlador de carga. Conecte painel solar à bateria.',
    tips: 'Sempre siga as polaridades indicadas para evitar danos aos componentes eletrônicos.',
    diagramReference: 'IMG-05'
  }
];

export const DIAGRAM_STUBS = {
  MECHANICAL: 'Espaço em branco para imagem técnica.',
  WIRING: 'Espaço em branco para imagem técnica.',
  STRUCTURE: 'Espaço em branco para imagem técnica.'
};
