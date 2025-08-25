import React from 'react';
import { Users, Lock, ShowerHead as Shower, Lock as Locker, Clock, Shield, Smartphone, Key } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import ImageLightbox from './shared/ImageLightbox';

const LockerRooms = () => {
  const { t } = useLanguage();
  const [lightboxImage, setLightboxImage] = React.useState<{ src: string; alt: string } | null>(null);

  const openLightbox = (src: string, alt: string) => {
    setLightboxImage({ src, alt });
  };

  const closeLightbox = () => {
    setLightboxImage(null);
  };

  return (
    <>
      {/* Men's Locker Room Section */}
      <section id="men-lockers" className="py-20 bg-gradient-to-br from-slate-900 via-gray-900 to-black relative overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_30%_20%,rgba(30,41,59,0.4)_0%,transparent_50%)]"></div>
          <div className="absolute bottom-0 right-0 w-full h-full bg-[radial-gradient(circle_at_70%_80%,rgba(15,23,42,0.4)_0%,transparent_50%)]"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <div className="inline-block px-4 py-2 bg-blue-600/20 border border-blue-500/30 rounded-full text-blue-400 text-sm font-medium mb-6">
              {t('lockers.men.badge')}
            </div>
            <h2 className="font-display text-4xl lg:text-6xl font-bold text-white mb-6 tracking-wide">
              {t('lockers.men.title')}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-cyan-500"> {t('lockers.men.titleHighlight')}</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              {t('lockers.men.description')}
            </p>
          </div>

          {/* Men's Locker Room Images Gallery */}
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {/* Lockers Image */}
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-r from-green-500/20 to-blue-500/20 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
             <div 
               className="relative bg-gradient-to-br from-blue-800/50 to-blue-900/50 backdrop-blur-sm rounded-3xl overflow-hidden border border-blue-700/50 group-hover:border-blue-600/50 transition-all duration-300 cursor-pointer"
               onClick={() => openLightbox("/assets/IMG_5021.webp", "Férfi öltöző - modern zöld szekrények és öltözőpadok")}
             >
                <div className="relative h-80">
                  <img
                    src="/assets/IMG_5021.webp"
                    alt="Férfi öltöző - modern zöld szekrények és öltözőpadok"
                    className="w-full h-full object-cover"
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                </div>
              </div>
            </div>

            {/* Showers Image */}
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-cyan-500/20 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
             <div 
               className="relative bg-gradient-to-br from-blue-800/50 to-blue-900/50 backdrop-blur-sm rounded-3xl overflow-hidden border border-blue-700/50 group-hover:border-blue-600/50 transition-all duration-300 cursor-pointer"
               onClick={() => openLightbox("/assets/IMG_5022.webp", "Férfi öltöző - modern zuhanyzók")}
             >
                <div className="relative h-80">
                  <img
                    src="/assets/IMG_5022.webp"
                    alt="Férfi öltöző - modern zuhanyzók"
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
      </section>

      {/* Women's Locker Room Section */}
      <section id="women-lockers" className="py-20 bg-gradient-to-br from-pink-950 via-gray-900 to-black relative overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_30%_20%,rgba(131,24,67,0.4)_0%,transparent_50%)]"></div>
          <div className="absolute bottom-0 right-0 w-full h-full bg-[radial-gradient(circle_at_70%_80%,rgba(80,7,36,0.4)_0%,transparent_50%)]"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <div className="inline-block px-4 py-2 bg-pink-600/20 border border-pink-500/30 rounded-full text-pink-400 text-sm font-medium mb-6">
              {t('lockers.women.badge')}
            </div>
            <h2 className="font-display text-4xl lg:text-6xl font-bold text-white mb-6 tracking-wide">
              {t('lockers.women.title')}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-purple-500"> {t('lockers.women.titleHighlight')}</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              {t('lockers.women.description')}
            </p>
          </div>

          {/* Women's Locker Room Image/Info */}
          {/* Women's Locker Room Images Gallery */}
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {/* Lockers Image */}
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-pink-500/20 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
             <div 
               className="relative bg-gradient-to-br from-pink-800/50 to-pink-900/50 backdrop-blur-sm rounded-3xl overflow-hidden border border-pink-700/50 group-hover:border-pink-600/50 transition-all duration-300 cursor-pointer"
               onClick={() => openLightbox("/assets/IMG_5034.webp", "Női öltöző - modern fehér szekrények számozott rendszerrel")}
             >
                <div className="relative h-80">
                  <img
                    src="/assets/IMG_5034.webp"
                    alt="Női öltöző - modern fehér szekrények számozott rendszerrel"
                    className="w-full h-full object-cover"
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                </div>
              </div>
            </div>

            {/* Showers Image */}
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-r from-pink-500/20 to-purple-500/20 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
             <div 
               className="relative bg-gradient-to-br from-pink-800/50 to-pink-900/50 backdrop-blur-sm rounded-3xl overflow-hidden border border-pink-700/50 group-hover:border-pink-600/50 transition-all duration-300 cursor-pointer"
               onClick={() => openLightbox("/assets/IMG_5078.webp", "Női öltöző - modern zuhanyzók")}
             >
                <div className="relative h-80">
                  <img
                    src="/assets/IMG_5078.webp"
                    alt="Női öltöző - modern zuhanyzók"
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
      </section>

     {/* Lightbox */}
     {lightboxImage && (
       <ImageLightbox
         src={lightboxImage.src}
         alt={lightboxImage.alt}
         isOpen={!!lightboxImage}
         onClose={closeLightbox}
       />
     )}
    </>
  );
};

export default LockerRooms;