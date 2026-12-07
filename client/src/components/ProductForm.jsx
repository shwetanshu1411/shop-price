import { useState } from 'react';

const empty = { name_en: '', name_hi: '', keywords: '', category: '', unit: '', cost_price: '', selling_price: '' };

const fields = [
  ['name_en', 'Name (English)'],
  ['name_hi', 'नाम (हिंदी)'],
  ['keywords', 'Other names / Hinglish (e.g. pankha, पंखा)'],
  ['category', 'Category'],
  ['unit', 'Unit (piece, meter, kg…)'],
  ['cost_price', 'Cost price (CP)', 'number'],
  ['selling_price', 'Selling price (SP)', 'number'],
];

export default function ProductForm({ initial, onSave, onCancel }) {
  const [f, setF] = useState({ ...empty, ...initial });
  const [err, setErr] = useState('');

  const submit = async (e) => {
    e.preventDefault();
    try {
      await onSave(f);
    } catch (e2) {
      setErr(e2.message);
    }
  };

  return (
    <form onSubmit={submit} className="rounded-3xl bg-white border border-line p-5 grid gap-3 sm:grid-cols-2">
      {fields.map(([k, label, type]) => (
        <label key={k} className={`grid gap-1 text-sm font-semibold ${k === 'keywords' ? 'sm:col-span-2' : ''}`}>
          {label}
          <input
            type={type || 'text'}
            step="any"
            value={f[k]}
            onChange={(e) => setF({ ...f, [k]: e.target.value })}
            className="rounded-xl border-2 border-line px-3 py-3 text-lg font-normal"
          />
        </label>
      ))}
      {err && <p className="sm:col-span-2 text-red-700 font-semibold">{err}</p>}
      <div className="sm:col-span-2 flex gap-3">
        <button className="rounded-xl bg-ink text-white px-6 py-3 font-bold">Save</button>
        <button type="button" onClick={onCancel} className="rounded-xl border-2 border-line px-6 py-3 font-bold">
          Cancel
        </button>
      </div>
    </form>
  );
}
