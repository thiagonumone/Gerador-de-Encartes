export interface Structure {
  id: string;
  name: string;
  columns: number;
  rows: number;
  marginTop: number;    // Espaço para cabeçalho (ex: 340px)
  marginBottom: number; // Espaço para rodapé (ex: 160px)
  marginLeft: number;   // Margem lateral esquerda (ex: 20px)
  marginRight: number;  // Margem lateral direita (ex: 20px)
  gap: number;          // Espaçamento entre slots (ex: 25px)
  slotWidth: number;    // Largura de cada slot
  slotHeight: number;   // Altura de cada slot
  canvasWidth: number;  // Largura total do canvas
  canvasHeight: number; // Altura total do canvas
  createdAt: Date;
  updatedAt: Date;
}

export interface Model {
  id: string;
  name: string;
  backgroundImage?: string;      // URL ou base64 da imagem de fundo
  priceFrame?: string;           // URL ou base64 do frame de preço
  fontFamily: string;            // Fonte principal
  priceFontFamily: string;       // Fonte do preço
  primaryColor: string;          // Cor primária
  secondaryColor: string;        // Cor secundária
  textColor: string;             // Cor do texto
  priceColor: string;            // Cor do preço
  decorativeElements?: string[]; // Elementos decorativos (selos, logos, etc.)
  createdAt: Date;
  updatedAt: Date;
}

export interface Product {
  id: string;
  name: string;
  priceReal: number;      // Parte inteira do preço (ex: 26)
  priceCents: number;     // Parte decimal do preço (ex: 98)
  unit: string;           // Unidade (KG, UN, PCT, etc.)
  imageUrl?: string;      // URL ou base64 da imagem do produto
  description?: string;   // Descrição adicional
}

export interface ProductSlot {
  id: string;
  structureId: string;
  modelId: string;
  product?: Product;
  position: {
    column: number;
    row: number;
    x: number;
    y: number;
  };
  customOffset?: {
    x: number;
    y: number;
  };
}

export interface EncartePage {
  id: string;
  structureId: string;
  modelId: string;
  slots: ProductSlot[];
  pageNumber: number;
}

export interface EncarteProject {
  id: string;
  name: string;
  pages: EncartePage[];
  createdAt: Date;
  updatedAt: Date;
}

// Tipo para o parser de lista de produtos
export interface ParsedProductLine {
  name: string;
  priceReal: number;
  priceCents: number;
  unit: string;
  rawLine: string;
  isValid: boolean;
  error?: string;
}
