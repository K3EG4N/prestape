import { z } from "zod";
import { MIN_PASSWORD_LENGTH } from "@/constants/me";

export const changePasswordSchema = z
  .object({
    currentPassword: z
      .string()
      .min(1, { error: "La contraseña actual es obligatoria" }),
    newPassword: z
      .string()
      .min(1, { error: "La nueva contraseña es obligatoria" })
      .min(MIN_PASSWORD_LENGTH, {
        error: `La contraseña debe tener al menos ${MIN_PASSWORD_LENGTH} caracteres`,
      })
      .max(72, { error: "La contraseña no puede superar los 72 caracteres" }),
    confirmPassword: z
      .string()
      .min(1, { error: "La confirmación de contraseña es obligatoria" }),
  })
  .superRefine((data, ctx) => {
    if (data.newPassword !== data.confirmPassword) {
      ctx.addIssue({
        code: "custom",
        message: "Las contraseñas no coinciden",
        path: ["confirmPassword"],
      });
    }
    if (data.currentPassword && data.newPassword === data.currentPassword) {
      ctx.addIssue({
        code: "custom",
        message: "La nueva contraseña debe ser distinta a la actual",
        path: ["newPassword"],
      });
    }
  });

export type ChangePasswordSchema = z.infer<typeof changePasswordSchema>;
