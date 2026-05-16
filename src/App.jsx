import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import BookingPage from './pages/BookingPage';
import PrivacyPolicyPage from './pages/PrivacyPolicyPage';
import TermsOfServicePage from './pages/TermsOfServicePage';
import WarrantyPage from './pages/WarrantyPage';
import PickupConsentPage from './pages/PickupConsentPage';
import ScrollToTop from './components/ScrollToTop';

function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/book" element={<BookingPage />} />
        <Route path="/privacy" element={<PrivacyPolicyPage />} />
        <Route path="/terms" element={<TermsOfServicePage />} />
        <Route path="/warranty" element={<WarrantyPage />} />
        <Route path="/pickup-consent" element={<PickupConsentPage />} />
      </Routes>
    </>
  );
}

export default App;
