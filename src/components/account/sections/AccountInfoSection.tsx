import { Button, Flex } from "antd";
import { InfoRow } from "@/components/ui/InfoRow";
import { EmptyValue } from "@/components/ui/EmptyValue";
import { useAuthContext } from "@/context/useAuthContext";
import { getUserStatusDisplay } from "@/utils/user";
import { getIcon } from "@/utils/getIcon";
import { formatDate } from "@/utils/date";
import { capitalize } from "@/utils/string";
import type { IAccountSectionProps } from "@/interfaces/IAccount";

export const AccountInfoSection = ({ onClose }: IAccountSectionProps) => {
  const { profile } = useAuthContext();
  if (!profile) return null;

  const status = getUserStatusDisplay(profile);
  const roles = profile.roles.map((role) => capitalize(role.externalName));

  return (
    <>
      <div className="flex flex-col">
        <InfoRow label="Correo electrónico">{profile.email}</InfoRow>
        <InfoRow label={roles.length > 1 ? "Roles" : "Rol"}>
          {roles.length ? roles.join(", ") : <EmptyValue />}
        </InfoRow>
        <InfoRow label="Estado">
          <span className={`flex items-center gap-1.5 ${status.className}`}>
            {getIcon(status.icon)}
            {status.label}
          </span>
        </InfoRow>
        <InfoRow label="Miembro desde">
          {profile.createdAt ? formatDate(profile.createdAt) : <EmptyValue />}
        </InfoRow>
      </div>

      <Flex justify="end" className="mt-4">
        <Button onClick={onClose}>Cerrar</Button>
      </Flex>
    </>
  );
};
