import React, { createContext, useContext, useState, ReactNode } from 'react';

type Language = 'hu' | 'en' | 'de' | 'uk';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: 'hu' | 'en' | 'de' | 'uk') => void;
  t: (key: string) => string;
}

const translations = {
  hu: {
    // Navigation
    'nav.home': 'Főoldal',
    'nav.features': 'Szolgáltatások',
    'nav.pricing': 'Árak',
    'nav.trainers': 'Edzők',
    'nav.location': 'Helyszín',
    'nav.contact': 'Kapcsolat',
    'nav.reception': 'Recepció',
    'nav.levels': 'Szintek',
    'nav.upperFloor': 'Emelet',
    'nav.crossfit': 'Crossfit',
    'nav.oldSchool': 'Old School terem',
    'nav.lockers': 'Öltözők',
    'nav.menLockers': 'Férfi öltöző',
    'nav.womenLockers': 'Női öltöző',

    // Hero Section
    'hero.badge': 'NYITVA 0-24',
    'hero.title': 'CUTLER',
    'hero.subtitle': 'GYM',
    'hero.description': 'Egészség és Fitness',
    'hero.location': 'Mosonmagyaróvár',
    'hero.cta': 'Fedezd fel',

    // Features Section
    'features.badge': 'MIÉRT VÁLASSZ MINKET',
    'features.title': 'Modern',
    'features.titleHighlight': 'Fitnesz Élmény',
    'features.description': 'Tapasztalj meg egy teljesen új szintű edzést a legmodernebb technológiával és berendezésekkel.',
    'features.sportmate.title': 'Sport Mate App',
    'features.sportmate.desc': 'Érintésmentes belépés és kilépés',
    'features.hours.title': '0-24 Nyitvatartás',
    'features.hours.desc': 'Edzés bármikor, amikor neked jó',
    'features.payment.title': 'Rugalmas Fizetés',
    'features.payment.desc': 'Bankkártya, készpénz és Szép kártya',
    'features.equipment.title': 'Profi Géppark',
    'features.equipment.desc': 'Legmodernebb edzőberendezések',
    'features.energy.title': 'Energikus Környezet',
    'features.energy.desc': 'Motiváló légkör minden szinten',
    'features.security.title': 'Biztonságos Környezet',
    'features.security.desc': 'Kamerás megfigyelés és biztonság',
    'features.stats.hours': 'Óra nyitva',
    'features.stats.members': 'Aktív tag',
    'features.stats.equipment': 'Gép és eszköz',
    'features.stats.tech': 'Technológia',

    // Reception Section
    'reception.badge': 'SEGÍTSÉGNYÚJTÁS',
    'reception.title': 'Recepció',
    'reception.titleHighlight': 'Szolgáltatások',
    'reception.description': 'Szakképzett munkatársaink segítenek minden kérdésben és biztosítják a zökkenőmentes edzésélményt.',
    'reception.proteinDesc': 'Friss fehérje turmixok sokféle ízben, közvetlenül edzés után.',
    'reception.inbodyDesc': 'Professzionális testösszetétel mérés részletes elemzéssel.',
    'reception.payments': 'Fizetési Lehetőségek',
    'reception.contact': 'Kapcsolatfelvétel',
    'reception.cutlerReceptionTitle': 'Cutler Fitness Recepció',
    'reception.services.title': 'Mit tudunk segíteni?',
    'reception.services.sportmate': 'Sport Mate app regisztráció segítség',
    'reception.services.payment': 'Tagdíj fizetési lehetőségek',
    'reception.services.trainers': 'Személyi edzők bemutatása',
    'reception.services.tour': 'Terem túra új tagoknak',
    'reception.services.complaints': 'Panaszkezelés és javaslatok',
    'reception.services.lostfound': 'Elveszett tárgyak kezelése',

    // Protein machine and InBody
    'reception.proteinMachine': 'Fehérje Automata',
    'reception.inbodyMeasurement': 'InBody Testösszetétel Mérés',
    'reception.paymentOptionsDesc': 'Kényelmes és biztonságos fizetési lehetőségek állnak rendelkezésére',
    'reception.bankCard': 'Bankkártya',
    'reception.cash': 'Készpénz',
    'reception.szepCard': 'Szép Kártya',

    // Levels - Emelet
    'levels.emelet.badge': 'EMELET',
    'levels.emelet.title': 'Emelet',
    'levels.emelet.titleHighlight': 'Panoráma Kilátással',
    'levels.emelet.description': 'Edzés panoráma kilátással! Az emeleti szinten található a komplett géppark, szabadsúlyos részleg és kardió gépek.',
    'levels.emelet.gallery': 'Galéria',
    'levels.emelet.equipmentDesc': 'Komplett géppark Life Fitness berendezésekkel és panoráma kilátással a városra.',
    'levels.emelet.cablesDesc': 'Állítható magasságú keresztcsiga és kábeles tornyok minden izomcsoport edzéséhez.',
    'levels.emelet.freeWeightsDesc': 'Szabadsúlyos részleg súlyzókkal, rúdakkal és edzőpadokkal.',
    'levels.emelet.cardioDesc': 'Kardió gépek panoráma kilátással motiváló edzésélményért.',

    // Levels - Crossfit
    'levels.crossfit.badge': 'CROSSFIT',
    'levels.crossfit.title': 'Crossfit',
    'levels.crossfit.titleHighlight': 'Funkcionális Edzés',
    'levels.crossfit.description': 'Funkcionális edzés a legmagasabb szinten! Crossfit WOD-ok, olimpiai súlyemelés és kondicionálás.',
    'levels.crossfit.gallery': 'Galéria',
    'levels.crossfit.functionalDesc': 'Funkcionális edzőterület crossfit WOD-okhoz és olimpiai súlyemeléshez.',
    'levels.crossfit.equipmentDesc': 'Crossfit berendezések: plyobox-ok, battle rope-ok, kettlebell-ek és még sok más.',
    'levels.crossfit.modernDesc': 'Modern crossfit edzőterület evezőgéppel és funkcionális berendezésekkel.',

    // Levels - Old School
    'levels.oldschool.badge': 'OLD SCHOOL',
    'levels.oldschool.title': 'Old School',
    'levels.oldschool.titleHighlight': 'Terem',
    'levels.oldschool.description': 'Klasszikus testépítő hangulat vintage gépekkel és autentikus old school környezetben.',
    'levels.oldschool.gallery': 'Galéria',
    'levels.oldschool.classicDesc': 'Cutler Old School Gym klasszikus edzőterület vintage hangulattal.',
    'levels.oldschool.completeDesc': 'Komplett szabadsúlyos részleg kézi súlyzókkal és edzőpadokkal.',
    'levels.oldschool.machinesDesc': 'Komplett géppark Life Fitness berendezésekkel old school stílusban.',
    'levels.oldschool.legsDesc': 'Lábedzés gépek és alsócsigás evező speciális edzésekhez.',
    'levels.oldschool.cablesDesc': 'Old school keresztcsiga és kábeles gépek klasszikus edzésélményért.',
    'levels.oldschool.overviewDesc': 'Komplett géppark áttekintés professzionális berendezésekkel.',

    // Lockers
    'lockers.men.badge': 'FÉRFI ÖLTÖZŐ',
    'lockers.men.title': 'Férfi',
    'lockers.men.titleHighlight': 'Öltöző',
    'lockers.men.description': 'Modern és tágas férfi öltöző zöld szekrényekkel, zuhanyzókkal és minden kényelmi szolgáltatással.',
    'lockers.men.lockersDesc': 'Modern zöld szekrények Sport Mate app vezérléssel és biztonságos tárolással.',
    'lockers.men.showersDesc': 'Prémium zuhanyzók meleg vízzel és modern felszereltséggel.',
    'lockers.women.badge': 'NŐI ÖLTÖZŐ',
    'lockers.women.title': 'Női',
    'lockers.women.titleHighlight': 'Öltöző',
    'lockers.women.description': 'Elegáns és kényelmes női öltöző fehér szekrényekkel, zuhanyzókkal és prémium kényelmi szolgáltatásokkal.',
    'lockers.women.lockersDesc': 'Elegáns fehér szekrények számozott rendszerrel és Sport Mate app vezérléssel.',
    'lockers.women.showersDesc': 'Prémium zuhanyzók modern felszereltséggel és tiszta környezettel.',

    // Pricing Section
    'pricing.badge': 'ÁRAINK',
    'pricing.title': 'Válaszd ki a',
    'pricing.titleHighlight': 'Neked Megfelelőt',
    'pricing.description': 'Rugalmas árképzés minden igényre. Diák kedvezmények és hosszú távú előfizetések kedvezményes áron.',
    'pricing.popular': 'Népszerű',
    'pricing.cta': 'Megveszem',
    'pricing.day.name': 'Napi jegy',
    'pricing.day.period': '/nap',
    'pricing.day.description': 'Egynapos hozzáférés',
    'pricing.day.feature1': '0-24 hozzáférés',
    'pricing.day.feature2': 'Minden szint használata',
    'pricing.day.feature3': 'Öltözők és zuhanyzók',
    'pricing.day.feature4': 'Sport Mate app',
    'pricing.dayStudent.name': 'Napi jegy (diák)',
    'pricing.dayStudent.period': '/nap',
    'pricing.dayStudent.description': 'Diák kedvezmény',
    'pricing.dayStudent.feature1': '0-24 hozzáférés',
    'pricing.dayStudent.feature2': 'Minden szint használata',
    'pricing.dayStudent.feature3': 'Öltözők és zuhanyzók',
    'pricing.dayStudent.feature4': 'Diák kedvezmény',
    'pricing.monthly.name': 'Havi bérlet',
    'pricing.monthly.period': '/hó',
    'pricing.monthly.description': 'Legjobb ár-érték arány',
    'pricing.monthly.feature1': 'Korlátlan hozzáférés',
    'pricing.monthly.feature2': 'Minden szolgáltatás',
    'pricing.monthly.feature3': 'Személyi edzők elérhetősége',
    'pricing.monthly.feature4': 'Prioritás támogatás',
    'pricing.monthlyStudent.name': 'Havi bérlet (diák)',
    'pricing.monthlyStudent.period': '/hó',
    'pricing.monthlyStudent.description': 'Diák kedvezmény',
    'pricing.monthlyStudent.feature1': 'Korlátlan hozzáférés',
    'pricing.monthlyStudent.feature2': 'Minden szolgáltatás',
    'pricing.monthlyStudent.feature3': 'Diák kedvezmény',
    'pricing.monthlyStudent.feature4': 'Személyi edzők elérhetősége',
    'pricing.quarterly.name': 'Negyedéves bérlet',
    'pricing.quarterly.period': '/3 hó',
    'pricing.quarterly.description': 'Hosszú távú megtakarítás',
    'pricing.quarterly.feature1': 'Korlátlan hozzáférés',
    'pricing.quarterly.feature2': 'Minden szolgáltatás',
    'pricing.quarterly.feature3': '15% megtakarítás',
    'pricing.quarterly.feature4': 'Prioritás támogatás',
    'pricing.quarterlyStudent.name': 'Negyedéves (diák)',
    'pricing.quarterlyStudent.period': '/3 hó',
    'pricing.quarterlyStudent.description': 'Diák kedvezmény',
    'pricing.quarterlyStudent.feature1': 'Korlátlan hozzáférés',
    'pricing.quarterlyStudent.feature2': 'Diák kedvezmény',
    'pricing.quarterlyStudent.feature3': '15% megtakarítás',
    'pricing.quarterlyStudent.feature4': 'Minden szolgáltatás',
    'pricing.yearly.name': 'Éves bérlet',
    'pricing.yearly.period': '/év',
    'pricing.yearly.description': 'Legnagyobb megtakarítás',
    'pricing.yearly.feature1': 'Korlátlan hozzáférés',
    'pricing.yearly.feature2': 'Minden szolgáltatás',
    'pricing.yearly.feature3': '25% megtakarítás',
    'pricing.yearly.feature4': 'VIP támogatás',
    'pricing.yearlyStudent.name': 'Éves bérlet (diák)',
    'pricing.yearlyStudent.period': '/év',
    'pricing.yearlyStudent.description': 'Diák kedvezmény',
    'pricing.yearlyStudent.feature1': 'Korlátlan hozzáférés',
    'pricing.yearlyStudent.feature2': 'Diák kedvezmény',
    'pricing.yearlyStudent.feature3': '25% megtakarítás',
    'pricing.yearlyStudent.feature4': 'VIP támogatás',

    // Pricing video section
    'pricing.videoTitle': 'Mutatjuk mit kapsz cserébe!',

    // Trainers Section
    'trainers.badge': 'SZAKÉRTŐ CSAPAT',
    'trainers.title': 'Személyi',
    'trainers.titleHighlight': 'Edzőink',
    'trainers.description': 'Tapasztalt és képzett személyi edzők, akik segítenek elérni a céljaidat biztonságosan és hatékonyan.',
    'trainers.ownDietitian': 'Saját Dietetikus',
    'trainers.dietitianDescription': 'A Cutler Gym büszke arra, hogy saját szakképzett dietetikussal rendelkezik, aki személyre szabott táplálkozási tanácsadással segíti a tagokat céljaik elérésében.',
    'trainers.dietitian.service1': 'Személyre szabott étrendek',
    'trainers.dietitian.service2': 'Testösszetétel elemzés',
    'trainers.dietitian.service3': 'Cél-orientált táplálkozás',
    'trainers.clickForDetails': 'Kattints a részletekért',

    // Location Section
    'location.badge': 'HELYSZÍN',
    'location.title': 'Találj meg',
    'location.titleHighlight': 'Minket',
    'location.description': 'Könnyen megközelíthető helyen, Mosonmagyaróvár szívében várunk téged.',
    'location.hours': 'Nyitvatartás',
    'location.allDay': 'Minden nap',
    'location.appNote': 'Sport Mate app-pal',
    'location.directions': 'Útvonaltervezés',
    'location.accessibility': 'Megközelíthetőség',
    'location.parking': 'Ingyenes parkolás',
    'location.bus': 'Tömegközlekedés',
    'location.bike': 'Kerékpárral',
    'location.center': 'Városközpont',

    // Contact Section
    'location.quickContact': 'Gyors elérhetőség',
    'contact.badge': 'KAPCSOLAT',
    'contact.title': 'Vedd fel',
    'contact.titleHighlight': 'Velünk a Kapcsolatot',
    'contact.description': 'Kérdésed van? Segítségre van szükséged? Keress minket bizalommal!',
    'contact.address': 'Cím',
    'contact.phone': 'Telefon',
    'contact.email': 'E-mail',
    'contact.follow': 'Kövess minket',
    'contact.important': 'Fontos',
    'contact.sportMateInfo': 'A belépés, kilépés, jegyvásárlás és az öltözőajtók nyitása/zárása kizárólag a Sport Mate applikáción keresztül történik – ez teszi a termet igazán modernné és 0-24-essé.',

    // Reception help text
    'reception.helpText': 'Kérdése van? Segítségre van szüksége? Munkatársaink készséggel állnak rendelkezésére!',
    'reception.callButton': 'Telefonhívás',
    'reception.emailButton': 'E-mail írás',
    'reception.locationButton': 'Helyszín',

    // Reception hours
    'reception.hours.title': 'Recepció Nyitvatartás',
    'reception.hours.weekdays': 'Hétfő - Péntek',
    'reception.hours.weekdayTime': '6:00 - 22:00',
    'reception.hours.saturday': 'Szombat',
    'reception.hours.saturdayTime': '7:00 - 17:00',
    'reception.hours.sunday': 'Vasárnap',
    'reception.hours.sundayTime': 'Zárva',
    'reception.hours.note': 'A terem 0-24 órában nyitva van Sport Mate app-pal, de a recepció csak a fenti időpontokban működik.',

    // Footer
    'footer.description': 'Modern fitnesz terem 0-24 nyitvatartással Mosonmagyaróváron.',
    'footer.quickLinks': 'Gyors linkek',
    'footer.contact': 'Kapcsolat',
    'footer.rights': 'Minden jog fenntartva.',

    // Cookie Banner
    'cookies.title': 'Süti Beállítások',
    'cookies.description': 'Sütiket használunk a weboldal működéséhez és a felhasználói élmény javításához. Válaszd ki, mely sütiket fogadod el.',
    'cookies.acceptAll': 'Összes elfogadása',
    'cookies.rejectAll': 'Összes elutasítása',
    'cookies.settings': 'Beállítások',
    'cookies.privacyPolicy': 'Adatvédelmi szabályzat',
    'cookies.settingsTitle': 'Süti Beállítások',
    'cookies.saveSettings': 'Beállítások mentése',
    'cookies.required': 'Kötelező',
    'cookies.necessary.title': 'Szükséges sütik',
    'cookies.necessary.desc': 'Ezek a sütik elengedhetetlenek a weboldal alapvető funkcióinak működéséhez.',
    'cookies.analytics.title': 'Analitikai sütik',
    'cookies.analytics.desc': 'Segítenek megérteni, hogyan használják a látogatók a weboldalt.',
    'cookies.marketing.title': 'Marketing sütik',
    'cookies.marketing.desc': 'Személyre szabott hirdetések és tartalmak megjelenítéséhez használjuk.',
    'cookies.functional.title': 'Funkcionális sütik',
    'cookies.functional.desc': 'Továbbfejlesztett funkciók és személyre szabás biztosításához.',

    // Privacy Policy
    privacy: {
      title: 'Adatvédelmi szabályzat',
      lastUpdated: 'Utolsó frissítés: 2025. január 9.',
      close: 'Bezárás',
      dataController: {
        title: '1. Adatkezelő',
        description: 'Weboldalunk sütiket használ a legjobb felhasználói élmény biztosítása érdekében. Kérjük, válassza ki, mely süti kategóriákat szeretné engedélyezni.',
      },
      dataProcessing: {
        title: '2. Adatkezelés célja és jogalapja',
        content: 'A weboldalunk sütiket használ a felhasználói élmény javítása, a weboldal működésének biztosítása, valamint statisztikai és marketing célokra. Az adatkezelés jogalapja az Ön hozzájárulása (GDPR 6. cikk (1) bekezdés a) pont), valamint jogos érdekünk (GDPR 6. cikk (1) bekezdés f) pont).'
      },
      cookieTypes: {
        close: 'Bezárás',
        title: '3. Süti típusok',
        cookiePolicy: 'Süti szabályzat',
        necessary: {
          title: 'Szükséges sütik',
          content: 'Ezek a sütik elengedhetetlenek a weboldal alapvető funkcióinak működéséhez. Ide tartoznak a bejelentkezési adatok, kosár tartalma és biztonsági beállítások.'
        },
        analytics: {
          title: 'Analitikai sütik',
          content: 'Ezek a sütik segítenek megérteni, hogyan használják a látogatók a weboldalt. Információkat gyűjtenek a látogatók számáról, az oldalon töltött időről és a navigációs szokásokról.'
        },
        marketing: {
          title: 'Marketing sütik',
          content: 'Ezek a sütik a látogatók weboldalak közötti követésére szolgálnak. Céljuk, hogy releváns és vonzó hirdetéseket jelenítsenek meg az egyéni felhasználó számára.'
        },
        functional: {
          title: 'Funkcionális sütik',
          content: 'Ezek a sütik javítják a weboldal funkcionalitását és személyre szabják a felhasználói élményt, például nyelvi beállítások megjegyzésével.'
        }
      },
      userRights: {
        title: '4. Az Ön jogai',
        content: 'Önnek joga van hozzáférni személyes adataihoz, kérni azok helyesbítését vagy törlését, korlátozni az adatkezelést, tiltakozni az adatkezelés ellen, valamint adathordozhatóságot kérni. A hozzájárulását bármikor visszavonhatja. Panasszal fordulhat a Nemzeti Adatvédelmi és Információszabadság Hatósághoz (NAIH).'
      },
      dataRetention: {
        title: '5. Adatmegőrzés',
        content: 'A sütiket csak a szükséges ideig őrizzük meg. A munkamenet sütik a böngésző bezárásakor törlődnek, az állandó sütik pedig a beállított lejárati időig maradnak aktívak (általában 1-2 év).'
      },
      contact: {
        title: '6. Kapcsolat',
        content: 'Ha kérdése van az adatkezeléssel kapcsolatban, kérjük, vegye fel velünk a kapcsolatot: cutlermovar@gmail.com vagy +36 70 596 1390.'
      },
      changes: {
        title: '7. Változások',
        content: 'Fenntartjuk a jogot, hogy ezt az adatvédelmi szabályzatot bármikor módosítsuk. A változásokról a weboldalon keresztül tájékoztatjuk Önt.'
      }
    },

    // Botond Fitness
    'hero.botondNotice': 'A Cutler-ben vásárolt bérleted használható a Botond Fitness-ben is.',
    'hero.botondButton': 'Botond Fitness meglátogatása',
    'hero.botondClick': '↑ Kattintsd ide ↑'
  },
  en: {
    // Navigation
    'nav.home': 'Home',
    'nav.features': 'Features',
    'nav.pricing': 'Pricing',
    'nav.trainers': 'Trainers',
    'nav.location': 'Location',
    'nav.contact': 'Contact',
    'nav.reception': 'Reception',
    'nav.levels': 'Levels',
    'nav.upperFloor': 'Upper Floor',
    'nav.crossfit': 'Crossfit',
    'nav.oldSchool': 'Old School Gym',
    'nav.lockers': 'Locker Rooms',
    'nav.menLockers': 'Men\'s Locker Room',
    'nav.womenLockers': 'Women\'s Locker Room',

    // Hero Section
    'hero.badge': 'OPEN 24/7',
    'hero.title': 'CUTLER',
    'hero.subtitle': 'GYM',
    'hero.description': 'Health and Fitness',
    'hero.location': 'Mosonmagyaróvár',
    'hero.cta': 'Explore',
    'hero.botondNotice': 'Your membership purchased at Cutler can also be used at Botond Fitness.',
    'hero.botondButton': 'Visit Botond Fitness',
    'hero.botondClick': '↑ Click here ↑',

    // Features Section
    'features.badge': 'WHY CHOOSE US',
    'features.title': 'Modern',
    'features.titleHighlight': 'Fitness Experience',
    'features.description': 'Experience a completely new level of training with the most modern technology and equipment.',
    'features.sportmate.title': 'Sport Mate App',
    'features.sportmate.desc': 'Contactless entry and exit',
    'features.hours.title': '24/7 Opening Hours',
    'features.hours.desc': 'Train anytime that suits you',
    'features.payment.title': 'Flexible Payment',
    'features.payment.desc': 'Bank card, cash and Szép card',
    'features.equipment.title': 'Professional Equipment',
    'features.equipment.desc': 'Latest training equipment',
    'features.energy.title': 'Energetic Environment',
    'features.energy.desc': 'Motivating atmosphere on every level',
    'features.security.title': 'Safe Environment',
    'features.security.desc': 'Camera surveillance and security',
    'features.stats.hours': 'Hours Open',
    'features.stats.members': 'Active Members',
    'features.stats.equipment': 'Machines & Equipment',
    'features.stats.tech': 'Technology',

    // Reception Section
    'reception.badge': 'ASSISTANCE',
    'reception.title': 'Reception',
    'reception.titleHighlight': 'Services',
    'reception.description': 'Our qualified staff help with all questions and ensure a smooth training experience.',
    'reception.proteinMachine': 'Protein Machine',
    'reception.inbodyMeasurement': 'InBody Body Composition Measurement',
    'reception.payments': 'Payment Options',
    'reception.contact': 'Contact',
    'reception.cutlerReceptionTitle': 'Cutler Fitness Reception',
    'reception.services.title': 'How can we help?',
    'reception.services.sportmate': 'Sport Mate app registration assistance',
    'reception.services.payment': 'Membership payment options',
    'reception.services.trainers': 'Personal trainer introductions',
    'reception.services.tour': 'Gym tour for new members',
    'reception.services.complaints': 'Complaint handling and suggestions',
    'reception.services.lostfound': 'Lost and found management',
    'reception.paymentOptionsDesc': 'Convenient and secure payment options are available to you',
    'reception.bankCard': 'Bank Card',
    'reception.cash': 'Cash',
    'reception.szepCard': 'Szép Card',

    // Reception hours
    'reception.hours.title': 'Reception Opening Hours',
    'reception.hours.weekdays': 'Monday - Friday',
    'reception.hours.weekdayTime': '6:00 - 22:00',
    'reception.hours.saturday': 'Saturday',
    'reception.hours.saturdayTime': '7:00 - 17:00',
    'reception.hours.sunday': 'Sunday',
    'reception.hours.sundayTime': 'Closed',
    'reception.hours.note': 'The gym is open 24/7 with the Sport Mate app, but reception only operates during the above hours.',

    // Levels - Emelet
    'levels.emelet.badge': 'UPPER FLOOR',
    'levels.emelet.title': 'Upper Floor',
    'levels.emelet.titleHighlight': 'With Panoramic View',
    'levels.emelet.description': 'Train with panoramic views! The upper floor features complete equipment, free weights section and cardio machines.',
    'levels.emelet.gallery': 'Gallery',

    // Levels - Crossfit
    'levels.crossfit.badge': 'CROSSFIT',
    'levels.crossfit.title': 'Crossfit',
    'levels.crossfit.titleHighlight': 'Functional Training',
    'levels.crossfit.description': 'Functional training at the highest level! Crossfit WODs, Olympic weightlifting and conditioning.',
    'levels.crossfit.gallery': 'Gallery',

    // Levels - Old School
    'levels.oldschool.badge': 'OLD SCHOOL',
    'levels.oldschool.title': 'Old School',
    'levels.oldschool.titleHighlight': 'Gym',
    'levels.oldschool.description': 'Classic bodybuilding atmosphere with vintage machines and authentic old school environment.',
    'levels.oldschool.gallery': 'Gallery',

    // Lockers
    'lockers.men.badge': 'MEN\'S LOCKER ROOM',
    'lockers.men.title': 'Men\'s',
    'lockers.men.titleHighlight': 'Locker Room',
    'lockers.men.description': 'Modern and spacious men\'s locker room with green lockers, showers and all comfort services.',
    'lockers.women.badge': 'WOMEN\'S LOCKER ROOM',
    'lockers.women.title': 'Women\'s',
    'lockers.women.titleHighlight': 'Locker Room',
    'lockers.women.description': 'Elegant and comfortable women\'s locker room with white lockers, showers and premium comfort services.',

    // Pricing Section
    'pricing.badge': 'PRICING',
    'pricing.title': 'Choose the',
    'pricing.titleHighlight': 'Right One for You',
    'pricing.description': 'Flexible pricing for every need. Student discounts and long-term subscriptions at discounted prices.',
    'pricing.popular': 'Popular',
    'pricing.cta': 'Get It',
    'pricing.day.name': 'Day Pass',
    'pricing.day.period': '/day',
    'pricing.day.description': 'One-day access',
    'pricing.day.feature1': '24/7 access',
    'pricing.day.feature2': 'All levels usage',
    'pricing.day.feature3': 'Lockers and showers',
    'pricing.day.feature4': 'Sport Mate app',
    'pricing.dayStudent.name': 'Day Pass (Student)',
    'pricing.dayStudent.period': '/day',
    'pricing.dayStudent.description': 'Student discount',
    'pricing.dayStudent.feature1': '24/7 access',
    'pricing.dayStudent.feature2': 'All levels usage',
    'pricing.dayStudent.feature3': 'Lockers and showers',
    'pricing.dayStudent.feature4': 'Student discount',
    'pricing.monthly.name': 'Monthly Pass',
    'pricing.monthly.period': '/month',
    'pricing.monthly.description': 'Best value for money',
    'pricing.monthly.feature1': 'Unlimited access',
    'pricing.monthly.feature2': 'All services',
    'pricing.monthly.feature3': 'Personal trainers availability',
    'pricing.monthly.feature4': 'Priority support',
    'pricing.monthlyStudent.name': 'Monthly Pass (Student)',
    'pricing.monthlyStudent.period': '/month',
    'pricing.monthlyStudent.description': 'Student discount',
    'pricing.monthlyStudent.feature1': 'Unlimited access',
    'pricing.monthlyStudent.feature2': 'All services',
    'pricing.monthlyStudent.feature3': 'Student discount',
    'pricing.monthlyStudent.feature4': 'Personal trainers availability',
    'pricing.quarterly.name': 'Quarterly Pass',
    'pricing.quarterly.period': '/3 months',
    'pricing.quarterly.description': 'Long-term savings',
    'pricing.quarterly.feature1': 'Unlimited access',
    'pricing.quarterly.feature2': 'All services',
    'pricing.quarterly.feature3': '15% savings',
    'pricing.quarterly.feature4': 'Priority support',
    'pricing.quarterlyStudent.name': 'Quarterly (Student)',
    'pricing.quarterlyStudent.period': '/3 months',
    'pricing.quarterlyStudent.description': 'Student discount',
    'pricing.quarterlyStudent.feature1': 'Unlimited access',
    'pricing.quarterlyStudent.feature2': 'Student discount',
    'pricing.quarterlyStudent.feature3': '15% savings',
    'pricing.quarterlyStudent.feature4': 'All services',
    'pricing.yearly.name': 'Annual Pass',
    'pricing.yearly.period': '/year',
    'pricing.yearly.description': 'Maximum savings',
    'pricing.yearly.feature1': 'Unlimited access',
    'pricing.yearly.feature2': 'All services',
    'pricing.yearly.feature3': '25% savings',
    'pricing.yearly.feature4': 'VIP support',
    'pricing.yearlyStudent.name': 'Annual Pass (Student)',
    'pricing.yearlyStudent.period': '/year',
    'pricing.yearlyStudent.description': 'Student discount',
    'pricing.yearlyStudent.feature1': 'Unlimited access',
    'pricing.yearlyStudent.feature2': 'Student discount',
    'pricing.yearlyStudent.feature3': '25% savings',
    'pricing.yearlyStudent.feature4': 'VIP support',

    // Pricing video section
    'pricing.videoTitle': 'See what you get in return!',

    // Trainers Section
    'trainers.badge': 'EXPERT TEAM',
    'trainers.title': 'Personal',
    'trainers.titleHighlight': 'Trainers',
    'trainers.description': 'Experienced and qualified personal trainers who help you achieve your goals safely and effectively.',
    'trainers.ownDietitian': 'Own Dietitian',
    'trainers.dietitianDescription': 'Cutler Gym is proud to have its own qualified dietitian who helps members achieve their goals with personalized nutritional advice.',
    'trainers.dietitian.service1': 'Personalized meal plans',
    'trainers.dietitian.service2': 'Body composition analysis',
    'trainers.dietitian.service3': 'Goal-oriented nutrition',
    'trainers.clickForDetails': 'Click for details',

    // Location Section
    'location.badge': 'LOCATION',
    'location.title': 'Find',
    'location.titleHighlight': 'Us',
    'location.description': 'Easily accessible location in the heart of Mosonmagyaróvár.',
    'location.hours': 'Opening Hours',
    'location.allDay': 'Every day',
    'location.appNote': 'With Sport Mate app',
    'location.directions': 'Get Directions',
    'location.accessibility': 'Accessibility',
    'location.parking': 'Free parking',
    'location.bus': 'Public transport',
    'location.bike': 'By bicycle',
    'location.center': 'City center',

    // Contact Section
    'location.quickContact': 'Quick Contact',
    'contact.badge': 'CONTACT',
    'contact.title': 'Get in',
    'contact.titleHighlight': 'Touch with Us',
    'contact.description': 'Have questions? Need help? Contact us with confidence!',
    'contact.address': 'Address',
    'contact.phone': 'Phone',
    'contact.email': 'Email',
    'contact.follow': 'Follow us',
    'contact.important': 'Important',
    'contact.sportMateInfo': 'Entry, exit, ticket purchase and opening/closing of locker doors is done exclusively through the Sport Mate application – this makes the gym truly modern and 24/7.',

    // Reception help text
    'reception.helpText': 'Have questions? Need help? Our staff are happy to assist you!',
    'reception.callButton': 'Phone Call',
    'reception.emailButton': 'Send Email',
    'reception.locationButton': 'Location',

    // Footer
    'footer.description': 'Modern fitness center with 24/7 opening hours in Mosonmagyaróvár.',
    'footer.quickLinks': 'Quick links',
    'footer.contact': 'Contact',
    'footer.rights': 'All rights reserved.',

    // Cookie Banner
    'cookies.title': 'Cookie Settings',
    'cookies.description': 'We use cookies to ensure the website functions properly and to improve your user experience. Choose which cookies you accept.',
    'cookies.acceptAll': 'Accept All',
    'cookies.rejectAll': 'Reject All',
    'cookies.settings': 'Settings',
    'cookies.privacyPolicy': 'Privacy Policy',
    'cookies.settingsTitle': 'Cookie Settings',
    'cookies.saveSettings': 'Save Settings',
    'cookies.required': 'Required',
    'cookies.necessary.title': 'Necessary Cookies',
    'cookies.necessary.desc': 'These cookies are essential for the basic functions of the website to work.',
    'cookies.analytics.title': 'Analytics Cookies',
    'cookies.analytics.desc': 'Help us understand how visitors use the website.',
    'cookies.marketing.title': 'Marketing Cookies',
    'cookies.marketing.desc': 'Used to display personalized advertisements and content.',
    'cookies.functional.title': 'Functional Cookies',
    'cookies.functional.desc': 'Provide enhanced features and personalization.',

    // Privacy Policy
    privacy: {
      title: 'Privacy Policy',
      lastUpdated: 'Last updated: January 9, 2025',
      close: 'Close',
      dataController: {
        title: '1. Data Controller',
        content: 'Data Controller: Cutler Gym Mosonmagyaróvár, 9200 Mosonmagyaróvár, Szent István király út 17. Email: cutlermovar@gmail.com, Phone: +36 70 596 1390'
      },
      dataProcessing: {
        title: '2. Purpose and Legal Basis of Data Processing',
        content: 'Our website uses cookies to improve user experience, ensure website functionality, and for statistical and marketing purposes. The legal basis for data processing is your consent (GDPR Article 6(1)(a)) and our legitimate interest (GDPR Article 6(1)(f)).'
      },
      cookieTypes: {
        close: 'Close',
        title: '3. Cookie Types',
        necessary: {
          title: 'Necessary Cookies',
          content: 'These cookies are essential for the basic functions of the website. They include login data, cart contents, and security settings.'
        },
        analytics: {
          title: 'Analytics Cookies',
          content: 'These cookies help us understand how visitors use the website. They collect information about visitor numbers, time spent on the site, and navigation habits.'
        },
        marketing: {
          title: 'Marketing Cookies',
          content: 'These cookies are used to track visitors across websites. Their purpose is to display relevant and engaging advertisements for individual users.'
        },
        functional: {
          title: 'Functional Cookies',
          content: 'These cookies improve website functionality and personalize the user experience, such as remembering language settings.'
        }
      },
      userRights: {
        title: '4. Your Rights',
        content: 'You have the right to access your personal data, request correction or deletion, restrict data processing, object to data processing, and request data portability. You can withdraw your consent at any time. You can file a complaint with the National Authority for Data Protection and Freedom of Information.'
      },
      dataRetention: {
        title: '5. Data Retention',
        content: 'We only keep cookies for as long as necessary. Session cookies are deleted when the browser is closed, while persistent cookies remain active until their set expiration time (usually 1-2 years).'
      },
      contact: {
        title: '6. Contact',
        content: 'If you have questions about data processing, please contact us: cutlermovar@gmail.com or +36 70 596 1390.'
      },
      changes: {
        title: '7. Changes',
        content: 'We reserve the right to modify this privacy policy at any time. We will inform you of changes through the website.'
      }
    }
  },
  de: {
    // Navigation
    'nav.home': 'Startseite',
    'nav.features': 'Leistungen',
    'nav.pricing': 'Preise',
    'nav.trainers': 'Trainer',
    'nav.location': 'Standort',
    'nav.contact': 'Kontakt',
    'nav.reception': 'Rezeption',
    'nav.levels': 'Ebenen',
    'nav.upperFloor': 'Obergeschoss',
    'nav.crossfit': 'Crossfit',
    'nav.oldSchool': 'Old School Gym',
    'nav.lockers': 'Umkleidekabinen',
    'nav.menLockers': 'Herren-Umkleide',
    'nav.womenLockers': 'Damen-Umkleide',

    // Hero Section
    'hero.badge': 'RUND UM DIE UHR GEÖFFNET',
    'hero.title': 'CUTLER',
    'hero.subtitle': 'GYM',
    'hero.description': 'Gesundheit und Fitness',
    'hero.location': 'Mosonmagyaróvár',
    'hero.cta': 'Entdecken',
    'hero.botondNotice': 'Ihre im Cutler erworbene Mitgliedschaft kann auch im Botond Fitness genutzt werden.',
    'hero.botondButton': 'Botond Fitness besuchen',
    'hero.botondClick': '↑ Hier klicken ↑',

    // Features Section
    'features.badge': 'WARUM UNS WÄHLEN',
    'features.title': 'Modernes',
    'features.titleHighlight': 'Fitness-Erlebnis',
    'features.description': 'Erleben Sie ein völlig neues Trainingsniveau mit modernster Technologie und Ausstattung.',
    'features.sportmate.title': 'Sport Mate App',
    'features.sportmate.desc': 'Kontaktloser Ein- und Ausgang',
    'features.hours.title': '24/7 Öffnungszeiten',
    'features.hours.desc': 'Trainieren Sie wann immer es Ihnen passt',
    'features.payment.title': 'Flexible Zahlung',
    'features.payment.desc': 'Bankkarte, Bargeld und Szép-Karte',
    'features.equipment.title': 'Professionelle Ausstattung',
    'features.equipment.desc': 'Neueste Trainingsgeräte',
    'features.energy.title': 'Energiegeladene Atmosphäre',
    'features.energy.desc': 'Motivierende Atmosphäre auf jeder Ebene',
    'features.security.title': 'Sichere Umgebung',
    'features.security.desc': 'Kameraüberwachung und Sicherheit',
    'features.stats.hours': 'Stunden geöffnet',
    'features.stats.members': 'Aktive Mitglieder',
    'features.stats.equipment': 'Geräte & Ausstattung',
    'features.stats.tech': 'Technologie',

    // Reception Section
    'reception.badge': 'UNTERSTÜTZUNG',
    'reception.title': 'Rezeption',
    'reception.titleHighlight': 'Dienstleistungen',
    'reception.description': 'Unser qualifiziertes Personal hilft bei allen Fragen und sorgt für ein reibungsloses Trainingserlebnis.',
    'reception.proteinMachine': 'Protein-Automat',
    'reception.inbodyMeasurement': 'InBody Körperzusammensetzungsmessung',
    'reception.payments': 'Zahlungsoptionen',
    'reception.contact': 'Kontakt',
    'reception.cutlerReceptionTitle': 'Cutler Fitness Rezeption',
    'reception.services.title': 'Wie können wir helfen?',
    'reception.services.sportmate': 'Sport Mate App Registrierungshilfe',
    'reception.services.payment': 'Mitgliedschafts-Zahlungsoptionen',
    'reception.services.trainers': 'Personal Trainer Vorstellungen',
    'reception.services.tour': 'Gym-Tour für neue Mitglieder',
    'reception.services.complaints': 'Beschwerdebearbeitung und Vorschläge',
    'reception.services.lostfound': 'Fundsachen-Verwaltung',
    'reception.paymentOptionsDesc': 'Bequeme und sichere Zahlungsoptionen stehen Ihnen zur Verfügung',
    'reception.bankCard': 'Bankkarte',
    'reception.cash': 'Bargeld',
    'reception.szepCard': 'Szép-Karte',

    // Reception hours
    'reception.hours.title': 'Rezeption Öffnungszeiten',
    'reception.hours.weekdays': 'Montag - Freitag',
    'reception.hours.weekdayTime': '6:00 - 22:00',
    'reception.hours.saturday': 'Samstag',
    'reception.hours.saturdayTime': '7:00 - 17:00',
    'reception.hours.sunday': 'Sonntag',
    'reception.hours.sundayTime': 'Geschlossen',
    'reception.hours.note': 'Das Gym ist 24/7 mit der Sport Mate App geöffnet, aber die Rezeption ist nur zu den oben genannten Zeiten besetzt.',

    // Levels - Emelet
    'levels.emelet.badge': 'OBERGESCHOSS',
    'levels.emelet.title': 'Obergeschoss',
    'levels.emelet.titleHighlight': 'Mit Panoramablick',
    'levels.emelet.description': 'Trainieren Sie mit Panoramablick! Das Obergeschoss verfügt über komplette Ausstattung, Freihantelbereiche und Cardio-Geräte.',
    'levels.emelet.gallery': 'Galerie',

    // Levels - Crossfit
    'levels.crossfit.badge': 'CROSSFIT',
    'levels.crossfit.title': 'Crossfit',
    'levels.crossfit.titleHighlight': 'Funktionelles Training',
    'levels.crossfit.description': 'Funktionelles Training auf höchstem Niveau! Crossfit WODs, olympisches Gewichtheben und Konditionierung.',
    'levels.crossfit.gallery': 'Galerie',

    // Levels - Old School
    'levels.oldschool.badge': 'OLD SCHOOL',
    'levels.oldschool.title': 'Old School',
    'levels.oldschool.titleHighlight': 'Gym',
    'levels.oldschool.description': 'Klassische Bodybuilding-Atmosphäre mit Vintage-Geräten und authentischer Old School Umgebung.',
    'levels.oldschool.gallery': 'Galerie',

    // Lockers
    'lockers.men.badge': 'HERREN-UMKLEIDE',
    'lockers.men.title': 'Herren',
    'lockers.men.titleHighlight': 'Umkleide',
    'lockers.men.description': 'Moderne und geräumige Herren-Umkleide mit grünen Schließfächern, Duschen und allen Komfort-Services.',
    'lockers.women.badge': 'DAMEN-UMKLEIDE',
    'lockers.women.title': 'Damen',
    'lockers.women.titleHighlight': 'Umkleide',
    'lockers.women.description': 'Elegante und komfortable Damen-Umkleide mit weißen Schließfächern, Duschen und Premium-Komfort-Services.',

    // Pricing Section
    'pricing.badge': 'PREISE',
    'pricing.title': 'Wählen Sie das',
    'pricing.titleHighlight': 'Richtige für Sie',
    'pricing.description': 'Flexible Preise für jeden Bedarf. Studentenrabatte und langfristige Abonnements zu reduzierten Preisen.',
    'pricing.popular': 'Beliebt',
    'pricing.cta': 'Kaufen',
    'pricing.day.name': 'Tageskarte',
    'pricing.day.period': '/Tag',
    'pricing.day.description': 'Eintägiger Zugang',
    'pricing.day.feature1': '24/7 Zugang',
    'pricing.day.feature2': 'Nutzung aller Ebenen',
    'pricing.day.feature3': 'Schließfächer und Duschen',
    'pricing.day.feature4': 'Sport Mate App',
    'pricing.dayStudent.name': 'Tageskarte (Student)',
    'pricing.dayStudent.period': '/Tag',
    'pricing.dayStudent.description': 'Studentenrabatt',
    'pricing.dayStudent.feature1': '24/7 Zugang',
    'pricing.dayStudent.feature2': 'Nutzung aller Ebenen',
    'pricing.dayStudent.feature3': 'Schließfächer und Duschen',
    'pricing.dayStudent.feature4': 'Studentenrabatt',
    'pricing.monthly.name': 'Monatskarte',
    'pricing.monthly.period': '/Monat',
    'pricing.monthly.description': 'Bestes Preis-Leistungs-Verhältnis',
    'pricing.monthly.feature1': 'Unbegrenzter Zugang',
    'pricing.monthly.feature2': 'Alle Services',
    'pricing.monthly.feature3': 'Personal Trainer Verfügbarkeit',
    'pricing.monthly.feature4': 'Prioritäts-Support',
    'pricing.monthlyStudent.name': 'Monatskarte (Student)',
    'pricing.monthlyStudent.period': '/Monat',
    'pricing.monthlyStudent.description': 'Studentenrabatt',
    'pricing.monthlyStudent.feature1': 'Unbegrenzter Zugang',
    'pricing.monthlyStudent.feature2': 'Alle Services',
    'pricing.monthlyStudent.feature3': 'Studentenrabatt',
    'pricing.monthlyStudent.feature4': 'Personal Trainer Verfügbarkeit',
    'pricing.quarterly.name': 'Quartalskarte',
    'pricing.quarterly.period': '/3 Monate',
    'pricing.quarterly.description': 'Langfristige Ersparnisse',
    'pricing.quarterly.feature1': 'Unbegrenzter Zugang',
    'pricing.quarterly.feature2': 'Alle Services',
    'pricing.quarterly.feature3': '15% Ersparnis',
    'pricing.quarterly.feature4': 'Prioritäts-Support',
    'pricing.quarterlyStudent.name': 'Quartalskarte (Student)',
    'pricing.quarterlyStudent.period': '/3 Monate',
    'pricing.quarterlyStudent.description': 'Studentenrabatt',
    'pricing.quarterlyStudent.feature1': 'Unbegrenzter Zugang',
    'pricing.quarterlyStudent.feature2': 'Studentenrabatt',
    'pricing.quarterlyStudent.feature3': '15% Ersparnis',
    'pricing.quarterlyStudent.feature4': 'Alle Services',
    'pricing.yearly.name': 'Jahreskarte',
    'pricing.yearly.period': '/Jahr',
    'pricing.yearly.description': 'Maximale Ersparnisse',
    'pricing.yearly.feature1': 'Unbegrenzter Zugang',
    'pricing.yearly.feature2': 'Alle Services',
    'pricing.yearly.feature3': '25% Ersparnis',
    'pricing.yearly.feature4': 'VIP-Support',
    'pricing.yearlyStudent.name': 'Jahreskarte (Student)',
    'pricing.yearlyStudent.period': '/Jahr',
    'pricing.yearlyStudent.description': 'Studentenrabatt',
    'pricing.yearlyStudent.feature1': 'Unbegrenzter Zugang',
    'pricing.yearlyStudent.feature2': 'Studentenrabatt',
    'pricing.yearlyStudent.feature3': '25% Ersparnis',
    'pricing.yearlyStudent.feature4': 'VIP-Support',

    // Pricing video section
    'pricing.videoTitle': 'Sehen Sie, was Sie dafür bekommen!',

    // Trainers Section
    'trainers.badge': 'EXPERTENTEAM',
    'trainers.title': 'Personal',
    'trainers.titleHighlight': 'Trainer',
    'trainers.description': 'Erfahrene und qualifizierte Personal Trainer, die Ihnen helfen, Ihre Ziele sicher und effektiv zu erreichen.',
    'trainers.ownDietitian': 'Eigene Diätassistentin',
    'trainers.dietitianDescription': 'Das Cutler Gym ist stolz darauf, eine eigene qualifizierte Diätassistentin zu haben, die den Mitgliedern mit personalisierter Ernährungsberatung hilft, ihre Ziele zu erreichen.',
    'trainers.dietitian.service1': 'Personalisierte Ernährungspläne',
    'trainers.dietitian.service2': 'Körperzusammensetzungsanalyse',
    'trainers.dietitian.service3': 'Zielorientierte Ernährung',
    'trainers.clickForDetails': 'Für Details klicken',

    // Location Section
    'location.badge': 'STANDORT',
    'location.title': 'Finden Sie',
    'location.titleHighlight': 'Uns',
    'location.description': 'Leicht erreichbarer Standort im Herzen von Mosonmagyaróvár.',
    'location.hours': 'Öffnungszeiten',
    'location.allDay': 'Jeden Tag',
    'location.appNote': 'Mit Sport Mate App',
    'location.directions': 'Wegbeschreibung',
    'location.accessibility': 'Erreichbarkeit',
    'location.parking': 'Kostenlose Parkplätze',
    'location.bus': 'Öffentliche Verkehrsmittel',
    'location.bike': 'Mit dem Fahrrad',
    'location.center': 'Stadtzentrum',

    // Contact Section
    'location.quickContact': 'Schneller Kontakt',
    'contact.badge': 'KONTAKT',
    'contact.title': 'Nehmen Sie',
    'contact.titleHighlight': 'Kontakt mit uns auf',
    'contact.description': 'Haben Sie Fragen? Brauchen Sie Hilfe? Kontaktieren Sie uns vertrauensvoll!',
    'contact.address': 'Adresse',
    'contact.phone': 'Telefon',
    'contact.email': 'E-Mail',
    'contact.follow': 'Folgen Sie uns',
    'contact.important': 'Wichtig',
    'contact.sportMateInfo': 'Ein- und Ausgang, Ticketkauf und Öffnen/Schließen der Schließfächer erfolgt ausschließlich über die Sport Mate Anwendung – das macht das Fitnessstudio wirklich modern und rund um die Uhr verfügbar.',

    // Reception help text
    'reception.helpText': 'Haben Sie Fragen? Brauchen Sie Hilfe? Unser Personal hilft Ihnen gerne weiter!',
    'reception.callButton': 'Anrufen',
    'reception.emailButton': 'E-Mail senden',
    'reception.locationButton': 'Standort',

    // Footer
    'footer.description': 'Modernes Fitnessstudio mit 24/7 Öffnungszeiten in Mosonmagyaróvár.',
    'footer.quickLinks': 'Schnelle Links',
    'footer.contact': 'Kontakt',
    'footer.rights': 'Alle Rechte vorbehalten.',

    // Cookie Banner
    'cookies.title': 'Cookie-Einstellungen',
    'cookies.description': 'Wir verwenden Cookies, um die ordnungsgemäße Funktion der Website zu gewährleisten und Ihr Benutzererlebnis zu verbessern. Wählen Sie, welche Cookies Sie akzeptieren.',
    'cookies.acceptAll': 'Alle akzeptieren',
    'cookies.rejectAll': 'Alle ablehnen',
    'cookies.settings': 'Einstellungen',
    'cookies.privacyPolicy': 'Datenschutzerklärung',
    'cookies.settingsTitle': 'Cookie-Einstellungen',
    'cookies.saveSettings': 'Einstellungen speichern',
    'cookies.required': 'Erforderlich',
    'cookies.necessary.title': 'Notwendige Cookies',
    'cookies.necessary.desc': 'Diese Cookies sind für die grundlegenden Funktionen der Website unerlässlich.',
    'cookies.analytics.title': 'Analyse-Cookies',
    'cookies.analytics.desc': 'Helfen uns zu verstehen, wie Besucher die Website nutzen.',
    'cookies.marketing.title': 'Marketing-Cookies',
    'cookies.marketing.desc': 'Werden verwendet, um personalisierte Werbung und Inhalte anzuzeigen.',
    'cookies.functional.title': 'Funktionale Cookies',
    'cookies.functional.desc': 'Bieten erweiterte Funktionen und Personalisierung.',

    // Privacy Policy
    privacy: {
      title: 'Datenschutzerklärung',
      lastUpdated: 'Zuletzt aktualisiert: 9. Januar 2025',
      close: 'Schließen',
      dataController: {
        title: '1. Datenverantwortlicher',
        content: 'Datenverantwortlicher: Cutler Gym Mosonmagyaróvár, 9200 Mosonmagyaróvár, Szent István király út 17. E-Mail: cutlermovar@gmail.com, Telefon: +36 70 596 1390'
      },
      dataProcessing: {
        title: '2. Zweck und Rechtsgrundlage der Datenverarbeitung',
        content: 'Unsere Website verwendet Cookies zur Verbesserung der Benutzererfahrung, zur Gewährleistung der Website-Funktionalität sowie für statistische und Marketing-Zwecke. Die Rechtsgrundlage für die Datenverarbeitung ist Ihre Einwilligung (DSGVO Art. 6(1)(a)) und unser berechtigtes Interesse (DSGVO Art. 6(1)(f)).'
      },
      cookieTypes: {
        title: '3. Cookie-Arten',
        necessary: {
          title: 'Notwendige Cookies',
          content: 'Diese Cookies sind für die grundlegenden Funktionen der Website unerlässlich. Dazu gehören Anmeldedaten, Warenkorb-Inhalte und Sicherheitseinstellungen.'
        },
        analytics: {
          title: 'Analyse-Cookies',
          content: 'Diese Cookies helfen uns zu verstehen, wie Besucher die Website nutzen. Sie sammeln Informationen über Besucherzahlen, Verweildauer und Navigationsgewohnheiten.'
        },
        marketing: {
          title: 'Marketing-Cookies',
          content: 'Diese Cookies werden verwendet, um Besucher über Websites hinweg zu verfolgen. Ihr Zweck ist es, relevante und ansprechende Werbung für einzelne Nutzer anzuzeigen.'
        },
        functional: {
          title: 'Funktionale Cookies',
          content: 'Diese Cookies verbessern die Website-Funktionalität und personalisieren die Benutzererfahrung, z.B. durch das Merken von Spracheinstellungen.'
        }
      },
      userRights: {
        title: '4. Ihre Rechte',
        content: 'Sie haben das Recht auf Zugang zu Ihren personenbezogenen Daten, auf Berichtigung oder Löschung, auf Einschränkung der Datenverarbeitung, auf Widerspruch gegen die Datenverarbeitung und auf Datenübertragbarkeit. Sie können Ihre Einwilligung jederzeit widerrufen. Sie können eine Beschwerde bei der zuständigen Datenschutzbehörde einreichen.'
      },
      dataRetention: {
        title: '5. Datenspeicherung',
        content: 'Wir bewahren Cookies nur so lange auf, wie es notwendig ist. Session-Cookies werden beim Schließen des Browsers gelöscht, während persistente Cookies bis zu ihrer festgelegten Ablaufzeit aktiv bleiben (normalerweise 1-2 Jahre).'
      },
      contact: {
        title: '6. Kontakt',
        content: 'Bei Fragen zur Datenverarbeitung kontaktieren Sie uns bitte: cutlermovar@gmail.com oder +36 70 596 1390.'
      },
      changes: {
        title: '7. Änderungen',
        content: 'Wir behalten uns das Recht vor, diese Datenschutzerklärung jederzeit zu ändern. Über Änderungen werden wir Sie über die Website informieren.'
      }
    }
  },
  uk: {
    // Navigation
    'nav.home': 'Головна',
    'nav.features': 'Послуги',
    'nav.pricing': 'Ціни',
    'nav.trainers': 'Тренери',
    'nav.location': 'Розташування',
    'nav.contact': 'Контакти',
    'nav.reception': 'Рецепція',
    'nav.levels': 'Рівні',
    'nav.upperFloor': 'Верхній поверх',
    'nav.crossfit': 'Кросфіт',
    'nav.oldSchool': 'Олд Скул зал',
    'nav.lockers': 'Роздягальні',
    'nav.menLockers': 'Чоловіча роздягальня',
    'nav.womenLockers': 'Жіноча роздягальня',

    // Hero Section
    'hero.badge': 'ВІДКРИТО 24/7',
    'hero.title': 'CUTLER',
    'hero.subtitle': 'GYM',
    'hero.description': 'Здоров\'я та Фітнес',
    'hero.location': 'Мошонмадьяровар',
    'hero.cta': 'Дослідити',
    'hero.botondNotice': 'Ваше членство, придбане в Cutler, також можна використовувати в Botond Fitness.',
    'hero.botondButton': 'Відвідати Botond Fitness',
    'hero.botondClick': '↑ Натисніть тут ↑',

    // Features Section
    'features.badge': 'ЧОМУ ОБРАТИ НАС',
    'features.title': 'Сучасний',
    'features.titleHighlight': 'Фітнес Досвід',
    'features.description': 'Відчуйте абсолютно новий рівень тренувань з найсучаснішими технологіями та обладнанням.',
    'features.sportmate.title': 'Sport Mate Додаток',
    'features.sportmate.desc': 'Безконтактний вхід та вихід',
    'features.hours.title': '24/7 Години роботи',
    'features.hours.desc': 'Тренуйтеся коли вам зручно',
    'features.payment.title': 'Гнучка оплата',
    'features.payment.desc': 'Банківська картка, готівка та Szép картка',
    'features.equipment.title': 'Професійне обладнання',
    'features.equipment.desc': 'Найновіше тренувальне обладнання',
    'features.energy.title': 'Енергійна атмосфера',
    'features.energy.desc': 'Мотивуюча атмосфера на кожному рівні',
    'features.security.title': 'Безпечне середовище',
    'features.security.desc': 'Відеоспостереження та безпека',
    'features.stats.hours': 'Годин відкрито',
    'features.stats.members': 'Активних членів',
    'features.stats.equipment': 'Тренажерів та обладнання',
    'features.stats.tech': 'Технологій',

    // Reception Section
    'reception.badge': 'ДОПОМОГА',
    'reception.title': 'Рецепція',
    'reception.titleHighlight': 'Послуги',
    'reception.description': 'Наш кваліфікований персонал допоможе з усіма питаннями та забезпечить безперебійний досвід тренувань.',
    'reception.proteinMachine': 'Білковий автомат',
    'reception.inbodyMeasurement': 'InBody вимірювання складу тіла',
    'reception.payments': 'Варіанти оплати',
    'reception.contact': 'Контакти',
    'reception.cutlerReceptionTitle': 'Рецепція Cutler Fitness',
    'reception.services.title': 'Як ми можемо допомогти?',
    'reception.services.sportmate': 'Допомога з реєстрацією в додатку Sport Mate',
    'reception.services.payment': 'Варіанти оплати членства',
    'reception.services.trainers': 'Знайомство з персональними тренерами',
    'reception.services.tour': 'Екскурсія залом для нових членів',
    'reception.services.complaints': 'Обробка скарг та пропозицій',
    'reception.services.lostfound': 'Управління знахідками',
    'reception.paymentOptionsDesc': 'Зручні та безпечні варіанти оплати доступні для вас',
    'reception.bankCard': 'Банківська картка',
    'reception.cash': 'Готівка',
    'reception.szepCard': 'Szép картка',

    // Reception hours
    'reception.hours.title': 'Години роботи рецепції',
    'reception.hours.weekdays': 'Понеділок - П\'ятниця',
    'reception.hours.weekdayTime': '6:00 - 22:00',
    'reception.hours.saturday': 'Субота',
    'reception.hours.saturdayTime': '7:00 - 17:00',
    'reception.hours.sunday': 'Неділя',
    'reception.hours.sundayTime': 'Зачинено',
    'reception.hours.note': 'Зал відкритий 24/7 з додатком Sport Mate, але рецепція працює лише в зазначені години.',

    // Levels - Emelet
    'levels.emelet.badge': 'ВЕРХНІЙ ПОВЕРХ',
    'levels.emelet.title': 'Верхній поверх',
    'levels.emelet.titleHighlight': 'З панорамним видом',
    'levels.emelet.description': 'Тренуйтеся з панорамним видом! Верхній поверх має повне обладнання, зону вільних ваг та кардіо тренажери.',
    'levels.emelet.gallery': 'Галерея',

    // Levels - Crossfit
    'levels.crossfit.badge': 'КРОСФІТ',
    'levels.crossfit.title': 'Кросфіт',
    'levels.crossfit.titleHighlight': 'Функціональні тренування',
    'levels.crossfit.description': 'Функціональні тренування на найвищому рівні! Кросфіт WOD, олімпійська важка атлетика та кондиціонування.',
    'levels.crossfit.gallery': 'Галерея',

    // Levels - Old School
    'levels.oldschool.badge': 'ОЛДСКУЛ',
    'levels.oldschool.title': 'Олд Скул',
    'levels.oldschool.titleHighlight': 'Зал',
    'levels.oldschool.description': 'Класична атмосфера бодібілдингу з вінтажними тренажерами та автентичним олдскульним середовищем.',
    'levels.oldschool.gallery': 'Галерея',

    // Lockers
    'lockers.men.badge': 'ЧОЛОВІЧА РОЗДЯГАЛЬНЯ',
    'lockers.men.title': 'Чоловіча',
    'lockers.men.titleHighlight': 'Роздягальня',
    'lockers.men.description': 'Сучасна та просторна чоловіча роздягальня з зеленими шафками, душовими та всіма зручностями.',
    'lockers.women.badge': 'ЖІНОЧА РОЗДЯГАЛЬНЯ',
    'lockers.women.title': 'Жіноча',
    'lockers.women.titleHighlight': 'Роздягальня',
    'lockers.women.description': 'Елегантна та комфортна жіноча роздягальня з білими шафками, душовими та преміум зручностями.',

    // Pricing Section
    'pricing.badge': 'ЦІНИ',
    'pricing.title': 'Оберіть',
    'pricing.titleHighlight': 'Підходящий для вас',
    'pricing.description': 'Гнучкі ціни для кожної потреби. Студентські знижки та довгострокові підписки за зниженими цінами.',
    'pricing.popular': 'Популярний',
    'pricing.cta': 'Отримати',
    'pricing.day.name': 'Денний абонемент',
    'pricing.day.period': '/день',
    'pricing.day.description': 'Одноденний доступ',
    'pricing.day.feature1': '24/7 доступ',
    'pricing.day.feature2': 'Використання всіх рівнів',
    'pricing.day.feature3': 'Шафки та душові',
    'pricing.day.feature4': 'Додаток Sport Mate',
    'pricing.dayStudent.name': 'Денний (студент)',
    'pricing.dayStudent.period': '/день',
    'pricing.dayStudent.description': 'Студентська знижка',
    'pricing.dayStudent.feature1': '24/7 доступ',
    'pricing.dayStudent.feature2': 'Використання всіх рівнів',
    'pricing.dayStudent.feature3': 'Шафки та душові',
    'pricing.dayStudent.feature4': 'Студентська знижка',
    'pricing.monthly.name': 'Місячний абонемент',
    'pricing.monthly.period': '/місяць',
    'pricing.monthly.description': 'Найкраще співвідношення ціни та якості',
    'pricing.monthly.feature1': 'Необмежений доступ',
    'pricing.monthly.feature2': 'Всі послуги',
    'pricing.monthly.feature3': 'Доступність персональних тренерів',
    'pricing.monthly.feature4': 'Пріоритетна підтримка',
    'pricing.monthlyStudent.name': 'Місячний (студент)',
    'pricing.monthlyStudent.period': '/місяць',
    'pricing.monthlyStudent.description': 'Студентська знижка',
    'pricing.monthlyStudent.feature1': 'Необмежений доступ',
    'pricing.monthlyStudent.feature2': 'Всі послуги',
    'pricing.monthlyStudent.feature3': 'Студентська знижка',
    'pricing.monthlyStudent.feature4': 'Доступність персональних тренерів',
    'pricing.quarterly.name': 'Квартальний абонемент',
    'pricing.quarterly.period': '/3 місяці',
    'pricing.quarterly.description': 'Довгострокова економія',
    'pricing.quarterly.feature1': 'Необмежений доступ',
    'pricing.quarterly.feature2': 'Всі послуги',
    'pricing.quarterly.feature3': '15% економія',
    'pricing.quarterly.feature4': 'Пріоритетна підтримка',
    'pricing.quarterlyStudent.name': 'Квартальний (студент)',
    'pricing.quarterlyStudent.period': '/3 місяці',
    'pricing.quarterlyStudent.description': 'Студентська знижка',
    'pricing.quarterlyStudent.feature1': 'Необмежений доступ',
    'pricing.quarterlyStudent.feature2': 'Студентська знижка',
    'pricing.quarterlyStudent.feature3': '15% економія',
    'pricing.quarterlyStudent.feature4': 'Всі послуги',
    'pricing.yearly.name': 'Річний абонемент',
    'pricing.yearly.period': '/рік',
    'pricing.yearly.description': 'Максимальна економія',
    'pricing.yearly.feature1': 'Необмежений доступ',
    'pricing.yearly.feature2': 'Всі послуги',
    'pricing.yearly.feature3': '25% економія',
    'pricing.yearly.feature4': 'VIP підтримка',
    'pricing.yearlyStudent.name': 'Річний (студент)',
    'pricing.yearlyStudent.period': '/рік',
    'pricing.yearlyStudent.description': 'Студентська знижка',
    'pricing.yearlyStudent.feature1': 'Необмежений доступ',
    'pricing.yearlyStudent.feature2': 'Студентська знижка',
    'pricing.yearlyStudent.feature3': '25% економія',
    'pricing.yearlyStudent.feature4': 'VIP підтримка',

    // Pricing video section
    'pricing.videoTitle': 'Подивіться, що ви отримаєте натомість!',

    // Trainers Section
    'trainers.badge': 'КОМАНДА ЕКСПЕРТІВ',
    'trainers.title': 'Персональні',
    'trainers.titleHighlight': 'Тренери',
    'trainers.description': 'Досвідчені та кваліфіковані персональні тренери, які допоможуть вам досягти ваших цілей безпечно та ефективно.',
    'trainers.ownDietitian': 'Власний дієтолог',
    'trainers.dietitianDescription': 'Cutler Gym пишається тим, що має власного кваліфікованого дієтолога, який допомагає членам досягти своїх цілей за допомогою персоналізованих поради з харчування.',
    'trainers.dietitian.service1': 'Персоналізовані плани харчування',
    'trainers.dietitian.service2': 'Аналіз складу тіла',
    'trainers.dietitian.service3': 'Цілеспрямоване харчування',
    'trainers.clickForDetails': 'Натисніть для деталей',

    // Location Section
    'location.badge': 'РОЗТАШУВАННЯ',
    'location.title': 'Знайдіть',
    'location.titleHighlight': 'Нас',
    'location.description': 'Легкодоступне розташування в серці Мошонмадьяровара.',
    'location.hours': 'Години роботи',
    'location.allDay': 'Щодня',
    'location.appNote': 'З додатком Sport Mate',
    'location.directions': 'Отримати маршрут',
    'location.accessibility': 'Доступність',
    'location.parking': 'Безкоштовна парковка',
    'location.bus': 'Громадський транспорт',
    'location.bike': 'На велосипеді',
    'location.center': 'Центр міста',

    // Contact Section
    'location.quickContact': 'Швидкий контакт',
    'contact.badge': 'КОНТАКТИ',
    'contact.title': 'Зв\'яжіться',
    'contact.titleHighlight': 'з нами',
    'contact.description': 'Маєте питання? Потрібна допомога? Зв\'яжіться з нами з довірою!',
    'contact.address': 'Адреса',
    'contact.phone': 'Телефон',
    'contact.email': 'Електронна пошта',
    'contact.follow': 'Слідкуйте за нами',
    'contact.important': 'Важливо',
    'contact.sportMateInfo': 'Вхід, вихід, покупка квитків та відкриття/закриття дверей шафок здійснюється виключно через додаток Sport Mate – це робить спортзал справді сучасним та доступним 24/7.',

    // Reception help text
    'reception.helpText': 'Маєте питання? Потрібна допомога? Наш персонал із задоволенням допоможе вам!',
    'reception.callButton': 'Телефонний дзвінок',
    'reception.emailButton': 'Надіслати email',
    'reception.locationButton': 'Розташування',

    // Footer
    'footer.description': 'Сучасний фітнес-центр з цілодобовою роботою в Мошонмадьяроварі.',
    'footer.quickLinks': 'Швидкі посилання',
    'footer.contact': 'Контакти',
    'footer.rights': 'Всі права захищені.',

    // Cookie Banner
    'cookies.title': 'Налаштування файлів cookie',
    'cookies.description': 'Ми використовуємо файли cookie для забезпечення правильної роботи веб-сайту та покращення вашого користувацького досвіду. Оберіть, які файли cookie ви приймаєте.',
    'cookies.acceptAll': 'Прийняти всі',
    'cookies.rejectAll': 'Відхилити всі',
    'cookies.settings': 'Налаштування',
    'cookies.privacyPolicy': 'Політика конфіденційності',
    'cookies.settingsTitle': 'Налаштування файлів cookie',
    'cookies.saveSettings': 'Зберегти налаштування',
    'cookies.required': 'Обов\'язкові',
    'cookies.necessary.title': 'Необхідні файли cookie',
    'cookies.necessary.desc': 'Ці файли cookie необхідні для основних функцій веб-сайту.',
    'cookies.analytics.title': 'Аналітичні файли cookie',
    'cookies.analytics.desc': 'Допомагають зрозуміти, як відвідувачі використовують веб-сайт.',
    'cookies.marketing.title': 'Маркетингові файли cookie',
    'cookies.marketing.desc': 'Використовуються для відображення персоналізованої реклами та контенту.',
    'cookies.functional.title': 'Функціональні файли cookie',
    'cookies.functional.desc': 'Забезпечують розширені функції та персоналізацію.',

    // Privacy Policy
    privacy: {
      title: 'Політика конфіденційності',
      lastUpdated: 'Останнє оновлення: 9 січня 2025 року',
      close: 'Закрити',
      dataController: {
        title: '1. Контролер даних',
        content: 'Контролер даних: Cutler Gym Mosonmagyaróvár, 9200 Mosonmagyaróvár, Szent István király út 17. Електронна пошта: cutlermovar@gmail.com, Телефон: +36 70 596 1390'
      },
      dataProcessing: {
        title: '2. Мета та правова основа обробки даних',
        content: 'Наш веб-сайт використовує файли cookie для покращення користувацького досвіду, забезпечення функціональності веб-сайту та для статистичних і маркетингових цілей. Правовою основою для обробки даних є ваша згода (GDPR стаття 6(1)(a)) та наш законний інтерес (GDPR стаття 6(1)(f)).'
      },
      cookieTypes: {
        title: '3. Типи файлів cookie',
        necessary: {
          title: 'Необхідні файли cookie',
          content: 'Ці файли cookie є необхідними для основних функцій веб-сайту. Вони включають дані входу, вміст кошика та налаштування безпеки.'
        },
        analytics: {
          title: 'Аналітичні файли cookie',
          content: 'Ці файли cookie допомагають нам зрозуміти, як відвідувачі використовують веб-сайт. Вони збирають інформацію про кількість відвідувачів, час, проведений на сайті, та навігаційні звички.'
        },
        marketing: {
          title: 'Маркетингові файли cookie',
          content: 'Ці файли cookie використовуються для відстеження відвідувачів на різних веб-сайтах. Їх мета - показувати релевантну та привабливу рекламу для окремих користувачів.'
        },
        functional: {
          title: 'Функціональні файли cookie',
          content: 'Ці файли cookie покращують функціональність веб-сайту та персоналізують користувацький досвід, наприклад, запам\'ятовуючи мовні налаштування.'
        }
      },
      userRights: {
        title: '4. Ваші права',
        content: 'Ви маєте право на доступ до своїх персональних даних, на їх виправлення або видалення, на обмеження обробки даних, на заперечення проти обробки даних та на переносимість даних. Ви можете відкликати свою згоду в будь-який час. Ви можете подати скаргу до відповідного органу з захисту даних.'
      },
      dataRetention: {
        title: '5. Зберігання даних',
        content: 'Ми зберігаємо файли cookie лише стільки, скільки це необхідно. Сесійні файли cookie видаляються при закритті браузера, а постійні файли cookie залишаються активними до встановленого терміну дії (зазвичай 1-2 роки).'
      },
      contact: {
        title: '6. Контакт',
        content: 'Якщо у вас є питання щодо обробки даних, будь ласка, зв\'яжіться з нами: cutlermovar@gmail.com або +36 70 596 1390.'
      },
      changes: {
        title: '7. Зміни',
        content: 'Ми залишаємо за собою право змінювати цю політику конфіденційності в будь-який час. Про зміни ми повідомимо вас через веб-сайт.'
      }
    }
  }
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('hu');

  const t = (key: string): string => {
    return translations[language][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};