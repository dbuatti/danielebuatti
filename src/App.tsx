import { lazy } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'sonner';
import { Analytics } from '@vercel/analytics/react';

// Layouts
import RootLayout from './layouts/RootLayout';
import { SessionContextProvider } from './components/SessionContextProvider';
import ScrollToTop from './components/ScrollToTop';
import FaviconManager from './components/FaviconManager';
import { CartProvider } from './components/store/CartProvider';
import LandingPageV4 from './pages/LandingPageV4';

// The homepage (imported above) is bundled eagerly so first paint doesn't wait
// on a second request; every other route is code-split and loaded on demand.

// Public Pages
const NotFound = lazy(() => import('./pages/NotFound'));
const AtHomePage = lazy(() => import('./pages/AtHomePage'));
const LivePianoServicesPage = lazy(() => import('./pages/LivePianoServicesPage'));
const AmebAccompanyingPage = lazy(() => import('./pages/AmebAccompanyingPage'));
const AuditionCutPlaythroughPage = lazy(() => import('./pages/AuditionCutPlaythroughPage'));
const MusicDirectorPianistPage = lazy(() => import('./pages/MusicDirectorPianistPage'));
const ProjectsResourcesPage = lazy(() => import('./pages/ProjectsResourcesPage'));
const ArchivePage = lazy(() => import('./pages/ArchivePage'));
const AboutPage = lazy(() => import('./pages/AboutPage'));
const CoachingPage = lazy(() => import('./pages/CoachingPage'));
const VoicePianoServicesPage = lazy(() => import('./pages/VoicePianoServicesPage'));
const VoicePianoBookingPage = lazy(() => import('./pages/VoicePianoBookingPage'));
const DynamicQuotePage = lazy(() => import('./pages/DynamicQuotePage'));
const QuoteConfirmationPage = lazy(() => import('./pages/QuoteConfirmationPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));
const GiftVouchersPage = lazy(() => import('./pages/GiftVouchersPage'));
const GiftVoucherSuccessPage = lazy(() => import('./pages/GiftVoucherSuccessPage'));
const VoucherPage = lazy(() => import('./pages/VoucherPage'));
const StorePage = lazy(() => import('./pages/StorePage'));
const StoreSuccessPage = lazy(() => import('./pages/StoreSuccessPage'));
const ArrangementDetailsPage = lazy(() => import('./pages/ArrangementDetailsPage'));
const MediaPage = lazy(() => import('./pages/MediaPage'));
const PrivacyPage = lazy(() => import('./pages/PrivacyPage'));
const TermsPage = lazy(() => import('./pages/TermsPage'));
const PianoByHeartPage = lazy(() => import('./pages/PianoByHeartPage'));
const WhatImUpToPage = lazy(() => import('./pages/WhatImUpToPage'));

// Admin Pages
const AdminLayout = lazy(() => import('./pages/admin/AdminLayout'));
const Login = lazy(() => import('./pages/Login'));
const AdminDashboardPage = lazy(() => import('./pages/admin/AdminDashboardPage'));
const AdminOverviewPage = lazy(() => import('./pages/admin/AdminOverviewPage'));
const AdminQuotesPage = lazy(() => import('./pages/admin/AdminQuotesPage'));
const AdminQuoteDetailsPage = lazy(() => import('./pages/admin/AdminQuoteDetailsPage'));
const AdminQuoteBuilderPage = lazy(() => import('./pages/admin/AdminQuoteBuilderPage'));
const AdminEditQuotePage = lazy(() => import('./pages/admin/AdminEditQuotePage'));
const AdminAmebBookingsPage = lazy(() => import('./pages/admin/AdminAmebBookingsPage'));
const AdminAmebBookingDetailsPage = lazy(() => import('./pages/admin/AdminAmebBookingDetailsPage'));
const AdminEmailTemplatesPage = lazy(() => import('./pages/admin/AdminEmailTemplatesPage'));
const AdminGiftCardsPage = lazy(() => import('./pages/admin/AdminGiftCardsPage'));
const AdminVouchersPage = lazy(() => import('./pages/admin/AdminVouchersPage'));
const AdminStorePage = lazy(() => import('./pages/admin/AdminStorePage'));
const JobDecisionFilterPage = lazy(() => import('./pages/admin/JobDecisionFilterPage'));
const AdminLeadsPage = lazy(() => import('./pages/admin/AdminLeadsPage'));
const AdminLeadDetailsPage = lazy(() => import('./pages/admin/AdminLeadDetailsPage'));


function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <FaviconManager />
      <SessionContextProvider>
        <CartProvider>
          <Routes>
            <Route path="/" element={<RootLayout />}>
              {/* Public Routes */}
              <Route index element={<LandingPageV4 />} />
              <Route path="athome" element={<AtHomePage />} />
              <Route path="at-home" element={<Navigate to="/athome" replace />} />
              <Route path="booking" element={<Navigate to="/book-voice-piano" replace />} />
              <Route path="coaching" element={<CoachingPage />} />
              <Route path="projects-resources" element={<ProjectsResourcesPage />} />
              <Route path="live-piano-services" element={<LivePianoServicesPage />} />
              <Route path="ameb-accompanying" element={<AmebAccompanyingPage />} />
              <Route path="audition-cut-playthrough" element={<AuditionCutPlaythroughPage />} />
              <Route path="playthrough" element={<Navigate to="/audition-cut-playthrough" replace />} />
              <Route path="music-director-pianist" element={<MusicDirectorPianistPage />} />
              <Route path="archive" element={<ArchivePage />} />
              <Route path="about" element={<AboutPage />} />
              <Route path="what-im-up-to" element={<WhatImUpToPage />} />
              <Route path="voice-piano-services" element={<VoicePianoServicesPage />} />
              <Route path="book-voice-piano" element={<VoicePianoBookingPage />} />
              <Route path="quotes/:slug" element={<DynamicQuotePage />} />
              <Route path="live-piano-services/quote-confirmation" element={<QuoteConfirmationPage />} />
              <Route path="contact" element={<ContactPage />} />
              {/* Retired page; send old links to the live gift vouchers page. */}
              <Route path="gift-cards" element={<Navigate to="/gift" replace />} />
              <Route path="gift" element={<GiftVouchersPage />} />
              <Route path="gift/success" element={<GiftVoucherSuccessPage />} />
              <Route path="voucher/:code" element={<VoucherPage />} />
              {/* Retired page; send old links to the live piano services instead. */}
              <Route path="ceremony-specialist" element={<Navigate to="/live-piano-services" replace />} />
              <Route path="store" element={<StorePage />} />
              <Route path="store/success" element={<StoreSuccessPage />} />
              <Route path="store/arrangements/:slug" element={<ArrangementDetailsPage />} />
              <Route path="media" element={<MediaPage />} />
              <Route path="piano-by-heart" element={<Navigate to="/pianobyheart" replace />} />
              <Route path="pianobyheart" element={<PianoByHeartPage />} />
              <Route path="privacy" element={<PrivacyPage />} />
              <Route path="terms" element={<TermsPage />} />

              {/* Auth Route */}
              <Route path="login" element={<Login />} />

              {/* Admin Routes */}
              <Route path="admin" element={<AdminLayout />}>
                <Route index element={<AdminDashboardPage />} />
                <Route path="overview" element={<AdminOverviewPage />} />
                <Route path="leads" element={<AdminLeadsPage />} />
                <Route path="leads/:id" element={<AdminLeadDetailsPage />} />
                <Route path="quotes" element={<AdminQuotesPage />} />
                <Route path="quotes/:id" element={<AdminQuoteDetailsPage />} />
                <Route path="quotes/edit/:id" element={<AdminEditQuotePage />} />
                <Route path="create-quote" element={<AdminQuoteBuilderPage />} />
                <Route path="ameb-bookings" element={<AdminAmebBookingsPage />} />
                <Route path="ameb-bookings/:id" element={<AdminAmebBookingDetailsPage />} />
                <Route path="email-templates" element={<AdminEmailTemplatesPage />} />
                <Route path="gift-cards" element={<AdminGiftCardsPage />} />
                <Route path="vouchers" element={<AdminVouchersPage />} />
                <Route path="store" element={<AdminStorePage />} />
                <Route path="job-decision-filter" element={<JobDecisionFilterPage />} />
              </Route>

              {/* 404 Route */}
              <Route path="*" element={<NotFound />} />
            </Route>
          </Routes>
        </CartProvider>
      </SessionContextProvider>
      <Toaster richColors position="top-right" offset={88} />
      <Analytics />
    </BrowserRouter>
  );
}

export default App;