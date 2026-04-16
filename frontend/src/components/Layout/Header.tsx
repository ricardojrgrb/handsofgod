import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { MagnifyingGlassIcon, BookOpenIcon } from '@heroicons/react/24/outline';
import LanguageSelector from '@components/UI/LanguageSelector';
import SimpleLogo from '@components/UI/SimpleLogo';

const Header: React.FC = () => {
  const { t } = useTranslation();
  const location = useLocation();

  const navigation = [
    { name: t('navigation.home'), href: '/', icon: BookOpenIcon },
    { name: t('navigation.search'), href: '/search', icon: MagnifyingGlassIcon },
    { name: t('navigation.about'), href: '/about' },
  ];

  const isActive = (path: string) => {
    if (path === '/') {
      return location.pathname === '/';
    }
    return location.pathname.startsWith(path);
  };

  return (
    <header className="bg-black border-b border-green-500/30 terminal-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center">
            <Link to="/" className="flex items-center space-x-3">
              <SimpleLogo />
              <span className="text-lg font-bold text-green-400 font-mono terminal-glow">
                Hands of God
              </span>
            </Link>
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex items-center space-x-6">
            {navigation.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium font-mono transition-all duration-200 ${
                    isActive(item.href)
                      ? 'text-green-300 bg-green-500/20 border border-green-500/50 terminal-glow'
                      : 'text-green-400 hover:text-green-300 hover:bg-green-500/10 hover:border-green-500/30 border border-transparent'
                  }`}
                >
                  {Icon && <Icon className="h-4 w-4" />}
                  <span>{item.name}</span>
                </Link>
              );
            })}
          </nav>

          {/* Language selector */}
          <div className="flex items-center space-x-4">
            <LanguageSelector />
            
            {/* Mobile menu button */}
            <div className="md:hidden">
              <button
                type="button"
                className="text-green-400 hover:text-green-300 hover:bg-green-500/10 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-green-500 p-2 rounded-md border border-green-500/30 hover:border-green-400 transition-all duration-200"
                aria-controls="mobile-menu"
                aria-expanded="false"
              >
                <span className="sr-only">Open main menu</span>
                <svg className="block h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        <div className="md:hidden" id="mobile-menu">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 border-t border-green-500/30">
            {navigation.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`flex items-center space-x-2 px-3 py-2 rounded-md text-base font-medium font-mono transition-all duration-200 ${
                    isActive(item.href)
                      ? 'text-green-300 bg-green-500/20 border border-green-500/50'
                      : 'text-green-400 hover:text-green-300 hover:bg-green-500/10'
                  }`}
                >
                  {Icon && <Icon className="h-5 w-5" />}
                  <span>{item.name}</span>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;