export const categories = {
  'pro-max': 'iPhone 18 Pro Max',
  pro: 'iPhone 18 Pro',
  base: 'iPhone 18',
};

const byName = new Intl.Collator('ru');
const currency = new Intl.NumberFormat('ru-RU', {
  style: 'currency',
  currency: 'RUB',
  maximumFractionDigits: 2,
  minimumFractionDigits: 0,
});

export function getSalePrice(product) {
  return Math.round(product.price * (100 - product.discountPercent)) / 100;
}

export function formatPrice(price) {
  return currency.format(price);
}

export function getProductImage(path) {
  if (/^(https?:\/\/|\/)/i.test(path)) return path;
  return import.meta.env.BASE_URL + path;
}

export function filterAndSortProducts(products, search, category, sort) {
  const query = search.trim().toLocaleLowerCase('ru');
  const visibleProducts = products.filter((product) =>
    (category === 'all' || product.category === category)
    && product.title.toLocaleLowerCase('ru').includes(query)
  );

  switch (sort) {
    case 'price-asc':
      return visibleProducts.sort((a, b) => getSalePrice(a) - getSalePrice(b));
    case 'price-desc':
      return visibleProducts.sort((a, b) => getSalePrice(b) - getSalePrice(a));
    case 'title-asc':
      return visibleProducts.sort((a, b) => byName.compare(a.title, b.title));
    default:
      return visibleProducts;
  }
}
