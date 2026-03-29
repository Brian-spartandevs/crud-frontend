import { Box } from "@mui/material";
import LoginForm from "../components/Auth/LoginForm";

export default function LoginPage() {
  return (
    <Box display="flex" justifyContent="center" alignItems="center" minHeight="100vh" bgcolor="grey.100">
      <LoginForm />
    </Box>
  );
}
