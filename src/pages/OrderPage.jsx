import { useState } from 'react';
import { Alert, Button, Card, Stack, Typography } from '@mui/material';
import FormField from '../components/FormField.jsx';
import PageTitle from '../components/PageTitle.jsx';
import { useStoredState } from '../hooks/useStoredState.js';
import { emptyOrder, restoreOrder, validateOrderForm } from '../utils/formValidation.js';

export default function OrderPage({ cartCount }) {
  const [formData, setFormData] = useStoredState('shopproject.kr5.order-draft', emptyOrder, restoreOrder);
  const [isSubmitted, setSubmitted] = useState(false);
  const [success, setSuccess] = useState(false);
  const errors = isSubmitted ? validateOrderForm(formData) : {};
  const hasDraft = Object.values(formData).some(Boolean);

  function handleFieldChange(event) {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
    setSuccess(false);
  }

  function resetForm() {
    setFormData(emptyOrder);
    setSubmitted(false);
  }

  function handleSubmit(event) {
    event.preventDefault();
    const validationErrors = validateOrderForm(formData);
    const [firstInvalid] = Object.keys(validationErrors);

    if (firstInvalid) {
      setSubmitted(true);
      event.currentTarget.elements.namedItem(firstInvalid)?.focus();
      return;
    }

    resetForm();
    setSuccess(true);
  }

  return (
    <Stack spacing={2.5} sx={{ maxWidth: 660 }}>
      <PageTitle>Оформление заявки</PageTitle>
      <Typography color="text.secondary">
        Укажите контакты для заявки на товар или консультацию. Форма работает в учебном режиме.
      </Typography>
      {cartCount > 0 && <Typography color="text.secondary">Товаров в корзине: {cartCount}</Typography>}
      {success && <Alert severity="success">Заявка проверена и подготовлена. Черновик удалён.</Alert>}

      <Card sx={{ p: { xs: 2, sm: 3 } }}>
        <Stack component="form" spacing={2} onSubmit={handleSubmit} noValidate>
          <FormField name="name" label="Имя" autoComplete="given-name" required onChange={handleFieldChange} value={formData.name} errorMessage={errors.name} />
          <FormField name="email" label="E-mail" type="email" autoComplete="email" required onChange={handleFieldChange} value={formData.email} errorMessage={errors.email} />
          <FormField name="phone" label="Телефон" type="tel" autoComplete="tel" placeholder="+7 (900) 000-00-00" required onChange={handleFieldChange} value={formData.phone} errorMessage={errors.phone} />
          <FormField name="comment" label="Комментарий" multiline minRows={3} onChange={handleFieldChange} value={formData.comment} />
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1}>
            <Button type="submit" variant="contained">Отправить заявку</Button>
            <Button type="button" disabled={!hasDraft} onClick={resetForm}>Очистить черновик</Button>
          </Stack>
        </Stack>
      </Card>
    </Stack>
  );
}
