import { useQuery, useQueryClient } from "@tanstack/react-query";
import { IAccessToken, IUser } from "@/interfaces/user-account";
import { IDoctorDetail } from "@/interfaces/doctors";
import { fetchDoctorDetails } from "@/services/doctors.service";
import { getUser, getAuthToken, clearStore, saveUser } from "@/store/user";
import { useState, useCallback } from "react";
import useAuthStore from "@/store/zustand/auth.zustand";
import { router } from "expo-router";
import ApplicationRoutes from "@/config/routes";

export function useUser() {
  const queryClient = useQueryClient();
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [forceUpdate, setForceUpdate] = useState(false);
  const updateCurrentUser = useAuthStore((state) => state.updateCurrentUser);

  const {
    data: user,
    refetch: refetchUser,
    isLoading: isUserLoading,
  } = useQuery<IUser | null>({
    queryKey: ["user", forceUpdate],
    queryFn: async () => {
      try {
        const userData = await getUser(forceUpdate);
        if (userData && userData?.id && !userData.doctorDetails) {
          // Fetch doctor details if not already present
          try {
            const doctorDetails = await fetchDoctorDetails(userData.id);
            const userWithDoctorDetails = {
              ...userData,
              doctorDetails: doctorDetails || undefined,
            };
            await saveUser(userWithDoctorDetails);
            return userWithDoctorDetails;
          } catch (error) {
            console.warn("Could not fetch doctor details:", error);
            return userData;
          }
        }
        return userData;
      } catch (error) {
        return null;
      }
    },
    staleTime: 0,
  });

  const { data: authToken, isLoading: isTokenLoading } =
    useQuery<IAccessToken | null>({
      queryKey: ["authToken"],
      queryFn: async () => {
        try {
          return await getAuthToken();
        } catch (error) {
          return null;
        }
      },
      staleTime: 0,
    });

  const isLoggedIn = !!user && !!authToken;

  const isLoading = isUserLoading || isTokenLoading || isLoggingOut;

  const refreshUserData = async () => {
    try {
      setForceUpdate(true);
      const freshUserData = await refetchUser();
      // console.log(freshUserData?.data || {}, "freshUserData");
      if (freshUserData.data) {
        // Fetch doctor details if user has profile.id and populate doctorDetails
        let userWithDoctorDetails = freshUserData.data;
        if (freshUserData.data.profile?.id) {
          try {
            const doctorDetails = await fetchDoctorDetails(
              freshUserData.data.profile.id
            );
            userWithDoctorDetails = {
              ...freshUserData.data,
              doctorDetails: doctorDetails || undefined,
            };
          } catch (error) {
            console.warn("Could not fetch doctor details:", error);
          }
        }

        updateCurrentUser(userWithDoctorDetails);
        await saveUser(userWithDoctorDetails);
      }
      return freshUserData.data;
    } catch (error) {
      console.error("Error refreshing user data:", error);
      return null;
    }
  };
  const getDoctorDetails = async (
    doctorId: string
  ): Promise<IDoctorDetail | null> => {
    try {
      return await fetchDoctorDetails(doctorId);
    } catch (error) {
      console.error("Error fetching doctor details:", error);
      return null;
    }
  };

  const updateUserFields = async (updatedFields: Partial<IUser>) => {
    if (!user) return false;

    try {
      const updatedUser: IUser = { ...user, ...updatedFields } as IUser;

      await saveUser(updatedUser);

      updateCurrentUser(updatedUser);

      queryClient.invalidateQueries({ queryKey: ["user"] });

      return true;
    } catch (error) {
      console.error("Error updating user fields:", error);
      return false;
    }
  };
  //   [user, updateCurrentUser, queryClient],
  // );

  const logout = useCallback(async () => {
    try {
      setIsLoggingOut(true);

      await clearStore();

      queryClient.clear();

      router.replace(ApplicationRoutes.AUTH.SIGNIN);

      return true;
    } catch (error) {
      console.error("Error during logout:", error);
      return false;
    } finally {
      setIsLoggingOut(false);
    }
  }, [queryClient]);

  return {
    user,
    authToken,
    isLoggedIn,
    isLoading,
    isUserLoading,
    isTokenLoading,
    isLoggingOut,
    refreshUserData,
    getDoctorDetails,
    updateUserFields,
    logout,
  };
}
