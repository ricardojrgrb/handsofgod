import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Layout from '@components/Layout/Layout';
import Home from '@pages/Home/Home';
import ArticleDetails from '@pages/ArticleDetails/ArticleDetails';
import Search from '@pages/Search/Search';
import About from '@pages/About/About';

function App() {
  const { i18n } = useTranslation();

  // Set document language
  React.useEffect(() => {
    document.documentElement.lang = i18n.language;
  }, [i18n.language]);

  return (
    <div className="min-h-screen bg-black scan-lines">
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/search" element={<Search />} />
          <Route path="/article/:id" element={<ArticleDetails />} />
          <Route path="/about" element={<About />} />
          <Route path="*" element={
            <div className="flex items-center justify-center min-h-[50vh]">
              <div className="text-center">
                <h1 className="text-6xl font-bold text-green-400 mb-4 font-mono terminal-glow animate-pulse-green">404</h1>
                <p className="text-gray-400 mb-8 font-mono">Terminal: Page not found</p>
                <a 
                  href="/" 
                  className="btn-primary font-mono"
                >
                  {'>'}  return_home
                </a>
              </div>
            </div>
          } />
        </Routes>
      </Layout>
    </div>
  );
}

export default App;