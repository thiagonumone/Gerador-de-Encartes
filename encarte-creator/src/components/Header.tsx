import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, Grid3X3, Image, PenTool, ShoppingCart } from 'lucide-react';

const navigation = [
  { name: 'Dashboard', href: '/', icon: LayoutDashboard },
  { name: 'Estruturas', href: '/structures', icon: Grid3X3 },
  { name: 'Modelos', href: '/models', icon: Image },
  { name: 'Editor', href: '/editor', icon: PenTool },
];

export function Header() {
  const location = useLocation();

  return (
    <header className="bg-encarte-dark text-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <ShoppingCart className="h-8 w-8 text-encarte-cyan" />
            <div>
              <h1 className="text-xl font-bold font-display">Encarte Creator</h1>
              <p className="text-xs text-gray-400">Automação de Encartes Promocionais</p>
            </div>
          </div>

          {/* Navegação */}
          <nav className="flex space-x-1">
            {navigation.map((item) => {
              const isActive = location.pathname === item.href;
              const Icon = item.icon;

              return (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`flex items-center px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200 ${
                    isActive
                      ? 'bg-encarte-cyan text-encarte-dark'
                      : 'text-gray-300 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  <Icon className="h-5 w-5 mr-2" />
                  {item.name}
                </Link>
              );
            })}
          </nav>
        </div>
      </div>
    </header>
  );
}
