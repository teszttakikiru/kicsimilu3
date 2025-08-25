import React from 'react';
import { MapPin, Navigation, Clock, Car, Bus, Bike, Phone, Mail } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import ImageLightbox from './shared/ImageLightbox';

const Location = () => {
  const { t } = useLanguage();
  const [lightboxImage, setLightboxImage] = React.useState<{ src: string; alt: string } | null>(null);

  const openLightbox = (src: string, alt: string) => {
    setLightboxImage({ src, alt });
  };

  const closeLightbox = () => {
    setLightboxImage(null);
  };

  const openGoogleMaps = () => {
    window.open('https://maps.app.goo.gl/ie43tDFpQ9Swjvst8', '_blank');
  };

  const transportOptions = [
    { icon: <Car className="h-5 w-5" />, text: t('location.parking'), color: 'from-blue-500 to-blue-600' },
    { icon: <Bus className="h-5 w-5" />, text: t('location.bus'), color: 'from-red-500 to-red-600' },
    { icon: <Bike className="h-5 w-5" />, text: t('location.bike'), color: 'from-blue-500 to-blue-600' },
    { icon: <Clock className="h-5 w-5" />, text: t('location.center'), color: 'from-red-500 to-red-600' }
  ];

  return (
    <section id="location" className="py-20 bg-gradient-to-br from-black via-gray-900 to-gray-800 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-10 w-64 h-64 bg-red-500/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header Section */}
        <div className="text-center mb-20">
          <div className="inline-block px-4 py-2 bg-red-600/20 border border-red-500/30 rounded-full text-red-400 text-sm font-medium mb-6">
            {t('location.badge')}
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-6xl font-bold text-white mb-6 tracking-wide px-4">
            {t('location.title')}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-orange-500"> {t('location.titleHighlight')}</span>
          </h2>
          <p className="text-lg sm:text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed px-4">
            {t('location.description')}
          </p>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8 mb-16">
          {/* Map Section - Takes 2 columns on large screens */}
          <div className="lg:col-span-2">
            <div className="relative group h-full">
              <div className="absolute inset-0 bg-gradient-to-r from-red-500 to-orange-500 rounded-3xl blur-xl opacity-20 group-hover:opacity-30 transition-opacity duration-500"></div>
              <div 
               className="relative bg-gradient-to-br from-gray-800/80 to-gray-900/80 backdrop-blur-sm rounded-3xl overflow-hidden shadow-2xl border border-gray-700/50 group-hover:border-gray-600/50 transition-all duration-500 h-full min-h-[400px]"
              >
                <div className="relative h-full">
                 <div 
                   className="cursor-pointer w-full h-full"
                   onClick={() => openLightbox("/assets/cutler copy.jpg", "Cutler Gym Mosonmagyaróvár épülete")}
                 >
                   <img
                     src="/assets/cutler copy.jpg"
                     alt="Cutler Gym Mosonmagyaróvár épülete"
                     className="w-full h-full object-cover"
                     loading="lazy"
                     decoding="async"
                   />
                 </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                  
                  {/* Floating Map Icon */}
                 <div 
                   className="absolute inset-0 flex items-center justify-center cursor-pointer"
                   onClick={openGoogleMaps}
                 >
                    <div className="bg-white/90 backdrop-blur-sm rounded-full p-6 group-hover:bg-red-600 group-hover:text-white transition-all duration-300 shadow-2xl">
                      <MapPin className="h-8 w-8 text-red-600 group-hover:text-white" />
                    </div>
                  </div>

                  {/* Address Overlay */}
                  <div className="absolute bottom-4 left-4 right-4">
                    <div className="bg-black/60 backdrop-blur-sm rounded-xl p-4 border border-white/20">
                      <p className="text-white font-semibold text-sm sm:text-base">Szent István király út 17.</p>
                      <p className="text-gray-300 text-xs sm:text-sm">9200 Mosonmagyaróvár</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Info Section - Takes 1 column */}
          <div className="space-y-4 sm:space-y-6">
            {/* Opening Hours Card */}
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-r from-green-500/20 to-emerald-500/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="relative bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm rounded-2xl p-4 sm:p-6 border border-gray-700/50 group-hover:border-gray-600/50 transition-all duration-300">
                <div className="flex items-center space-x-4 mb-4">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-green-500 to-emerald-500 rounded-xl flex items-center justify-center">
                    <Clock className="h-5 w-5 sm:h-6 sm:w-6 text-white" />
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-white">{t('location.hours')}</h3>
                </div>
                <div className="text-center">
                  <div className="text-2xl sm:text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-green-500 to-emerald-500 mb-2">
                    0-24
                  </div>
                  <p className="text-gray-300 text-sm sm:text-base">{t('location.allDay')}</p>
                  <p className="text-xs text-gray-400 mt-1">{t('location.appNote')}</p>
                </div>
              </div>
            </div>

            {/* Contact Quick Access */}
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-cyan-500/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="relative bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm rounded-2xl p-4 sm:p-6 border border-gray-700/50 group-hover:border-gray-600/50 transition-all duration-300">
                <h3 className="text-base sm:text-lg font-bold text-white mb-4">{t('location.quickContact')}</h3>
                <div className="space-y-3">
                  <a 
                    href="tel:+36705961390"
                    className="flex items-center space-x-3 p-2 rounded-lg bg-gray-700/30 hover:bg-gray-700/50 transition-colors duration-300"
                  >
                    <div className="w-7 h-7 sm:w-8 sm:h-8 bg-gradient-to-br from-green-500 to-emerald-500 rounded-lg flex items-center justify-center">
                      <Phone className="h-3 w-3 sm:h-4 sm:w-4 text-white" />
                    </div>
                    <span className="text-gray-300 text-xs sm:text-sm">+36 70 596 1390</span>
                  </a>
                  <a 
                    href="mailto:cutlermovar@gmail.com"
                    className="flex items-center space-x-3 p-2 rounded-lg bg-gray-700/30 hover:bg-gray-700/50 transition-colors duration-300"
                  >
                    <div className="w-7 h-7 sm:w-8 sm:h-8 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-lg flex items-center justify-center">
                      <Mail className="h-3 w-3 sm:h-4 sm:w-4 text-white" />
                    </div>
                    <span className="text-gray-300 text-xs sm:text-sm">cutlermovar@gmail.com</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {/* Address Details */}
          <div className="relative group">
            <div className="absolute inset-0 bg-gradient-to-r from-red-500/20 to-orange-500/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            <div className="relative bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm rounded-2xl p-6 sm:p-8 border border-gray-700/50 group-hover:border-gray-600/50 transition-all duration-300">
              <div className="flex items-start space-x-4 mb-6">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-red-500 to-orange-500 rounded-xl flex items-center justify-center flex-shrink-0">
                  <MapPin className="h-5 w-5 sm:h-6 sm:w-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl sm:text-2xl font-bold text-white mb-2">Cutler Gym</h3>
                  <p className="text-gray-300 text-base sm:text-lg">9200 Mosonmagyaróvár</p>
                  <p className="text-gray-300 text-base sm:text-lg">Szent István király út 17.</p>
                </div>
              </div>
              
              <button
                onClick={openGoogleMaps}
                className="w-full group relative overflow-hidden bg-gradient-to-r from-red-600 to-red-700 text-white font-bold py-3 px-4 sm:px-6 rounded-xl hover:from-red-700 hover:to-red-800 transition-all duration-300 shadow-lg hover:shadow-red-500/25 text-sm sm:text-base"
              >
                <div className="absolute inset-0 bg-white/20 transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
                <span className="relative flex items-center justify-center">
                  <Navigation className="mr-2 sm:mr-3 h-4 w-4 sm:h-5 sm:w-5" />
                  {t('location.directions')}
                </span>
              </button>
            </div>
          </div>

          {/* Transport Options */}
          <div className="relative group">
            <div className="absolute inset-0 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            <div className="relative bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm rounded-2xl p-6 sm:p-8 border border-gray-700/50 group-hover:border-gray-600/50 transition-all duration-300">
              <h3 className="text-xl sm:text-2xl font-bold text-white mb-6">{t('location.accessibility')}</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                {transportOptions.map((option, index) => (
                  <div key={index} className="flex items-center space-x-3 p-3 sm:p-4 rounded-xl bg-gray-700/30 hover:bg-gray-700/50 transition-colors duration-300">
                    <div className={`w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-br ${option.color} rounded-lg flex items-center justify-center text-white`}>
                      {option.icon}
                    </div>
                    <span className="text-gray-300 font-medium text-xs sm:text-sm">{option.text}</span>
                  </div>
                ))}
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

export default Location;