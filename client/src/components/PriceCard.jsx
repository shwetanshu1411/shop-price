import { names, rupees } from '../api.js';

export default function PriceCard({ p, lang, t }) {
  const [first, second] = names(p, lang);
  const profit = p.selling_price - p.cost_price;
  return (
    <section className="rounded-3xl bg-white p-6 shadow-sm border border-line">
      <h2 className="text-3xl font-extrabold leading-tight">{first}</h2>
      {second && <p className="text-xl text-slate2 mt-1">{second}</p>}
      <p className="text-slate2 mt-1">
        {[p.category, p.unit && `per ${p.unit}`].filter(Boolean).join(' · ')}
      </p>

      <div className="mt-5 grid grid-cols-2 gap-3">
        <div className="rounded-2xl bg-cost p-4 text-white">
          <p className="text-base font-semibold opacity-90">{t.cp}</p>
          <p className="text-4xl font-extrabold mt-1">{rupees(p.cost_price)}</p>
        </div>
        <div className="rounded-2xl bg-tag p-4 text-ink">
          <p className="text-base font-semibold">{t.sp}</p>
          <p className="text-4xl font-extrabold mt-1">{rupees(p.selling_price)}</p>
        </div>
      </div>
      <p className="mt-3 text-lg text-slate2">
        {t.profit}: <b className="text-ink">{rupees(profit)}</b>
      </p>
    </section>
  );
}
