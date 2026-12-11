const mockUrl = `${import.meta.env.BASE_URL}products.json`;
const backendUrl = import.meta.env.VITE_PRODUCTS_API_URL?.trim().replace(/\/+$/, '');

async function requestJson(url, { signal, missingAsNull = false } = {}) {
  const response = await fetch(url, { signal });

  if (missingAsNull && response.status === 404) return null;
  if (!response.ok) throw new Error(`Ошибка HTTP ${response.status}`);

  return response.json();
}

export async function getProducts(signal) {
  const products = await requestJson(backendUrl || mockUrl, { signal });
  if (!Array.isArray(products)) throw new Error('Ожидался список товаров');
  return products;
}

export async function getProductById(productId, signal) {
  const id = Number(productId);
  if (!/^\d+$/.test(productId) || !Number.isSafeInteger(id) || id < 1) return null;

  if (backendUrl) return requestJson(`${backendUrl}/${id}`, { signal, missingAsNull: true });

  const products = await getProducts(signal);
  return products.find((product) => product.id === id) ?? null;
}
