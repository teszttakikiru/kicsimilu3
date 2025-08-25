import React, { useState, useEffect } from 'react';
import { X, Settings, Cookie } from 'lucide-react';
import { getCookieSettings, setCookieSettings, hasUserMadeChoice, defaultSettings, CookieSettings } from '../utils/cookieManager';

const CookieBanner = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [showButton, setShowButton] = useState(false);
  const [settings, setSettings] = useState<CookieSettings>(defaultSettings);

  useEffect(() => {
    // Show banner if user hasn't made a choice
    if (!hasUserMadeChoice()) {
      setIsVisible(true);
      setShowButton(false);
      // Ensure everything is disabled by default for first-time visitors
      enableServices(defaultSettings);
    } else {
      // Apply saved settings
      const savedSettings = getCookieSettings();
      if (savedSettings) {
        enableServices(savedSettings);
      }
      setShowButton(true);
    }
  }, []);

  const handleAcceptAll = () => {
    const allAccepted = {
      necessary: true,
      analytics: true,
      marketing: true,
    };
    setCookieSettings(allAccepted);
    setIsVisible(false);
    setShowButton(true);
    enableServices(allAccepted);
  };

  const handleRejectAll = () => {
    setCookieSettings(defaultSettings);
    setIsVisible(false);
    setShowButton(true);
    enableServices(defaultSettings);
  };

  const handleSaveSettings = () => {
    setCookieSettings(settings);
    setIsVisible(false);
    setShowSettings(false);
    setShowButton(true);
    enableServices(settings);
  };

  const handleClose = () => {
    // If user closes without making a choice, apply default settings (everything disabled)
    if (!hasUserMadeChoice()) {
      setCookieSettings(defaultSettings);
      enableServices(defaultSettings);
    }
    setIsVisible(false);
    setShowButton(true);
  };

  const enableServices = (cookieSettings: CookieSettings) => {
    // Enable/disable Google Analytics
    if (cookieSettings.analytics) {
      window.gtag?.('consent', 'update', {
        analytics_storage: 'granted'
      });
    } else {
      window.gtag?.('consent', 'update', {
        analytics_storage: 'denied'
      });
    }

    // Enable/disable chatbot
    if (cookieSettings.marketing) {
      // Enable chatbot by showing the container
      const chatContainer = document.getElementById('VG_OVERLAY_CONTAINER');
      if (chatContainer) {
        chatContainer.style.display = 'block';
      }
    } else {
      // Disable chatbot by hiding the container
      const chatContainer = document.getElementById('VG_OVERLAY_CONTAINER');
      if (chatContainer) {
        chatContainer.style.display = 'none';
      }
    }
  };

  const openSettings = () => {
    if (!hasUserMadeChoice()) {
      // First visit - immediately disable everything and apply changes
      setSettings(defaultSettings);
      setCookieSettings(defaultSettings);
      enableServices(defaultSettings);
      // Then show settings panel
      setTimeout(() => {
        setShowSettings(true);
        setIsVisible(true);
        setShowButton(false);
      }, 100);
    } else {
      // Returning user - use their saved settings
      const currentSettings = getCookieSettings() || defaultSettings;
      setSettings(currentSettings);
      setShowSettings(true);
      setIsVisible(true);
      setShowButton(false);
    }
  };

  return (
    <>
      {/* Settings Button */}
      {showButton && !isVisible && (
        <button
          onClick={openSettings}
          className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-gray-700 hover:bg-gray-600 text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-200 flex items-center justify-center"
          title="Süti beállítások"
        >
          <Cookie className="h-6 w-6" />
        </button>
      )}

      {/* Cookie Banner/Settings */}
      {isVisible && (
        <div className={`fixed z-50 ${showSettings ? 'bottom-4 right-4 max-w-md' : 'inset-0 flex items-center justify-center p-2'}`}>
          {/* Full screen backdrop for first visit */}
          {!showSettings && (
            <div className="absolute inset-0 bg-black/80 backdrop-blur-sm"></div>
          )}
          
          <div className={`relative ${showSettings ? '' : 'max-w-sm w-full mx-2'}`}>
          {!showSettings ? (
            // Main Banner
            <div className="bg-white border border-gray-200 rounded-xl shadow-2xl p-4">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-2">
                  <h3 className="font-bold text-gray-900 text-base">Sütik és adatvédelem</h3>
                </div>
                <button
                  onClick={handleClose}
                  className="text-gray-400 hover:text-gray-600 transition-colors p-1 hover:bg-gray-100 rounded"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              
              <div className="text-xs text-gray-700 mb-4 space-y-2">
                <p>
                  Ez az oldal sütiket használ a megfelelő működés és a felhasználói élmény javítása érdekében.
                </p>
                
                <div className="space-y-2 text-xs bg-gray-50 p-3 rounded-lg">
                  <div>
                    <p className="font-bold text-gray-800 text-xs">Szükséges sütik:</p>
                    <p className="text-gray-600 text-xs">Az oldal alapvető működéséhez szükségesek</p>
                  </div>
                  
                  <div>
                    <p className="font-bold text-gray-800 text-xs">Elemzési sütik:</p>
                    <p className="text-gray-600 text-xs">Google Analytics</p>
                  </div>
                  
                  <div>
                    <p className="font-bold text-gray-800 text-xs">Marketing sütik:</p>
                    <p className="text-gray-600 text-xs">Chatbot</p>
                  </div>
                </div>
                
                <div className="bg-blue-50 p-2 rounded-lg">
                  <p className="text-xs text-blue-800">
                    <strong>Adatvédelmi szabályzat:</strong> Az adatkezelés az EU GDPR rendelet szerint történik. 
                    Az adatkezelő: Cutler Gym Mosonmagyaróvár (9200 Mosonmagyaróvár, Szent István király út 17.). 
                    Kapcsolat: cutlermovar@gmail.com, +36 70 596 1390. 
                    Az adatkezelés célja: weboldal működtetése, statisztikák, ügyfélszolgálat. 
                    Jogalap: hozzájárulás (GDPR 6. cikk 1. bekezdés a) pont). 
                    Adattárolás időtartama: hozzájárulás visszavonásáig. 
                    Jogok: hozzáférés, helyesbítés, törlés, korlátozás, adathordozhatóság, tiltakozás. 
                    Panasztétel: NAIH (naih.hu).
                  </p>
                </div>
              </div>
              
              <div className="flex flex-col space-y-2">
                <button
                  onClick={handleAcceptAll}
                  className="w-full bg-gray-700 text-white py-2 px-3 rounded-lg hover:bg-gray-800 transition-colors text-sm font-semibold"
                >
                  Összes süti elfogadása
                </button>
                
                <div className="flex space-x-2">
                  <button
                    onClick={handleRejectAll}
                    className="flex-1 bg-gray-100 text-gray-700 py-2 px-3 rounded-lg hover:bg-gray-200 transition-colors text-xs font-medium border border-gray-300"
                  >
                    Csak szükséges
                  </button>
                  
                  <button
                    onClick={() => setShowSettings(true)}
                    className="flex-1 bg-gray-100 text-gray-700 py-2 px-3 rounded-lg hover:bg-gray-200 transition-colors text-xs font-medium flex items-center justify-center border border-gray-300"
                  >
                    <Settings className="h-3 w-3 mr-1" />
                    Beállítások
                  </button>
                </div>
              </div>
            </div>
          ) : (
            // Settings Panel
            <div className="bg-white border border-gray-200 rounded-xl shadow-xl p-4">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-bold text-gray-900 text-base">Süti beállítások</h3>
                <button
                  onClick={handleClose}
                  className="text-gray-400 hover:text-gray-600 transition-colors p-1 hover:bg-gray-100 rounded"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              
              <div className="space-y-4">
                {/* Necessary Cookies */}
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-semibold text-gray-900">Szükséges sütik</p>
                    <p className="text-xs text-gray-600">Oldal működéséhez szükséges</p>
                  </div>
                  <div className="bg-gray-200 rounded-full p-1">
                    <div className="w-4 h-4 bg-gray-600 rounded-full"></div>
                  </div>
                </div>
                
                {/* Analytics Cookies */}
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-semibold text-gray-900">Elemzési sütik</p>
                    <p className="text-xs text-gray-600">Google Analytics</p>
                  </div>
                  <button
                    onClick={() => setSettings(prev => ({ ...prev, analytics: !prev.analytics }))}
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                      settings.analytics ? 'bg-gray-700' : 'bg-gray-200'
                    }`}
                  >
                    <span
                      className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                        settings.analytics ? 'translate-x-6' : 'translate-x-1'
                      }`}
                    />
                  </button>
                </div>
                
                {/* Marketing Cookies */}
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-semibold text-gray-900">Marketing sütik</p>
                    <p className="text-xs text-gray-600">Chatbot</p>
                  </div>
                  <button
                    onClick={() => setSettings(prev => ({ ...prev, marketing: !prev.marketing }))}
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                      settings.marketing ? 'bg-gray-700' : 'bg-gray-200'
                    }`}
                  >
                    <span
                      className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                        settings.marketing ? 'translate-x-6' : 'translate-x-1'
                      }`}
                    />
                  </button>
                </div>
              </div>
              
              <div className="flex space-x-2 mt-6">
                <button
                  onClick={handleSaveSettings}
                  className="flex-1 bg-gray-700 text-white py-2 px-3 rounded-lg hover:bg-gray-800 transition-colors text-sm font-semibold"
                >
                  Beállítások mentése
                </button>
              </div>
            </div>
          )}
          </div>
        </div>
      )}
    </>
  );
};

export default CookieBanner;