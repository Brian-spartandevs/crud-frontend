import { Box } from "@mui/material";
import RegisterForm from "../components/Auth/RegisterForm";

export default function RegisterPage() {
  return (
    <Box display="flex" justifyContent="center" alignItems="center" minHeight="100vh" bgcolor="grey.100">
      <RegisterForm />
    </Box>
  );
}
