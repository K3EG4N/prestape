import { Flex, Modal, Tabs, Tag, Typography } from "antd";
import { useAuthContext } from "@/context/useAuthContext";
import { ACCOUNT_SECTIONS } from "@/constants/me";
import { getInitials } from "@/utils/string";
import { AccountInfoSection } from "./sections/AccountInfoSection";
import { PersonalInfoSection } from "./sections/PersonalInfoSection";
import { SecuritySection } from "./sections/SecuritySection";
import type { IAccountModalProps } from "@/interfaces/IAccount";

export const AccountModal = ({ open, onClose }: IAccountModalProps) => {
  const { profile } = useAuthContext();
  const displayName = profile?.person?.displayName ?? profile?.email ?? "";

  return (
    <Modal
      open={open}
      onCancel={onClose}
      centered
      width={560}
      footer={null}
      destroyOnHidden
    >
      <Typography.Title level={4}>Mi cuenta</Typography.Title>
      <Typography.Paragraph type="secondary">
        Revisa tus datos de acceso, tu información personal y la seguridad de
        tu cuenta.
      </Typography.Paragraph>

      <Flex
        align="center"
        gap={12}
        className="mb-2 rounded-xl border border-stone-200 p-3"
      >
        <span className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-blue-500 text-lg font-semibold text-white">
          {getInitials(displayName)}
        </span>
        <div className="flex min-w-0 flex-1 flex-col leading-tight">
          <span className="truncate font-medium text-stone-800">
            {displayName}
          </span>
          <span className="truncate text-[13px] text-stone-500">
            {profile?.email}
          </span>
        </div>
        {profile?.person && (
          <Tag className="m-0! font-mono" color="blue">
            {profile.person.code}
          </Tag>
        )}
      </Flex>

      <Tabs
        size="small"
        defaultActiveKey={ACCOUNT_SECTIONS.account}
        items={[
          {
            key: ACCOUNT_SECTIONS.account,
            label: "Cuenta",
            children: <AccountInfoSection onClose={onClose} />,
          },
          {
            key: ACCOUNT_SECTIONS.profile,
            label: "Datos personales",
            children: <PersonalInfoSection onClose={onClose} />,
          },
          {
            key: ACCOUNT_SECTIONS.security,
            label: "Seguridad",
            children: <SecuritySection onClose={onClose} />,
          },
        ]}
      />
    </Modal>
  );
};
