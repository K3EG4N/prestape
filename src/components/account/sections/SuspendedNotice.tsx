import { Alert } from "antd";

export const SuspendedNotice = () => (
  <Alert
    type="warning"
    showIcon
    className="mb-4!"
    title="Tu cuenta está suspendida. Solo puedes consultar tu información."
  />
);
