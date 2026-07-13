import { Image } from 'lucide-react';

export function Models() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold font-display text-encarte-dark">Gerenciador de Modelos</h1>
        <p className="text-gray-600 mt-2">
          Gerencie a aparência visual dos seus encartes: fundos, frames de preço e elementos decorativos.
        </p>
      </div>

      <div className="card">
        <div className="text-center py-12">
          <Image className="h-16 w-16 text-encarte-cyan mx-auto mb-4" />
          <h2 className="text-xl font-semibold text-encarte-dark mb-2">
            Em desenvolvimento
          </h2>
          <p className="text-gray-600 max-w-md mx-auto">
            Este módulo permitirá upload de imagens de fundo, frames de preço, 
            definição de fontes e cores temáticas para seus encartes.
          </p>
        </div>
      </div>
    </div>
  );
}
