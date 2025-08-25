import React from 'react';
import { Award, Star, Users, Clock, Dumbbell, Heart, Trophy, Target, Zap, Shield, Phone, Mail, Facebook, X } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import ImageLightbox from './shared/ImageLightbox';
import tothAdrienImage from '/assets/adrienntoth.webp';

const Trainers = () => {
  const { t } = useLanguage();
  const [showDietitianModal, setShowDietitianModal] = React.useState(false);
  const [lightboxImage, setLightboxImage] = React.useState<{ src: string; alt: string } | null>(null);
  const [isTrainerImage, setIsTrainerImage] = React.useState(false);

  const openLightbox = (src: string, alt: string) => {
    setLightboxImage({ src, alt });
    setIsTrainerImage(true);
  };

  const closeLightbox = () => {
    setLightboxImage(null);
    setIsTrainerImage(false);
  };

  const trainers = [
    {
      name: 'Hackenberger Dorina',
      title: 'Személyi edző',
      specialties: ['Testépítő – Fitness Edző', 'Személyi Edző', 'Sportszervező'],
      experience: '5 év',
      clients: '120+',
      image: '/assets/trainer4.jpg', // Placeholder - replace with actual circular images
      icon: <Zap className="h-6 w-6" />,
      color: 'from-green-500 to-emerald-500'
    },
    {
      name: 'Hécz Noémi',
      title: 'Személyi edző',
      specialties: ['Személyi Edző'],
      experience: '7 év',
      clients: '180+',
      image: '/assets/trainer5.jpg', // Placeholder - replace with actual circular images
      icon: <Target className="h-6 w-6" />,
      color: 'from-blue-500 to-cyan-500'
    },
    {
      name: 'Józsa Martina',
      title: 'Személyi edző',
      specialties: ['Personal Training', 'Functional and Strength Training', 'High-Performance', 'Training for Handball Athletes', 'Weight Loss', 'Health, and Quality of Life', 'Sports Nutrition Guidance'],
      experience: '4 év',
      clients: '100+',
      image: '/assets/trainer7.jpg', // Placeholder - replace with actual circular images
      icon: <Heart className="h-6 w-6" />,
      color: 'from-red-500 to-pink-500'
    },
    {
      name: 'Lamik-Glaser Rebeka',
      title: 'Személyi edző',
      specialties: ['Személyi Edző'],
      experience: '6 év',
      clients: '300+',
      image: '/assets/trainer8.jpg', // Placeholder - replace with actual circular images
      icon: <Award className="h-6 w-6" />,
      color: 'from-orange-500 to-yellow-500'
    },
    {
      name: 'Márkó Van Baggem',
      title: 'Személyi edző',
      specialties: ['Személyi edző', 'Testépítés – Alakformálás – Egészséges életmód'],
      experience: '12 év',
      clients: '90+',
      image: '/assets/trainer9.jpg', // Placeholder - replace with actual circular images
      icon: <Shield className="h-6 w-6" />,
      color: 'from-gray-500 to-gray-700'
    },
    {
      name: 'Nyikos Fernanda',
      title: 'Fitness-wellness instruktor',
      specialties: ['Személyi Edző'],
      experience: '8 év',
      clients: '160+',
      image: '/assets/trainer10.jpg', // Placeholder - replace with actual circular images
      icon: <Heart className="h-6 w-6" />,
      color: 'from-teal-500 to-cyan-500'
    },
    {
      name: 'Oláh Vivien',
      title: 'Profi testépítő,\nszemélyi edző,\ntáplálkozási tanácsadó',
      specialties: ['Profi Testépítő', 'Személyi Edző', 'Táplálkozási Tanácsadó'],
      experience: '9 év',
      clients: '250+',
      image: '/assets/trainer11.jpg', // Placeholder - replace with actual circular images
      icon: <Shield className="h-6 w-6" />,
      color: 'from-indigo-500 to-purple-500'
    },
    {
      name: 'Paár László',
      title: 'Személyi edző',
      specialties: ['Személyi Edző'],
      experience: '8 év',
      clients: '160+',
      image: '/assets/trainer12.jpg', // Placeholder - replace with actual circular images
      icon: <Heart className="h-6 w-6" />,
      color: 'from-teal-500 to-cyan-500'
    },
    {
      name: 'Sántha Dorina',
      title: 'Testépítő-fitness edző,\nszemélyi edző,\nsportszervező',
      specialties: ['Testépítő – Fitness Edző', 'Személyi Edző', 'Sportszervező'],
      experience: '5 év',
      clients: '120+',
      image: '/assets/trainer13.jpg', // Placeholder - replace with actual circular images
      icon: <Zap className="h-6 w-6" />,
      color: 'from-green-500 to-emerald-500'
    },
    {
      name: 'Viskárdi Ramóna',
      title: 'Fitness instruktor,\nfunkcionális edző,\nperformance enhancement specialist,\nszemélyi edző,\ntáplálkozási tanácsadó,\nsúlyemelő edző,\nCrossfit Level 1 trainer',
      specialties: ['Fitness Instruktor', 'Funkcionális Edző', 'Performance Enhancement Specialist', 'Személyi Edző', 'Táplálkozási Tanácsadó', 'Súlyemelő Edző', 'Crossfit Level 1 Trainer'],
      experience: '8 év',
      clients: '150+',
      image: '/assets/trainer16.jpg', // Placeholder - replace with actual circular images
      icon: <Dumbbell className="h-6 w-6" />,
      color: 'from-red-500 to-orange-500'
    }
  ];

  // Add new trainers to the trainers array
  const finalTrainers = [
    ...trainers,
    {
      name: 'Sütő László',
      title: 'Személyi edző,\ntáplálkozási tanácsadó',
      specialties: ['Személyi Edző', 'Táplálkozási Tanácsadó'],
      experience: '5 év',
      clients: '80+',
      image: '/assets/sutplaszlo.webp',
      icon: <Dumbbell className="h-6 w-6" />,
      color: 'from-purple-500 to-indigo-500'
    },
    {
      name: 'Király Patrícia',
      title: 'Személyi edző',
      specialties: ['Személyi Edző'],
      experience: '3 év',
      clients: '50+',
      image: null, // No image for now
      icon: <Target className="h-6 w-6" />,
      color: 'from-pink-500 to-rose-500'
    },
    {
      name: 'Tóth Adrien',
      title: 'Személyi edző',
      specialties: ['Személyi Edző'],
      experience: '4 év',
      clients: '70+',
      image: tothAdrienImage,
      icon: <Zap className="h-6 w-6" />,
      color: 'from-cyan-500 to-blue-500'
    }
  ];

  return (
    <section id="trainers" className="py-20 bg-gradient-to-br from-gray-800 via-gray-900 to-black relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_20%_30%,rgba(239,68,68,0.3)_0%,transparent_50%)]"></div>
        <div className="absolute bottom-0 right-0 w-full h-full bg-[radial-gradient(circle_at_80%_70%,rgba(147,51,234,0.3)_0%,transparent_50%)]"></div>
        <div className="absolute top-1/2 left-1/2 w-full h-full bg-[radial-gradient(circle_at_50%_50%,rgba(59,130,246,0.2)_0%,transparent_50%)]"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header Section */}
        <div className="text-center mb-20">
          <div className="inline-block px-4 py-2 bg-red-600/20 border border-red-500/30 rounded-full text-red-400 text-sm font-medium mb-6">
            {t('trainers.badge')}
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-6xl font-bold text-white mb-6 tracking-wide px-4">
            {t('trainers.title')}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-orange-500"> {t('trainers.titleHighlight')}</span>
          </h2>
          <p className="text-lg sm:text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed px-4">
            {t('trainers.description')}
          </p>
        </div>

        {/* Trainers Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6 mb-20">
          {finalTrainers.map((trainer, index) => (
            <div key={index} className="relative group">
              <div className="relative bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm rounded-2xl p-4 sm:p-6 border border-gray-700/50 group-hover:border-gray-600/50 transition-all duration-300 text-center h-full flex flex-col will-change-transform">
                
                {/* Profile Image - Circular */}
                <div className="relative mb-4 mx-auto">
                  <div 
                    className="w-32 h-32 sm:w-36 sm:h-36 lg:w-40 lg:h-40 bg-white rounded-2xl p-0.5 group-hover:scale-105 transition-transform duration-300 cursor-pointer"
                    onClick={() => {
                      if (index === 0) openLightbox("/assets/Hackenberger Dorina.webp", "Hackenberger Dorina - Személyi edző");
                      else if (index === 1) openLightbox("/assets/Hecz Noemi.webp", "Hécz Noémi - Személyi edző");
                      else if (index === 2) openLightbox("/assets/Jozsa Martina.webp", "Józsa Martina - Személyi edző");
                      else if (index === 3) openLightbox("/assets/Lamik-Glaser Rebeka.webp", "Lamik-Glaser Rebeka - Személyi edző");
                      else if (index === 4) openLightbox("/assets/Marko Van Baggem.webp", "Márkó Van Baggem - Személyi edző");
                      else if (index === 5) openLightbox("/assets/Nyikos Fernanda.webp", "Nyikos Fernanda - Fitness-wellness instruktor");
                      else if (index === 6) openLightbox("/assets/Olah Vivien.webp", "Oláh Vivien - Profi testépítő, személyi edző, táplálkozási tanácsadó");
                      else if (index === 7) openLightbox("/assets/Paar Laszlo.webp", "Paár László - Személyi edző");
                      else if (index === 8) openLightbox("/assets/Santha Dorina.webp", "Sántha Dorina - Testépítő-fitness edző, személyi edző, sportszervező");
                      else if (index === 9) openLightbox("/assets/Viskardi Ramona.webp", "Viskárdi Ramóna - Fitness instruktor, funkcionális edző");
                      else if (index === 10) openLightbox("/assets/sutplaszlo.webp", "Sütő László - Személyi edző, táplálkozási tanácsadó");
                      else if (index === 12) openLightbox("/assets/adrienntoth.webp", "Tóth Adrien - Személyi edző");
                    }}
                  >
                    <div className="w-full h-full bg-white rounded-xl flex items-center justify-center overflow-hidden p-0.5">
                      {index === 0 && (
                        <img
                          src="/assets/Hackenberger Dorina.webp"
                          alt="Hackenberger Dorina - Crossfit edző"
                          className="w-full h-full object-cover rounded-lg bg-white"
                          loading="lazy"
                        />
                      )}
                      {index === 1 && (
                        <img
                          src="/assets/Hecz Noemi.webp"
                          alt="Hécz Noémi - Személyi edző"
                          className="w-full h-full object-cover rounded-lg bg-white"
                          loading="lazy"
                        />
                      )}
                      {index === 2 && (
                        <img
                          src="/assets/Jozsa Martina.webp"
                          alt="Józsa Martina - Kardio specialista"
                          className="w-full h-full object-cover rounded-lg bg-white"
                          loading="lazy"
                        />
                      )}
                      {index === 3 && (
                        <img
                          src="/assets/Lamik-Glaser Rebeka.webp"
                          alt="Lamik-Glaser Rebeka - Táplálkozási tanácsadó"
                          className="w-full h-full object-cover rounded-lg bg-white"
                          loading="lazy"
                        />
                      )}
                      {index > 3 && (
                        <>
                          {index === 4 && (
                            <img
                              src="/assets/Marko Van Baggem.webp"
                              alt="Márkó Van Baggem - Küzdősport edző"
                              className="w-full h-full object-cover rounded-lg bg-white"
                              loading="lazy"
                            />
                          )}
                          {index === 5 && (
                            <img
                              src="/assets/Nyikos Fernanda.webp"
                              alt="Nyikos Fernanda - Rehabilitációs szakember"
                              className="w-full h-full object-cover rounded-lg bg-white"
                              loading="lazy"
                            />
                          )}
                          {index === 6 && (
                            <img
                              src="/assets/Olah Vivien.webp"
                              alt="Oláh Vivien - Jóga instruktor"
                              className="w-full h-full object-cover rounded-lg bg-white"
                              loading="lazy"
                            />
                          )}
                          {index === 7 && (
                            <img
                              src="/assets/Paar Laszlo.webp"
                              alt="Paár László - Rehabilitációs szakember"
                              className="w-full h-full object-cover rounded-lg bg-white"
                              loading="lazy"
                            />
                          )}
                          {index === 8 && (
                            <img
                              src="/assets/Santha Dorina.webp"
                              alt="Sántha Dorina - Crossfit edző"
                              className="w-full h-full object-cover rounded-lg bg-white"
                              loading="lazy"
                            />
                          )}
                          {index === 9 && (
                            <img
                              src="/assets/Viskardi Ramona.webp"
                              alt="Viskárdi Ramóna - Fitness instruktor"
                              className="w-full h-full object-cover rounded-lg bg-white"
                              loading="lazy"
                            />
                          )}
                          {index === 10 && (
                            <img
                              src="/assets/sutplaszlo.webp"
                              alt="Sütő László - Személyi edző és táplálkozási tanácsadó"
                              className="w-full h-full object-cover rounded-lg bg-white"
                              loading="lazy"
                              onError={(e) => {
                                console.error('Failed to load image:', e.target.src);
                                // Fallback to a default trainer icon
                                e.target.style.display = 'none';
                                const container = e.target.closest('.w-full.h-full');
                                if (container) {
                                  container.innerHTML = '<div class="w-full h-full bg-gradient-to-br from-purple-500 to-indigo-500 opacity-20 flex items-center justify-center"><svg class="h-16 w-16 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path></svg></div>';
                                }
                              }}
                            />
                          )}
                          {index === 11 && (
                            <div className={`w-full h-full bg-gradient-to-br ${trainer.color} opacity-20 flex items-center justify-center`}>
                              <div className="text-center">
                                {trainer.icon}
                                <p className="text-white text-xs mt-2 font-medium">Fotó hamarosan!</p>
                              </div>
                            </div>
                          )}
                          {index === 12 && (
                            <img
                              src={tothAdrienImage}
                              alt="Tóth Adrien - Személyi edző"
                              className="w-full h-full object-cover rounded-lg bg-white"
                              loading="lazy"
                              onError={(e) => {
                                console.error('Failed to load image:', e.target.src);
                                // Fallback to a default trainer icon
                                e.target.style.display = 'none';
                                const container = e.target.closest('.w-full.h-full');
                                if (container) {
                                  container.innerHTML = '<div class="w-full h-full bg-gradient-to-br from-cyan-500 to-blue-500 opacity-20 flex items-center justify-center"><svg class="h-16 w-16 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path></svg></div>';
                                }
                              }}
                            />
                          )}
                          {index !== 4 && index !== 5 && index !== 6 && index !== 7 && index !== 8 && index !== 9 && index !== 10 && index !== 11 && index !== 12 && (
                            <div className={`w-full h-full bg-gradient-to-br ${trainer.color} opacity-20 flex items-center justify-center`}>
                              {trainer.icon}
                            </div>
                          )}
                        </>
                      )}
                    </div>
                  </div>
                </div>
                  
                <h3 className="text-base sm:text-lg font-bold text-white mb-1">
                  {trainer.name}
                </h3>
                
                <p className="text-xs sm:text-sm font-medium text-white mb-3 whitespace-pre-line">
                  {trainer.title}
                </p>

                {/* Call Button - Only show for trainers except Till Betti (index 14) */}
                {true && (
                  <div className="mt-auto pt-3 sm:pt-4 space-y-2">
                    <a
                      href={index === 0 ? "tel:+36309123860" : index === 1 ? "tel:+436644961700" : index === 2 ? "tel:+36306946785" : index === 3 ? "tel:+36704302336" : index === 4 ? "tel:+36707763414" : index === 5 ? "tel:+36309566170" : index === 6 ? "tel:+36706093623" : index === 7 ? "tel:+36703175099" : index === 8 ? "tel:+36305312981" : index === 9 ? "tel:+36205030290" : index === 10 ? "tel:+36301926705" : index === 11 ? "tel:+36303276888" : index === 12 ? "tel:+36202536321" : "tel:+36301234567"}
                      className="group relative overflow-hidden bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white font-bold py-2 px-3 sm:px-4 rounded-xl transition-all duration-300 border border-green-500/50 transform hover:scale-105 w-full text-xs sm:text-sm flex items-center justify-center"
                    >
                      <div className="absolute inset-0 bg-white/20 transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
                      <span className="relative flex items-center justify-center">
                        <Phone className="mr-1 sm:mr-2 h-3 w-3 sm:h-4 sm:w-4" />
                        Hívás
                      </span>
                    </a>
                    
                    {/* Email Button - Only show for trainers with email addresses */}
                    {(index === 8 || index === 11) && (
                      <a
                        href={index === 8 ? "mailto:orina.a@icloud.com" : index === 11 ? "mailto:patricia.labodi01@gmail.com" : "mailto:example@example.com"}
                        className="group relative overflow-hidden bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-bold py-2 px-3 sm:px-4 rounded-xl transition-all duration-300 border border-blue-500/50 transform hover:scale-105 w-full text-xs sm:text-sm flex items-center justify-center"
                      >
                        <div className="absolute inset-0 bg-white/20 transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
                        <span className="relative flex items-center justify-center">
                          <Mail className="mr-1 sm:mr-2 h-3 w-3 sm:h-4 sm:w-4" />
                          Email
                        </span>
                      </a>
                    )}
                    
                    {/* Facebook Button - Only for Sütő László (index 13) */}
                    {index === 10 && (
                      <a
                        href="https://www.facebook.com/coachsutolaszlo"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group relative overflow-hidden bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-bold py-2 px-3 sm:px-4 rounded-xl transition-all duration-300 border border-blue-500/50 transform hover:scale-105 w-full text-xs sm:text-sm flex items-center justify-center"
                      >
                        <div className="absolute inset-0 bg-white/20 transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
                        <span className="relative flex items-center justify-center">
                          <Facebook className="mr-1 sm:mr-2 h-3 w-3 sm:h-4 sm:w-4" />
                          Facebook
                        </span>
                      </a>
                    )}
                    
                    {/* Instagram Button - For Király Patrícia (index 11) and Tóth Adrien (index 12) */}
                    {(index === 11 || index === 12) && (
                      <a
                        href={index === 11 ? "https://www.instagram.com/patti_kiraly" : "https://www.instagram.com/adrrytoth"}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group relative overflow-hidden bg-gradient-to-r from-pink-600 to-pink-700 hover:from-pink-700 hover:to-pink-800 text-white font-bold py-2 px-3 sm:px-4 rounded-xl transition-all duration-300 border border-pink-500/50 transform hover:scale-105 w-full text-xs sm:text-sm flex items-center justify-center"
                      >
                        <div className="absolute inset-0 bg-white/20 transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
                        <span className="relative flex items-center justify-center">
                          <svg className="mr-1 sm:mr-2 h-3 w-3 sm:h-4 sm:w-4" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                          </svg>
                          Instagram
                        </span>
                      </a>
                    )}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Cutler Dietitian Highlight */}
        <div className="mb-16">
          <div className="relative group max-w-4xl mx-auto">
            <div className="absolute inset-0 bg-gradient-to-r from-green-500/20 to-emerald-500/20 rounded-3xl blur-xl opacity-50"></div>
            <div className="relative bg-gradient-to-br from-green-600/90 to-green-700/90 backdrop-blur-sm rounded-3xl p-8 text-center border border-green-500/50">
              {/* Dietitian Image and Call Button */}
              <div className="flex flex-col lg:flex-row items-center justify-center gap-6 mb-6">
                {/* Image */}
                <div className="flex justify-center">
                  <div 
                    className="w-40 h-40 sm:w-48 sm:h-48 bg-white rounded-2xl p-0.5 shadow-lg cursor-pointer hover:scale-110 transition-all duration-300 relative group" 
                  >
                    <div 
                      className="w-full h-full bg-white rounded-xl flex items-center justify-center overflow-hidden p-0.5 cursor-pointer"
                      onClick={() => openLightbox("/assets/Schmidt_Zsofia_v2.webp", "Schmidt Zsófia - Cutler Gym dietetikus")}
                    >
                      <img
                        src="/assets/Schmidt_Zsofia_v2.webp"
                        alt="Schmidt Zsófia - Cutler Gym dietetikus"
                        className="w-full h-full object-cover rounded-lg bg-white"
                        loading="lazy"
                        onError={(e) => {
                          console.error('Failed to load image:', e.target.src);
                          // Hide the image container if image fails to load
                          const container = e.target.closest('.w-40');
                          if (container) {
                            container.style.display = 'none';
                          }
                        }}
                      />
                    </div>
                  </div>
                </div>
                
                {/* Call Button */}
                <div className="flex justify-center">
                  <a
                    href="tel:+36703230743"
                    className="group relative overflow-hidden bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white font-bold py-4 px-6 rounded-xl transition-all duration-300 border border-green-500/50 transform hover:scale-105 text-lg flex items-center justify-center"
                  >
                    <div className="absolute inset-0 bg-white/20 transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
                    <span className="relative flex items-center justify-center">
                      <Phone className="mr-3 h-6 w-6" />
                      Hívás
                    </span>
                  </a>
                </div>
              </div>
              
              <h3 className="text-2xl sm:text-3xl font-bold text-white mb-6 font-display tracking-wide px-4">
                {t('trainers.ownDietitian')}
              </h3>
              <p className="text-white/90 mb-8 max-w-2xl mx-auto text-base sm:text-lg px-4">
                {t('trainers.dietitianDescription')}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 px-4">
                <div className="group relative overflow-hidden bg-white/20 hover:bg-white/30 text-white font-bold py-2 px-3 rounded-xl transition-all duration-300 border border-white/30 hover:border-white/50 transform hover:scale-105 flex items-center justify-center min-h-[3rem]">
                  <div className="absolute inset-0 bg-white/10 transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
                  <span className="relative flex flex-col items-center">
                    <span className="text-sm text-center leading-tight">{t('trainers.dietitian.service1')}</span>
                  </span>
                </div>
                
                <div className="group relative overflow-hidden bg-white/20 hover:bg-white/30 text-white font-bold py-2 px-3 rounded-xl transition-all duration-300 border border-white/30 hover:border-white/50 transform hover:scale-105 flex items-center justify-center min-h-[3rem]">
                  <div className="absolute inset-0 bg-white/10 transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
                  <span className="relative flex flex-col items-center">
                    <span className="text-sm text-center leading-tight">{t('trainers.dietitian.service2')}</span>
                  </span>
                </div>
                
                <div className="group relative overflow-hidden bg-white/20 hover:bg-white/30 text-white font-bold py-2 px-3 rounded-xl transition-all duration-300 border border-white/30 hover:border-white/50 transform hover:scale-105 flex items-center justify-center min-h-[3rem]">
                  <div className="absolute inset-0 bg-white/10 transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
                  <span className="relative flex flex-col items-center">
                    <span className="text-sm text-center leading-tight">{t('trainers.dietitian.service3')}</span>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Schmidt Zsófia Modal */}
        {showDietitianModal && (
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
              onClick={() => setShowDietitianModal(false)}
            ></div>
            
            {/* Modal Content */}
            <div 
              className="relative bg-gradient-to-br from-gray-800 to-gray-900 rounded-3xl border-2 border-green-500/50 shadow-2xl w-full max-w-lg mx-auto p-8"
              style={{
                position: 'relative',
                zIndex: 10,
                backgroundColor: '#1f2937',
                borderRadius: '1.5rem',
                border: '2px solid rgba(34, 197, 94, 0.5)',
                boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
                width: '100%',
                maxWidth: '32rem',
                margin: '0 auto',
                padding: '2rem'
              }}
            >
              {/* Close Button */}
              <button
                onClick={() => setShowDietitianModal(false)}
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

              {/* Large Image */}
              <div className="text-center mb-6">
                <div className="w-48 h-48 bg-white rounded-2xl p-1 shadow-lg mx-auto mb-4">
                  <div className="w-full h-full bg-white rounded-xl flex items-center justify-center overflow-hidden">
                    <img
                      src="/assets/Schmidt_Zsofia_v2.webp"
                      alt="Schmidt Zsófia - Cutler Gym dietetikus"
                      className="w-full h-full object-cover rounded-lg bg-white"
                      loading="lazy"
                      onError={(e) => {
                        console.error('Failed to load image:', e.target.src);
                        // Hide the image container if image fails to load
                        const container = e.target.closest('.w-48');
                        if (container) {
                          container.style.display = 'none';
                        }
                      }}
                    />
                  </div>
                </div>
                
                <h3 className="text-2xl font-bold text-white mb-2">
                  Schmidt Zsófia
                </h3>
                <div className="text-green-400 text-base font-medium mb-4">
                  <p className="font-bold">DIETETIKUS</p>
                  <p className="text-sm">SPORT-SPECIFIKUS DIETETIKAI SZAKEMBER</p>
                  <p className="text-sm">OKLEVELES TÁPLÁLKOZÁSTUDOMÁNYI SZAKEMBER MSC.</p>
                </div>
                
                <div className="text-gray-300 text-sm mb-4">
                  <p className="font-bold text-white mb-2">SZOLGÁLTATÁSOK:</p>
                  <ul className="text-xs space-y-1">
                    <li>• ONLINE VAGY SZEMÉLYES KONZULTÁCIÓ (KÜLSŐ HELYSZÍNEN)</li>
                    <li>• SZEMÉLYRE SZABOTT ÉTRENDTERVEZÉS</li>
                    <li>• DIÉTÁS ÉS SPORTTÁPLÁLKOZÁS TANÁCSADÁS</li>
                  </ul>
                </div>
                
                <p className="text-gray-300 text-sm mb-4">
                  Személyre szabott táplálkozási tanácsadás és testösszetétel elemzés szakértője
                </p>
                
                {/* Contact Button */}
                <a
                  href="tel:+36703230743"
                  onClick={() => setShowDietitianModal(false)}
                  className="group relative overflow-hidden bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white font-bold py-3 px-6 rounded-xl transition-all duration-300 border border-green-500/50 transform hover:scale-105 w-full text-lg flex items-center justify-center"
                >
                  <div className="absolute inset-0 bg-white/20 transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
                  <span className="relative flex items-center justify-center">
                    <Phone className="mr-3 h-5 w-5" />
                    Kapcsolatfelvétel
                  </span>
                </a>
              </div>
            </div>
          </div>
        )}

        {/* Lightbox */}
        {lightboxImage && (
          <div className="fixed inset-0 z-[99999] bg-black/95 backdrop-blur-sm flex items-center justify-center">
            {/* Controls */}
            <div className="absolute top-4 right-4 z-[100000] flex items-center space-x-2">
              <button
                onClick={closeLightbox}
                className="p-3 bg-red-600 hover:bg-red-700 text-white rounded-full transition-colors duration-200"
                title="Bezárás"
              >
                <X className="h-6 w-6" />
              </button>
            </div>

            {/* Image Container - Smaller for trainers */}
            <div 
              className={`relative ${isTrainerImage ? 'max-w-[40vw] max-h-[40vh]' : 'max-w-[60vw] max-h-[60vh]'} flex items-center justify-center`}
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={lightboxImage.src}
                alt={lightboxImage.alt}
                className="max-w-full max-h-full object-contain transition-transform duration-200 select-none rounded-lg shadow-2xl"
                draggable={false}
              />
            </div>

            {/* Info Bar */}
            <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-black/70 text-white px-4 py-2 rounded-full text-sm">
              {lightboxImage.alt}
            </div>

            {/* Click outside to close */}
            <div 
              className="absolute inset-0 cursor-pointer"
              onClick={closeLightbox}
            />
          </div>
        )}
      </div>
    </section>
  );
};

export default Trainers;