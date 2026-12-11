import { useState } from 'react';
import { Alert, Box, Button, Paper, Stack, Typography } from '@mui/material';
import FormField from '../components/FormField.jsx';
import { useStoredState } from '../hooks/useStoredState.js';
import { emptyOrder, restoreOrder, validateOrderForm } from '../utils/formValidation.js';

export default function OrderPage() {
  const [formData, setFormData] = useStoredState('shopproject.kr5.order-draft', emptyOrder, restoreOrder);
  const [isSubmitted, setSubmitted] = useState(false);
  const [success, setSuccess] = useState(false);
  const errors = isSubmitted ? validateOrderForm(formData) : {};

  function handleFieldChange(event) {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
    setSuccess(false);
  }

  function resetForm() {
    setFormData(emptyOrder);
    setSubmitted(false);
    setSuccess(false);
  }

  function handleSubmit(event) {
    event.preventDefault();
    const [firstInvalid] = Object.keys(validateOrderForm(formData));

    if (firstInvalid) {
      setSubmitted(true);
      event.currentTarget.elements.namedItem(firstInvalid)?.focus();
      return;
    }

    resetForm();
    setSuccess(true);
  }

  return (
    <Paper component="section" elevation={2} sx={{ p: 3, display: 'grid', gap: 3 }}>
      <Box>
        <Typography variant="h5" component="h1" gutterBottom>Заявка на консультацию</Typography>
        <Typography color="text.secondary">
          Заполните форму. Данные сохраняются как черновик в браузере.
        </Typography>
      </Box>

      <Box component="form" onSubmit={handleSubmit} noValidate sx={{ display: 'grid', gap: 2 }}>
        <FormField name="name" label="Имя" autoComplete="given-name" placeholder="Введите имя" required onChange={handleFieldChange} value={formData.name} errorMessage={errors.name} />
        <FormField name="email" label="E-mail" type="email" autoComplete="email" placeholder="example@mail.ru" required onChange={handleFieldChange} value={formData.email} errorMessage={errors.email} />
        <FormField name="phone" label="Телефон" type="tel" autoComplete="tel" placeholder="+7 999 000-00-00" required onChange={handleFieldChange} value={formData.phone} errorMessage={errors.phone} />
        <FormField name="comment" label="Комментарий" placeholder="Кратко опишите задачу" multiline rows={4} onChange={handleFieldChange} value={formData.comment} />

        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
          <Button type="submit" variant="contained">Отправить заявку</Button>
          <Button type="button" variant="outlined" onClick={resetForm}>Очистить черновик</Button>
        </Stack>

        {success && <Alert severity="success">Заявка проверена и подготовлена. Черновик удалён.</Alert>}
        {Object.keys(errors).length > 0 && <Alert severity="warning">Проверьте выделенные поля формы.</Alert>}
      </Box>
    </Paper>
  );
}
