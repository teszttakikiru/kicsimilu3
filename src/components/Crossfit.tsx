import React from 'react';
import { Zap, Target, Timer, Trophy } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import ImageLightbox from './shared/ImageLightbox';

const Crossfit = () => {
  const { t } = useLanguage();
  const [lightboxImage, setLightboxImage] = React.useState<{ src: string; alt: string } | null>(null);

  const openLightbox = (src: string, alt: string) => {
    setLightboxImage({ src, alt });
  };

  const closeLightbox = () => {
    setLightboxImage(null);
  };

  return (
    <section id="crossfit" className="py-20 bg-gradient-to-br from-red-950 via-gray-900 to-black relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_30%_20%,rgba(127,29,29,0.4)_0%,transparent_50%)]"></div>
        <div className="absolute bottom-0 right-0 w-full h-full bg-[radial-gradient(circle_at_70%_80%,rgba(69,10,10,0.4)_0%,transparent_50%)]"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <div className="inline-block px-4 py-2 bg-red-600/20 border border-red-500/30 rounded-full text-red-400 text-sm font-medium mb-6">
            {t('levels.crossfit.badge')}
          </div>
          <h2 className="font-display text-4xl lg:text-6xl font-bold text-white mb-6 tracking-wide">
            <span className="flex items-center justify-center space-x-6 mb-4">
              <span className="text-red-500 text-4xl lg:text-6xl">💪</span>
              <span>{t('levels.crossfit.title')}</span>
            </span>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-orange-500"> {t('levels.crossfit.titleHighlight')}</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            {t('levels.crossfit.description')}
          </p>
        </div>

        {/* Crossfit Gallery */}
        <div className="mt-0">
          <h3 className="text-3xl font-bold text-white text-center mb-12 font-display">
            {t('levels.crossfit.title')} <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-orange-500">{t('levels.crossfit.gallery')}</span>
          </h3>
          
          <div className="grid md:grid-cols-2 gap-8">
            {/* First image */}
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-r from-red-500/20 to-orange-500/20 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div 
                className="relative bg-gradient-to-br from-red-800/50 to-red-900/50 backdrop-blur-sm rounded-3xl overflow-hidden border border-red-700/50 group-hover:border-red-600/50 transition-all duration-300 cursor-pointer"
                onClick={() => openLightbox("/assets/crossfit/IMG_5019 copy.webp", "Crossfit terem - Funkcionális edzőterület")}
              >
                <div className="relative h-80">
                  <img
                    src="/assets/crossfit/IMG_5019 copy.webp"
                    alt="Crossfit terem - Funkcionális edzőterület"
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                </div>
              </div>
            </div>

            {/* Second image */}
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-r from-red-500/20 to-orange-500/20 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div 
                className="relative bg-gradient-to-br from-red-800/50 to-red-900/50 backdrop-blur-sm rounded-3xl overflow-hidden border border-red-700/50 group-hover:border-red-600/50 transition-all duration-300 cursor-pointer"
                onClick={() => openLightbox("/assets/crossfit/IMG_5018 copy.webp", "Crossfit terem - Edzőberendezések és funkcionális eszközök")}
              >
                <div className="relative h-80">
                  <img
                    src="/assets/crossfit/IMG_5018 copy.webp"
                    alt="Crossfit terem - Edzőberendezések és funkcionális eszközök"
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                </div>
              </div>
            </div>
          </div>
          
          {/* Third image centered below */}
          <div className="mt-8 flex justify-center">
            <div className="relative group max-w-md w-full">
              <div className="absolute inset-0 bg-gradient-to-r from-red-500/20 to-orange-500/20 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div 
                className="relative bg-gradient-to-br from-red-800/50 to-red-900/50 backdrop-blur-sm rounded-3xl overflow-hidden border border-red-700/50 group-hover:border-red-600/50 transition-all duration-300 cursor-pointer"
                onClick={() => openLightbox("/assets/crossfit/IMG_5020.webp", "Crossfit terem - Modern crossfit edzőterület evezőgéppel és funkcionális berendezésekkel")}
              >
                <div className="relative h-80">
                  <img
                    src="/assets/crossfit/IMG_5020.webp"
                    alt="Crossfit terem - Modern crossfit edzőterület evezőgéppel és funkcionális berendezésekkel"
                    className="w-full h-full object-cover"
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Lightbox */}
      {lightboxImage && (
        <ImageLightbox
          src={lightboxImage.src}
          alt={lightboxImage.alt}
          isOpen={!!lightboxImage}
          onClose={closeLightbox}
        />
      )}
    </section>
  );
};

export default Crossfit;