import { useEffect } from "react";
import { Button, Empty, Flex, Form, Input, Spin, Typography } from "antd";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { FormInput } from "@/components/form/FormInput";
import { Field } from "@/components/ui/Field";
import { useAuthContext } from "@/context/useAuthContext";
import { useMyProfile } from "@/hooks/me/useMyProfile";
import { SuspendedNotice } from "./SuspendedNotice";
import { useUpdateProfile } from "@/hooks/me/useUpdateProfile";
import { PROFILE_DEFAULT_VALUES } from "@/constants/me";
import { profileSchema, type ProfileSchema } from "@/schemas/me/profile.schema";
import type { IPersonSummary } from "@/interfaces/IPerson";
import type { IAccountSectionProps } from "@/interfaces/IAccount";

const toProfileFormValues = (person: IPersonSummary): ProfileSchema => ({
  firstName: person.firstName,
  middleName: person.middleName ?? "",
  paternalSurname: person.paternalSurname,
  maternalSurname: person.maternalSurname ?? "",
  phone: person.phone,
});

export const PersonalInfoSection = ({ onClose }: IAccountSectionProps) => {
  const { profile } = useAuthContext();
  const suspended = profile?.status === "SUSPENDED";
  const { person, loading, reload } = useMyProfile();
  const { updateProfile, loading: saving } = useUpdateProfile();
  const {
    control,
    reset,
    handleSubmit,
    formState: { isDirty },
  } = useForm<ProfileSchema>({
    resolver: zodResolver(profileSchema),
    defaultValues: PROFILE_DEFAULT_VALUES,
    mode: "onTouched",
  });

  useEffect(() => {
    if (person) reset(toProfileFormValues(person));
  }, [person, reset]);

  const submit = handleSubmit((data) => updateProfile(data, reload));

  if (!person) {
    return (
      <Flex align="center" justify="center" className="min-h-60">
        {loading ? (
          <Spin />
        ) : (
          <Empty description="No se pudo cargar tu perfil">
            <Button onClick={reload}>Reintentar</Button>
          </Empty>
        )}
      </Flex>
    );
  }

  return (
    <>
      {suspended && <SuspendedNotice />}
      <Form id="personal-info-form" onFinish={submit} disabled={suspended}>
        <Field label="DNI">
          <Input
            value={person.documentNumber}
            disabled
            style={{ height: "34px" }}
          />
        </Field>
        <Typography.Text
          type="secondary"
          className="mt-1 mb-4 block text-[12px]"
        >
          Para corregir tu DNI, comunícate con un administrador.
        </Typography.Text>
        <Flex gap={20}>
          <FormInput
            name="firstName"
            control={control}
            label="Primer nombre"
            required
            size="middle"
            style={{ height: "34px" }}
          />
          <FormInput
            name="middleName"
            control={control}
            label="Segundo nombre"
            size="middle"
            style={{ height: "34px" }}
          />
        </Flex>
        <Flex gap={20}>
          <FormInput
            name="paternalSurname"
            control={control}
            label="Apellido paterno"
            required
            size="middle"
            style={{ height: "34px" }}
          />
          <FormInput
            name="maternalSurname"
            control={control}
            label="Apellido materno"
            size="middle"
            style={{ height: "34px" }}
          />
        </Flex>
        <FormInput
          name="phone"
          control={control}
          label="Celular"
          required
          size="middle"
          inputMode="numeric"
          maxLength={9}
          style={{ height: "34px" }}
        />
        <button type="submit" hidden />
      </Form>

      <Flex gap={12} justify="end" className="mt-2">
        <Button onClick={onClose}>Cancelar</Button>
        <Button
          type="primary"
          onClick={submit}
          disabled={suspended || !isDirty}
          loading={saving}
        >
          Guardar cambios
        </Button>
      </Flex>
    </>
  );
};
