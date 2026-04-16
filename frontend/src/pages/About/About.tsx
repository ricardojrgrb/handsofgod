import React from 'react';
import { useTranslation } from 'react-i18next';
import { 
  GlobeAltIcon, 
  MagnifyingGlassIcon, 
  TagIcon, 
  DevicePhoneMobileIcon,
  HeartIcon 
} from '@heroicons/react/24/outline';
import Logo from '@components/UI/Logo';

const About: React.FC = () => {
  const { t } = useTranslation();

  const features = [
    {
      name: t('about.features_list.multilingual'),
      description: 'Suporte sagrado para português, inglês e espanhol',
      icon: GlobeAltIcon,
    },
    {
      name: t('about.features_list.search'),
      description: 'Sistema de busca divina com filtros celestiais por categoria, autor e palavras-chave',
      icon: MagnifyingGlassIcon,
    },
    {
      name: t('about.features_list.categories'),
      description: 'Artigos organizados pelos mandamentos científicos para navegação iluminada',
      icon: TagIcon,
    },
    {
      name: 'Terminal Interface',
      description: 'Interface sagrada inspirada em terminal para uma experiência única',
      icon: DevicePhoneMobileIcon,
    },
    {
      name: t('about.features_list.free'),
      description: 'Benção gratuita com acesso completo aos recursos divinos da plataforma',
      icon: HeartIcon,
    },
  ];

  return (
    <div className="min-h-screen bg-black">
      {/* Hero Section */}
      <section className="bg-black py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="flex justify-center mb-8">
              <Logo size="lg" />
            </div>
            <h1 className="text-4xl font-bold font-mono tracking-tight text-green-400 sm:text-5xl terminal-glow">
              {t('about.title')}
            </h1>
            <p className="mt-6 text-xl text-gray-400 max-w-3xl mx-auto font-mono">
              {t('about.description')}
            </p>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="bg-gray-900/50 py-16 border-y border-green-500/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-green-400 mb-6 font-mono terminal-glow">
                {t('about.mission')}
              </h2>
              <p className="text-lg text-gray-400 leading-relaxed font-mono">
                {t('about.mission_text')}
              </p>
              <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
                <div className="terminal-border bg-black/50 rounded-lg p-4">
                  <div className="text-2xl font-bold text-green-400 font-mono terminal-glow">∞</div>
                  <div className="text-sm text-gray-400 mt-1 font-mono">Artigos Divinos</div>
                </div>
                <div className="terminal-border bg-black/50 rounded-lg p-4">
                  <div className="text-2xl font-bold text-green-400 font-mono terminal-glow">3</div>
                  <div className="text-sm text-gray-400 mt-1 font-mono">Línguas Sagradas</div>
                </div>
                <div className="terminal-border bg-black/50 rounded-lg p-4">
                  <div className="text-2xl font-bold text-green-400 font-mono terminal-glow">✨</div>
                  <div className="text-sm text-gray-400 mt-1 font-mono">Terminal UI</div>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="terminal-border bg-gradient-to-r from-green-500/20 to-green-300/20 rounded-lg aspect-square flex items-center justify-center text-8xl">
                🙏
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-green-400 font-mono terminal-glow">
              {t('about.features')}
            </h2>
            <p className="mt-4 text-lg text-gray-400 font-mono">
              {'>'} Conheça os poderes sagrados do nosso terminal
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <div key={feature.name} className="card text-center terminal-border bg-gray-900/50">
                  <div className="flex items-center justify-center w-12 h-12 mx-auto mb-4 bg-green-500/20 rounded-lg terminal-border">
                    <Icon className="w-6 h-6 text-green-400" />
                  </div>
                  <h3 className="text-lg font-semibold text-green-400 mb-2 font-mono">
                    {feature.name}
                  </h3>
                  <p className="text-gray-400 font-mono text-sm">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-green-600/10 py-16 border-y border-green-500/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-green-400 mb-4 font-mono terminal-glow">
            {'>'} Inicie sua jornada divina
          </h2>
          <p className="text-xl text-gray-400 mb-8 max-w-2xl mx-auto font-mono">
            Descubra milhares de artigos científicos sagrados em português, inglês e espanhol através do nosso terminal divino.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
            <a href="/search" className="btn-primary px-8 py-3 text-lg font-mono">
              ./search --divine
            </a>
            <a href="/" className="btn-outline px-8 py-3 text-lg font-mono">
              ./home --blessed
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;