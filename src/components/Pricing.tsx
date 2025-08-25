import React from 'react';
import { Check, Star, Clock, Users, Calendar, Trophy } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const Pricing = () => {
  const { t } = useLanguage();

  const pricingPlans = [
    {
      name: t('pricing.day.name'),
      price: '1970',
      period: t('pricing.day.period'),
      description: t('pricing.day.description'),
      icon: <Clock className="h-8 w-8" />,
      color: 'from-blue-500 to-cyan-500',
      features: [
        t('pricing.day.feature1'),
        t('pricing.day.feature2'),
        t('pricing.day.feature3'),
        t('pricing.day.feature4')
      ],
      popular: false
    },
    {
      name: t('pricing.dayStudent.name'),
      price: '1550',
      period: t('pricing.dayStudent.period'),
      description: t('pricing.dayStudent.description'),
      icon: <Users className="h-8 w-8" />,
      color: 'from-green-500 to-emerald-500',
      features: [
        t('pricing.dayStudent.feature1'),
        t('pricing.dayStudent.feature2'),
        t('pricing.dayStudent.feature3'),
        t('pricing.dayStudent.feature4')
      ],
      popular: false
    },
    {
      name: t('pricing.monthly.name'),
      price: '14500',
      period: t('pricing.monthly.period'),
      description: t('pricing.monthly.description'),
      icon: <Star className="h-8 w-8" />,
      color: 'from-red-500 to-orange-500',
      features: [
        t('pricing.monthly.feature1'),
        t('pricing.monthly.feature2'),
        t('pricing.monthly.feature3'),
        t('pricing.monthly.feature4')
      ],
      popular: true
    },
    {
      name: t('pricing.monthlyStudent.name'),
      price: '12400',
      period: t('pricing.monthlyStudent.period'),
      description: t('pricing.monthlyStudent.description'),
      icon: <Users className="h-8 w-8" />,
      color: 'from-purple-500 to-pink-500',
      features: [
        t('pricing.monthlyStudent.feature1'),
        t('pricing.monthlyStudent.feature2'),
        t('pricing.monthlyStudent.feature3'),
        t('pricing.monthlyStudent.feature4')
      ],
      popular: false
    },
    {
      name: t('pricing.quarterly.name'),
      price: '37800',
      period: t('pricing.quarterly.period'),
      description: t('pricing.quarterly.description'),
      icon: <Calendar className="h-8 w-8" />,
      color: 'from-indigo-500 to-blue-500',
      features: [
        t('pricing.quarterly.feature1'),
        t('pricing.quarterly.feature2'),
        t('pricing.quarterly.feature3'),
        t('pricing.quarterly.feature4')
      ],
      popular: false
    },
    {
      name: t('pricing.quarterlyStudent.name'),
      price: '33000',
      period: t('pricing.quarterlyStudent.period'),
      description: t('pricing.quarterlyStudent.description'),
      icon: <Users className="h-8 w-8" />,
      color: 'from-teal-500 to-cyan-500',
      features: [
        t('pricing.quarterlyStudent.feature1'),
        t('pricing.quarterlyStudent.feature2'),
        t('pricing.quarterlyStudent.feature3'),
        t('pricing.quarterlyStudent.feature4')
      ],
      popular: false
    },
    {
      name: t('pricing.yearly.name'),
      price: '145000',
      period: t('pricing.yearly.period'),
      description: t('pricing.yearly.description'),
      icon: <Trophy className="h-8 w-8" />,
      color: 'from-yellow-500 to-amber-500',
      features: [
        t('pricing.yearly.feature1'),
        t('pricing.yearly.feature2'),
        t('pricing.yearly.feature3'),
        t('pricing.yearly.feature4')
      ],
      popular: false
    },
    {
      name: t('pricing.yearlyStudent.name'),
      price: '124000',
      period: t('pricing.yearlyStudent.period'),
      description: t('pricing.yearlyStudent.description'),
      icon: <Users className="h-8 w-8" />,
      color: 'from-emerald-500 to-green-500',
      features: [
        t('pricing.yearlyStudent.feature1'),
        t('pricing.yearlyStudent.feature2'),
        t('pricing.yearlyStudent.feature3'),
        t('pricing.yearlyStudent.feature4')
      ],
      popular: false
    }
  ];

  return (
    <section id="pricing" className="py-20 bg-gradient-to-br from-gray-900 via-black to-gray-800 relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(circle_at_80%_20%,rgba(239,68,68,0.3)_0%,transparent_50%)]"></div>
        <div className="absolute bottom-0 left-0 w-full h-full bg-[radial-gradient(circle_at_20%_80%,rgba(59,130,246,0.3)_0%,transparent_50%)]"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 relative z-10">
        <div className="text-center mb-20">
          <div className="inline-block px-4 py-2 bg-red-600/20 border border-red-500/30 rounded-full text-red-400 text-sm font-medium mb-6">
            {t('pricing.badge')}
          </div>
          <h2 className="font-display text-4xl lg:text-6xl font-bold text-white mb-6 tracking-wide">
            {t('pricing.title')}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-orange-500"> {t('pricing.titleHighlight')}</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            {t('pricing.description')}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
          {pricingPlans.map((plan, index) => (
            <div
              key={index}
              className={`group relative ${plan.popular ? 'sm:scale-105 lg:scale-100 xl:scale-105' : ''}`}
            >
              {/* Popular Badge */}
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 z-20 will-change-transform">
                  <div className="bg-gradient-to-r from-red-500 to-orange-500 text-white px-4 py-1 rounded-full text-sm font-bold shadow-lg">
                    {t('pricing.popular')}
                  </div>
                </div>
              )}

              {/* Glow Effect */}
              <div className={`absolute inset-0 bg-gradient-to-r ${plan.color} rounded-2xl blur-xl opacity-0 group-hover:opacity-20 transition-opacity duration-300 will-change-opacity`}></div>
              
              <div className={`relative bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm rounded-2xl p-4 sm:p-6 border ${plan.popular ? 'border-red-500/50' : 'border-gray-700/50'} group-hover:border-gray-600/50 transition-all duration-300 transform group-hover:scale-105 h-full flex flex-col will-change-transform`}>
                {/* Icon */}
                <div className="flex justify-center mb-4">
                  <div className={`w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br ${plan.color} rounded-xl flex items-center justify-center text-white shadow-lg group-hover:shadow-xl transition-shadow duration-300`}>
                    {plan.icon}
                  </div>
                </div>

                {/* Plan Name */}
                <h3 className="text-base sm:text-lg font-bold text-white text-center mb-2">
                  {plan.name}
                </h3>

                {/* Description */}
                <p className="text-gray-400 text-center mb-4 text-xs sm:text-sm">
                  {plan.description}
                </p>

                {/* Price */}
                <div className="text-center mb-4 sm:mb-6">
                  <div className="flex items-baseline justify-center">
                    <span className={`text-xl sm:text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r ${plan.color}`}>
                      {plan.price}
                    </span>
                    <span className="text-white ml-1 text-xs sm:text-sm">Ft</span>
                  </div>
                  <div className="text-gray-400 text-xs sm:text-sm mt-1">
                    {plan.period}
                  </div>
                </div>

                {/* Features */}

                {/* CTA Button */}
                <button 
                  onClick={() => window.open('https://sportmateclub.com/en/app/cutler-fitness-mosonmagyarovar-2', '_blank')}
                  className={`w-full group relative overflow-hidden bg-gradient-to-r ${plan.color} text-white font-bold py-2 sm:py-2.5 px-3 sm:px-4 rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105 text-xs sm:text-sm cursor-pointer`}
                >
                  <div className="absolute inset-0 bg-white/20 transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
                  <span className="relative">
                    {t('pricing.cta')}
                  </span>
                </button>

                {/* Hover Effect Line */}
                <div className={`absolute bottom-0 left-0 w-0 h-1 bg-gradient-to-r ${plan.color} group-hover:w-full transition-all duration-500`}></div>
              </div>
            </div>
          ))}
        </div>

        {/* Video Section */}
        <div className="mt-20">
          <div className="text-center mb-12">
            <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-4 font-display tracking-wide px-4">
              {t('pricing.videoTitle')}
            </h3>
          </div>
          
          <div className="relative max-w-5xl mx-auto px-4 sm:px-0">
            <div className="absolute inset-0 bg-gradient-to-r from-red-500/20 to-orange-500/20 rounded-3xl blur-xl opacity-50"></div>
            <div className="relative bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm rounded-3xl overflow-hidden border border-gray-700/50">
              <div className="relative w-full h-full" style={{ paddingBottom: '56.25%' }}>
                <iframe
                  className="absolute top-0 left-0 w-full h-full rounded-xl"
                  src="https://www.youtube.com/embed/Lr_ZRRXtKoQ"
                  title="INSTANTFILM | Cutler-Botond Fitness"
                  style={{ border: 'none', overflow: 'hidden' }}
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                />
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Pricing;