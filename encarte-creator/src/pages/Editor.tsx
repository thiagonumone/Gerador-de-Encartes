import { PenTool } from 'lucide-react';

export function Editor() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold font-display text-encarte-dark">Editor Visual</h1>
        <p className="text-gray-600 mt-2">
          Combine modelos e estruturas, importe produtos e visualize no canvas.
        </p>
      </div>

      <div className="card">
        <div className="text-center py-12">
          <PenTool className="h-16 w-16 text-encarte-cyan mx-auto mb-4" />
          <h2 className="text-xl font-semibold text-encarte-dark mb-2">
            Em desenvolvimento
          </h2>
          <p className="text-gray-600 max-w-md mx-auto">
            Este módulo terá um canvas interativo com Fabric.js onde você poderá 
            combinar modelos e estruturas, importar listas de produtos e exportar 
            o resultado final em PNG, JPG ou PDF.
          </p>
        </div>
      </div>
    </div>
  );
}
