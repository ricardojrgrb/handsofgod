import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { 
  EyeIcon, 
  ArrowDownTrayIcon, 
  TagIcon,
  UserIcon,
  CalendarIcon,
  BuildingLibraryIcon
} from '@heroicons/react/24/outline';
import { Article } from '@types/index';

interface ArticleCardProps {
  article: Article;
  compact?: boolean;
}

const ArticleCard: React.FC<ArticleCardProps> = ({ article, compact = false }) => {
  const { t } = useTranslation();

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('pt-BR');
  };

  const getLanguageFlag = (language: string) => {
    switch (language) {
      case 'pt': return '🇧🇷';
      case 'en': return '🇺🇸';
      case 'es': return '🇪🇸';
      default: return '🌐';
    }
  };

  const truncateText = (text: string, maxLength: number) => {
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength) + '...';
  };

  return (
    <div className="card hover:shadow-md transition-shadow duration-200">
      <div className="flex flex-col h-full">
        {/* Header with language flag and category */}
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center space-x-2">
            <span className="text-lg">{getLanguageFlag(article.language)}</span>
            <span className="badge badge-primary">
              {article.category.name}
            </span>
          </div>
          <div className="flex items-center space-x-4 text-sm text-gray-500">
            <div className="flex items-center space-x-1">
              <EyeIcon className="h-4 w-4" />
              <span>{article.views}</span>
            </div>
            <div className="flex items-center space-x-1">
              <ArrowDownTrayIcon className="h-4 w-4" />
              <span>{article.downloads}</span>
            </div>
          </div>
        </div>

        {/* Title */}
        <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-2">
          <Link 
            to={`/article/${article.id}`}
            className="hover:text-blue-600 transition-colors duration-200"
          >
            {compact ? truncateText(article.title, 80) : article.title}
          </Link>
        </h3>

        {/* Abstract */}
        <p className="text-gray-600 text-sm flex-1 mb-4 line-clamp-3">
          {compact ? truncateText(article.abstract, 120) : truncateText(article.abstract, 200)}
        </p>

        {/* Authors */}
        <div className="flex items-center space-x-1 mb-3">
          <UserIcon className="h-4 w-4 text-gray-400" />
          <span className="text-sm text-gray-600">
            {article.authors.map(author => author.name).join(', ')}
          </span>
        </div>

        {/* Journal and Date */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between text-sm text-gray-500 mb-3">
          {article.journal && (
            <div className="flex items-center space-x-1 mb-1 sm:mb-0">
              <BuildingLibraryIcon className="h-4 w-4" />
              <span>{article.journal.name}</span>
            </div>
          )}
          <div className="flex items-center space-x-1">
            <CalendarIcon className="h-4 w-4" />
            <span>{formatDate(article.publishedDate)}</span>
          </div>
        </div>

        {/* Keywords */}
        <div className="flex items-start space-x-2">
          <TagIcon className="h-4 w-4 text-gray-400 mt-0.5 flex-shrink-0" />
          <div className="flex flex-wrap gap-1">
            {article.keywords.slice(0, compact ? 3 : 5).map((keyword, index) => (
              <span 
                key={index}
                className="badge badge-secondary text-xs"
              >
                {keyword}
              </span>
            ))}
            {article.keywords.length > (compact ? 3 : 5) && (
              <span className="text-xs text-gray-500">
                +{article.keywords.length - (compact ? 3 : 5)} mais
              </span>
            )}
          </div>
        </div>

        {/* Footer with actions */}
        <div className="flex items-center justify-between mt-4 pt-3 border-t border-green-500/30">
          <span className="text-xs text-gray-500 font-mono">
            src: {article.sourceWebsite}
          </span>
          <div className="flex items-center space-x-2">
            <Link
              to={`/article/${article.id}`}
              className="btn-outline text-xs px-3 py-1 font-mono"
            >
              ./view
            </Link>
            {article.pdfUrl && (
              <button className="btn-primary text-xs px-3 py-1 font-mono">
                GET
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ArticleCard;