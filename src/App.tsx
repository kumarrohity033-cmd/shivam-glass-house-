import React, { Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import AdminLayout from './pages/admin/AdminLayout';

// Public Pages
const Home = lazy(() => import('./pages/Home'));
const Services = lazy(() => import('./pages/Services'));
const Gallery = lazy(() => import('./pages/Gallery'));
const About = lazy(() => import('./pages/About'));
const Contact = lazy(() => import('./pages/Contact'));

// Admin Pages
const Login = lazy(() => import('./pages/admin/Login'));
const Dashboard = lazy(() => import('./pages/admin/Dashboard'));
const Enquiries = lazy(() => import('./pages/admin/Enquiries'));
const AdminGallery = lazy(() => import('./pages/admin/Gallery'));
const AdminServices = lazy(() => import('./pages/admin/Services'));
const Profile = lazy(() => import('./pages/admin/Profile'));
const Settings = lazy(() => import('./pages/admin/Settings'));

// Auth Guard
const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const isAuth = localStorage.getItem('admin_auth') === 'true';
  return isAuth ? <AdminLayout>{children}</AdminLayout> : <Navigate to="/1234/admin/login" />;
};

const PageLoader = () => (
  <div className="flex items-center justify-center min-h-[60vh]">
    <div className="w-12 h-12 border-4 border-[#3b82f6] border-t-transparent rounded-full animate-spin"></div>
  </div>
);

function App() {
  return (
    <Router>
      <Suspense fallback={<PageLoader />}>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Layout><Home /></Layout>} />
          <Route path="/services" element={<Layout><Services /></Layout>} />
          <Route path="/services/:serviceId" element={<Layout><Services /></Layout>} />
          <Route path="/gallery" element={<Layout><Gallery /></Layout>} />
          <Route path="/about" element={<Layout><About /></Layout>} />
          <Route path="/contact" element={<Layout><Contact /></Layout>} />

          {/* Admin Authentication */}
          <Route path="/1234/admin/login" element={<Login />} />

          {/* Protected Admin Routes */}
          <Route path="/1234/admin/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
          <Route path="/1234/admin/enquiries" element={<ProtectedRoute><Enquiries /></ProtectedRoute>} />
          <Route path="/1234/admin/gallery" element={<ProtectedRoute><AdminGallery /></ProtectedRoute>} />
          <Route path="/1234/admin/services" element={<ProtectedRoute><AdminServices /></ProtectedRoute>} />
          <Route path="/1234/admin/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
          <Route path="/1234/admin/settings" element={<ProtectedRoute><Settings /></ProtectedRoute>} />

          {/* Redirect empty admin to login or dashboard */}
          <Route path="/1234/admin" element={<Navigate to="/1234/admin/dashboard" />} />
        </Routes>
      </Suspense>
    </Router>
  );
}

export default App;
