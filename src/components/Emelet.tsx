import React from 'react';
import { Building, Dumbbell, Users, Star, Eye, Zap, Target, Trophy } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import SectionHeader from './shared/SectionHeader';
import FeatureCard from './shared/FeatureCard';
import GalleryCard from './shared/GalleryCard';
import { GRADIENTS, BACKGROUNDS } from '../utils/constants';
import { useScrollToSection } from '../hooks/useScrollToSection';
import ImageLightbox from './shared/ImageLightbox';

const Emelet = () => {
  const { t } = useLanguage();
  const scrollToSection = useScrollToSection();
  const [lightboxImage, setLightboxImage] = React.useState<{ src: string; alt: string } | null>(null);

  const openLightbox = (src: string, alt: string) => {
    setLightboxImage({ src, alt });
  };

  const closeLightbox = () => {
    setLightboxImage(null);
  };

  const equipmentHighlights = [
    'Kábeles tornyok és multistation gépek',
    'Professzionális súlyzó állványok',
    'Kardió gépek panoráma kilátással',
    'Funkcionális edzőeszközök',
    'Szabadsúlyos részleg',
    'Modern ventilációs rendszer'
  ];

  return (
    <>
      <section id="emelet" className="py-20 bg-gradient-to-br from-slate-900 via-gray-900 to-black relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_30%_20%,rgba(30,41,59,0.4)_0%,transparent_50%)]"></div>
        <div className="absolute bottom-0 right-0 w-full h-full bg-[radial-gradient(circle_at_70%_80%,rgba(15,23,42,0.4)_0%,transparent_50%)]"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeader
          badge={t('levels.emelet.badge')}
          title="🏢 Emelet"
          titleHighlight={t('levels.emelet.titleHighlight')}
          description={t('levels.emelet.description')}
          badgeColor="bg-blue-600/20 border-blue-500/30 text-blue-400"
          titleGradient={GRADIENTS.blue}
        />

        {/* Photo Gallery */}
        <div className="mb-16">
          <h3 className="text-3xl font-bold text-white text-center mb-12 font-display">
            {t('levels.emelet.title')} <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-cyan-500">{t('levels.emelet.gallery')}</span>
          </h3>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Cable machines and multistation */}
            <div className="relative group lg:col-span-2">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-cyan-500/20 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div 
                className="relative bg-gradient-to-br from-blue-800/50 to-blue-900/50 backdrop-blur-sm rounded-3xl overflow-hidden border border-blue-700/50 group-hover:border-blue-600/50 transition-all duration-300 cursor-pointer"
                onClick={() => openLightbox("/assets/IMG_5086.webp", "Emelet - Komplett géppark panoráma kilátással")}
              >
                <div className="relative h-80">
                  <img
                    src="/assets/IMG_5086.webp"
                    alt="Emelet - Komplett géppark panoráma kilátással"
                    className="w-full h-full object-cover"
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                </div>
              </div>
            </div>

            {/* Equipment overview */}
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-r from-green-500/20 to-emerald-500/20 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div 
                className="relative bg-gradient-to-br from-blue-800/50 to-blue-900/50 backdrop-blur-sm rounded-3xl overflow-hidden border border-blue-700/50 group-hover:border-blue-600/50 transition-all duration-300 cursor-pointer"
                onClick={() => openLightbox("/assets/IMG_5085 copy.webp", "Emelet - Kábeles tornyok és multistation gépek panoráma kilátással")}
              >
                <div className="relative h-80">
                  <img
                    src="/assets/IMG_5085 copy.webp"
                    alt="Emelet - Kábeles tornyok és multistation gépek panoráma kilátással"
                    className="w-full h-full object-cover"
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                </div>
              </div>
            </div>

            {/* Free weights section */}
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-r from-yellow-500/20 to-amber-500/20 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
             <div 
               className="relative bg-gradient-to-br from-blue-800/50 to-blue-900/50 backdrop-blur-sm rounded-3xl overflow-hidden border border-blue-700/50 group-hover:border-blue-600/50 transition-all duration-300 cursor-pointer"
               onClick={() => openLightbox("/assets/IMG_5087.webp", "Emelet - Szabadsúlyos részleg")}
             >
                <div className="relative h-80">
                  <img
                    src="/assets/IMG_5087.webp"
                    alt="Emelet - Szabadsúlyos részleg"
                    className="w-full h-full object-cover"
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                </div>
              </div>
            </div>

            {/* Cardio with view */}
            <div className="relative group lg:col-span-2">
              <div className="absolute inset-0 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
             <div 
               className="relative bg-gradient-to-br from-blue-800/50 to-blue-900/50 backdrop-blur-sm rounded-3xl overflow-hidden border border-blue-700/50 group-hover:border-blue-600/50 transition-all duration-300 cursor-pointer"
               onClick={() => openLightbox("/assets/IMG_5088.webp", "Emelet - Kardió gépek panoráma kilátással")}
             >
                <div className="relative h-80">
                  <img
                    src="/assets/IMG_5088.webp"
                    alt="Emelet - Kardió gépek panoráma kilátással"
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

export default Emelet;