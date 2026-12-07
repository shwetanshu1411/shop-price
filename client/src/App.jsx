import { useState } from 'react';
import { getToken, setToken } from './api.js';
import { T } from './i18n.js';
import Login from './pages/Login.jsx';
import Home from './pages/Home.jsx';
import Admin from './pages/Admin.jsx';

export default function App() {
  const [authed, setAuthed] = useState(!!getToken());
  const [lang, setLang] = useState(localStorage.getItem('lang') || 'hi');
  const [page, setPage] = useState('home');
  const t = T[lang];

  const changeLang = (l) => {
    setLang(l);
    localStorage.setItem('lang', l);
  };

  return (
    <div className="mx-auto max-w-2xl px-4 pb-16">
      <header className="flex flex-wrap items-center justify-between gap-3 py-5">
        <h1 className="text-3xl font-extrabold">{t.title}</h1>
        <div className="flex items-center gap-2">
          <div className="flex rounded-full border-2 border-ink overflow-hidden font-bold">
            {['hi', 'en'].map((l) => (
              <button key={l} onClick={() => changeLang(l)} className={`px-4 py-1.5 ${lang === l ? 'bg-ink text-white' : ''}`}>
                {l === 'hi' ? 'हिं' : 'EN'}
              </button>
            ))}
          </div>
          <button
            onClick={() => setPage(page === 'home' ? 'admin' : 'home')}
            className="rounded-full border-2 border-line bg-white px-4 py-1.5 font-semibold"
          >
            {page === 'home' ? t.admin : t.home}
          </button>
          {authed && (
            <button
              onClick={() => { setToken(null); setAuthed(false); setPage('home'); }}
              className="rounded-full px-3 py-1.5 font-semibold text-slate2"
            >
              {t.logout}
            </button>
          )}
        </div>
      </header>
      {page === 'home' ? (
        <Home lang={lang} t={t} />
      ) : authed ? (
        <Admin />
      ) : (
        <Login t={t} onLogin={() => setAuthed(true)} />
      )}
    </div>
  );
}
