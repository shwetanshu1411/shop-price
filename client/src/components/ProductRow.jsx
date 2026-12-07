import { names, rupees } from '../api.js';

export default function ProductRow({ p, lang, onClick }) {
  const [first, second] = names(p, lang);
  return (
    <button
      onClick={onClick}
      className="w-full text-left flex items-center justify-between gap-3 rounded-2xl bg-white border border-line px-4 py-4"
    >
      <span className="min-w-0">
        <span className="block text-lg font-semibold truncate">{first}</span>
        {second && <span className="block text-sm text-slate2 truncate">{second}</span>}
      </span>
      <span className="shrink-0 text-right leading-tight">
        <span className="block text-cost font-extrabold">{rupees(p.cost_price)}</span>
        <span className="block font-extrabold bg-tag rounded px-1.5">{rupees(p.selling_price)}</span>
      </span>
    </button>
  );
}
