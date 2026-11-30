import { Button, Flex, Form } from "antd";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { FormInput } from "@/components/form/FormInput";
import { useAuthContext } from "@/context/useAuthContext";
import { useChangePassword } from "@/hooks/me/useChangePassword";
import { SuspendedNotice } from "./SuspendedNotice";
import { CHANGE_PASSWORD_DEFAULT_VALUES } from "@/constants/me";
import {
  changePasswordSchema,
  type ChangePasswordSchema,
} from "@/schemas/me/change.password.schema";
import type { IAccountSectionProps } from "@/interfaces/IAccount";

export const SecuritySection = ({ onClose }: IAccountSectionProps) => {
  const { profile } = useAuthContext();
  const suspended = profile?.status === "SUSPENDED";
  const { changePassword, loading } = useChangePassword();
  const {
    control,
    reset,
    handleSubmit,
    formState: { isDirty },
  } = useForm<ChangePasswordSchema>({
    resolver: zodResolver(changePasswordSchema),
    defaultValues: CHANGE_PASSWORD_DEFAULT_VALUES,
    mode: "onTouched",
  });

  const submit = handleSubmit((data) =>
    changePassword(data, () => reset(CHANGE_PASSWORD_DEFAULT_VALUES)),
  );

  return (
    <>
      {suspended && <SuspendedNotice />}
      <Form id="change-password-form" onFinish={submit} disabled={suspended}>
        <FormInput
          name="currentPassword"
          control={control}
          label="Contraseña actual"
          password
          required
          size="middle"
          autoComplete="current-password"
        />
        <FormInput
          name="newPassword"
          control={control}
          label="Nueva contraseña"
          password
          required
          size="middle"
          autoComplete="new-password"
        />
        <FormInput
          name="confirmPassword"
          control={control}
          label="Confirmar nueva contraseña"
          password
          required
          size="middle"
          autoComplete="new-password"
        />
        <button type="submit" hidden />
      </Form>

      <Flex gap={12} justify="end" className="mt-2">
        <Button onClick={onClose}>Cancelar</Button>
        <Button
          type="primary"
          onClick={submit}
          disabled={suspended || !isDirty}
          loading={loading}
        >
          Actualizar contraseña
        </Button>
      </Flex>
    </>
  );
};
