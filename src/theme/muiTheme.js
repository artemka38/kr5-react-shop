import { createTheme } from '@mui/material/styles';

export default createTheme({
  palette: {
    mode: 'light',
    primary: { main: '#2563eb' },
    secondary: { main: '#7c3aed' },
    success: { main: '#15803d' },
    warning: { main: '#a65207' },
    error: { main: '#b91c1c' },
    background: { default: '#f5f7fb' },
  },
  shape: { borderRadius: 10 },
  typography: { fontFamily: 'system-ui, -apple-system, "Segoe UI", Arial, sans-serif' },
});
