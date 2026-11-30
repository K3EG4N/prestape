import { useCallback, useEffect, useState } from "react";
import { MeService } from "@/services/MeService";
import { useApiRequest } from "../useApiRequest";
import { useAbortController } from "../useAbortController";
import type { IPersonSummary } from "@/interfaces/IPerson";

export const useMyProfile = () => {
  const { execute, loading } = useApiRequest();
  const { renewSignal } = useAbortController();
  const [person, setPerson] = useState<IPersonSummary | null>(null);

  const fetchProfile = useCallback(async () => {
    const signal = renewSignal();
    const response = await execute(() => MeService.getProfile(signal), {
      silentSuccess: true,
    });

    if (response) setPerson(response.value);
  }, [execute, renewSignal]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchProfile();
  }, [fetchProfile]);

  return { person, loading, reload: fetchProfile };
};
