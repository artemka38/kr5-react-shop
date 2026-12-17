import { useState } from 'react';
import { Alert, Button, Checkbox, FormControl, FormControlLabel, FormHelperText, MenuItem, Paper, Stack, TextField, Typography } from '@mui/material';
import { useSearchParams } from 'react-router-dom';
import FormField from '../components/FormField.jsx';
import { useProducts } from '../hooks/useProducts.js';
import { useSavedState } from '../hooks/useSavedState.js';

import { emptyDraft, restoreDraft, topics, validateOrder } from '../order.js';

export default function Order() {
  const [params] = useSearchParams();
  const productId = params.get('product');
  const { data: product } = useProducts(productId);
  const [draft, setDraft] = useSavedState('react-shop-artem.order-draft', emptyDraft, restoreDraft);
  const [attempted, setAttempted] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const errors = attempted ? validateOrder(draft) : {};

  function updateField(event) {
    const { name, value, checked, type } = event.target;
    setDraft((current) => ({ ...current, [name]: type === 'checkbox' ? checked : value }));
    setSubmitted(false);
  }

  function reset() {
    setDraft(emptyDraft);
    setAttempted(false);
    setSubmitted(false);
  }

  function submit(event) {
    event.preventDefault();
    const [firstInvalid] = Object.keys(validateOrder(draft));
    if (firstInvalid) {
      setAttempted(true);
      event.currentTarget.querySelector(`#order-${firstInvalid}`)?.focus();
      return;
    }
    reset();
    setSubmitted(true);
  }

  return (
    <Paper sx={{ maxWidth: 680, p: { xs: 2, sm: 4 } }}>
      <Stack component="form" spacing={2} onSubmit={submit} noValidate>
        <Typography component="h1" variant="h4">Оформление заявки</Typography>
        {product && <Typography>Товар: {product.title}</Typography>}
        <Typography color="text.secondary">Черновик автоматически сохраняется в браузере.</Typography>
        <FormField name="name" label="Имя" autoComplete="given-name" required value={draft.name} onChange={updateField} message={errors.name} />
        <FormField name="email" label="E-mail" type="email" autoComplete="email" required value={draft.email} onChange={updateField} message={errors.email} />
        <FormField name="phone" label="Телефон" type="tel" autoComplete="tel" required value={draft.phone} onChange={updateField} message={errors.phone} />
        <TextField id="order-topic" name="topic" select label="Тема заявки" value={draft.topic} onChange={updateField}
          error={Boolean(errors.topic)} helperText={errors.topic || ' '} required>
          <MenuItem value="">Выберите тему</MenuItem>
          {Object.entries(topics).map(([id, label]) => <MenuItem key={id} value={id}>{label}</MenuItem>)}
        </TextField>
        <FormField name="comment" label="Комментарий" multiline minRows={3} value={draft.comment} onChange={updateField} />
        <FormControl error={Boolean(errors.agreement)}>
          <FormControlLabel
            label="Я согласен на обработку данных"
            control={<Checkbox id="order-agreement" name="agreement" checked={draft.agreement} onChange={updateField}
              slotProps={{ input: { 'aria-invalid': Boolean(errors.agreement), 'aria-describedby': errors.agreement ? 'agreement-error' : undefined } }} />}
          />
          {errors.agreement && <FormHelperText id="agreement-error">{errors.agreement}</FormHelperText>}
        </FormControl>
        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1}>
          <Button type="submit" variant="contained">Отправить заявку</Button>
          <Button type="button" onClick={reset}>Очистить черновик</Button>
        </Stack>
        {submitted && <Alert severity="success">Заявка прошла проверку в учебном режиме. Черновик очищен.</Alert>}
      </Stack>
    </Paper>
  );
}
