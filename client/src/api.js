export const getToken = () => localStorage.getItem('token');
export const setToken = (t) => (t ? localStorage.setItem('token', t) : localStorage.removeItem('token'));

export async function api(path, { method = 'GET', body } = {}) {
  const res = await fetch('/api' + path, {
    method,
    headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + (getToken() || '') },
    body: body ? JSON.stringify(body) : undefined,
  });
  const data = await res.json().catch(() => ({}));
  if (res.status === 401 && path !== '/login') {
    setToken(null);
    location.reload();
  }
  if (!res.ok) throw new Error(data.error || 'Something went wrong');
  return data;
}

export const rupees = (n) => '₹' + Number(n).toLocaleString('en-IN', { maximumFractionDigits: 2 });

// Primary / secondary name depending on chosen language
export const names = (p, lang) => {
  const hi = p.name_hi || p.name_en;
  const en = p.name_en || p.name_hi;
  const first = lang === 'hi' ? hi : en;
  const second = lang === 'hi' ? en : hi;
  return [first, second === first ? '' : second];
};
