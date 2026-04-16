import React from 'react';
import { useTranslation } from 'react-i18next';
import SimpleLogo from '@components/UI/SimpleLogo';

const Footer: React.FC = () => {
  const { t } = useTranslation();

  return (
    <footer className="bg-black border-t border-green-500/30 terminal-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="py-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            {/* Logo and description */}
            <div className="flex items-center space-x-3 mb-4 md:mb-0">
              <SimpleLogo />
              <div>
                <span className="text-xl font-semibold text-green-400 font-mono terminal-glow">
                  Hands of God
                </span>
                <p className="text-sm text-gray-400 mt-1 font-mono">
                  {t('home.subtitle')}
                </p>
              </div>
            </div>

            {/* Links */}
            <div className="flex flex-col md:flex-row items-center space-y-2 md:space-y-0 md:space-x-8">
              <div className="flex items-center space-x-4 text-sm text-gray-400 font-mono">
                <span>{t('home.stats.languages')}: 3</span>
                <span className="text-green-500">•</span>
                <span>Terminal UI</span>
                <span className="text-green-500">•</span>
                <span>Open Source</span>
              </div>
            </div>
          </div>

          <div className="mt-6 pt-6 border-t border-green-500/30">
            <div className="flex flex-col md:flex-row justify-between items-center">
              <p className="text-sm text-gray-400 font-mono">
                © 2024 Hands of God. {t('about.features_list.free')}.
              </p>
              <p className="text-sm text-gray-500 mt-2 md:mt-0 font-mono">
                {t('about.mission_text')}
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;