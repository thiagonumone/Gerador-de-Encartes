import { Structure } from '@types/index';

/**
 * Calcula as posições de todos os slots em uma estrutura
 */
export function calculateSlotPositions(structure: Structure) {
  const positions: Array<{
    column: number;
    row: number;
    x: number;
    y: number;
  }> = [];

  const availableWidth = structure.canvasWidth - structure.marginLeft - structure.marginRight;
  const availableHeight = structure.canvasHeight - structure.marginTop - structure.marginBottom;

  // Calcular largura e altura dos slots baseado no espaço disponível
  const totalGapWidth = (structure.columns - 1) * structure.gap;
  const totalGapHeight = (structure.rows - 1) * structure.gap;

  const slotWidth = (availableWidth - totalGapWidth) / structure.columns;
  const slotHeight = (availableHeight - totalGapHeight) / structure.rows;

  for (let row = 0; row < structure.rows; row++) {
    for (let col = 0; col < structure.columns; col++) {
      const x = structure.marginLeft + (col * (slotWidth + structure.gap));
      const y = structure.marginTop + (row * (slotHeight + structure.gap));

      positions.push({
        column: col,
        row,
        x,
        y,
      });
    }
  }

  return {
    positions,
    slotWidth,
    slotHeight,
  };
}

/**
 * Calcula a posição de um slot específico
 */
export function calculateSingleSlotPosition(
  structure: Structure,
  column: number,
  row: number,
  slotWidth: number,
  slotHeight: number
) {
  const x = structure.marginLeft + (column * (slotWidth + structure.gap));
  const y = structure.marginTop + (row * (slotHeight + structure.gap));

  return { x, y };
}

/**
 * Valida se uma estrutura é válida
 */
export function validateStructure(structure: Partial<Structure>): string[] {
  const errors: string[] = [];

  if (!structure.columns || structure.columns < 1) {
    errors.push('Número de colunas deve ser pelo menos 1');
  }

  if (!structure.rows || structure.rows < 1) {
    errors.push('Número de linhas deve ser pelo menos 1');
  }

  if (!structure.canvasWidth || structure.canvasWidth < 100) {
    errors.push('Largura do canvas deve ser pelo menos 100px');
  }

  if (!structure.canvasHeight || structure.canvasHeight < 100) {
    errors.push('Altura do canvas deve ser pelo menos 100px');
  }

  if (structure.marginTop && structure.marginTop < 0) {
    errors.push('Margem superior não pode ser negativa');
  }

  if (structure.marginBottom && structure.marginBottom < 0) {
    errors.push('Margem inferior não pode ser negativa');
  }

  if (structure.gap && structure.gap < 0) {
    errors.push('Gap não pode ser negativo');
  }

  // Verificar se as margens não ultrapassam o canvas
  const totalHorizontalMargins = (structure.marginLeft || 0) + (structure.marginRight || 0);
  const totalVerticalMargins = (structure.marginTop || 0) + (structure.marginBottom || 0);

  if (totalHorizontalMargins >= (structure.canvasWidth || 0)) {
    errors.push('Margens laterais somadas não podem ultrapassar a largura do canvas');
  }

  if (totalVerticalMargins >= (structure.canvasHeight || 0)) {
    errors.push('Margens superior e inferior somadas não podem ultrapassar a altura do canvas');
  }

  return errors;
}

/**
 * Gera um ID único
 */
export function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}

/**
 * Formata preço para exibição (separa reais e centavos)
 */
export function formatPrice(price: number): { real: number; cents: number } {
  const priceInCents = Math.round(price * 100);
  const real = Math.floor(priceInCents / 100);
  const cents = priceInCents % 100;

  return { real, cents };
}

/**
 * Parse de linha de produto no formato: nome,preco,unidade
 */
export function parseProductLine(line: string) {
  const trimmedLine = line.trim();
  
  if (!trimmedLine) {
    return { isValid: false, error: 'Linha vazia' };
  }

  // Dividir por vírgula, mas considerar que o preço tem vírgula decimal
  // Formato esperado: "Arroz Cocal 5Kg,26,98,UN"
  const parts = trimmedLine.split(',');

  if (parts.length < 4) {
    return { 
      isValid: false, 
      error: `Formato inválido. Esperado: nome,preco_reais,preco_centavos,unidade. Recebido: ${trimmedLine}` 
    };
  }

  // O nome pode conter vírgulas, então pegamos tudo antes das últimas 3 partes
  const unit = parts[parts.length - 1];
  const centsStr = parts[parts.length - 2];
  const realStr = parts[parts.length - 3];
  const name = parts.slice(0, parts.length - 3).join(',');

  const priceReal = parseInt(realStr, 10);
  const priceCents = parseInt(centsStr, 10);

  if (isNaN(priceReal) || isNaN(priceCents)) {
    return { 
      isValid: false, 
      error: `Preço inválido. Recebido: ${realStr},${centsStr}` 
    };
  }

  return {
    isValid: true,
    name: name.trim(),
    priceReal,
    priceCents,
    unit: unit.trim().toUpperCase(),
    rawLine: trimmedLine,
  };
}

/**
 * Parse de lista completa de produtos
 */
export function parseProductList(text: string) {
  const lines = text.split('\n').filter(line => line.trim());
  const products = [];
  const errors = [];

  for (const line of lines) {
    const result = parseProductLine(line);
    
    if (result.isValid) {
      products.push({
        id: generateId(),
        name: result.name,
        priceReal: result.priceReal,
        priceCents: result.priceCents,
        unit: result.unit,
      });
    } else {
      errors.push({
        line,
        error: result.error,
      });
    }
  }

  return { products, errors };
}
