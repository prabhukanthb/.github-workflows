import React, { useEffect } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { pageFor } from './seoPages';
import SiteHeader from './components/SiteHeader';
import SiteFooter from './components/SiteFooter';
import ChristmasScene from './components/ChristmasScene';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import ForgotPassword from './pages/ForgotPassword';
import ChangePassword from './pages/ChangePassword';
import Browse from './pages/Browse';
import Profile from './pages/Profile';
import Interests, { OfficeInterests } from './pages/Interests';
import Admin, { CreateProfile, EditProfile } from './pages/Admin';
import Dashboard from './pages/Dashboard';
import Logins from './pages/Logins';
import Duplicates from './pages/Duplicates';
import { Privacy, Refund, Terms } from './pages/Legal';
import Place from './pages/Place';
import { useAuth } from './AuthContext';

function ensureMeta(name, content) {
  let tag = document.querySelector(`meta[name="${name}"]`);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute('name', name);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

function Seo() {
  const { pathname } = useLocation();
  useEffect(() => {
    const page = pageFor(pathname);
    document.title = page.title;
    document.documentElement.setAttribute('translate', 'no');
    document.documentElement.classList.add('notranslate');
    ensureMeta('google', 'notranslate');
    ensureMeta('description', page.description);
    ensureMeta('robots', page.index ? 'index,follow' : 'noindex,nofollow');
  }, [pathname]);
  return null;
}

function Shell() {
  const { loading } = useAuth();
  return (
    <div className="site-shell christmas notranslate" translate="no">
      <Seo />
      <ChristmasScene />
      <SiteHeader />
      <main className="site-main">
        {loading ? <div className="page">Loading…</div> : (
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/forgot-password" element={<ForgotPassword />} />
            <Route path="/change-password" element={<ChangePassword />} />
            <Route path="/browse" element={<Browse />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/interests" element={<Interests />} />
            <Route path="/admin" element={<Admin />} />
            <Route path="/admin/dashboard" element={<Dashboard />} />
            <Route path="/admin/logins" element={<Logins />} />
            <Route path="/admin/duplicates" element={<Duplicates />} />
            <Route path="/admin/interests" element={<OfficeInterests />} />
            <Route path="/admin/create" element={<CreateProfile />} />
            <Route path="/admin/profiles/:id/edit" element={<EditProfile />} />
            <Route path="/privacy" element={<Privacy />} />
            <Route path="/terms" element={<Terms />} />
            <Route path="/refund" element={<Refund />} />
            <Route path="/andhra-pradesh" element={<Place />} />
            <Route path="/telangana" element={<Place />} />
            <Route path="/hindu-mala-matrimony" element={<Place />} />
            <Route path="/christian-mala-matrimony" element={<Place />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        )}
      </main>
      <SiteFooter />
    </div>
  );
}

export default function App() {
  return <Shell />;
}
