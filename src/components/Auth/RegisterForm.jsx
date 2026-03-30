import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { registerSchema, REQUIREMENTS, getStrength } from "../../schemas/auth.schema";
import { registerRequest } from "../../api/auth.api";
import { useNavigate, Link as RouterLink } from "react-router-dom";
import { useSnackbar } from "notistack";
import {
  Box,
  TextField,
  Button,
  Typography,
  Paper,
  Link,
  IconButton,
  InputAdornment,
  LinearProgress,
  List,
  ListItem,
  ListItemIcon,
  Collapse,
} from "@mui/material";
import { Visibility, VisibilityOff } from "@mui/icons-material";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import CancelIcon from "@mui/icons-material/Cancel";

export default function RegisterForm() {
  const navigate = useNavigate();
  const { enqueueSnackbar } = useSnackbar();
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isValid },
  } = useForm({
    resolver: zodResolver(registerSchema),
    mode: "onChange",
  });

  const passwordValue = watch("password") || "";
  const strength = getStrength(passwordValue);
  const allMet = REQUIREMENTS.every((r) => r.test(passwordValue));
  const showChecklist = passwordValue.length > 0;

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      const { confirmPassword, ...payload } = data;
      await registerRequest(payload);
      enqueueSnackbar("Cuenta creada exitosamente. Inicia sesión.", { variant: "success" });
      navigate("/login");
    } catch (error) {
      enqueueSnackbar(error.response?.data?.error || "Error al registrarse", { variant: "error" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Paper elevation={3} sx={{ p: 4, maxWidth: 460, width: "100%" }}>
      <Typography variant="h5" fontWeight="bold" textAlign="center" mb={3}>
        Crear Cuenta
      </Typography>
      <Box component="form" onSubmit={handleSubmit(onSubmit)} noValidate>
        <TextField
          label="Nombre"
          fullWidth
          margin="normal"
          {...register("name")}
          error={!!errors.name}
          helperText={errors.name?.message}
        />
        <TextField
          label="Email"
          type="email"
          fullWidth
          margin="normal"
          {...register("email")}
          error={!!errors.email}
          helperText={errors.email?.message}
        />
        <TextField
          label="Contraseña"
          type={showPassword ? "text" : "password"}
          fullWidth
          margin="normal"
          {...register("password")}
          error={!!errors.password && !showChecklist}
          helperText={!showChecklist && errors.password?.message}
          slotProps={{
            input: {
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton onClick={() => setShowPassword((v) => !v)} edge="end">
                    {showPassword ? <VisibilityOff /> : <Visibility />}
                  </IconButton>
                </InputAdornment>
              ),
            },
          }}
        />

        {/* Indicador de fortaleza + checklist de requisitos */}
        <Collapse in={showChecklist}>
          <Box mt={0.5} mb={1}>
            <Box display="flex" justifyContent="space-between" alignItems="center" mb={0.5}>
              <Typography variant="caption" color="text.secondary">
                Fortaleza de la contraseña
              </Typography>
              <Typography variant="caption" color={`${strength.color}.main`} fontWeight="bold">
                {strength.label}
              </Typography>
            </Box>
            <LinearProgress
              variant="determinate"
              value={strength.score}
              color={strength.color}
              sx={{ borderRadius: 2, height: 6 }}
            />
            <List dense disablePadding sx={{ mt: 1 }}>
              {REQUIREMENTS.map((req) => {
                const met = req.test(passwordValue);
                return (
                  <ListItem key={req.id} disablePadding sx={{ py: 0.15 }}>
                    <ListItemIcon sx={{ minWidth: 26 }}>
                      {met
                        ? <CheckCircleIcon sx={{ fontSize: 15 }} color="success" />
                        : <CancelIcon sx={{ fontSize: 15 }} color="error" />}
                    </ListItemIcon>
                    <Typography variant="caption" color={met ? "success.main" : "error.main"}>
                      {req.label}
                    </Typography>
                  </ListItem>
                );
              })}
            </List>
          </Box>
        </Collapse>

        <TextField
          label="Confirmar Contraseña"
          type={showPassword ? "text" : "password"}
          fullWidth
          margin="normal"
          {...register("confirmPassword")}
          error={!!errors.confirmPassword}
          helperText={errors.confirmPassword?.message}
        />
        <Button
          type="submit"
          variant="contained"
          fullWidth
          size="large"
          disabled={loading || !isValid}
          sx={{ mt: 2, mb: 2 }}
        >
          {loading ? "Registrando..." : "Registrarse"}
        </Button>
        <Typography textAlign="center" variant="body2">
          ¿Ya tienes cuenta?{" "}
          <Link component={RouterLink} to="/login">
            Inicia sesión
          </Link>
        </Typography>
      </Box>
    </Paper>
  );
}
