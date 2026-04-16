import React from 'react';
import { useSearchParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

const Search: React.FC = () => {
  const { t } = useTranslation();
  const [searchParams] = useSearchParams();
  const query = searchParams.get('query') || '';

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-green-400 mb-4 font-mono terminal-glow">
          {t('search.title')}
        </h1>
        
        {/* Terminal Search Input */}
        <div className="max-w-2xl terminal-border bg-gray-900 rounded-lg p-3">
          <div className="flex items-center text-green-400 font-mono text-sm mb-2">
            <span className="text-yellow-400">guest@handsofgod:~$</span>
            <span className="ml-2 text-green-400">search --interactive</span>
          </div>
          <input
            type="text"
            className="input w-full bg-transparent border-0 focus:ring-0 focus:border-0 font-mono"
            placeholder={t('search.placeholder')}
            defaultValue={query}
          />
        </div>
      </div>

      {/* Placeholder content */}
      <div className="text-center py-20 terminal-border bg-gray-900/50 rounded-lg">
        <p className="text-green-400 text-lg font-mono terminal-glow">
          {t('search.title')} - Em desenvolvimento
        </p>
        <p className="text-gray-400 mt-2 font-mono">
          {'>'} Funcionalidade de busca será implementada em breve
        </p>
        <div className="mt-4 text-green-400 font-mono animate-blink">
          ▌
        </div>
      </div>
    </div>
  );
};

export default Search;