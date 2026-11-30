import { z } from "zod";
import { MIN_PASSWORD_LENGTH } from "@/constants/me";
import { passwordsMatch } from "./user/base.user.schema";

export const registerschema = z.object({
  type: z.enum(["student", "teacher"], {
    error: "El tipo de usuario es obligatorio",
  }),
  email: z
    .string()
    .min(1, { error: "El correo electrónico es obligatorio" })
    .email({ error: "El correo electrónico no es válido" }),
  password: z
    .string()
    .min(1, { error: "La contraseña es obligatoria" })
    .min(MIN_PASSWORD_LENGTH, {
      error: `La contraseña debe tener al menos ${MIN_PASSWORD_LENGTH} caracteres`,
    })
    .max(72, { error: "La contraseña no puede superar los 72 caracteres" }),
  confirmPassword: z
    .string()
    .min(1, { error: "La confirmación de contraseña es obligatoria" }),
}).superRefine(passwordsMatch);

export type RegisterSchema = z.infer<typeof registerschema>;
