import React, { Suspense, lazy } from 'react';
import { LanguageProvider } from './contexts/LanguageContext';
import CookieBanner from './components/CookieBanner';
import Header from './components/Header';
import Hero from './components/Hero';
import Footer from './components/Footer';

// Lazy load components for better performance
const Features = lazy(() => import('./components/Features'));
const Reception = lazy(() => import('./components/Reception'));
const Emelet = lazy(() => import('./components/Emelet'));
const Crossfit = lazy(() => import('./components/Crossfit'));
const OldSchool = lazy(() => import('./components/OldSchool'));
const Pricing = lazy(() => import('./components/Pricing'));
const Trainers = lazy(() => import('./components/Trainers'));
const LockerRooms = lazy(() => import('./components/LockerRooms'));
const Location = lazy(() => import('./components/Location'));
const Contact = lazy(() => import('./components/Contact'));

// Loading component
const LoadingSpinner = () => (
  <div className="flex items-center justify-center py-20">
    <div className="w-8 h-8 border-4 border-red-500 border-t-transparent rounded-full animate-spin"></div>
  </div>
);

function App() {
  return (
    <LanguageProvider>
      <div className="min-h-screen bg-gray-900 text-white">
        <Header />
        <main>
          <Hero />
          <Suspense fallback={<LoadingSpinner />}>
            <Features />
          </Suspense>
          <Suspense fallback={<LoadingSpinner />}>
            <Reception />
          </Suspense>
          <Suspense fallback={<LoadingSpinner />}>
            <Emelet />
          </Suspense>
          <Suspense fallback={<LoadingSpinner />}>
            <Crossfit />
          </Suspense>
          <Suspense fallback={<LoadingSpinner />}>
            <OldSchool />
          </Suspense>
          <Suspense fallback={<LoadingSpinner />}>
            <Pricing />
          </Suspense>
          <Suspense fallback={<LoadingSpinner />}>
            <Trainers />
          </Suspense>
          <Suspense fallback={<LoadingSpinner />}>
            <LockerRooms />
          </Suspense>
          <Suspense fallback={<LoadingSpinner />}>
            <Location />
          </Suspense>
          <Suspense fallback={<LoadingSpinner />}>
            <Contact />
          </Suspense>
        </main>
        <Footer />
        <CookieBanner />
      </div>
    </LanguageProvider>
  );
}

export default App;