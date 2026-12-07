import { useState } from 'react';
import { api, setToken } from '../api.js';

export default function Login({ t, onLogin }) {
  const [pin, setPin] = useState('');
  const [err, setErr] = useState('');

  const submit = async (e) => {
    e.preventDefault();
    try {
      const { token } = await api('/login', { method: 'POST', body: { pin } });
      setToken(token);
      onLogin();
    } catch (e2) {
      setErr(e2.message);
    }
  };

  return (
    <form onSubmit={submit} className="mx-auto mt-16 max-w-sm grid gap-4 px-4">
      <h1 className="text-4xl font-extrabold">{t.title}</h1>
      <input
        type="password"
        inputMode="numeric"
        value={pin}
        onChange={(e) => setPin(e.target.value)}
        placeholder={t.pin}
        className="rounded-2xl border-2 border-line bg-white px-5 py-5 text-2xl tracking-widest"
      />
      {err && <p className="text-red-700 font-semibold">{err}</p>}
      <button className="rounded-2xl bg-ink text-white py-5 text-xl font-extrabold">{t.login}</button>
    </form>
  );
}
