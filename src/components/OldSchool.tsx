import React from 'react';
import { Dumbbell, Shield, Clock, Star, Zap, Trophy, Target, Users } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import ImageLightbox from './shared/ImageLightbox';

const OldSchool = () => {
  const { t } = useLanguage();
  const [lightboxImage, setLightboxImage] = React.useState<{ src: string; alt: string } | null>(null);

  const openLightbox = (src: string, alt: string) => {
    setLightboxImage({ src, alt });
  };

  const closeLightbox = () => {
    setLightboxImage(null);
  };

  const equipmentHighlights = [
    'Olimpiai súlyzók és rúdak',
    'Klasszikus fekvenyomó padok',
    'Guggolóállványok és power rack-ek',
    'Hagyományos kábeles gépek',
    'Vintage testépítő berendezések',
    'Autentikus old school hangulat'
  ];

  return (
    <section id="old-school" className="py-20 bg-gradient-to-br from-yellow-900 via-gray-900 to-black relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_30%_20%,rgba(133,77,14,0.4)_0%,transparent_50%)]"></div>
        <div className="absolute bottom-0 right-0 w-full h-full bg-[radial-gradient(circle_at_70%_80%,rgba(92,57,8,0.4)_0%,transparent_50%)]"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <div className="inline-block px-4 py-2 bg-yellow-600/20 border border-yellow-500/30 rounded-full text-yellow-400 text-sm font-medium mb-6">
            {t('levels.oldschool.badge')}
          </div>
          <h2 className="font-display text-4xl lg:text-6xl font-bold text-white mb-6 tracking-wide">
            <span className="flex items-center justify-center space-x-6 mb-4">
              <span className="text-yellow-500 text-4xl lg:text-6xl">🏋️</span>
              <span>{t('levels.oldschool.title')}</span>
            </span>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-500 to-amber-500"> {t('levels.oldschool.titleHighlight')}</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            {t('levels.oldschool.description')}
          </p>
        </div>

        {/* Photo Gallery */}
        <div className="mb-16 mt-0">
          <h3 className="text-3xl font-bold text-white text-center mb-12 font-display">
            {t('levels.oldschool.title')} <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-500 to-amber-500">{t('levels.oldschool.gallery')}</span>
          </h3>
          
          {/* First row - 3 columns */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {/* Classic gym area with bench press */}
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-r from-yellow-500/20 to-amber-500/20 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
             <div 
               className="relative bg-gradient-to-br from-yellow-800/50 to-amber-900/50 backdrop-blur-sm rounded-3xl overflow-hidden border border-yellow-700/50 group-hover:border-yellow-600/50 transition-all duration-300 cursor-pointer"
               onClick={() => openLightbox("/assets/oldschool/IMG_5090.webp", "Old School terem - Cutler Old School Gym klasszikus edzőterület")}
             >
                <div className="relative h-80">
                  <img
                    src="/assets/oldschool/IMG_5090.webp"
                    alt="Old School terem - Cutler Old School Gym klasszikus edzőterület"
                    className="w-full h-full object-cover"
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                </div>
              </div>
            </div>

            {/* Vintage machines area */}
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-r from-orange-500/20 to-red-500/20 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
             <div 
               className="relative bg-gradient-to-br from-yellow-800/50 to-amber-900/50 backdrop-blur-sm rounded-3xl overflow-hidden border border-yellow-700/50 group-hover:border-yellow-600/50 transition-all duration-300 cursor-pointer"
               onClick={() => openLightbox("/assets/oldschool/IMG_5094.webp", "Old School terem - Komplett szabadsúlyos részleg kézi súlyzókkal és edzőpadokkal")}
             >
                <div className="relative h-80">
                  <img
                    src="/assets/oldschool/IMG_5094.webp"
                    alt="Old School terem - Komplett szabadsúlyos részleg kézi súlyzókkal és edzőpadokkal"
                    className="w-full h-full object-cover"
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                </div>
              </div>
            </div>

            {/* Main gym overview */}
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-r from-green-500/20 to-emerald-500/20 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
             <div 
               className="relative bg-gradient-to-br from-yellow-800/50 to-amber-900/50 backdrop-blur-sm rounded-3xl overflow-hidden border border-yellow-700/50 group-hover:border-yellow-600/50 transition-all duration-300 cursor-pointer"
               onClick={() => openLightbox("/assets/oldschool/IMG_5092.webp", "Old School terem - Komplett géppark Life Fitness berendezésekkel")}
             >
                <div className="relative h-80">
                  <img
                    src="/assets/oldschool/IMG_5092.webp"
                    alt="Old School terem - Komplett géppark Life Fitness berendezésekkel"
                    className="w-full h-full object-cover"
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                </div>
              </div>
            </div>
          </div>

          {/* Second row - 2 columns centered */}
          <div className="grid md:grid-cols-3 gap-6">
            {/* Free weights section */}
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
             <div 
               className="relative bg-gradient-to-br from-yellow-800/50 to-amber-900/50 backdrop-blur-sm rounded-3xl overflow-hidden border border-yellow-700/50 group-hover:border-yellow-600/50 transition-all duration-300 cursor-pointer"
               onClick={() => openLightbox("/assets/oldschool/IMG_5096.webp", "Old School terem - Lábedzés gépek és speciális berendezések")}
             >
                <div className="relative h-80">
                  <img
                    src="/assets/oldschool/IMG_5096.webp"
                    alt="Old School terem - Lábedzés gépek és speciális berendezések"
                    className="w-full h-full object-cover"
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                </div>
              </div>
            </div>

            {/* Vintage Arany Gépek */}
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-cyan-500/20 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
             <div 
               className="relative bg-gradient-to-br from-yellow-800/50 to-amber-900/50 backdrop-blur-sm rounded-3xl overflow-hidden border border-yellow-700/50 group-hover:border-yellow-600/50 transition-all duration-300 cursor-pointer"
               onClick={() => openLightbox("/assets/oldschool/IMG_5091.webp", "Old School terem - Vintage arany gépek és klasszikus testépítő berendezések")}
             >
                <div className="relative h-80">
                  <img
                    src="/assets/oldschool/IMG_5091.webp"
                    alt="Old School terem - Vintage arany gépek és klasszikus testépítő berendezések"
                    className="w-full h-full object-cover"
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                </div>
              </div>
            </div>

            {/* Complete gym overview */}
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-r from-red-500/20 to-orange-500/20 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
             <div 
               className="relative bg-gradient-to-br from-yellow-800/50 to-amber-900/50 backdrop-blur-sm rounded-3xl overflow-hidden border border-yellow-700/50 group-hover:border-yellow-600/50 transition-all duration-300 cursor-pointer"
               onClick={() => openLightbox("/assets/oldschool/IMG_0996.webp", "Old School terem - Komplett géppark áttekintés professzionális berendezésekkel")}
             >
                <div className="relative h-80">
                  <img
                    src="/assets/oldschool/IMG_0996.webp"
                    alt="Old School terem - Komplett géppark áttekintés professzionális berendezésekkel"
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

export default OldSchool;