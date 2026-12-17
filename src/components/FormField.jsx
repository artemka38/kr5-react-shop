import { TextField } from '@mui/material';

export default function FormField({ name, message, ...props }) {
  return (
    <TextField id={`order-${name}`} name={name} error={Boolean(message)} helperText={message || ' '} fullWidth {...props} />
  );
}
