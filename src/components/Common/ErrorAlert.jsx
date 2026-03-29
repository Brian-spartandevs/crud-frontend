import { Alert, Box } from "@mui/material";

export default function ErrorAlert({ message = "Ocurrió un error inesperado" }) {
  return (
    <Box my={2}>
      <Alert severity="error">{message}</Alert>
    </Box>
  );
}
