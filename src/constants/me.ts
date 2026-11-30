import type { ChangePasswordSchema } from "@/schemas/me/change.password.schema";
import type { ProfileSchema } from "@/schemas/me/profile.schema";

export const MIN_PASSWORD_LENGTH = 8;

export const ACCOUNT_SECTIONS = {
  account: "account",
  profile: "profile",
  security: "security",
} as const;

export const CHANGE_PASSWORD_DEFAULT_VALUES: ChangePasswordSchema = {
  currentPassword: "",
  newPassword: "",
  confirmPassword: "",
};

export const PROFILE_DEFAULT_VALUES: ProfileSchema = {
  firstName: "",
  middleName: "",
  paternalSurname: "",
  maternalSurname: "",
  phone: "",
};
