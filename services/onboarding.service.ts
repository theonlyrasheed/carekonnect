import { $http } from "./$http";
import {
  ISignupCredentials,
  IAccountVerificationPayload,
  IEmailPayload,
  IResetForgotPasswordPayload,
} from "@/interfaces/user-account";
import Toast from "react-native-toast-message";
import { getHttpErrorMessage } from "@/utils/$http";
import toast from "@/libs/toast";
import { loader } from "@/libs/loader";

class OnboardingService {
  async getMe() {
    try {
      const res = await $http.get("/auth/me");
      if (res?.status == 200) {
        // Toast.show({
        //   type: "success",
        //   text1: res?.data?.message,
        // });

        return res?.data;
      }
    } catch (error: any) {
      const message = getHttpErrorMessage(error);
      toast.error(message);
    }
  }

  async signUp(payload: ISignupCredentials) {
    try {
      const res = await $http.post("/auth/provider/register", payload);
      if (res?.status == 201 || res?.status == 200) {
        Toast.show({
          type: "success",
          text1: res?.data?.message,
        });

        return "success";
      }
    } catch (error: any) {
      console.log("hmm error", error);
      const message = getHttpErrorMessage(error);
      toast.error(message);
      throw error;
    }
  }

  async signIn(payload: Omit<ISignupCredentials, "userType" & "fullName">) {
    try {
      loader.http();
      const res = await $http.post("/auth/provider/login", payload);
      loader.withHttp = false;
      if (res?.status == 201 || res?.status == 200) {
        // we don't need to alert the user logged in successfully,
        // they would see their account for that.
        return res?.data;
      }
    } catch (error: any) {
      const message = getHttpErrorMessage(error);
      toast.error("Invalid login credentials.");
      return message;
    }
  }

  async confirmEmailVerificationCode(payload: IAccountVerificationPayload) {
    try {
      const res = await $http.post("/auth/verify-account", payload);
      if (res?.status == 200) {
        Toast.show({
          type: "success",
          text1: res?.data?.message,
        });

        return "success";
      }
    } catch (error: any) {
      console.log(error);

      const message = getHttpErrorMessage(error);
      toast.error(message);
    }
  }

  async resendVerificationCode(payload: IEmailPayload) {
    try {
      const res = await $http.post("/auth/resend-verification", payload);
      if (res?.status == 200) {
        Toast.show({
          type: "success",
          text1: res?.data?.message,
        });

        return "success";
      }
    } catch (error: any) {
      const message = getHttpErrorMessage(error);
      toast.error(message);
    }
  }

  async triggerForgotPassword(payload: IEmailPayload) {
    try {
      const res = await $http.post("/auth/trigger-forgot-password", payload);
      if (res?.status == 200) {
        Toast.show({
          type: "success",
          text1: res?.data?.message,
        });

        return "success";
      }
    } catch (error: any) {
      console.log(error);

      const message = getHttpErrorMessage(error);
      toast.error(message);
    }
  }
  async logout() {
    try {
      await $http.get("/auth/logout");
    } catch (error: any) {
      // no alert needed for this action
    }
  }

  async resetPassword(payload: IResetForgotPasswordPayload) {
    try {
      loader.http();
      const res = await $http.post("/auth/forgot-password", payload);
      if (res?.status == 200) {
        Toast.show({
          type: "success",
          text1: res?.data?.message,
        });

        return "success";
      }
    } catch (error: any) {
      const message = getHttpErrorMessage(error);
      toast.error(message);
    }
  }
}

const onboardingService = new OnboardingService();

export default onboardingService;
