export const topics = { product: 'Заказ товара', consultation: 'Консультация', delivery: 'Доставка' };
export const emptyDraft = { name: '', email: '', phone: '', topic: '', comment: '', agreement: false };

export function restoreDraft(saved) {
  const draft = { ...emptyDraft };
  for (const field of ['name', 'email', 'phone', 'comment']) {
    if (typeof saved?.[field] === 'string') draft[field] = saved[field];
  }
  if (Object.hasOwn(topics, saved?.topic)) draft.topic = saved.topic;
  draft.agreement = saved?.agreement === true;
  return draft;
}

export function validateOrder({ name, email, phone, topic, agreement }) {
  const errors = {};
  if (name.trim().length < 2) errors.name = 'Введите имя минимум из 2 символов.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) errors.email = 'Введите корректный e-mail.';
  if (!/^[+\d\s()-]+$/.test(phone) || !/^\d{10,11}$/.test(phone.replace(/\D/g, ''))) {
    errors.phone = 'Введите корректный номер телефона.';
  }
  if (!Object.hasOwn(topics, topic)) errors.topic = 'Выберите тему заявки.';
  if (!agreement) errors.agreement = 'Необходимо согласие на обработку данных.';
  return errors;
}
