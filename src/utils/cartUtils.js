export const emptyCart = {};

export function restoreCart(saved) {
  if (!saved || typeof saved !== 'object' || Array.isArray(saved)) return emptyCart;

  return Object.fromEntries(
    Object.entries(saved).filter(([id, quantity]) =>
      /^[1-9]\d*$/.test(id) && Number.isSafeInteger(quantity) && quantity > 0
    ),
  );
}
