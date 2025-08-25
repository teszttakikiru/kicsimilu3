import React, { useState } from 'react';
import { ChevronDown, Globe } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const LanguageSwitcher = () => {
  const { language, setLanguage } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);

  const languages = [
    { code: 'hu', name: 'Magyar', flag: '🇭🇺' },
    { code: 'en', name: 'English', flag: '🇺🇸' },
    { code: 'de', name: 'Deutsch', flag: '🇩🇪' },
    { code: 'uk', name: 'Українська', flag: '🇺🇦' }
  ];

  const currentLanguage = languages.find(lang => lang.code === language);

  const handleLanguageChange = (langCode: 'hu' | 'en' | 'de' | 'uk') => {
    setLanguage(langCode);
    setIsOpen(false);
  };

  // Click handler for all devices
  const handleClick = () => {
    setIsOpen(!isOpen);
  };

  // Close on outside click
  React.useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Element;
      if (!target.closest('[data-language-switcher]')) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener('click', handleClickOutside);
    }

    return () => {
      document.removeEventListener('click', handleClickOutside);
    };
  }, [isOpen]);

  // Close on window resize
  React.useEffect(() => {
    const handleResize = () => {
      setIsOpen(false);
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Close on scroll
  React.useEffect(() => {
    const handleScroll = () => {
      setIsOpen(false);
    };

    if (isOpen) {
      window.addEventListener('scroll', handleScroll);
    }

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [isOpen]);

  return (
    <div className="relative" data-language-switcher>
      <button
        onClick={handleClick}
        className="flex items-center space-x-1 sm:space-x-1.5 px-3 sm:px-2.5 py-2 sm:py-1.5 bg-blue-900/80 border border-blue-500/40 rounded-lg text-white hover:bg-blue-800/80 transition-colors duration-200"
      >
        <div className="w-4 h-4 sm:w-4 sm:h-4 flex items-center justify-center">
          <Globe className="h-4 w-4 sm:h-3.5 sm:w-3.5 text-blue-300" />
        </div>
        <div>
          <span className="text-sm sm:text-base">{currentLanguage?.flag}</span>
        </div>
        <span className="text-xs font-medium hidden lg:block">{currentLanguage?.name}</span>
        <ChevronDown className={`h-3 w-3 sm:h-3 sm:w-3 text-blue-300 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && (
        <div className="absolute top-full right-0 mt-1 w-44 sm:w-32 bg-black/95 backdrop-blur-sm border border-blue-500/50 rounded-lg shadow-xl z-50 overflow-hidden">
          {languages.map((lang) => (
            <button
              key={lang.code}
              onClick={() => handleLanguageChange(lang.code as 'hu' | 'en')}
              className={`w-full flex items-center space-x-2 px-3 sm:px-3 py-2 sm:py-2 text-left hover:bg-blue-600/20 transition-colors duration-200 text-white text-sm sm:text-sm ${
                language === lang.code ? 'bg-blue-600/30' : ''
              }`}
            >
              <span className="text-base sm:text-sm">{lang.flag}</span>
              <span className="text-base sm:text-sm">{lang.name}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default LanguageSwitcher;