import { useApiRequest } from "../useApiRequest";
import { CategoryService } from "@/services/CategoryService";
import type { ICreateCategoryRequest } from "@/interfaces/ICatalog";

export const useCreateCategory = () => {
  const { execute, loading } = useApiRequest();

  const createCategory = async (
    request: ICreateCategoryRequest,
    callback?: () => void,
  ) => {
    const response = await execute(() => CategoryService.create(request));

    if (response?.success) {
      callback?.();
    }
  };

  return { createCategory, loading };
};
