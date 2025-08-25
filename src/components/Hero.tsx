import React from 'react';
import { ChevronDown, Play } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const Hero = () => {
  const { t } = useLanguage();

  const scrollToFeatures = () => {
    const element = document.getElementById('features');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="relative min-h-screen w-full flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 w-full h-full z-0">
        <img
          src="/assets/herobackground.webp"
          alt="Cutler Gym háttérkép"
          className="w-full h-full object-cover"
          loading="eager"
          onError={(e) => {
            console.error('Failed to load background image:', e.target.src);
            e.target.style.display = 'none';
          }}
          onLoad={() => {
            console.log('Background image loaded successfully');
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-black/80 via-black/70 to-black/80"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center max-w-6xl mx-auto px-4 sm:px-6 md:px-8 lg:px-12 pt-20 lg:pt-24">
        {/* Mobile Botond Fitness Button - Only visible on mobile */}
        <div className="lg:hidden mb-6 pt-4">
          <p className="text-white text-xs sm:text-sm mb-3 px-3 sm:px-4 leading-relaxed font-semibold bg-black border-2 border-red-500/50 rounded-lg py-2 backdrop-blur-sm">
            {t('hero.botondNotice')}
          </p>
          <a
            href="https://botondfitness.hu/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center px-4 sm:px-5 py-2 sm:py-3 bg-black hover:bg-gray-900 text-white font-bold rounded-xl transition-all duration-300 border-2 border-yellow-400 hover:border-yellow-300 transform hover:scale-105 text-xs sm:text-sm shadow-lg hover:shadow-yellow-400/25"
          >
            <span>{t('hero.botondButton')}</span>
          </a>
          <div className="mt-3 flex flex-col items-center">
            <p className="text-yellow-400 text-xs sm:text-sm font-medium animate-pulse">
              {t('hero.botondClick')}
            </p>
          </div>
        </div>

        {/* Separator line for mobile */}
        <div className="lg:hidden mb-4">
          <div className="w-16 h-0.5 bg-gradient-to-r from-transparent via-yellow-400 to-transparent mx-auto opacity-50"></div>
        </div>

        {/* Animated Badge */}
        {/* Desktop Botond Fitness Notice - Only visible on desktop */}
        <div className="hidden lg:block mb-8">
          <p className="text-white text-sm lg:text-base mb-4 px-6 leading-relaxed font-semibold bg-black border-2 border-red-500/50 rounded-lg py-3 backdrop-blur-sm max-w-4xl mx-auto">
            {t('hero.botondNotice')}
          </p>
        </div>

        <div className="inline-flex items-center px-4 sm:px-6 md:px-8 lg:px-10 py-3 sm:py-4 lg:py-5 bg-black border-2 border-red-500/50 rounded-full text-white text-3xl sm:text-4xl md:text-xl lg:text-2xl font-bold mb-6 sm:mb-8 lg:mb-12 backdrop-blur-sm animate-fade-in">
          <div className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse"></div>
          {t('hero.badge')}
        </div>

        <h1 className="font-display text-[7rem] xs:text-[8rem] sm:text-[10rem] md:text-7xl lg:text-8xl xl:text-9xl font-bold text-white mb-4 sm:mb-6 leading-tight tracking-wider">
          <span className="inline-block relative" style={{textShadow: '0 4px 20px rgba(0,0,0,0.8)'}}>
            {t('hero.title')}
          </span>
          <br />
          <span className="text-red-600 inline-block relative" style={{textShadow: '0 4px 20px rgba(0,0,0,0.8)'}}>
            {t('hero.subtitle')}
          </span>
        </h1>
        
        <div className="relative mb-8 sm:mb-10 lg:mb-12">
          <p className="font-sans text-3xl xs:text-4xl sm:text-5xl md:text-3xl lg:text-4xl text-gray-200 max-w-5xl mx-auto leading-relaxed px-4">
            <span style={{textShadow: '0 3px 15px rgba(0,0,0,0.7)'}}>
              {t('hero.description')}
            </span>
            <span className="block text-red-600 font-semibold mt-2 sm:mt-3 text-3xl xs:text-4xl sm:text-5xl md:text-4xl" style={{textShadow: '0 3px 15px rgba(0,0,0,0.7)'}}>
              {t('hero.location')}
            </span>
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center items-center px-4 -mt-4 lg:-mt-8">
          <button
            onClick={scrollToFeatures}
            className="px-4 sm:px-8 lg:px-10 py-3 sm:py-4 lg:py-5 bg-gradient-to-r from-red-900 to-red-950 text-white font-bold rounded-lg text-sm sm:text-base lg:text-lg hover:from-red-700 hover:to-red-800 border-2 border-red-700/70 transition-colors duration-200 w-auto sm:w-auto max-w-xs sm:max-w-sm flex items-center justify-center"
          >
            <span className="flex items-center justify-center">
              {t('hero.cta')}
              <ChevronDown className="ml-2 h-4 w-4 sm:h-5 sm:w-5" />
            </span>
          </button>
        </div>
      </div>

    </section>
  );
};

export default Hero;