export const emptyOrder = { name: '', email: '', phone: '', comment: '' };

export function restoreOrder(saved) {
  const draft = { ...emptyOrder };
  for (const field of Object.keys(draft)) {
    if (typeof saved?.[field] === 'string') draft[field] = saved[field];
  }
  return draft;
}

export function validateOrderForm({ name, email, phone }) {
  const errors = {};

  if (name.trim().length < 2) errors.name = 'Введите имя из двух или более символов.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
    errors.email = 'Введите e-mail в формате name@example.ru.';
  }
  if (!/^\+?[\d\s()-]+$/.test(phone.trim()) || !/^[78]\d{10}$/.test(phone.replace(/\D/g, ''))) {
    errors.phone = 'Введите 11 цифр. Номер должен начинаться с +7, 7 или 8.';
  }

  return errors;
}
