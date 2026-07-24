import { useState } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'

import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import WhatsAppWidget from '@/components/WhatsAppWidget'
import BookInspectionModal from '@/components/BookInspectionModal'

import HomePage from '@/pages/Home'
import AboutPage from '@/pages/About'
import PropertiesPage from '@/pages/Properties'
import PropertyDetailPage from '@/pages/PropertyDetail'
import PricingPage from '@/pages/Pricing'
import ResourcesPage from '@/pages/Resources'
import ResourceArticlePage from '@/pages/ResourceArticle'
import ComparisonPage from '@/pages/Comparison'
import GlossaryPage from '@/pages/Glossary'
import ContactPage from '@/pages/Contact'

import AdminLogin from '@/pages/admin/AdminLogin'
import AdminLayout from '@/pages/admin/AdminLayout'
import AdminDashboard from '@/pages/admin/AdminDashboard'
import { AdminListings, AdminInquiries, AdminBookings, AdminTransactions, AdminSettings } from '@/pages/admin/AdminPages'

function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ background: '#F8F7F4' }}>
      {children}
      <Footer />
    </div>
  )
}

export default function App() {
  const [modalOpen, setModalOpen] = useState(false)
  const [prefilledProperty, setPrefilledProperty] = useState<string | undefined>()

  const openBooking = (property?: string) => {
    setPrefilledProperty(property)
    setModalOpen(true)
  }

  return (
    <>
      <Navbar onBookInspection={() => openBooking()} />

      <Routes>
        {/* Public pages */}
        <Route path="/" element={<PublicLayout><HomePage onBookInspection={openBooking} /></PublicLayout>} />
        <Route path="/about" element={<PublicLayout><AboutPage onBookInspection={() => openBooking()} /></PublicLayout>} />
        <Route path="/properties" element={<PublicLayout><PropertiesPage /></PublicLayout>} />
        <Route path="/properties/:id" element={<PublicLayout><PropertyDetailPage onBookInspection={openBooking} /></PublicLayout>} />
        <Route path="/pricing" element={<PublicLayout><PricingPage onBookInspection={() => openBooking()} /></PublicLayout>} />
        <Route path="/resources" element={<PublicLayout><ResourcesPage /></PublicLayout>} />
        <Route path="/resources/:slug" element={<PublicLayout><ResourceArticlePage /></PublicLayout>} />
        <Route path="/comparison" element={<PublicLayout><ComparisonPage /></PublicLayout>} />
        <Route path="/glossary" element={<PublicLayout><GlossaryPage /></PublicLayout>} />
        <Route path="/contact" element={<PublicLayout><ContactPage onBookInspection={() => openBooking()} /></PublicLayout>} />

        {/* Admin */}
        <Route path="/admin" element={<Navigate to="/admin/login" replace />} />
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin" element={<AdminLayout />}>
          <Route path="dashboard" element={<AdminDashboard />} />
          <Route path="listings" element={<AdminListings />} />
          <Route path="inquiries" element={<AdminInquiries />} />
          <Route path="bookings" element={<AdminBookings />} />
          <Route path="transactions" element={<AdminTransactions />} />
          <Route path="settings" element={<AdminSettings />} />
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>

      {/* Global components */}
      <WhatsAppWidget onBookInspection={() => openBooking()} />
      <BookInspectionModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        prefilledProperty={prefilledProperty}
      />
    </>
  )
}
