import { z } from "zod";

export const FORBIDDEN_PASSWORDS = [
  "123456", "12345678", "123456789", "1234567890",
  "password", "password1", "password123", "pass1234",
  "qwerty", "qwerty123", "qwertyuiop",
  "admin", "admin123", "admin1234",
  "letmein", "welcome", "monkey", "dragon",
  "master", "iloveyou", "sunshine", "princess",
  "football", "abc123", "111111",
];

export const REQUIREMENTS = [
  { id: "length",    label: "Mínimo 8 caracteres",              test: (p) => p.length >= 8 },
  { id: "upper",     label: "Al menos 1 letra mayúscula (A-Z)",  test: (p) => /[A-Z]/.test(p) },
  { id: "lower",     label: "Al menos 1 letra minúscula (a-z)",  test: (p) => /[a-z]/.test(p) },
  { id: "number",    label: "Al menos 1 número (0-9)",           test: (p) => /[0-9]/.test(p) },
  { id: "special",   label: "Al menos 1 carácter especial (!@#$...)", test: (p) => /[!@#$%^&*()_+\-=[\]{}|;':",.<>?/]/.test(p) },
  { id: "noSpaces",  label: "Sin espacios",                       test: (p) => p.length > 0 && !/\s/.test(p) },
  { id: "notCommon", label: "No es una contraseña común",         test: (p) => p.length > 0 && !FORBIDDEN_PASSWORDS.includes(p.toLowerCase()) },
];

const STRENGTH_IDS = ["length", "upper", "lower", "number", "special"];

export function getStrength(password) {
  if (!password) return { score: 0, label: "", color: "error" };
  const passed = REQUIREMENTS.filter((r) => STRENGTH_IDS.includes(r.id) && r.test(password)).length;
  if (passed <= 1) return { score: 20,  label: "Débil",      color: "error"   };
  if (passed <= 3) return { score: 50,  label: "Media",      color: "warning" };
  if (passed === 4) return { score: 75,  label: "Fuerte",     color: "info"    };
  return                   { score: 100, label: "Muy fuerte", color: "success" };
}

const strongPasswordSchema = z
  .string()
  .min(8, "Mínimo 8 caracteres")
  .regex(/[A-Z]/, "Debe contener al menos 1 mayúscula")
  .regex(/[a-z]/, "Debe contener al menos 1 minúscula")
  .regex(/[0-9]/, "Debe contener al menos 1 número")
  .regex(/[!@#$%^&*()_+\-=[\]{}|;':",.<>?/]/, "Debe contener al menos 1 carácter especial")
  .regex(/^\S+$/, "No debe contener espacios")
  .refine((p) => !FORBIDDEN_PASSWORDS.includes(p.toLowerCase()), "Contraseña demasiado común, elige otra");

export const loginSchema = z.object({
  email: z.string().email("Email inválido"),
  password: z.string().min(1, "La contraseña es obligatoria"),
});

export const registerSchema = z
  .object({
    name: z.string().min(1, "El nombre es obligatorio"),
    email: z.string().email("Email inválido"),
    password: strongPasswordSchema,
    confirmPassword: z.string().min(1, "Confirma tu contraseña"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Las contraseñas no coinciden",
    path: ["confirmPassword"],
  });
