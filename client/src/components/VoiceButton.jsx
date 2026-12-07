import { useRef, useState } from 'react';

const SR = typeof window !== 'undefined' && (window.SpeechRecognition || window.webkitSpeechRecognition);

const ERRORS = {
  'not-allowed': 'Microphone permission band hai. Address bar ke lock icon se Allow karo.',
  'service-not-allowed': 'Is browser mein voice allowed nahi hai. Chrome use karo.',
  'no-speech': 'Awaaz nahi suni. Mic ke paas bolo aur dobara dabao.',
  'audio-capture': 'Microphone nahi mila. Mic connected hai ya nahi dekho.',
  network: 'Voice ke liye internet chahiye (ya ye browser voice support nahi karta, Chrome use karo).',
};

export default function VoiceButton({ lang, label, listeningLabel, onResult }) {
  const [on, setOn] = useState(false);
  const [msg, setMsg] = useState('');
  const ref = useRef(null);
  const gotRef = useRef(false);

  if (!SR) return <p className="text-red-700 font-semibold">Is browser mein voice nahi chalta. Chrome use karo.</p>;

  const toggle = () => {
    if (on) return ref.current?.stop();
    const r = new SR();
    r.lang = lang === 'hi' ? 'hi-IN' : 'en-IN';
    r.interimResults = false;
    r.maxAlternatives = 1;
    gotRef.current = false;
    setMsg('');
    r.onresult = (e) => {
      const text = e.results[0][0].transcript;
      gotRef.current = true;
      setMsg(`Suna: "${text}"`);
      onResult(text);
    };
    r.onerror = (e) => {
      gotRef.current = true;
      setMsg(ERRORS[e.error] || `Error: ${e.error}`);
    };
    r.onend = () => {
      setOn(false);
      if (!gotRef.current) setMsg('Kuch suna nahi gaya. Dobara bolo.');
    };
    ref.current = r;
    setOn(true);
    r.start();
  };

  return (
    <div className="grid gap-2">
      <button
        type="button"
        onClick={toggle}
        aria-label={label}
        className={`flex items-center justify-center gap-3 rounded-2xl px-6 py-5 text-xl font-extrabold transition ${
          on ? 'bg-red-600 text-white animate-pulse' : 'bg-ink text-white active:scale-[0.98]'
        }`}
      >
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <rect x="9" y="2" width="6" height="12" rx="3" />
          <path d="M5 11a7 7 0 0 0 14 0M12 18v4" />
        </svg>
        {on ? listeningLabel : label}
      </button>
      {msg && <p className="text-base font-semibold">{msg}</p>}
    </div>
  );
}
