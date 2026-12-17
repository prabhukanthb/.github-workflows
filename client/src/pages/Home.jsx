import React, { useEffect, useState } from 'react';
import { FAQ } from '../seoPages';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../AuthContext';
import { api } from '../api';
import { SantaFlight } from '../components/ChristmasScene';
import Watermark from '../components/Watermark';
import { mainPhotoUrl } from '../profileFields';
import { fullName } from '../siteConfig';
import { JOB_FILTERS } from '../officeStats';
import {
  BRANCH_ADDRESS_LINES,
  BRAND,
  MOTTO,
  EMAIL,
  HELPLINE_DISPLAY,
  HELPLINE_TEL,
  MAP_EMBED,
  ORG,
  REGISTER_CTA,
  REGISTRATION_FEE,
  RELIGIONS,
  WHATSAPP_HREF,
  YEARS_OF_SERVICE
} from '../siteConfig';

const HERO_PHOTO = 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=1600&q=65';
const STORY_PHOTOS = [
  'https://images.unsplash.com/photo-1606800052052-a08af7148866?auto=format&fit=crop&w=800&q=65',
  'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&q=65',
  'https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=800&q=65'
];
const FEATURE_PHOTOS = [
  'https://images.unsplash.com/photo-1591604466107-ec97de577aff?auto=format&fit=crop&w=600&q=60',
  'https://images.unsplash.com/photo-1606800052052-a08af7148866?auto=format&fit=crop&w=600&q=60',
  'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=600&q=60',
  'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=600&q=60'
];

const PAGE_LINKS = [
  { label: 'Membership', hash: 'membership' },
  { label: 'Success Stories', hash: 'stories' },
  { label: 'Services', hash: 'services' },
  { label: 'Contact Us', hash: 'contact' }
];

const SEARCH_CITIES = ['Vijayawada', 'Guntur', 'Hyderabad', 'Visakhapatnam', 'Tirupati', 'Warangal'];

