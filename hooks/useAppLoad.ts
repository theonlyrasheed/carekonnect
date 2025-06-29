// import { useLoadSyncStorage } from "@/hooks/useLoadSyncStorage";
import {

  useFonts,
  Roboto_100Thin,
  Roboto_100Thin_Italic,
  Roboto_300Light,
  Roboto_300Light_Italic,
  Roboto_400Regular,
  Roboto_400Regular_Italic,
  Roboto_500Medium,
  Roboto_500Medium_Italic,
  Roboto_700Bold,
  Roboto_700Bold_Italic,
  Roboto_900Black,
  Roboto_900Black_Italic,
  
} from "@expo-google-fonts/roboto";
import { useRouteInfo } from "expo-router/build/hooks";
import { useEffect, useState } from "react";
import * as SplashScreen from "expo-splash-screen";
import { identifyTracker, track } from "@/services/mixpanel";
import { useUser } from "@/hooks/useUser";
import { UIManager, Platform } from "react-native";
import useAuthStore from "@/store/zustand/auth.zustand";
import useToast from "./useToast";


if (Platform.OS === "android") {
  if (UIManager.setLayoutAnimationEnabledExperimental) {
    UIManager.setLayoutAnimationEnabledExperimental(true);
  }
}

SplashScreen.preventAutoHideAsync();

export const useAppLoad = (onLoaded: ()=> void) => {
  const[loaded, setLoaded]= useState(false)
  const [fontLoaded, error] = useFonts({
  Roboto_100Thin,
  Roboto_100Thin_Italic,
  Roboto_300Light,
  Roboto_300Light_Italic,
  Roboto_400Regular,
  "Roboto-Regular": Roboto_400Regular,
  Roboto_400Regular_Italic,
  Roboto_500Medium,
  Roboto_500Medium_Italic,
  Roboto_700Bold,
  Roboto_700Bold_Italic,
  Roboto_900Black,
  Roboto_900Black_Italic,
  });
  const routeInfo = useRouteInfo();
  const {user} = useUser();
  const { toastConfig } = useToast();
  const updateUser = useAuthStore((state) => state.updateCurrentUser);

  useEffect(() => {
    if (loaded) {
      if (user) {
        identifyTracker(
          user?.id,
          `${user.firstName} ${user.lastName}`,
          user.email
        );
      }
      onLoaded()
      SplashScreen.hideAsync();
    }
  }, [loaded]);

  useEffect(() => {
    if (routeInfo) {
      track("page-navigation", {
        page: routeInfo?.pathname,
        segment: routeInfo?.segments,
        params: routeInfo.params,
      });
    }
  }, [routeInfo]);

  useEffect(() => {
    if (fontLoaded){
      setLoaded(true)
    } else {
      setTimeout(()=>{
        setLoaded(true)
      }, 3000)
    }
  }, [fontLoaded]);

  return { loaded, error };
};
