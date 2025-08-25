import React, { useState, useEffect } from 'react';
import { ChevronDown, Menu, X, Download, Smartphone } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import LanguageSwitcher from './LanguageSwitcher';

const Header = () => {
  const { t } = useLanguage();
  
  // Desktop header dropdown állapotok
  const [isDesktopLockersDropdownOpen, setIsDesktopLockersDropdownOpen] = useState(false);
  const [isDesktopLevelsDropdownOpen, setIsDesktopLevelsDropdownOpen] = useState(false);
  
  // Sport Mate modal state
  const [showSportMateModal, setShowSportMateModal] = useState(false);
  
  // Mobile menu state
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const goToHome = () => {
    scrollToSection('hero');
  };

  const handleMobileMenuClick = (sectionId: string) => {
    scrollToSection(sectionId);
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      {/* Logo - Fixed Top Left */}
      <div className="fixed top-2 left-2 z-50 flex items-center space-x-1 sm:space-x-2 max-w-[calc(100vw-10rem)] sm:max-w-[calc(100vw-14rem)] overflow-hidden">
        <button 
          onClick={goToHome}
          className="flex items-center space-x-1 sm:space-x-2 min-w-0 hover:scale-105 transition-transform duration-300 cursor-pointer group overflow-hidden"
        >
          <img 
            src="/assets/cutler 2.0.webp" 
            alt="Cutler Gym Logo" 
            className="h-10 w-10 sm:h-12 sm:w-12 md:h-14 md:w-14 lg:h-16 lg:w-16 xl:h-18 xl:w-18 flex-shrink-0 drop-shadow-lg group-hover:drop-shadow-xl transition-all duration-300"
          />
          <div className="flex flex-col min-w-0 flex-1">
            <span className="text-xs sm:text-sm md:text-base lg:text-lg font-bold text-white truncate font-display tracking-wide drop-shadow-lg transition-colors duration-300">
              Cutler Gym
            </span>
            <span className="text-[10px] sm:text-xs md:text-sm text-gray-300 font-medium tracking-wider transition-colors duration-300 truncate">
              MOSONMAGYARÓVÁR
            </span>
          </div>
        </button>
      </div>

      {/* Language Switcher and Mobile Menu Button - Fixed Top Right */}
      <div className="fixed top-2 right-2 z-50 flex items-center space-x-1 sm:space-x-2">
        {/* Language Switcher - Mobile only */}
        <div className="lg:hidden">
          <LanguageSwitcher />
        </div>
        
        {/* Mobile Sport Mate Button */}
        <div className="lg:hidden">
          <button
            onClick={() => setShowSportMateModal(true)}
            className="lg:hidden group relative overflow-hidden bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-bold py-2 px-3 sm:px-4 rounded-lg transition-all duration-300 border border-blue-500/50 transform hover:scale-105 flex items-center justify-center"
          >
          <div className="absolute inset-0 bg-white/20 transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
          <span className="relative flex flex-col items-center justify-center text-xs leading-none">
            <Smartphone className="h-3 w-3 sm:h-3.5 sm:w-3.5 mb-0.5" />
            <span className="text-[8px] sm:text-[9px] leading-none">Sport</span>
            <span className="text-[8px] sm:text-[9px] leading-none">Mate</span>
          </span>
          </button>
        </div>
        
        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="lg:hidden p-3 sm:p-4 bg-red-600 hover:bg-red-700 rounded-xl transition-colors duration-200"
          aria-label="Menu"
        >
          {isMobileMenuOpen ? (
            <X className="h-7 w-7 sm:h-8 sm:w-8 text-white" />
          ) : (
            <Menu className="h-7 w-7 sm:h-8 sm:w-8 text-white" />
          )}
        </button>
      </div>

      {/* Mobile Dropdown Menu */}
      {isMobileMenuOpen && (
        <>
          {/* Backdrop */}
          <div 
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-30 lg:hidden"
            onClick={() => setIsMobileMenuOpen(false)}
          />
          
          {/* Menu */}
          <div className="fixed top-16 right-2 z-40 lg:hidden max-h-[calc(100vh-10rem)] overflow-y-auto">
            <div className="bg-black border border-red-600/50 rounded-xl shadow-2xl overflow-visible w-56 sm:w-72">
              {/* Header */}
              <div className="px-3 sm:px-4 py-1.5 sm:py-3 bg-red-800/30 border-b border-red-600/30">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Menu className="h-3 w-3 sm:h-4 sm:w-4 text-red-400" />
                    <span className="text-sm sm:text-base font-medium text-red-300">Navigáció</span>
                  </div>
                  <button
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="p-0.5 sm:p-1 text-red-400 hover:text-white hover:bg-red-700/50 rounded transition-colors duration-200"
                  >
                    <X className="h-3 w-3 sm:h-4 sm:w-4" />
                  </button>
                </div>
              </div>
              
              {/* Menu Items */}
              <div className="py-1">
                <button
                  onClick={() => handleMobileMenuClick('hero')}
                  className="w-full flex items-center space-x-2 px-3 sm:px-4 py-1.5 sm:py-3 text-left hover:bg-red-700/30 transition-colors duration-200 text-white text-lg sm:text-xl font-bold"
                >
                  <span>{t('nav.home')}</span>
                </button>
                
                <button
                  onClick={() => handleMobileMenuClick('features')}
                  className="w-full flex items-center space-x-2 px-3 sm:px-4 py-1.5 sm:py-3 text-left hover:bg-red-700/30 transition-colors duration-200 text-white text-lg sm:text-xl font-bold"
                >
                  <span>{t('nav.features')}</span>
                </button>
                
                <button
                  onClick={() => handleMobileMenuClick('reception')}
                  className="w-full flex items-center space-x-2 px-3 sm:px-4 py-1.5 sm:py-3 text-left hover:bg-red-700/30 transition-colors duration-200 text-white text-lg sm:text-xl font-bold"
                >
                  <span>{t('nav.reception')}</span>
                </button>
                
                <button
                  onClick={() => handleMobileMenuClick('pricing')}
                  className="w-full flex items-center space-x-2 px-3 sm:px-4 py-1.5 sm:py-3 text-left hover:bg-red-700/30 transition-colors duration-200 text-white text-lg sm:text-xl font-bold"
                >
                  <span>{t('nav.pricing')}</span>
                </button>
                
                <button
                  onClick={() => handleMobileMenuClick('trainers')}
                  className="w-full flex items-center space-x-2 px-3 sm:px-4 py-1.5 sm:py-3 text-left hover:bg-red-700/30 transition-colors duration-200 text-white text-lg sm:text-xl font-bold"
                >
                  <span>{t('nav.trainers')}</span>
                </button>
                
                {/* Szintek */}
                <div className="border-t border-red-600/30 mt-1 pt-1">
                  <div className="px-3 sm:px-4 py-1 sm:py-2">
                    <span className="text-lg sm:text-xl text-red-400 font-medium">{t('nav.levels')}</span>
                  </div>
                  <button
                    onClick={() => handleMobileMenuClick('emelet')}
                    className="w-full flex items-center space-x-2 px-4 sm:px-5 py-1.5 sm:py-2.5 text-left hover:bg-red-700/20 transition-colors duration-200 text-white text-base sm:text-xl font-bold"
                  >
                    <span>{t('nav.upperFloor')}</span>
                  </button>
                  <button
                    onClick={() => handleMobileMenuClick('crossfit')}
                    className="w-full flex items-center space-x-2 px-4 sm:px-5 py-1.5 sm:py-2.5 text-left hover:bg-red-700/20 transition-colors duration-200 text-white text-base sm:text-xl font-bold"
                  >
                    <span>{t('nav.crossfit')}</span>
                  </button>
                  <button
                    onClick={() => handleMobileMenuClick('old-school')}
                    className="w-full flex items-center space-x-2 px-4 sm:px-5 py-1.5 sm:py-2.5 text-left hover:bg-red-700/20 transition-colors duration-200 text-white text-base sm:text-xl font-bold"
                  >
                    <span>{t('nav.oldSchool')}</span>
                  </button>
                </div>
                
                {/* Öltözők */}
                <div className="border-t border-red-600/30 mt-1 pt-1">
                  <div className="px-3 sm:px-4 py-1 sm:py-2">
                    <span className="text-lg sm:text-xl text-red-400 font-medium">{t('nav.lockers')}</span>
                  </div>
                  <button
                    onClick={() => handleMobileMenuClick('men-lockers')}
                    className="w-full flex items-center space-x-2 px-4 sm:px-5 py-1.5 sm:py-2.5 text-left hover:bg-red-700/20 transition-colors duration-200 text-white text-base sm:text-xl font-bold"
                  >
                    <span>{t('nav.menLockers')}</span>
                  </button>
                  <button
                    onClick={() => handleMobileMenuClick('women-lockers')}
                    className="w-full flex items-center space-x-2 px-4 sm:px-5 py-1.5 sm:py-2.5 text-left hover:bg-red-700/20 transition-colors duration-200 text-white text-base sm:text-xl font-bold"
                  >
                    <span>{t('nav.womenLockers')}</span>
                  </button>
                </div>
                
                {/* Separator after lockers */}
                <div className="border-t border-red-600/30 mt-1 pt-1"></div>
                
                <button
                  onClick={() => handleMobileMenuClick('location')}
                  className="w-full flex items-center space-x-2 px-3 sm:px-4 py-1.5 sm:py-3 text-left hover:bg-red-700/30 transition-colors duration-200 text-white text-lg sm:text-xl font-bold"
                >
                  <span>{t('nav.location')}</span>
                </button>
                
                <button
                  onClick={() => handleMobileMenuClick('contact')}
                  className="w-full flex items-center space-x-2 px-3 sm:px-4 py-1.5 sm:py-3 text-left hover:bg-red-700/30 transition-colors duration-200 text-white text-lg sm:text-xl font-bold"
                >
                  <span>{t('nav.contact')}</span>
                </button>
              </div>
            </div>
          </div>
        </>
      )}

      <header className={`fixed top-0 left-0 right-0 z-30 transition-all duration-300 ${
        'bg-black/95 backdrop-blur-lg shadow-lg will-change-transform border-b-2 border-red-500/50 mt-0 lg:mt-0'
      }`}>
        <div className="max-w-7xl mx-auto px-2 sm:px-4 lg:px-6 xl:px-8 mt-16 lg:mt-0">
          <div className="flex items-center justify-between h-14 sm:h-16 lg:h-18 xl:h-20 -mt-16 lg:mt-0 pt-16 lg:pt-0">
            {/* Left spacer - maximum size to create maximum separation from logo+text */}
            <div className="w-48 sm:w-64 md:w-72 lg:w-80 xl:w-[28rem] 2xl:w-[32rem]"></div>
            
            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-0 xl:space-x-0.5 2xl:space-x-1">
              <button
                onClick={() => scrollToSection('hero')}
                className="relative text-gray-300 hover:text-red-500 transition-colors duration-200 text-xs xl:text-sm 2xl:text-base font-medium px-0.5 xl:px-1 group whitespace-nowrap"
              >
                <span className="relative z-10">{t('nav.home')}</span>
                <span className="absolute bottom-0 left-0 w-full h-0.5 bg-red-500 scale-x-0 group-hover:scale-x-100 transition-transform duration-200 ease-out origin-center will-change-transform"></span>
              </button>
              
              {/* Separator */}
              <div className="w-px h-4 bg-gray-600 mx-0.5"></div>
              
              <button
                onClick={() => scrollToSection('features')}
                className="relative text-gray-300 hover:text-red-500 transition-colors duration-200 text-xs xl:text-sm 2xl:text-base font-medium px-0.5 xl:px-1 group whitespace-nowrap"
              >
                <span className="relative z-10">{t('nav.features')}</span>
                <span className="absolute bottom-0 left-0 w-full h-0.5 bg-red-500 scale-x-0 group-hover:scale-x-100 transition-transform duration-200 ease-out origin-center will-change-transform"></span>
              </button>
              
              {/* Separator */}
              <div className="w-px h-4 bg-gray-600 mx-0.5"></div>
              
              <button
                onClick={() => scrollToSection('reception')}
                className="relative text-gray-300 hover:text-red-500 transition-colors duration-200 text-xs xl:text-sm 2xl:text-base font-medium px-0.5 xl:px-1 group whitespace-nowrap"
              >
                <span className="relative z-10">{t('nav.reception')}</span>
                <span className="absolute bottom-0 left-0 w-full h-0.5 bg-red-500 scale-x-0 group-hover:scale-x-100 transition-transform duration-200 ease-out origin-center will-change-transform"></span>
              </button>
              
              {/* Separator */}
              <div className="w-px h-4 bg-gray-600 mx-0.5"></div>
              
              <button
                onClick={() => scrollToSection('pricing')}
                className="relative text-gray-300 hover:text-red-500 transition-colors duration-200 text-xs xl:text-sm 2xl:text-base font-medium px-0.5 xl:px-1 whitespace-nowrap group"
              >
                <span className="relative z-10">{t('nav.pricing')}</span>
                <span className="absolute bottom-0 left-0 w-full h-0.5 bg-red-500 scale-x-0 group-hover:scale-x-100 transition-transform duration-200 ease-out origin-center will-change-transform"></span>
              </button>
              
              {/* Separator */}
              <div className="w-px h-4 bg-gray-600 mx-0.5"></div>
              
              <button
                onClick={() => scrollToSection('trainers')}
                className="relative text-gray-300 hover:text-red-500 transition-colors duration-200 text-xs xl:text-sm 2xl:text-base font-medium px-0.5 xl:px-1 group whitespace-nowrap"
              >
                <span className="relative z-10">{t('nav.trainers')}</span>
                <span className="absolute bottom-0 left-0 w-full h-0.5 bg-red-500 scale-x-0 group-hover:scale-x-100 transition-transform duration-200 ease-out origin-center will-change-transform"></span>
              </button>
              
              {/* Separator */}
              <div className="w-px h-4 bg-gray-600 mx-0.5"></div>
              
              {/* Desktop Levels Dropdown */}
              <div 
                className="relative"
                onMouseEnter={() => setIsDesktopLevelsDropdownOpen(true)}
                onMouseLeave={() => setIsDesktopLevelsDropdownOpen(false)}
              >
                <button
                  onMouseEnter={() => setIsDesktopLevelsDropdownOpen(true)}
                  className="flex items-center space-x-1 text-gray-300 hover:text-red-500 transition-colors duration-200 text-xs xl:text-sm 2xl:text-base font-medium px-0.5 xl:px-1 whitespace-nowrap"
                >
                  <span>{t('nav.levels')}</span>
                  <ChevronDown className={`h-3 w-3 xl:h-4 xl:w-4 transition-transform duration-200 ${isDesktopLevelsDropdownOpen ? 'rotate-180' : ''}`} />
                </button>
                
                {isDesktopLevelsDropdownOpen && (
                  <div 
                    className="absolute top-full left-0 w-36 xl:w-40 bg-black/95 backdrop-blur-sm border-2 border-red-500/50 rounded-lg shadow-xl z-50 overflow-hidden"
                    onMouseEnter={() => setIsDesktopLevelsDropdownOpen(true)}
                    onMouseLeave={() => setIsDesktopLevelsDropdownOpen(false)}
                  >
                    <button
                      onClick={() => scrollToSection('emelet')}
                      className="w-full flex items-center space-x-2 xl:space-x-3 px-3 xl:px-4 py-2 xl:py-3 text-left transition-colors duration-200 text-white text-xs xl:text-sm font-medium group relative"
                    >
                      <span className="relative">
                        {t('nav.upperFloor')}
                        <span className="absolute bottom-0 left-0 w-full h-0.5 bg-red-500 scale-x-0 group-hover:scale-x-100 transition-transform duration-200 ease-out origin-center"></span>
                      </span>
                    </button>
                    <div className="w-full h-px bg-red-500/20"></div>
                    <button
                      onClick={() => scrollToSection('crossfit')}
                      className="w-full flex items-center space-x-2 xl:space-x-3 px-3 xl:px-4 py-2 xl:py-3 text-left transition-colors duration-200 text-white text-xs xl:text-sm font-medium group relative"
                    >
                      <span className="relative">
                        {t('nav.crossfit')}
                        <span className="absolute bottom-0 left-0 w-full h-0.5 bg-red-500 scale-x-0 group-hover:scale-x-100 transition-transform duration-200 ease-out origin-center"></span>
                      </span>
                    </button>
                    <div className="w-full h-px bg-red-500/20"></div>
                    <button
                      onClick={() => {
                        scrollToSection('old-school');
                      }}
                      className="w-full flex items-center space-x-2 xl:space-x-3 px-3 xl:px-4 py-2 xl:py-3 text-left transition-colors duration-200 text-white text-xs xl:text-sm font-medium group relative"
                    >
                      <span className="relative">
                        {t('nav.oldSchool')}
                        <span className="absolute bottom-0 left-0 w-full h-0.5 bg-red-500 scale-x-0 group-hover:scale-x-100 transition-transform duration-200 ease-out origin-center"></span>
                      </span>
                    </button>
                  </div>
                )}
              </div>
              
              {/* Separator */}
              <div className="w-px h-4 bg-gray-600 mx-0.5"></div>
              
              {/* Desktop Locker Rooms Dropdown */}
              <div 
                className="relative"
                onMouseEnter={() => setIsDesktopLockersDropdownOpen(true)}
                onMouseLeave={() => setIsDesktopLockersDropdownOpen(false)}
              >
                <button
                  onMouseEnter={() => setIsDesktopLockersDropdownOpen(true)}
                  className="flex items-center space-x-1 text-gray-300 hover:text-red-500 transition-colors duration-200 text-xs xl:text-sm 2xl:text-base font-medium px-0.5 xl:px-1 whitespace-nowrap"
                >
                  <span>{t('nav.lockers')}</span>
                  <ChevronDown className={`h-3 w-3 xl:h-4 xl:w-4 transition-transform duration-200 ${isDesktopLockersDropdownOpen ? 'rotate-180' : ''}`} />
                </button>
                
                {isDesktopLockersDropdownOpen && (
                  <div 
                    className="absolute top-full left-0 w-36 xl:w-40 bg-black/95 backdrop-blur-sm border-2 border-red-500/50 rounded-lg shadow-xl z-50 overflow-hidden"
                    onMouseEnter={() => setIsDesktopLockersDropdownOpen(true)}
                    onMouseLeave={() => setIsDesktopLockersDropdownOpen(false)}
                  >
                    <button
                      onClick={() => scrollToSection('men-lockers')}
                      className="w-full flex items-center space-x-2 xl:space-x-3 px-3 xl:px-4 py-2 xl:py-3 text-left transition-colors duration-200 text-white text-xs xl:text-sm font-medium group relative"
                    >
                      <span className="relative">
                        {t('nav.menLockers')}
                        <span className="absolute bottom-0 left-0 w-full h-0.5 bg-red-500 scale-x-0 group-hover:scale-x-100 transition-transform duration-200 ease-out origin-center"></span>
                      </span>
                    </button>
                    <div className="w-full h-px bg-red-500/20"></div>
                    <button
                      onClick={() => {
                        scrollToSection('women-lockers');
                      }}
                      className="w-full flex items-center space-x-2 xl:space-x-3 px-3 xl:px-4 py-2 xl:py-3 text-left transition-colors duration-200 text-white text-xs xl:text-sm font-medium group relative"
                    >
                      <span className="relative">
                        {t('nav.womenLockers')}
                        <span className="absolute bottom-0 left-0 w-full h-0.5 bg-red-500 scale-x-0 group-hover:scale-x-100 transition-transform duration-200 ease-out origin-center"></span>
                      </span>
                    </button>
                  </div>
                )}
              </div>
              
              {/* Separator */}
              <div className="w-px h-4 bg-gray-600 mx-0.5"></div>
              
              <button
                onClick={() => scrollToSection('location')}
                className="relative text-gray-300 hover:text-red-500 transition-colors duration-200 text-xs xl:text-sm 2xl:text-base font-medium px-0.5 xl:px-1 group whitespace-nowrap"
              >
                <span className="relative z-10">{t('nav.location')}</span>
                <span className="absolute bottom-0 left-0 w-full h-0.5 bg-red-500 scale-x-0 group-hover:scale-x-100 transition-transform duration-200 ease-out origin-center will-change-transform"></span>
              </button>
              
              {/* Separator */}
              <div className="w-px h-4 bg-gray-600 mx-0.5"></div>
              
              <button
                onClick={() => scrollToSection('contact')}
                className="relative text-gray-300 hover:text-red-500 transition-colors duration-200 text-xs xl:text-sm 2xl:text-base font-medium px-0.5 xl:px-1 group whitespace-nowrap"
              >
                <span className="relative z-10">{t('nav.contact')}</span>
                <span className="absolute bottom-0 left-0 w-full h-0.5 bg-red-500 scale-x-0 group-hover:scale-x-100 transition-transform duration-200 ease-out origin-center will-change-transform"></span>
              </button>
              
              {/* Language Switcher in Header Menu */}
              {/* Separator */}
              <div className="w-px h-3 xl:h-4 bg-gray-600 mx-0.5 xl:mx-1"></div>
              
              <div className="ml-1">
                <LanguageSwitcher />
              </div>
              
              {/* Sport Mate Download Button */}
              {/* Separator */}
              <div className="w-px h-3 xl:h-4 bg-gray-600 mx-0.5 xl:mx-1"></div>
              
              <button
                onClick={() => setShowSportMateModal(true)}
                className="ml-0.5 group relative overflow-hidden bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-bold py-1.5 xl:py-2 px-2 xl:px-3 rounded-xl transition-all duration-300 border border-blue-500/50 transform hover:scale-105 whitespace-nowrap flex items-center justify-center"
              >
                <div className="absolute inset-0 bg-white/20 transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
                <span className="relative flex items-center justify-center text-xs xl:text-sm 2xl:text-base">
                  <Smartphone className="mr-1 xl:mr-2 h-3 w-3 xl:h-4 xl:w-4" />
                  <span className="hidden lg:inline">Sport Mate</span>
                </span>
              </button>
            </nav>
            
            {/* Botond Fitness Button - Right side */}
            <div className="hidden lg:flex items-center ml-2">
              {/* Separator */}
              <div className="w-px h-3 xl:h-4 bg-gray-600 mr-1"></div>
              
              {/* Image next to Botond Fitness */}
              <img 
                src="/assets/299723383_554675829779769_4537050046430260562_n.png"
                alt="Botond Fitness kép"
                className="h-8 w-8 xl:h-10 xl:w-10 2xl:h-12 2xl:w-12 rounded-lg object-cover mr-1"
              />
              
              <a
                href="https://botondfitness.hu/"
                target="_blank"
                rel="noopener noreferrer"
                className="group relative overflow-hidden bg-gradient-to-r from-yellow-400 to-yellow-500 hover:from-yellow-500 hover:to-yellow-600 text-black font-bold py-1.5 xl:py-2 px-2 xl:px-3 2xl:px-4 rounded-xl transition-all duration-300 border border-yellow-300/50 transform hover:scale-105 whitespace-nowrap flex items-center justify-center min-w-fit"
              >
                <div className="absolute inset-0 bg-white/20 transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
                <span className="relative flex items-center justify-center text-xs xl:text-sm 2xl:text-base font-bold">
                  <span>Botond Fitness</span>
                </span>
              </a>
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
                  className="group relative overflow-hidden bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-bold py-4 px-6 rounded-xl transition-all duration-300 border border-blue-500/50 transform hover:scale-105 w-full text-lg"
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
                  className="group relative overflow-hidden bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-bold py-4 px-6 rounded-xl transition-all duration-300 border border-blue-500/50 transform hover:scale-105 w-full text-lg"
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
      </header>
    </>
  );
};

export default Header;