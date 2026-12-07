import { useEffect, useRef, useState } from 'react';
import Papa from 'papaparse';
import { api, rupees } from '../api.js';
import ProductForm from '../components/ProductForm.jsx';

const HEADERS = 'name_en,name_hi,keywords,category,unit,cost_price,selling_price';

export default function Admin() {
  const [products, setProducts] = useState([]);
  const [editing, setEditing] = useState(null); // null | {} (new) | product
  const [msg, setMsg] = useState('');
  const fileRef = useRef();

  const load = () => api('/products').then(setProducts);
  useEffect(() => { load(); }, []);

  const save = async (f) => {
    if (f.id) await api('/products/' + f.id, { method: 'PUT', body: f });
    else await api('/products', { method: 'POST', body: f });
    setEditing(null);
    load();
  };

  const remove = async (p) => {
    if (!window.confirm(`Delete "${p.name_en || p.name_hi}"?`)) return;
    await api('/products/' + p.id, { method: 'DELETE' });
    load();
  };

  const importCsv = (file) => {
    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: async ({ data }) => {
        try {
          const r = await api('/products/import', { method: 'POST', body: { items: data } });
          setMsg(`${r.imported} products added`);
          load();
        } catch (e) {
          setMsg(e.message);
        }
        fileRef.current.value = '';
      },
    });
  };

  const template = () => {
    const blob = new Blob(['\ufeff' + HEADERS + '\nLED Bulb 9W,एलईडी बल्ब 9W,bulb balb,Lighting,piece,55,80\n'], { type: 'text/csv' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'products-template.csv';
    a.click();
  };

  return (
    <div className="grid gap-5">
      <div className="flex flex-wrap gap-3">
        <button onClick={() => setEditing({})} className="rounded-xl bg-ink text-white px-5 py-3 font-bold">
          + Add product
        </button>
        <label className="rounded-xl border-2 border-line bg-white px-5 py-3 font-bold cursor-pointer">
          Import CSV
          <input ref={fileRef} type="file" accept=".csv" hidden onChange={(e) => e.target.files[0] && importCsv(e.target.files[0])} />
        </label>
        <button onClick={template} className="rounded-xl border-2 border-line bg-white px-5 py-3 font-bold">
          Download CSV template
        </button>
      </div>
      {msg && <p className="font-semibold">{msg}</p>}

      {editing && <ProductForm initial={editing} onSave={save} onCancel={() => setEditing(null)} />}

      <div className="grid gap-2">
        {products.map((p) => (
          <div key={p.id} className="flex items-center justify-between gap-3 rounded-2xl bg-white border border-line px-4 py-3">
            <div className="min-w-0">
              <p className="font-semibold truncate">{p.name_en} {p.name_hi && `· ${p.name_hi}`}</p>
              <p className="text-sm text-slate2">
                CP {rupees(p.cost_price)} · SP {rupees(p.selling_price)}
              </p>
            </div>
            <div className="flex shrink-0 gap-2">
              <button onClick={() => setEditing(p)} className="rounded-lg border-2 border-line px-3 py-2 font-semibold">Edit</button>
              <button onClick={() => remove(p)} className="rounded-lg border-2 border-red-200 text-red-700 px-3 py-2 font-semibold">Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
