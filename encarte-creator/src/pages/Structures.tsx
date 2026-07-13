import { Grid3X3 } from 'lucide-react';

export function Structures() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold font-display text-encarte-dark">Gerenciador de Estruturas</h1>
        <p className="text-gray-600 mt-2">
          Crie e gerencie estruturas de grade para organizar seus produtos no encarte.
        </p>
      </div>

      <div className="card">
        <div className="text-center py-12">
          <Grid3X3 className="h-16 w-16 text-encarte-cyan mx-auto mb-4" />
          <h2 className="text-xl font-semibold text-encarte-dark mb-2">
            Em desenvolvimento
          </h2>
          <p className="text-gray-600 max-w-md mx-auto">
            Este módulo permitirá criar estruturas personalizadas definindo linhas, colunas, 
            margens e gaps. Você poderá visualizar em tempo real como os produtos serão organizados.
          </p>
        </div>
      </div>
    </div>
  );
}
