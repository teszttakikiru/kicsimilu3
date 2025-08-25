import React from 'react';
import { Phone, Mail, MapPin, Facebook, MessageCircle, Download, Smartphone, X } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import SectionHeader from './shared/SectionHeader';
import { CONTACT_INFO } from '../utils/constants';

const Contact = () => {
  const { t } = useLanguage();
  const [showDownloadModal, setShowDownloadModal] = React.useState(false);
  const [showSportMateModal, setShowSportMateModal] = React.useState(false);

  // Lock/unlock scroll when modal opens/closes
  React.useEffect(() => {
    if (showDownloadModal) {
      // Lock scroll
      document.body.style.overflow = 'hidden';
      document.body.style.position = 'fixed';
      document.body.style.top = `-${window.scrollY}px`;
      document.body.style.width = '100%';
    } else {
      // Unlock scroll
      const scrollY = document.body.style.top;
      document.body.style.overflow = '';
      document.body.style.position = '';
      document.body.style.top = '';
      document.body.style.width = '';
      if (scrollY) {
        window.scrollTo(0, parseInt(scrollY || '0') * -1);
      }
    }

    // Cleanup on unmount
    return () => {
      document.body.style.overflow = '';
      document.body.style.position = '';
      document.body.style.top = '';
      document.body.style.width = '';
    };
  }, [showDownloadModal]);

  const contactInfo = [
    {
      icon: <MapPin className="h-6 w-6" />,
      title: t('contact.address'),
      content: CONTACT_INFO.address,
      link: CONTACT_INFO.googleMaps,
      color: 'from-red-500 to-red-600'
    },
    {
      icon: <Phone className="h-6 w-6" />,
      title: t('contact.phone'),
      content: CONTACT_INFO.phone,
      link: `tel:${CONTACT_INFO.phone.replace(/\s/g, '')}`,
      color: 'from-blue-500 to-blue-600'
    },
    {
      icon: <Mail className="h-6 w-6" />,
      title: t('contact.email'),
      content: CONTACT_INFO.email,
      link: `mailto:${CONTACT_INFO.email}`,
      color: 'from-red-500 to-red-600'
    }
  ];

  const socialLinks = [
    {
      icon: <Facebook className="h-6 w-6" />,
      name: 'Facebook',
      link: CONTACT_INFO.facebook,
      color: 'from-blue-500 to-blue-600'
    }
  ];

  const ContactButton = ({ icon, text, onClick }) => (
    <button
      onClick={onClick}
      className="inline-flex items-center px-6 py-3 bg-white text-red-600 font-semibold rounded-lg hover:bg-gray-100 transition-colors duration-200"
    >
      {icon}
      <span className="ml-2">{text}</span>
    </button>
  );

  return (
    <section id="contact" className="py-20 bg-gradient-to-br from-gray-900 via-black to-gray-800 relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_30%_20%,rgba(239,68,68,0.3)_0%,transparent_50%)]"></div>
        <div className="absolute bottom-0 right-0 w-full h-full bg-[radial-gradient(circle_at_70%_80%,rgba(59,130,246,0.3)_0%,transparent_50%)]"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeader
          badge={t('contact.badge')}
          title={t('contact.title')}
          titleHighlight={t('contact.titleHighlight')}
          description={t('contact.description')}
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mb-20">
          {contactInfo.map((info, index) => (
            <div key={index} className="group relative h-full">
              <div className="relative bg-gradient-to-br from-gray-800/50 to-gray-900/50 rounded-2xl p-6 sm:p-8 border border-gray-700/50 hover:border-gray-600/50 transition-colors duration-200 h-full flex flex-col">
                <div className="flex items-center mb-6">
                  <div className={`w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-br ${info.color} rounded-xl flex items-center justify-center text-white`}>
                    {info.icon}
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-white ml-4 flex-1">
                    {info.title}
                  </h3>
                </div>
                <div className="flex-1 flex items-center">
                  <a
                    href={info.link}
                    target={info.link.startsWith('http') ? '_blank' : '_self'}
                    rel={info.link.startsWith('http') ? 'noopener noreferrer' : ''}
                    className="text-gray-300 hover:text-white transition-colors duration-200 block text-base sm:text-lg"
                  >
                    {info.content}
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Social Media Section */}
        <div className="text-center mb-16">
          <h3 className="text-2xl sm:text-3xl font-bold text-white mb-8 font-display tracking-wide px-4">
            {t('contact.follow')}
          </h3>
          <div className="flex justify-center space-x-6">
            {socialLinks.map((social, index) => (
              <a
                key={index}
                href={social.link}
                target="_blank"
                rel="noopener noreferrer"
                className={`w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-br ${social.color} rounded-full flex items-center justify-center text-white transition-colors duration-200`}
                aria-label={social.name}
              >
                {social.icon}
              </a>
            ))}
          </div>
        </div>

        {/* Sport Mate App Notice */}
        <div className="relative group">
          <div className="relative bg-gradient-to-br from-red-600/90 to-red-700/90 backdrop-blur-sm rounded-3xl p-6 sm:p-8 lg:p-12 text-center border border-red-500/50 overflow-hidden">
            <div className="relative z-10">
              <div className="flex items-center justify-center mb-6">
                <div className="w-10 h-10 sm:w-12 sm:h-12 lg:w-16 lg:h-16 bg-white/20 rounded-full flex items-center justify-center">
                  <MessageCircle className="h-5 w-5 sm:h-6 sm:w-6 lg:h-8 lg:w-8 text-white" />
                </div>
              </div>
              <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold text-white mb-4 sm:mb-6 font-display tracking-wide px-4">
                {t('contact.important')}
              </h3>
              <p className="text-white text-sm sm:text-base lg:text-lg leading-relaxed max-w-4xl mx-auto px-4">
                {t('contact.sportMateInfo')}
              </p>
            </div>
          </div>
        </div>

        {/* Sport Mate Download Modal */}
        {showSportMateModal && (
          <div 
            className="fixed top-0 left-0 w-full h-full z-[99999] flex items-start justify-center pt-4 pb-4 px-4"
            style={{ 
              position: 'fixed',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              zIndex: 99999,
              display: 'flex',
              alignItems: 'flex-start',
              justifyContent: 'center',
              paddingTop: '6rem'
            }}
          >
            {/* Backdrop */}
            <div 
              className="absolute top-0 left-0 w-full h-full bg-black/95 backdrop-blur-md cursor-pointer"
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                backgroundColor: 'rgba(0, 0, 0, 0.95)',
                zIndex: 1
              }}
              onClick={() => setShowSportMateModal(false)}
            ></div>
            
            {/* Modal Content */}
            <div 
              className="relative bg-gradient-to-br from-gray-800 to-gray-900 rounded-3xl border-2 border-red-500/50 shadow-2xl w-full max-w-md mx-auto p-8"
              style={{
                position: 'relative',
                zIndex: 10,
                backgroundColor: '#1f2937',
                borderRadius: '1.5rem',
                border: '2px solid rgba(239, 68, 68, 0.5)',
                boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
                width: '100%',
                maxWidth: '28rem',
                margin: '0 auto',
                padding: '2rem'
              }}
            >
              {/* Close Button */}
              <button
                onClick={() => setShowSportMateModal(false)}
                className="absolute top-4 right-4 p-2 text-gray-400 hover:text-white transition-colors duration-200 bg-gray-700/50 rounded-full hover:bg-gray-600/50"
                style={{
                  position: 'absolute',
                  top: '1rem',
                  right: '1rem',
                  zIndex: 20
                }}
              >
                <X className="h-6 w-6" />
              </button>

              {/* Modal Content */}
              <div className="text-center mb-8">
                <div 
                  className="w-20 h-20 bg-gradient-to-br from-red-500 to-orange-500 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg"
                  style={{
                    width: '5rem',
                    height: '5rem',
                    background: 'linear-gradient(to bottom right, #ef4444, #f97316)',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    margin: '0 auto 1rem auto'
                  }}
                >
                  <Smartphone className="h-10 w-10 text-white" />
                </div>
                <h3 
                  className="text-2xl font-bold text-white mb-2"
                  style={{
                    fontSize: '1.5rem',
                    fontWeight: 'bold',
                    color: 'white',
                    marginBottom: '0.5rem'
                  }}
                >
                  Sport Mate App
                </h3>
                <p 
                  className="text-gray-300 text-lg"
                  style={{
                    color: '#d1d5db',
                    fontSize: '1.125rem'
                  }}
                >
                  Válaszd ki a platformod
                </p>
              </div>

              {/* Download Options */}
              <div 
                className="space-y-4"
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '1rem'
                }}
              >
                <a
                  href="https://apps.apple.com/hu/app/sportmate/id1080207847"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setShowSportMateModal(false)}
                  className="group relative overflow-hidden bg-gradient-to-r from-gray-800 to-gray-900 hover:from-gray-700 hover:to-gray-800 text-white font-bold py-4 px-6 rounded-xl transition-all duration-300 border border-gray-600/50 transform hover:scale-105 w-full text-lg"
                >
                  <div className="absolute inset-0 bg-white/20 transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
                  <span className="relative flex items-center justify-center">
                    <Download className="mr-3 h-6 w-6" />
                    Letöltés App Store-ból
                  </span>
                </a>

                <a
                  href="https://play.google.com/store/apps/details?id=com.rrapps.sportmate&hl=hu"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setShowSportMateModal(false)}
                  className="group relative overflow-hidden bg-gradient-to-r from-gray-800 to-gray-900 hover:from-gray-700 hover:to-gray-800 text-white font-bold py-4 px-6 rounded-xl transition-all duration-300 border border-gray-600/50 transform hover:scale-105 w-full text-lg"
                >
                  <div className="absolute inset-0 bg-white/20 transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
                  <span className="relative flex items-center justify-center">
                    <Download className="mr-3 h-6 w-6" />
                    Letöltés Google Play Áruházból
                  </span>
                </a>
              </div>

              {/* Info Text */}
              <p 
                className="text-gray-400 text-sm text-center mt-6"
                style={{
                  color: '#9ca3af',
                  fontSize: '0.875rem',
                  textAlign: 'center',
                  marginTop: '1.5rem'
                }}
              >
                Az alkalmazás szükséges a terem használatához
              </p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Contact;