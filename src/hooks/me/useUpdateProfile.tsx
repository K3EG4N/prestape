import { useApiRequest } from "../useApiRequest";
import { useAuthContext } from "@/context/useAuthContext";
import { MeService } from "@/services/MeService";
import type { IUpdateProfileRequest } from "@/interfaces/IPerson";

export const useUpdateProfile = () => {
  const { refreshProfile } = useAuthContext();
  const { execute, loading } = useApiRequest();

  const updateProfile = async (
    request: IUpdateProfileRequest,
    callback?: () => void,
  ) => {
    const response = await execute(() => MeService.updateProfile(request));

    if (response?.success) {
      callback?.();
      await refreshProfile({ silent: true });
    }
  };

  return { updateProfile, loading };
};
