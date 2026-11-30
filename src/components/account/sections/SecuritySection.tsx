import { Button, Flex, Form } from "antd";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { FormInput } from "@/components/form/FormInput";
import { useChangePassword } from "@/hooks/me/useChangePassword";
import { CHANGE_PASSWORD_DEFAULT_VALUES } from "@/constants/me";
import {
  changePasswordSchema,
  type ChangePasswordSchema,
} from "@/schemas/me/change.password.schema";
import type { IAccountSectionProps } from "@/interfaces/IAccount";

export const SecuritySection = ({ onClose }: IAccountSectionProps) => {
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
      <Form id="change-password-form" onFinish={submit}>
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
          disabled={!isDirty}
          loading={loading}
        >
          Actualizar contraseña
        </Button>
      </Flex>
    </>
  );
};
