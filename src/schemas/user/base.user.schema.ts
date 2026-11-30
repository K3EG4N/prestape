import { z } from "zod";
import { MIN_PASSWORD_LENGTH } from "@/constants/me";

export const baseUserFields = {
  email: z
    .string()
    .min(1, { error: "El correo electrónico es obligatorio" })
    .max(100, {
      error: "El correo electrónico no puede superar los 100 caracteres",
    })
    .pipe(z.email({ error: "El correo electrónico no es válido" })),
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
  role: z.number({ error: "Seleccione un rol" }),
};

export const passwordsMatch = (
  data: { password: string; confirmPassword: string },
  ctx: z.RefinementCtx,
) => {
  if (data.password === data.confirmPassword) return;

  ctx.addIssue({
    code: "custom",
    message: "Las contraseñas no coinciden",
    path: ["password"],
  });
  ctx.addIssue({
    code: "custom",
    message: "Las contraseñas no coinciden",
    path: ["confirmPassword"],
  });
};
