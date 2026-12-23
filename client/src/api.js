export async function api(path, method = 'GET', body) {
  const token = localStorage.getItem('token');
  const res = await fetch(import.meta.env.VITE_API_URL + path, {
    method,
    headers: { 'Content-Type': 'application/json', ...(token && { Authorization: `Bearer ${token}` }) },
    body: body && JSON.stringify(body)
  });
  const data = await res.json();
  if (res.status === 401 && token) { localStorage.clear(); window.location.href = '/login'; }
  if (!res.ok) throw new Error(data.message);
  return data;
}
