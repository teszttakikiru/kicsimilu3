import React from 'react';
import { Smartphone, Clock, CreditCard, Dumbbell, Zap, Shield, ChevronDown } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import SectionHeader from './shared/SectionHeader';
import FeatureCard from './shared/FeatureCard';
import { GRADIENTS } from '../utils/constants';

const Features = () => {
  const { t } = useLanguage();
  const [showSportMateModal, setShowSportMateModal] = React.useState(false);

  const features = [
    {
      icon: <Smartphone className="h-8 w-8" />,
      title: t('features.sportmate.title'),
      description: t('features.sportmate.desc'),
      color: 'from-blue-500 to-blue-600'
    },
    {
      icon: <Clock className="h-8 w-8" />,
      title: t('features.hours.title'),
      description: t('features.hours.desc'),
      color: 'from-red-500 to-red-600'
    },
    {
      icon: <CreditCard className="h-8 w-8" />,
      title: t('features.payment.title'),
      description: t('features.payment.desc'),
      color: 'from-blue-500 to-blue-600'
    },
    {
      icon: <Dumbbell className="h-8 w-8" />,
      title: t('features.equipment.title'),
      description: t('features.equipment.desc'),
      color: 'from-red-500 to-red-600'
    },
    {
      icon: <Zap className="h-8 w-8" />,
      title: t('features.energy.title'),
      description: t('features.energy.desc'),
      color: 'from-blue-500 to-blue-600'
    },
    {
      icon: <Shield className="h-8 w-8" />,
      title: t('features.security.title'),
      description: t('features.security.desc'),
      color: 'from-red-500 to-red-600'
    }
  ];

  return (
    <section id="features" className="py-20 bg-gradient-to-br from-gray-900 via-black to-gray-800 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 relative z-10">
        <SectionHeader
          badge={t('features.badge')}
          title={t('features.title')}
          titleHighlight={t('features.titleHighlight')}
          description={t('features.description')}
        />

        {/* Facebook Video */}
        <div className="mb-16">
          <div className="relative max-w-5xl mx-auto px-4 sm:px-0">
            <div className="absolute inset-0 bg-gradient-to-r from-red-500/20 to-orange-500/20 rounded-3xl blur-xl opacity-50"></div>
            <div className="relative bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm rounded-3xl border border-gray-700/50 overflow-hidden">
              <div className="relative w-full" style={{ paddingBottom: '56.25%' }}>
                <iframe
                  className="absolute top-0 left-0 rounded-3xl"
                  style={{ 
                    width: '100.5%', 
                    height: '101%', 
                    left: '-0.25%',
                    top: '0%'
                  }}
                  src="https://www.facebook.com/plugins/video.php?height=314&href=https%3A%2F%2Fwww.facebook.com%2Fcutlermovar%2Fvideos%2F2898060530373463%2F&show_text=false&width=560&t=0"
                  title="Cutler Gym Facebook Video"
                  scrolling="no"
                  frameBorder="0"
                  allowFullScreen={true}
                  allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Stats Section */}
        <div className="mt-20 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8 px-4 sm:px-0">
          {[
            { number: '0-24', label: t('features.stats.hours') },
            { number: '1000+', label: t('features.stats.members') },
            { number: '100+', label: t('features.stats.equipment') },
            { number: '30+', label: t('features.stats.tech') }
          ].map((stat, index) => (
            <div key={index} className="text-center group">
              <div className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-orange-500 mb-2">
                {stat.number}
              </div>
              <div className="text-gray-400 font-medium text-sm sm:text-base lg:text-lg">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Sport Mate Modal */}
      {showSportMateModal && (
        <div 
          className="fixed top-0 left-0 w-full h-full z-[99999] flex items-center justify-center p-4"
          style={{ 
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            zIndex: 99999,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '1rem'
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
            className="relative bg-gradient-to-br from-gray-800 to-gray-900 rounded-3xl border-2 border-blue-500/50 shadow-2xl w-full max-w-md mx-auto p-8"
            style={{
              position: 'relative',
              zIndex: 10,
              backgroundColor: '#1f2937',
              borderRadius: '1.5rem',
              border: '2px solid rgba(59, 130, 246, 0.5)',
              boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
              width: '100%',
              maxWidth: '28rem',
              margin: '0 auto',
              padding: '2rem'
            }}
          >
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Smartphone className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">Sport Mate App</h3>
              <p className="text-gray-300 mb-6">
                A Sport Mate alkalmazás segítségével érintésmentesen léphetsz be és ki a teremből, nyithatod az öltözőajtókat, és vásárolhatsz jegyeket. Minden a telefonodból, kényelmesen és biztonságosan.
              </p>
              <button
                onClick={() => setShowSportMateModal(false)}
                className="w-full bg-gradient-to-r from-blue-600 to-cyan-600 text-white font-bold py-3 px-6 rounded-xl hover:from-blue-700 hover:to-cyan-700 transition-all duration-300"
              >
                Értem
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Features;