function PineWindow({ className, id }) {
  const frost = `${id}-frost`;
  const glow = `${id}-glow`;
  return (
    <svg className={className} viewBox="0 0 200 460" aria-hidden="true">
      <defs>
        <linearGradient id={`${id}-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#d5e4ee" />
          <stop offset="1" stopColor="#f3f7f8" />
        </linearGradient>
        <filter id={frost} x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="4" result="noise" />
          <feColorMatrix type="matrix" values="0 0 0 0 0.78  0 0 0 0 0.86  0 0 0 0 0.9  0 0 0 0.72 0" />
        </filter>
        <filter id={`${id}-soft`}>
          <feGaussianBlur stdDeviation="0.45" />
        </filter>
        <filter id={glow}>
          <feGaussianBlur stdDeviation="1.6" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <clipPath id={`${id}-glass`}>
          <rect x="7" y="7" width="186" height="446" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${id}-glass)`}>
        <rect x="7" y="7" width="186" height="446" fill={`url(#${id}-sky)`} />
        <path d="M28 250l-16 70h32z" fill="#9eb4c0" opacity="0.45" />
        <path d="M48 220l-12 48h24z" fill="#b7c8d2" opacity="0.4" />
        <path d="M168 150l-22 90h44z" fill="#8eabb8" opacity="0.28" />
        <path d="M7 392c28-18 52-8 78 2 24 8 40-6 58-2 20 4 36 10 57 2v62H7z" fill="#f7fbfe" />
        <g filter={`url(#${id}-soft)`}>
          <rect x="136" y="368" width="8" height="24" rx="1" fill="#6d4b32" />
          <path d="M140 104 L126 142 L136 136 L114 176 L132 166 L106 214 L128 200 L98 248 L124 232 L92 292 L120 272 L100 332 L122 314 L112 364 L140 348 L168 364 L158 314 L180 332 L160 272 L188 292 L156 232 L182 248 L152 200 L174 214 L148 166 L166 176 L144 136 L154 142 Z" fill="#1a5640" />
          <path d="M140 118 L130 150 L136 146 L122 178 L134 170 L116 206 L132 196 L112 236 L130 224" fill="#143f2e" />
          {[[126, 140, -18], [114, 174, -16], [106, 212, -14], [98, 246, -12], [94, 290, -10], [154, 140, 18], [166, 174, 16], [174, 212, 14], [182, 246, 12], [186, 290, 10]].map(([x, y, tilt]) => (
            <ellipse key={`${x}-${y}`} cx={x} cy={y} rx="16" ry="5" fill="#f7fbff" transform={`rotate(${tilt} ${x} ${y})`} />
          ))}
          {[[132, 160], [150, 188], [124, 230], [156, 258], [118, 300], [152, 328], [136, 210], [146, 286]].map(([x, y]) => (
            <g key={`${x}-${y}`}>
              <circle cx={x} cy={y} r="2.6" fill="#fff4c4" />
              <circle cx={x} cy={y} r="1.2" fill="#fff" />
            </g>
          ))}
        </g>
        {[[24, 70], [40, 120], [18, 180], [55, 210], [30, 300], [160, 48], [182, 90], [120, 40], [90, 160], [170, 240]].map(([x, y]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r="1.6" fill="#fff" opacity="0.85" />
        ))}
        <rect x="7" y="7" width="86" height="446" filter={`url(#${frost})`} />
        <path d="M7 154c14-8 24-4 36 0 10 4 18-2 28-1 8 1 14 6 22 2v10H7z" fill="#f7fbfe" />
        <path d="M7 304c16-10 28-2 42 2 12 3 20-4 32-1 8 2 12 6 20 2v12H7z" fill="#f7fbfe" />
        <path d="M14 28C40 48 62 18 92 36c22 14 40 8 62 22 18 12 28 6 40 16" fill="none" stroke="#c9962e" strokeWidth="1.4" />
        {[[22, 40], [40, 46], [58, 28], [78, 34], [98, 46], [122, 52], [146, 48], [168, 58], [186, 50]].map(([x, y]) => (
          <g key={`wire-${x}`} filter={`url(#${glow})`}>
            <circle cx={x} cy={y} r="4.2" fill="#ffe7a3" />
            <circle cx={x} cy={y} r="2" fill="#fff8dc" />
          </g>
        ))}
      </g>
      <rect x="7" y="7" width="186" height="446" fill="none" stroke="#C6A15A" strokeWidth="5" />
      <path d="M93 7v446M7 158h86M7 308h86" fill="none" stroke="#C6A15A" strokeWidth="4" />
    </svg>
  );
}

function HeroSearch() {
  const navigate = useNavigate();
  const [city, setCity] = useState('');
  const [community, setCommunity] = useState('');
  const [job, setJob] = useState('');

  const search = (event) => {
    event.preventDefault();
    const params = new URLSearchParams();
    if (city) params.set('city', city);
    if (community) params.set('community', community);
    if (job) params.set('job', job);
    navigate(`/browse?${params.toString()}`);
  };

  return (
    <form className="xmas-search" onSubmit={search}>
      <div className="xmas-search-fields">
        <label>
          City
          <select value={city} onChange={(event) => setCity(event.target.value)}>
            <option value="">Any city</option>
            {SEARCH_CITIES.map((name) => <option key={name} value={name}>{name}</option>)}
          </select>
        </label>
        <label>
          Community
          <select value={community} onChange={(event) => setCommunity(event.target.value)}>
            <option value="">Any community</option>
            {RELIGIONS.map((name) => <option key={name} value={name}>{name}</option>)}
          </select>
        </label>
        <label>
          Job
          <select value={job} onChange={(event) => setJob(event.target.value)}>
            <option value="">Any job</option>
            {JOB_FILTERS.map((name) => <option key={name} value={name}>{name}</option>)}
          </select>
        </label>
      </div>
      <button type="submit" className="btn-gold">Search Profiles</button>
    </form>
  );
}

