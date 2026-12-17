export const emptyCart = [];

export function restoreCart(saved) {
  if (!Array.isArray(saved)) return emptyCart;

  return saved.filter((item) =>
    Number.isSafeInteger(item?.id)
    && typeof item.title === 'string'
    && Number.isFinite(item.unitPrice)
    && item.unitPrice >= 0
    && Number.isSafeInteger(item.quantity)
    && item.quantity > 0
  );
}
