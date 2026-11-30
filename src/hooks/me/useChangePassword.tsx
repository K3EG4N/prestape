import { useApiRequest } from "../useApiRequest";
import { MeService } from "@/services/MeService";
import type { IChangePasswordRequest } from "@/interfaces/IAuth";

export const useChangePassword = () => {
  const { execute, loading } = useApiRequest();

  const changePassword = async (
    request: IChangePasswordRequest,
    callback?: () => void,
  ) => {
    const response = await execute(() => MeService.changePassword(request));

    if (response?.success) {
      callback?.();
    }
  };

  return { changePassword, loading };
};
