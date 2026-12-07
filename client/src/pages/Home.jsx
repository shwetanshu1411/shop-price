import { useEffect, useMemo, useState } from 'react';
import Fuse from 'fuse.js';
import { api } from '../api.js';
import SearchBar from '../components/SearchBar.jsx';
import PriceCard from '../components/PriceCard.jsx';
import ProductRow from '../components/ProductRow.jsx';

const FILLER = new Set([
  'ka', 'ki', 'ke', 'ko', 'ek', 'rate', 'bhav', 'bhaav', 'price', 'batao', 'bataiye', 'kitne', 'kitna',
  'का', 'की', 'के', 'को', 'एक', 'रेट', 'भाव', 'दाम', 'बताओ', 'बताइए', 'कितने', 'कितना', 'है',
  'the', 'of', 'what', 'is',
]);
const searchWords = (text) =>
  text.toLowerCase().split(/[\s,.?!।]+/).filter((w) => w.length >= 2 && !FILLER.has(w));

export default function Home({ lang, t }) {
  const [products, setProducts] = useState([]);
  const [q, setQ] = useState('');
  const [cat, setCat] = useState('');
  const [picked, setPicked] = useState(null);

  useEffect(() => {
    api('/products').then(setProducts);
  }, []);

  const fuse = useMemo(
    () =>
      new Fuse(products, {
        keys: ['name_en', 'name_hi', 'keywords', 'category'],
        threshold: 0.35,
        ignoreLocation: true,
      }),
    [products]
  );

  const searching = q.trim().length > 0;
  const results = useMemo(() => {
    const hits = new Map();
    searchWords(q).forEach((w) => {
      fuse.search(w).forEach((r) => {
        const h = hits.get(r.item.id) || { item: r.item, n: 0, score: 0 };
        h.n += 1;
        h.score += r.score;
        hits.set(r.item.id, h);
      });
    });
    return [...hits.values()].sort((a, b) => b.n - a.n || a.score - b.score).map((h) => h.item);
  }, [q, fuse]);
  const categories = [...new Set(products.map((p) => p.category).filter(Boolean))];
  const list = products.filter((p) => !cat || p.category === cat);

  const onQ = (v) => {
    setQ(v);
    setPicked(null);
  };

  const top = picked || results[0];
  const rest = results.filter((p) => p !== top);

  return (
    <div className="grid gap-5">
      <SearchBar q={q} setQ={onQ} lang={lang} t={t} />

      {searching ? (
        results.length === 0 ? (
          <p className="text-xl text-slate2 py-8 text-center">{t.none}</p>
        ) : (
          <>
            <PriceCard p={top} lang={lang} t={t} />
            <div className="grid gap-2">
              {rest.slice(0, 8).map((p) => (
                <ProductRow key={p.id} p={p} lang={lang} onClick={() => setPicked(p)} />
              ))}
            </div>
          </>
        )
      ) : (
        <>
          <div className="flex gap-2 overflow-x-auto pb-1">
            {['', ...categories].map((c) => (
              <button
                key={c || 'all'}
                onClick={() => setCat(c)}
                className={`shrink-0 rounded-full px-5 py-2 font-semibold border-2 ${
                  cat === c ? 'bg-ink text-white border-ink' : 'bg-white border-line'
                }`}
              >
                {c || t.all}
              </button>
            ))}
          </div>
          <p className="text-slate2">
            {list.length} {t.count}
          </p>
          <div className="grid gap-2">
            {list.map((p) => (
              <ProductRow key={p.id} p={p} lang={lang} onClick={() => { setPicked(p); setQ(p.name_en || p.name_hi); }} />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
