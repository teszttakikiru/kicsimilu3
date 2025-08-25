import React from 'react';
import { Facebook } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const Footer = () => {
  const { t } = useLanguage();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 border-t border-gray-800 relative z-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <img 
                src="/assets/cutler 2.0.webp" 
                alt="Cutler Gym Logo" 
                className="h-12 w-12 sm:h-14 sm:w-14"
              />
              <span className="text-xl sm:text-2xl font-bold text-white">Cutler Gym</span>
            </div>
            <p className="text-gray-400 text-xs sm:text-sm leading-relaxed">
              {t('footer.description')}
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-base sm:text-lg font-semibold text-white">{t('footer.quickLinks')}</h4>
            <div className="space-y-2 text-xs sm:text-sm">
              <a href="#hero" className="block text-gray-400 hover:text-white transition-colors duration-200">
                {t('nav.home')}
              </a>
              <a href="#features" className="block text-gray-400 hover:text-white transition-colors duration-200">
                {t('nav.features')}
              </a>
              <a href="#pricing" className="block text-gray-400 hover:text-white transition-colors duration-200">
                {t('nav.pricing')}
              </a>
              <a href="#trainers" className="block text-gray-400 hover:text-white transition-colors duration-200">
                {t('nav.trainers')}
              </a>
              <a href="#location" className="block text-gray-400 hover:text-white transition-colors duration-200">
                {t('nav.location')}
              </a>
              <a href="#contact" className="block text-gray-400 hover:text-white transition-colors duration-200">
                {t('nav.contact')}
              </a>
            </div>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h4 className="text-base sm:text-lg font-semibold text-white">{t('footer.contact')}</h4>
            <div className="space-y-2 text-xs sm:text-sm text-gray-400">
              <p>9200 Mosonmagyaróvár</p>
              <p>Szent István király út 17.</p>
              <p>Tel: +36 70 596 1390</p>
              <p>Email: cutlermovar@gmail.com</p>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="mt-8 sm:mt-12 pt-6 sm:pt-8 border-t border-gray-800">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-xs sm:text-sm text-center md:text-left">
              © {currentYear} Cutler Gym Mosonmagyaróvár. {t('footer.rights')}
            </p>
            
            {/* Social Links */}
            <div className="flex space-x-4 mt-3 md:mt-0">
              <a
                href="https://www.facebook.com/cutlermovar/?locale=hu_HU"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-white transition-colors duration-200"
                aria-label="Facebook"
              >
                <Facebook className="h-4 w-4 sm:h-5 sm:w-5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;