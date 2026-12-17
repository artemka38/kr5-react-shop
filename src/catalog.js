export const categories = { polo: 'Поло', shirts: 'Рубашки', bags: 'Рюкзаки' };

export const priceWithDiscount = ({ price, discountPercent }) =>
  Math.round(price * (100 - discountPercent)) / 100;

export function rubles(price) {
  return `${price.toLocaleString('ru-RU', { maximumFractionDigits: 2 })} руб.`;
}

export function productImage(image) {
  if (/^(https?:\/\/|\/)/i.test(image)) return image;
  return import.meta.env.BASE_URL + image;
}

export function prepareCatalog(products, query, category, availableOnly, sort) {
  const search = query.trim().toLocaleLowerCase('ru');
  const items = products.filter((p) =>
    p.title.toLocaleLowerCase('ru').includes(search)
    && (category === 'all' || p.category === category)
    && (!availableOnly || p.isAvailable)
  );

  switch (sort) {
    case 'asc':
      return items.sort((a, b) => priceWithDiscount(a) - priceWithDiscount(b));
    case 'desc':
      return items.sort((a, b) => priceWithDiscount(b) - priceWithDiscount(a));
    case 'name':
      return items.sort((a, b) => a.title.localeCompare(b.title, 'ru'));
    default:
      return items;
  }
}
