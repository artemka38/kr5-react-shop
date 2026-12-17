const localUrl = `${import.meta.env.BASE_URL}products.json`;
const apiUrl = import.meta.env.VITE_PRODUCTS_API_URL?.trim().replace(/\/+$/, '');

async function requestJson(url, signal, allowMissing = false) {
  const response = await fetch(url, { signal });
  if (allowMissing && response.status === 404) return null;
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  return response.json();
}

export async function getProducts(signal) {
  const data = await requestJson(apiUrl || localUrl, signal);
  if (!Array.isArray(data)) throw new Error('Сервер вернул неверный формат каталога.');
  return data;
}

export async function getProductById(productId, signal) {
  if (!/^[1-9]\d*$/.test(productId)) return null;
  if (apiUrl) return requestJson(`${apiUrl}/${productId}`, signal, true);
  const items = await getProducts(signal);
  return items.find((item) => String(item.id) === productId) ?? null;
}
