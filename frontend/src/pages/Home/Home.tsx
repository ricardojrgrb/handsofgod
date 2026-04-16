import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useQuery } from '@tanstack/react-query';
import { MagnifyingGlassIcon, BookOpenIcon } from '@heroicons/react/24/outline';
import { ApiService } from '@services/api';
import ArticleCard from '@components/Article/ArticleCard';
import Logo from '@components/UI/Logo';
import { Article } from '@types/index';

const Home: React.FC = () => {
  const { t } = useTranslation();

  // Fetch recent articles
  const { data: articles = [], isLoading, error } = useQuery({
    queryKey: ['articles', 'recent'],
    queryFn: ApiService.getAllArticles,
  });

  // Get featured articles (first 3)
  const featuredArticles = articles.slice(0, 3);
  const recentArticles = articles.slice(0, 6);

  const stats = [
    { name: t('home.stats.total_articles'), value: articles.length },
    { name: t('home.stats.languages'), value: 3 },
    { name: t('home.stats.categories'), value: 4 },
  ];

  return (
    <div className="min-h-screen bg-black">
      {/* Hero Section */}
      <section className="bg-black py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            {/* Logo ASCII */}
            <div className="flex justify-center mb-8">
              <Logo size="md" />
            </div>
            
            <h1 className="text-4xl font-bold font-mono tracking-tight text-green-400 sm:text-6xl terminal-glow animate-pulse-green">
              {t('home.title')}
            </h1>
            <p className="mt-6 text-xl text-gray-400 max-w-3xl mx-auto font-mono">
              {t('home.subtitle')}
            </p>
            
            {/* Terminal Search Bar */}
            <div className="mt-10 max-w-2xl mx-auto">
              <div className="relative terminal-border bg-gray-900 rounded-lg p-2">
                <div className="flex items-center text-green-400 font-mono text-sm mb-2">
                  <span className="text-yellow-400">guest@handsofgod:~$</span>
                </div>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <MagnifyingGlassIcon className="h-5 w-5 text-green-500" />
                  </div>
                  <input
                    type="text"
                    className="input pl-10 pr-4 py-3 text-lg bg-transparent border-0 focus:ring-0 focus:border-0"
                    placeholder={t('home.search_placeholder')}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && e.currentTarget.value.trim()) {
                        window.location.href = `/search?query=${encodeURIComponent(e.currentTarget.value.trim())}`;
                      }
                    }}
                  />
                  <div className="absolute inset-y-0 right-0 pr-3 flex items-center">
                    <Link
                      to="/search"
                      className="btn-primary px-6 py-2 font-mono"
                    >
                      EXEC
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
              <Link 
                to="/search" 
                className="btn-outline flex items-center space-x-2 font-mono"
              >
                <MagnifyingGlassIcon className="h-5 w-5" />
                <span>./search</span>
              </Link>
              <Link 
                to="/about" 
                className="btn-secondary flex items-center space-x-2 font-mono"
              >
                <BookOpenIcon className="h-5 w-5" />
                <span>./about</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-gray-900/50 py-12 border-y border-green-500/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {stats.map((stat, index) => (
              <div key={stat.name} className="text-center terminal-border bg-black/50 p-6 rounded-lg">
                <div className="text-3xl font-bold text-green-400 font-mono terminal-glow">
                  {stat.value}
                </div>
                <div className="text-lg font-medium text-gray-400 mt-2 font-mono">
                  {stat.name}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Articles */}
      {featuredArticles.length > 0 && (
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-green-400 font-mono terminal-glow">
                {t('home.featured_articles')}
              </h2>
            </div>
            
            {isLoading ? (
              <div className="flex justify-center items-center py-12">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-400"></div>
                <span className="ml-3 text-green-400 font-mono">{t('common.loading')}</span>
              </div>
            ) : error ? (
              <div className="text-center py-12">
                <p className="text-red-500 font-mono">{t('errors.generic')}</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {featuredArticles.map((article: Article) => (
                  <ArticleCard key={article.id} article={article} />
                ))}
              </div>
            )}
          </div>
        </section>
      )}

      {/* Recent Articles */}
      {recentArticles.length > 0 && (
        <section className="bg-gray-900/30 py-16 border-t border-green-500/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-12">
              <h2 className="text-3xl font-bold text-green-400 font-mono terminal-glow">
                {t('home.recent_articles')}
              </h2>
              <Link 
                to="/search" 
                className="btn-outline font-mono"
              >
                ./list --all
              </Link>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {recentArticles.map((article: Article) => (
                <ArticleCard key={article.id} article={article} compact />
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
};

export default Home;