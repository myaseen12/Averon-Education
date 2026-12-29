import { lazy, Suspense } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import SiteLayout from '../components/layout/SiteLayout'

// Eagerly load HomePage for instant First Contentful Paint
import HomePage from '../pages/HomePage'

// Code-split secondary routes & admin portal for optimal performance
const AboutPage = lazy(() => import('../pages/AboutPage'))
const ServicesPage = lazy(() => import('../pages/ServicesPage'))
const AdmissionAssistancePage = lazy(() => import('../pages/AdmissionAssistancePage'))
const AssignmentSupportPage = lazy(() => import('../pages/AssignmentSupportPage'))
const ExaminationArrangementsPage = lazy(() => import('../pages/ExaminationArrangementsPage'))
const WorkshopsPage = lazy(() => import('../pages/WorkshopsPage'))
const WorkshopDetailPage = lazy(() => import('../pages/WorkshopDetailPage'))
const AnnouncementsPage = lazy(() => import('../pages/AnnouncementsPage'))
const AnnouncementDetailPage = lazy(() => import('../pages/AnnouncementDetailPage'))
const ContactPage = lazy(() => import('../pages/ContactPage'))
const PrivacyPolicyPage = lazy(() => import('../pages/PrivacyPolicyPage'))
const TermsPage = lazy(() => import('../pages/TermsPage'))
const AdminLoginPage = lazy(() => import('../pages/AdminLoginPage'))
const AdminPage = lazy(() => import('../pages/AdminPage'))
const DesignSystemPage = lazy(() => import('../pages/DesignSystemPage'))
const NotFoundPage = lazy(() => import('../pages/NotFoundPage'))

function RouteFallback() {
  return (
    <div className="min-h-[50vh] flex items-center justify-center py-24" aria-busy="true">
      <div className="flex flex-col items-center gap-3">
        <div className="size-9 animate-spin rounded-full border-2 border-[var(--color-blue)] border-t-transparent" />
        <span className="text-xs font-semibold text-[var(--text-heading)] tracking-wider uppercase font-heading">
          Loading BZ Education...
        </span>
      </div>
    </div>
  )
}

export default function AppRoutes() {
  return (
    <Suspense fallback={<RouteFallback />}>
      <Routes>
        {/* Dedicated Administrative Console Routes */}
        <Route path="admin/login" element={<AdminLoginPage />} />
        <Route path="admin" element={<Navigate to="/admin/dashboard" replace />} />
        <Route path="admin/dashboard/*" element={<AdminPage />} />

        {/* Public Facing Website Shell */}
        <Route element={<SiteLayout />}>
          <Route index element={<HomePage />} />
          <Route path="about" element={<AboutPage />} />
          <Route path="services" element={<ServicesPage />} />
          <Route path="services/admission-assistance" element={<AdmissionAssistancePage />} />
          <Route path="services/assignment-support" element={<AssignmentSupportPage />} />
          <Route path="services/examination-arrangements" element={<ExaminationArrangementsPage />} />
          <Route path="admission-assistance" element={<Navigate to="/services/admission-assistance" replace />} />
          <Route path="assignment-support" element={<Navigate to="/services/assignment-support" replace />} />
          <Route path="examination-arrangements" element={<Navigate to="/services/examination-arrangements" replace />} />
          <Route path="workshops" element={<WorkshopsPage />} />
          <Route path="workshops/:id" element={<WorkshopDetailPage />} />
          <Route path="announcements" element={<AnnouncementsPage />} />
          <Route path="announcements/:id" element={<AnnouncementDetailPage />} />
          <Route path="contact" element={<ContactPage />} />
          <Route path="privacy" element={<PrivacyPolicyPage />} />
          <Route path="privacy-policy" element={<PrivacyPolicyPage />} />
          <Route path="terms" element={<TermsPage />} />
          <Route path="terms-and-conditions" element={<TermsPage />} />
          <Route path="terms-of-service" element={<TermsPage />} />
          <Route path="design-system" element={<DesignSystemPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </Suspense>
  )
}
