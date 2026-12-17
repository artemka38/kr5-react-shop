import { Alert, Box, Button, CircularProgress, Stack, Typography } from '@mui/material';

export default function RequestState({ request, subject = 'каталог', loadingText = 'Загрузка товаров…' }) {
  if (request.loading) {
    return (
      <Box role="status" sx={{ display: 'grid', placeItems: 'center', alignContent: 'center', minHeight: 240 }}>
        <CircularProgress aria-hidden="true" />
        <Typography sx={{ mt: 2 }}>{loadingText}</Typography>
      </Box>
    );
  }
  if (request.error) {
    return (
      <Stack spacing={2} alignItems="flex-start">
        <Alert severity="error">Не удалось загрузить {subject}. {request.error}</Alert>
        <Button variant="contained" onClick={request.retry}>Попробовать снова</Button>
      </Stack>
    );
  }
  return null;
}
