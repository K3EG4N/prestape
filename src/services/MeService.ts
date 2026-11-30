import type { IApiResponse } from "@/interfaces/IApiResponse";
import type { IUserProfile } from "@/interfaces/IUserProfile";
import type { IChangePasswordRequest } from "@/interfaces/IAuth";
import type {
  ICreatePersonRequest,
  IPersonSummary,
  IUpdateProfileRequest,
} from "@/interfaces/IPerson";
import { httpClient } from "./api/http-config";

const getMe = async () => {
  const response = await httpClient.get<IApiResponse<IUserProfile>>("/me");
  return response.data;
};

const completeProfile = async (request: ICreatePersonRequest) => {
  const response = await httpClient.post<IApiResponse>("/me/profile", request);
  return response.data;
};

const getProfile = async (signal?: AbortSignal) => {
  const response = await httpClient.get<IApiResponse<IPersonSummary>>(
    "/me/profile",
    { signal },
  );
  return response.data;
};

const updateProfile = async (request: IUpdateProfileRequest) => {
  const response = await httpClient.put<IApiResponse>("/me/profile", request);
  return response.data;
};

const changePassword = async (request: IChangePasswordRequest) => {
  const response = await httpClient.put<IApiResponse>("/me/password", request);
  return response.data;
};

export const MeService = {
  getMe,
  completeProfile,
  getProfile,
  updateProfile,
  changePassword,
};
