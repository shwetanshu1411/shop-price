import VoiceButton from './VoiceButton.jsx';

export default function SearchBar({ q, setQ, lang, t }) {
  return (
    <div className="grid gap-3 sm:grid-cols-[1fr_auto]">
      <input
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder={t.search}
        className="w-full rounded-2xl border-2 border-line bg-white px-5 py-5 text-xl"
      />
      <VoiceButton lang={lang} label={t.speak} listeningLabel={t.listening} onResult={setQ} />
    </div>
  );
}
