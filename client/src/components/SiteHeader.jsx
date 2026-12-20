import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { api } from '../api';
import { useAuth } from '../AuthContext';
import { BRAND, HELPLINES, HELPLINES_SPOKEN, REGISTER_CTA } from '../siteConfig';

const NAV = [
  { label: 'Home', to: '/' },
  { label: 'About Us', hash: 'about' },
  { label: 'Search Profiles', to: '/browse' }
];

export default function SiteHeader() {
  const { isAuthenticated, logout, user, token } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [open, setOpen] = useState(false);
  const [pendingInterests, setPendingInterests] = useState(0);
  const isAdmin = user?.role === 'admin' || user?.role === 'subadmin';

  useEffect(() => {
    if (!token) {
      setPendingInterests(0);
      return undefined;
    }
    let active = true;
    const request = isAdmin ? api.adminSummary(token) : api.interests(token);
    request
      .then((data) => {
        if (!active) return;
        if (isAdmin) {
          setPendingInterests(data.pendingInterests || 0);
          return;
        }
        const waiting = (data.interests || []).filter((item) => item.incoming && item.status === 'pending').length;
        setPendingInterests(waiting);
      })
      .catch(() => {
        if (active) setPendingInterests(0);
      });
    return () => {
      active = false;
    };
  }, [token, isAdmin, location.pathname]);

  const goHash = (id) => {
    setOpen(false);
    if (location.pathname === '/') {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }
    navigate(`/#${id}`);
  };

  return (
    <header className="site-header">
      <div className="site-header-inner">
        <Link to="/" className="site-logo" onClick={() => setOpen(false)}>
          <img className="site-mark" src="/logo.svg" alt="" width="32" height="32" />
          {BRAND}
        </Link>
        <nav className={open ? 'site-nav open' : 'site-nav'} aria-label="Main">
          {NAV.map((item) => (
            item.hash ? (
              <button key={item.label} type="button" className="linkish" onClick={() => goHash(item.hash)}>
                {item.label}
              </button>
            ) : (
              <Link key={item.label} to={item.to} aria-current={location.pathname === item.to ? 'page' : undefined} onClick={() => setOpen(false)}>{item.label}</Link>
            )
          ))}
          <span className="header-phones" aria-label={`Helpline: ${HELPLINES_SPOKEN}`}>
            {HELPLINES.map((line, index) => (
              <a key={line.tel} className="header-phone" href={line.tel} aria-label={`Helpline: ${line.display}`}>
                {index === 0 && (
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                    <path d="M5 3h3l2 5-2.5 2.5a14 14 0 0 0 6 6L16 14l5 2v3c0 1.2-.9 2-2 2C10 21 3 14 3 5c0-1.1.8-2 2-2Z" />
                  </svg>
                )}
                {line.display}
              </a>
            ))}
          </span>
          {isAuthenticated && !isAdmin && (
            <>
              <Link to="/profile" onClick={() => setOpen(false)}>My Profile</Link>
              <Link to="/interests" onClick={() => setOpen(false)}>
                Interests{pendingInterests > 0 ? ` (${pendingInterests})` : ''}
              </Link>
            </>
          )}
          {isAdmin && (
            <>
              <Link to="/admin" onClick={() => setOpen(false)}>Office</Link>
              <Link to="/admin/dashboard" onClick={() => setOpen(false)}>Dashboard</Link>
              <Link to="/admin/logins" onClick={() => setOpen(false)}>Logins</Link>
              <Link to="/admin/duplicates" onClick={() => setOpen(false)}>Duplicates</Link>
              <Link to="/admin/interests" onClick={() => setOpen(false)}>
                Interests{pendingInterests > 0 ? ` (${pendingInterests})` : ''}
              </Link>
            </>
          )}
          {isAuthenticated && (
            <>
              <span>Hi, {user.firstName}</span>
              <button type="button" className="btn-ghost" onClick={() => { logout(); setOpen(false); navigate('/'); }}>Logout</button>
            </>
          )}
        </nav>
        <div className="header-cta">
          {isAdmin && (
            <Link to="/admin/create" className="btn-gold" onClick={() => setOpen(false)}>Create profile</Link>
          )}
          {!isAuthenticated && (
            <>
              <Link to="/login" className="btn-gold" onClick={() => setOpen(false)}>Login</Link>
              <Link to="/register" className="btn-gold" onClick={() => setOpen(false)}>{REGISTER_CTA}</Link>
            </>
          )}
          <button type="button" className="menu-toggle" onClick={() => setOpen((v) => !v)} aria-expanded={open} aria-label={open ? 'Close menu' : 'Menu'}>
            <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d={open ? 'M5 5l14 14M19 5 5 19' : 'M2 5h20M2 12h20M2 19h20'} />
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
}
