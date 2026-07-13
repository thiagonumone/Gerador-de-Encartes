import { Link } from 'react-router-dom';
import { Grid3X3, Image, PenTool, ArrowRight } from 'lucide-react';

const modules = [
  {
    name: 'Estruturas',
    description: 'Crie e gerencie estruturas de grade para organizar seus produtos. Defina linhas, colunas, margens e gaps.',
    icon: Grid3X3,
    href: '/structures',
    color: 'bg-blue-500',
    features: ['Grid personalizável', 'Múltiplas estruturas', 'Preview em tempo real'],
  },
  {
    name: 'Modelos',
    description: 'Gerencie a aparência visual dos seus encartes. Upload de fundos, frames de preço e elementos decorativos.',
    icon: Image,
    href: '/models',
    color: 'bg-purple-500',
    features: ['Fundos temáticos', 'Frames de preço', 'Fontes customizadas'],
  },
  {
    name: 'Editor',
    description: 'Combine modelos e estruturas, importe sua lista de produtos e visualize o resultado final no canvas.',
    icon: PenTool,
    href: '/editor',
    color: 'bg-green-500',
    features: ['Canvas interativo', 'Importação em lote', 'Exportação PNG/PDF'],
  },
];

export function Dashboard() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto">
        <h1 className="text-4xl font-bold font-display text-encarte-dark mb-4">
          Criador de Encartes Promocionais
        </h1>
        <p className="text-lg text-gray-600 mb-6">
          Automatize a criação de encartes de supermercado separando <strong className="text-encarte-blue">Aparência (Modelo)</strong> de <strong className="text-encarte-cyan">Layout (Estrutura)</strong>.
        </p>
        <div className="bg-white rounded-xl p-6 shadow-md border border-gray-100">
          <h2 className="text-lg font-semibold text-encarte-dark mb-3">💡 Conceito Central</h2>
          <p className="text-gray-600 text-sm leading-relaxed">
            Use o <strong>MESMO modelo</strong> com <strong>DIFERENTES estruturas</strong>. 
            Exemplo: O modelo "Quarta da Carne" pode ser usado com uma estrutura 3x3 para 9 produtos 
            ou 4x6 para 24 produtos - mesma aparência, quantidades diferentes!
          </p>
        </div>
      </div>

      {/* Modules Grid */}
      <div className="grid md:grid-cols-3 gap-6">
        {modules.map((module) => {
          const Icon = module.icon;

          return (
            <Link
              key={module.name}
              to={module.href}
              className="group card hover:border-encarte-cyan/50 transition-all duration-200"
            >
              <div className={`${module.color} w-14 h-14 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-200`}>
                <Icon className="h-7 w-7 text-white" />
              </div>

              <h3 className="text-xl font-bold text-encarte-dark mb-2 group-hover:text-encarte-blue transition-colors">
                {module.name}
              </h3>

              <p className="text-gray-600 text-sm mb-4 leading-relaxed">
                {module.description}
              </p>

              <ul className="space-y-2 mb-4">
                {module.features.map((feature) => (
                  <li key={feature} className="flex items-center text-xs text-gray-500">
                    <div className="w-1.5 h-1.5 bg-encarte-cyan rounded-full mr-2" />
                    {feature}
                  </li>
                ))}
              </ul>

              <div className="flex items-center text-encarte-blue font-medium text-sm group-hover:translate-x-1 transition-transform">
                Acessar módulo
                <ArrowRight className="h-4 w-4 ml-1" />
              </div>
            </Link>
          );
        })}
      </div>

      {/* Info Section */}
      <div className="bg-gradient-to-r from-encarte-blue to-purple-600 rounded-xl p-8 text-white shadow-lg">
        <h2 className="text-2xl font-bold font-display mb-4">🚀 Como Funciona?</h2>
        <div className="grid md:grid-cols-4 gap-4">
          <div className="text-center">
            <div className="bg-white/20 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3 font-bold text-lg">
              1
            </div>
            <p className="text-sm font-medium">Escolha um Modelo</p>
            <p className="text-xs text-white/80 mt-1">Aparência visual do encarte</p>
          </div>
          <div className="text-center">
            <div className="bg-white/20 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3 font-bold text-lg">
              2
            </div>
            <p className="text-sm font-medium">Defina a Estrutura</p>
            <p className="text-xs text-white/80 mt-1">Grade de organização</p>
          </div>
          <div className="text-center">
            <div className="bg-white/20 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3 font-bold text-lg">
              3
            </div>
            <p className="text-sm font-medium">Importe Produtos</p>
            <p className="text-xs text-white/80 mt-1">Lista formatada em CSV</p>
          </div>
          <div className="text-center">
            <div className="bg-white/20 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3 font-bold text-lg">
              4
            </div>
            <p className="text-sm font-medium">Exporte</p>
            <p className="text-xs text-white/80 mt-1">PNG, JPG ou PDF</p>
          </div>
        </div>
      </div>
    </div>
  );
}