export default function Home() {
  const location = useLocation();
  const { isAuthenticated, token } = useAuth();
  const [profiles, setProfiles] = useState([]);

  useEffect(() => {
    const id = location.hash.replace('#', '');
    if (!id) return undefined;
    const frame = window.requestAnimationFrame(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
    return () => window.cancelAnimationFrame(frame);
  }, [location.hash]);

  useEffect(() => {
    if (!token) return undefined;
    let active = true;
    api.browse(token, '')
      .then((data) => {
        if (active) setProfiles((data.profiles || []).filter((profile) => !profile.restricted).slice(0, 8));
      })
      .catch(() => {
        if (active) setProfiles([]);
      });
    return () => {
      active = false;
    };
  }, [token]);

  const featured = profiles.length
    ? profiles.map((profile) => ({
      id: profile.profileId || profile.id,
      name: fullName(profile),
      city: profile.currentAddress?.city || '',
      work: profile.occupation || profile.highestEducation || '',
      photo: mainPhotoUrl(profile.photos)
    }))
    : [
      { id: 'vja', name: 'Female', city: 'Vijayawada', work: 'Teacher', photo: FEATURE_PHOTOS[0] },
      { id: 'gnt', name: 'Male', city: 'Vijayawada', work: 'Engineer', photo: FEATURE_PHOTOS[1] },
      { id: 'hyd', name: 'Female', city: 'Hyderabad', work: 'Nurse', photo: FEATURE_PHOTOS[2] },
      { id: 'nri', name: 'Male', city: 'Guntur', work: 'IT professional', photo: FEATURE_PHOTOS[3] }
    ];

  return (
    <div>
      <section className="home-hero">
        <PineWindow id="win-l" className="xmas-window xmas-window-left" />
        <PineWindow id="win-r" className="xmas-window xmas-window-right" />
        <SantaFlight />
        <div className="home-hero-inner">
          <div className="xmas-hero-grid">
            <div>
              <p className="hero-kicker">Telugu Mala matrimony for Andhra Pradesh and Telangana</p>
              <h1>
                Where families meet,<br />
                hopes blossom,<br />
                and <em>lifelong bonds</em> begin.
              </h1>
              <p className="home-motto">{MOTTO}</p>
              <HeroSearch />
            </div>
            <div className="xmas-rounds">
              <div className="xmas-round"><img src={HERO_PHOTO} alt="" /></div>
              <div className="xmas-round"><img src={FEATURE_PHOTOS[2]} alt="" /></div>
            </div>
          </div>
        </div>
      </section>
      <div className="xmas-banner">
        <span>{MOTTO}</span>
        <span>Registration is {REGISTRATION_FEE}</span>
        <a href={HELPLINE_TEL}>Call {HELPLINE_DISPLAY}</a>
      </div>

      <section className="band" id="featured">
        <div className="section">
          <h2>Brides and grooms we introduce</h2>
          <p className="sub">
            {isAuthenticated
              ? `A sample of members currently on ${BRAND}.`
              : `Register to see biodata. Registration is ${REGISTRATION_FEE}. Phone numbers stay private.`}
          </p>
          <div className="carousel">
            {featured.map((profile) => (
              <article key={profile.id} className="profile-card">
                <div className="card-photo">
                  <img src={profile.photo || FEATURE_PHOTOS[0]} alt="" />
                  {isAuthenticated && profiles.length > 0 && <Watermark variant="photo" />}
                </div>
                <div className="meta">
                  <strong>{profile.name}</strong>
                  <div>{[profile.work, profile.city].filter(Boolean).join(' · ')}</div>
                  <Link to={isAuthenticated ? '/browse' : '/register'} className="btn-maroon" style={{ marginTop: 10 }}>
                    {isAuthenticated ? 'View matches' : 'Register to view'}
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="xmas-verses">
        <p className="lede verse">
          For fifteen years from <strong>Vijayawada</strong>, <strong>{BRAND}</strong> has brought together
          Telugu <strong>Mala</strong> families in <strong>Andhra Pradesh</strong> and <strong>Telangana</strong>.
        </p>
        <p className="lede verse">
          Guided by <strong>{ORG}</strong>, we help every candidate and every caring parent discover a meaningful bond —
          with <em>dignity</em> in every step, <em>privacy</em> in every moment, and a <em>trusted hand</em> to hold throughout the journey.
        </p>
        <div className="hero-actions">
          {!isAuthenticated && <Link to="/login" className="btn-gold">Login</Link>}
          <Link to={isAuthenticated ? '/browse' : '/register'} className="btn-gold">{isAuthenticated ? 'View matches' : REGISTER_CTA}</Link>
          <a href={HELPLINE_TEL} className="btn-ghost">Call {HELPLINE_DISPLAY}</a>
        </div>
      </section>

      <nav className="page-links" aria-label="On this page">
        {PAGE_LINKS.map((item) => (
          <a key={item.hash} href={`#${item.hash}`}>{item.label}</a>
        ))}
      </nav>

      <div className="section" style={{ paddingTop: 0 }}>
        <div className="counters">
          {[
            { n: `${YEARS_OF_SERVICE}+`, l: 'Years of service from Vijayawada' },
            { n: 'Bride or Groom', l: 'We introduce bride or groom to families' },
            { n: 'Marriages', l: 'Successful marriages with parents involved' },
            { n: 'Private', l: 'Privacy assurance — phone and email stay hidden' }
          ].map((item) => (
            <div key={item.l} className="counter-card">
              <strong>{item.n}</strong>
              {item.l}
            </div>
          ))}
        </div>
      </div>

      <section className="band" id="places">
        <div className="section">
          <h2>Telugu Mala matrimony for Andhra Pradesh and Telangana</h2>
          <p className="sub">
            The office is in Vijayawada. Telugu Mala families from both states register here —
            Hindu, Christian, Ambedkarist and Buddhist.
          </p>
          <div className="why-grid">
            <article className="why-card">
              <h3>Andhra Pradesh</h3>
              <p>Vijayawada, Guntur, Visakhapatnam, Tirupati, Rajahmundry, Kakinada, Nellore and other districts.</p>
              <Link to="/andhra-pradesh">Mala matrimony in Andhra Pradesh</Link>
            </article>
            <article className="why-card">
              <h3>Telangana</h3>
              <p>Hyderabad, Warangal, Karimnagar, Khammam, Nizamabad and other districts.</p>
              <Link to="/telangana">Mala matrimony in Telangana</Link>
            </article>
            <article className="why-card">
              <h3>Hindu and Christian</h3>
              <p>A Hindu search stays among Hindu Mala families. A Christian search stays among Christian Mala families.</p>
              <p><Link to="/hindu-mala-matrimony">Hindu Mala matrimony</Link> · <Link to="/christian-mala-matrimony">Christian Mala matrimony</Link></p>
            </article>
          </div>
        </div>
      </section>

      <section className="band" id="why">
        <div className="section">
          <h2>Why families choose {BRAND}</h2>
          <p className="sub">Built for the candidate and for the parents who often make the final decision.</p>
          <div className="why-grid">
            {[
              { t: 'Only the Mala community', d: 'Hindu, Christian, Ambedkarist and Buddhist Mala families search among their own people.' },
              { t: `Backed by ${ORG}`, d: 'An institution with a Vijayawada office. You can walk in and speak to someone.' },
              { t: 'We introduce bride or groom', d: 'Our team introduces a bride or a groom to the family, with a person you can call.' },
              { t: 'Privacy in your control', d: 'Mobile numbers stay hidden until both families agree.' },
              { t: 'Parents together', d: 'Mothers and fathers can complete biodata and stay involved at every step.' },
              { t: 'A person on the phone', d: 'Call or WhatsApp the Vijayawada office. We help families meet only when both sides are ready.' }
            ].map((item) => (
              <article key={item.t} className="why-card"><h3>{item.t}</h3><p>{item.d}</p></article>
            ))}
          </div>
        </div>
      </section>

      <section className="band-cream" id="how">
        <div className="section">
          <h2>How it works</h2>
          <p className="sub">Four clear steps. Parents are welcome at every stage.</p>
          <div className="steps">
            {[
              { n: '1', t: 'Register', d: `Create a login with name, surname and mobile. Registration is ${REGISTRATION_FEE}.` },
              { n: '2', t: 'Complete biodata', d: 'Add family, education, city and partner requirement.' },
              { n: '3', t: 'See matches', d: 'Search by city, age and community, or ask us to introduce a bride or groom.' },
              { n: '4', t: 'Meet with support', d: 'Visit the Vijayawada office and take the next step only when both families are ready.' }
            ].map((item) => (
              <article key={item.n} className="step-card">
                <div className="step-num">{item.n}</div>
                <h3>{item.t}</h3>
                <p>{item.d}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="band-cream" id="browse-by">
        <div className="section">
          <h2>Browse matches by</h2>
          <div className="tag-grid">
            {[
              ['City · Vijayawada', 'city=Vijayawada'],
              ['City · Guntur', 'city=Guntur'],
              ['City · Bangalore', 'city=Bangalore'],
              ['Profession', 'q=engineer'],
              ['Job · Software', 'job=Software'],
              ['Job · Teaching', 'job=Teaching'],
              ['Job · Medical', 'job=Medical'],
              ['Job · Government', 'job=Government'],
              ['Job · Bank', 'job=Bank'],
              ['Education', 'q=b.tech'],
              ['NRI', 'city=NRI'],
              ['Second marriage', 'q=divorced']
            ].map(([label, query]) => (
              <Link key={label} className="tag" to={`/browse?${query}`}>{label}</Link>
            ))}
          </div>
        </div>
      </section>

      <section className="band" id="membership">
        <div className="section">
          <h2>Membership</h2>
          <p className="sub">One Vijayawada office. Registration is {REGISTRATION_FEE}.</p>
          <div className="plans">
            <article className="plan-card featured">
              <h3>Registration</h3>
              <p>{REGISTRATION_FEE}</p>
              <ul>
                <li>Create a biodata for a bride or groom</li>
                <li>Appear in search for Mala families</li>
                <li>Helpline support from Vijayawada</li>
              </ul>
              <Link to="/register" className="btn-gold">{REGISTER_CTA}</Link>
            </article>
          </div>
        </div>
      </section>

      <section className="band-cream" id="stories">
        <div className="section">
          <h2>Success stories</h2>
          <p className="sub">Families who found a match with patience, privacy and the support of {ORG}.</p>
          <div className="stories">
            {[
              { names: 'Suresh & Anitha', place: 'Vijayawada', quote: 'Our parents met at the office first. We felt looked after, not rushed.' },
              { names: 'Ravi & Lakshmi', place: 'Guntur · Hyderabad', quote: 'They kept our numbers private until both houses were comfortable.' },
              { names: 'Praveen & Mary', place: 'Christian Mala families', quote: 'We needed a community match with shared faith. The office understood that from the first call.' }
            ].map((story, index) => (
              <article key={story.names} className="story-card">
                <img src={STORY_PHOTOS[index]} alt="" />
                <div className="meta">
                  <strong>{story.names}</strong>
                  <div>{story.place}</div>
                  <p>“{story.quote}”</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="band" id="about">
        <div className="section">
          <h2>About {ORG}</h2>
          <p className="sub">
            {ORG} has served Mala families from its Vijayawada office for {YEARS_OF_SERVICE} years.
            {' '}{BRAND} is the matrimonial service of the samstha. Elders, working professionals and NRIs use the same careful process:
            a biodata, a conversation with the team, and an introduction only when both families wish it.
            The only office is in Vijayawada.
          </p>
        </div>
      </section>

      <section className="band-cream" id="safety">
        <div className="section">
          <div className="safety-grid">
            <div>
              <h2>Safety and anti-fraud</h2>
              <p className="sub">We would rather delay a profile than publish a doubtful one.</p>
              <ul>
                <li>Photographs that do not belong to the member are not shown in search.</li>
                <li>We never ask you to transfer money to a member or to a private account for a “priority match”.</li>
                <li>Report a suspicious profile to the Vijayawada office.</li>
                <li>Meet in a public place or at the Vijayawada office, and tell a family member where you are going.</li>
              </ul>
            </div>
            <div className="why-card">
              <h3>If something feels wrong</h3>
              <p>Call {HELPLINE_DISPLAY} or write to {EMAIL}. Do not share OTPs, bank details or original certificates on first contact.</p>
              <a className="btn-maroon" href={HELPLINE_TEL}>Call the helpline</a>
            </div>
          </div>
        </div>
      </section>

      <section className="band" id="services">
        <div className="section">
          <h2>Services</h2>
          <div className="why-grid">
            {[
              { t: 'Biodata help', d: 'Sit with the team in Vijayawada to complete education, family and partner requirement clearly.' },
              { t: 'Introductions', d: 'We introduce a bride or a groom to the family when both sides are ready.' },
              { t: 'Parent meetings', d: 'Families can meet at the Vijayawada office with the team present.' },
              { t: 'NRI support', d: 'Families abroad can search Telugu Mala matches while parents handle meetings in Vijayawada.' },
              { t: 'Second marriage', d: 'A discreet search for divorced or widowed members, with the same privacy rules.' }
            ].map((item) => (
              <article key={item.t} className="why-card"><h3>{item.t}</h3><p>{item.d}</p></article>
            ))}
          </div>
        </div>
      </section>

      <section className="band-cream" id="contact">
        <div className="section">
          <h2>Vijayawada office</h2>
          <p className="sub">Walk in at Manohara Apartments, Machavaram. Call or WhatsApp {HELPLINE_DISPLAY}.</p>
          <div className="branch-grid">
            <div>
              <p><strong>{ORG}</strong></p>
              {BRANCH_ADDRESS_LINES.map((line) => <p key={line} style={{ margin: '0 0 4px' }}>{line}</p>)}
              <p>Phone: <a href={HELPLINE_TEL}>{HELPLINE_DISPLAY}</a></p>
              <p>WhatsApp: <a href={WHATSAPP_HREF} target="_blank" rel="noreferrer">{HELPLINE_DISPLAY}</a></p>
              <p>Email: <a href={`mailto:${EMAIL}`}>{EMAIL}</a></p>
              <p>Walk in with the family. Appointments are preferred on weekdays.</p>
              <Link to="/register" className="btn-gold">{REGISTER_CTA}</Link>
            </div>
            <iframe className="map-frame" title="Vijayawada office map" src={MAP_EMBED} loading="lazy" />
          </div>
        </div>
      </section>

      <section className="band" id="faq">
        <div className="section">
          <h2>Questions parents ask</h2>
          {FAQ.map((item, index) => (
            <details key={item.q} className="faq-item" open={index === 0}>
              <summary>{item.q}</summary>
              <div className="faq-body">{item.a}</div>
            </details>
          ))}
        </div>
      </section>

      <section className="band-maroon cta-band">
        <h2>Begin a careful search for your son or daughter</h2>
        <p>Registration is {REGISTRATION_FEE}. Talk to {ORG} in Vijayawada whenever you need a person, not only a website.</p>
        <div style={{ display: 'flex', gap: 10, justifyContent: 'center', flexWrap: 'wrap', marginTop: 18 }}>
          <Link to="/register" className="btn-gold">{REGISTER_CTA}</Link>
          <a href={HELPLINE_TEL} className="btn-ghost">Call {HELPLINE_DISPLAY}</a>
        </div>
      </section>

      {!isAuthenticated && (
        <div className="mobile-register">
          <Link className="btn-gold" to="/login">Login</Link>
          <Link className="btn-gold" to="/register">{REGISTER_CTA}</Link>
        </div>
      )}
    </div>
  );
}
