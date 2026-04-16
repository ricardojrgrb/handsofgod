import React from 'react';
import { useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

const ArticleDetails: React.FC = () => {
  const { t } = useTranslation();
  const { id } = useParams<{ id: string }>();

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-green-400 mb-4 font-mono terminal-glow">
          {t('article.title')} {id}
        </h1>
      </div>

      {/* Terminal content */}
      <div className="text-center py-20 terminal-border bg-gray-900/50 rounded-lg">
        <p className="text-green-400 text-lg font-mono terminal-glow">
          {'>'} Article Details - Em desenvolvimento
        </p>
        <p className="text-gray-400 mt-2 font-mono">
          {'>'} Página de detalhes será implementada em breve
        </p>
        <p className="text-yellow-400 mt-1 font-mono">
          {'>'} Article ID: {id}
        </p>
        <div className="mt-4 text-green-400 font-mono animate-blink">
          ▌
        </div>
      </div>
    </div>
  );
};

export default ArticleDetails;