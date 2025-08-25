import React from 'react';
import { Clock, Phone, Mail, MapPin, Users, Calendar, Shield, Star, CheckCircle, Info, CreditCard, Banknote, Gift } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import ImageLightbox from './shared/ImageLightbox';

const Reception = () => {
  const { t } = useLanguage();
  const [lightboxImage, setLightboxImage] = React.useState<{ src: string; alt: string } | null>(null);

  const openLightbox = (src: string, alt: string) => {
    setLightboxImage({ src, alt });
  };

  const closeLightbox = () => {
    setLightboxImage(null);
  };

  const receptionHours = [
    { day: t('reception.hours.weekdays'), hours: t('reception.hours.weekdayTime'), color: 'from-green-500 to-green-600' },
    { day: t('reception.hours.saturday'), hours: t('reception.hours.saturdayTime'), color: 'from-green-500 to-green-600' },
    { day: t('reception.hours.sunday'), hours: t('reception.hours.sundayTime'), color: 'from-red-500 to-red-600' }
  ];

  const receptionFeatures = [
    t('reception.services.sportmate'),
    t('reception.services.payment'),
    t('reception.services.trainers'),
    t('reception.services.tour'),
    t('reception.services.complaints'),
    t('reception.services.lostfound')
  ];

  return (
    <section id="reception" className="py-20 bg-gradient-to-br from-gray-900 via-black to-gray-800 relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_30%_20%,rgba(59,130,246,0.3)_0%,transparent_50%)]"></div>
        <div className="absolute bottom-0 right-0 w-full h-full bg-[radial-gradient(circle_at_70%_80%,rgba(239,68,68,0.3)_0%,transparent_50%)]"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header Section */}
        <div className="text-center mb-20">
          <div className="inline-block px-4 py-2 bg-blue-600/20 border border-blue-500/30 rounded-full text-blue-400 text-sm font-medium mb-6">
            {t('reception.badge')}
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-6xl font-bold text-white mb-6 tracking-wide px-4">
            {t('reception.title')}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-cyan-500"> {t('reception.titleHighlight')}</span>
          </h2>
          <p className="text-lg sm:text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed px-4">
            {t('reception.description')}
          </p>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 mb-16">
          {/* Reception Hours */}
          <div className="relative group">
            <div className="absolute inset-0 bg-gradient-to-r from-green-500/20 to-emerald-500/20 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            <div className="relative bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm rounded-3xl p-6 sm:p-8 border border-gray-700/50 group-hover:border-gray-600/50 transition-all duration-300 h-full">
              <div className="flex items-center space-x-4 mb-8">
                <div className="w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 bg-gradient-to-br from-green-500 to-emerald-500 rounded-xl flex items-center justify-center">
                  <Clock className="h-6 w-6 sm:h-7 sm:w-7 lg:h-8 lg:w-8 text-white" />
                </div>
                <h3 className="text-lg sm:text-xl lg:text-2xl font-bold text-white">{t('reception.hours.title')}</h3>
              </div>
              
              <div className="space-y-4">
                {receptionHours.map((schedule, index) => (
                  <div key={index} className="flex items-center justify-between p-3 sm:p-4 rounded-xl bg-gray-700/30 hover:bg-gray-700/50 transition-colors duration-300">
                    <span className="text-gray-300 font-medium text-sm sm:text-base">{schedule.day}</span>
                    <span className={`text-transparent bg-clip-text bg-gradient-to-r ${schedule.color} font-bold`}>
                      {schedule.hours}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-6 p-3 sm:p-4 bg-blue-600/20 border border-blue-500/30 rounded-xl">
                <p className="text-blue-200 text-xs sm:text-sm text-center">
                  <strong>{t('contact.important')}:</strong> {t('reception.hours.note')}
                </p>
              </div>
            </div>
          </div>

          {/* Reception Features */}
          <div className="relative group">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-cyan-500/20 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            <div className="relative bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm rounded-3xl p-6 sm:p-8 border border-gray-700/50 group-hover:border-gray-600/50 transition-all duration-300 h-full">
              <div className="flex items-center space-x-4 mb-8">
                <div className="w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center">
                  <Star className="h-6 w-6 sm:h-7 sm:w-7 lg:h-8 lg:w-8 text-white" />
                </div>
                <h3 className="text-lg sm:text-xl lg:text-2xl font-bold text-white">{t('reception.services.title')}</h3>
              </div>
              
              <div className="space-y-3">
                {receptionFeatures.map((feature, index) => (
                  <div key={index} className="flex items-start space-x-3 p-3 rounded-lg bg-gray-700/20 hover:bg-gray-700/40 transition-colors duration-300">
                    <div className="w-4 h-4 sm:w-5 sm:h-5 bg-gradient-to-br from-green-500 to-emerald-500 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <CheckCircle className="h-2.5 w-2.5 sm:h-3 sm:w-3 text-white" />
                    </div>
                    <span className="text-gray-300 text-xs sm:text-sm">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Reception Image - Now below the other two boxes */}
        <div className="mb-16">
          <div className="relative group max-w-4xl mx-auto">
            <div className="absolute inset-0 bg-gradient-to-r from-red-500/20 to-orange-500/20 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
           <div 
             className="relative bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm rounded-3xl overflow-hidden border border-gray-700/50 group-hover:border-gray-600/50 transition-all duration-300 cursor-pointer"
             onClick={() => openLightbox("/assets/IMG_5084.webp", "Cutler Gym recepció - modern kiszolgálás és táplálékkiegészítők")}
           >
              <div className="relative h-64 sm:h-80 lg:h-96">
                <img
                  src="/assets/IMG_5084.webp"
                  alt="Cutler Gym recepció - modern kiszolgálás és táplálékkiegészítők"
                  className="w-full h-full object-cover"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              
              {/* Text below image */}
              <div className="p-4 sm:p-6 lg:p-8 text-center">
                <h4 className="text-white font-bold text-xl sm:text-2xl mb-4">{t('reception.cutlerReceptionTitle')}</h4>
                <p className="text-gray-300 text-base sm:text-lg max-w-2xl mx-auto">{t('reception.description')}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Protein Machine and InBody Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 mb-16">
          {/* Protein Machine */}
          <div className="relative group">
            <div className="absolute inset-0 bg-gradient-to-r from-orange-500/20 to-red-500/20 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
           <div 
             className="relative bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm rounded-3xl overflow-hidden border border-gray-700/50 group-hover:border-gray-600/50 transition-all duration-300 cursor-pointer"
             onClick={() => openLightbox("/assets/turmixautomata webp.webp", "Cutler Gym recepció - fehérje automata sokféle ízzel")}
           >
              <div className="relative h-80 sm:h-96 lg:h-[500px]">
                <img
                  src="/assets/turmixautomata webp.webp"
                  alt="Cutler Gym recepció - fehérje automata sokféle ízzel"
                  className="w-full h-full object-contain"
                  loading="lazy"
                  decoding="async"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
              </div>
              
              <div className="p-4 sm:p-6">
                <h4 className="text-white font-bold text-lg sm:text-xl mb-3">{t('reception.proteinMachine')}</h4>
              </div>
            </div>
          </div>

          {/* InBody Measurement */}
          <div className="relative group">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-cyan-500/20 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
           <div 
             className="relative bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm rounded-3xl overflow-hidden border border-gray-700/50 group-hover:border-gray-600/50 transition-all duration-300 cursor-pointer"
             onClick={() => openLightbox("/assets/inbody.webp", "Cutler Gym recepció - InBody testösszetétel mérő berendezés")}
           >
              <div className="relative h-80 sm:h-96 lg:h-[500px]">
                <img
                  src="/assets/inbody.webp"
                  alt="Cutler Gym recepció - InBody testösszetétel mérő berendezés"
                  className="w-full h-full object-contain"
                  loading="lazy"
                  decoding="async"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
              </div>
              
              <div className="p-4 sm:p-6">
                <h4 className="text-white font-bold text-lg sm:text-xl mb-3">{t('reception.inbodyMeasurement')}</h4>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Information */}
        <div className="relative group">
          <div className="absolute inset-0 bg-gradient-to-r from-green-500/20 to-emerald-500/20 rounded-3xl blur-xl opacity-50"></div>
          <div className="relative bg-gradient-to-br from-green-600/90 to-green-700/90 backdrop-blur-sm rounded-3xl p-6 sm:p-8 text-center border border-green-500/50 mb-16">
            <h3 className="text-2xl sm:text-3xl font-bold text-white mb-6 font-display tracking-wide px-4">
              {t('reception.payments')}
            </h3>
            <p className="text-white/90 mb-8 max-w-2xl mx-auto text-base sm:text-lg px-4">
              {t('reception.paymentOptionsDesc')}
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 px-4">
              <div className="group relative overflow-hidden bg-white/20 hover:bg-white/30 text-white font-bold py-4 sm:py-6 px-4 sm:px-6 rounded-xl transition-all duration-300 border border-white/30 hover:border-white/50 transform hover:scale-105">
                <div className="absolute inset-0 bg-white/10 transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
                <span className="relative flex flex-col items-center">
                  <CreditCard className="mb-2 sm:mb-3 h-6 w-6 sm:h-8 sm:w-8" />
                  <span className="text-sm sm:text-lg">{t('reception.bankCard')}</span>
                </span>
              </div>
              
              <div className="group relative overflow-hidden bg-white/20 hover:bg-white/30 text-white font-bold py-4 sm:py-6 px-4 sm:px-6 rounded-xl transition-all duration-300 border border-white/30 hover:border-white/50 transform hover:scale-105">
                <div className="absolute inset-0 bg-white/10 transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
                <span className="relative flex flex-col items-center">
                  <Banknote className="mb-2 sm:mb-3 h-6 w-6 sm:h-8 sm:w-8" />
                  <span className="text-sm sm:text-lg">{t('reception.cash')}</span>
                </span>
              </div>
              
              <div className="group relative overflow-hidden bg-white/20 hover:bg-white/30 text-white font-bold py-4 sm:py-6 px-4 sm:px-6 rounded-xl transition-all duration-300 border border-white/30 hover:border-white/50 transform hover:scale-105">
                <div className="absolute inset-0 bg-white/10 transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
                <span className="relative flex flex-col items-center">
                  <Gift className="mb-2 sm:mb-3 h-6 w-6 sm:h-8 sm:w-8" />
                  <span className="text-sm sm:text-lg">{t('reception.szepCard')}</span>
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Information */}
        <div className="relative group">
          <div className="absolute inset-0 bg-gradient-to-r from-red-500/20 to-orange-500/20 rounded-3xl blur-xl opacity-50"></div>
          <div className="relative bg-gradient-to-br from-red-600/90 to-red-700/90 backdrop-blur-sm rounded-3xl p-6 sm:p-8 text-center border border-red-500/50">
            <h3 className="text-2xl sm:text-3xl font-bold text-white mb-6 font-display tracking-wide px-4">
             {t('reception.contact')}
            </h3>
            <p className="text-white/90 mb-8 max-w-2xl mx-auto text-base sm:text-lg px-4">
              {t('reception.helpText')}
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 mb-8 px-4">
              <a
                href="tel:+36705961390"
                className="group relative overflow-hidden bg-white/20 hover:bg-white/30 text-white font-bold py-3 sm:py-4 px-4 sm:px-6 rounded-xl transition-all duration-300 border border-white/30 hover:border-white/50 transform hover:scale-105 text-sm sm:text-base"
              >
                <div className="absolute inset-0 bg-white/10 transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
                <span className="relative flex items-center justify-center">
                  <Phone className="mr-2 sm:mr-3 h-4 w-4 sm:h-5 sm:w-5" />
                  {t('reception.callButton')}
                </span>
              </a>
              
              <a
                href="mailto:cutlermovar@gmail.com"
                className="group relative overflow-hidden bg-white/20 hover:bg-white/30 text-white font-bold py-3 sm:py-4 px-4 sm:px-6 rounded-xl transition-all duration-300 border border-white/30 hover:border-white/50 transform hover:scale-105 text-sm sm:text-base"
              >
                <div className="absolute inset-0 bg-white/10 transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
                <span className="relative flex items-center justify-center">
                  <Mail className="mr-2 sm:mr-3 h-4 w-4 sm:h-5 sm:w-5" />
                  {t('reception.emailButton')}
                </span>
              </a>
              
              <button
                onClick={() => {
                  const element = document.getElementById('location');
                  if (element) {
                    element.scrollIntoView({ behavior: 'smooth' });
                  }
                }}
                className="group relative overflow-hidden bg-white/20 hover:bg-white/30 text-white font-bold py-3 sm:py-4 px-4 sm:px-6 rounded-xl transition-all duration-300 border border-white/30 hover:border-white/50 transform hover:scale-105 text-sm sm:text-base"
              >
                <div className="absolute inset-0 bg-white/10 transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
                <span className="relative flex items-center justify-center">
                  <MapPin className="mr-2 sm:mr-3 h-4 w-4 sm:h-5 sm:w-5" />
                  {t('reception.locationButton')}
                </span>
              </button>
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

export default Reception;