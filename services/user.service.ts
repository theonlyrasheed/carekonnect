import { IUser } from "@/interfaces/user-account";
import ApiService from "./api.service";

export async function fetchUserById(userId: string): Promise<IUser | null> {
  return ApiService.get<IUser>(`/auth/user/${userId}`);
}

export async function updateUserProfile(payload: any): Promise<IUser | null> {
  try {
    return ApiService.patch("/auth/profile", payload);
  } catch (error) {
    throw error;
  }
}

interface IChangePasswordPayload {
  oldPassword: string;
  newPassword: string;
}

export async function changePasswordApi(
  payload: IChangePasswordPayload,
): Promise<string | null> {
  try {
    const response = await ApiService.post<string>(
      `/auth/reset-password`,
      payload,
    );
    return response;
  } catch (error) {
    throw error;
  }
}

export async function setup2FA(): Promise<string | null> {
  try {
    const response = await ApiService.get<string>(
      `/user/multifactor`,
      {},
      true,
    );
    return response;
  } catch (error) {
    throw error;
  }
}

export async function verify2FA(
  code: string,
  isSetup?: boolean,
): Promise<string | null> {
  try {
    const response = await ApiService.post<string>(`/user/multifactor/verify`, {
      isSetup,
      code,
    });
    return response;
  } catch (error) {
    throw error;
  }
}
