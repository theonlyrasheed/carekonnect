import useAuthStore from "@/store/zustand/auth.zustand";
import Route, { router } from "expo-router";
import React from "react";
import { loader } from "@/libs/loader";
import DoNotScreen from "@/app/do-not-track";
import useTrackingTransparency from "@/hooks/useTrackingTransparency";
import { Alert } from "react-native";

export const withAuthState = (
  MainComponent: React.ComponentType,
  authState: boolean = true,
  route: Route.Href
) => {
  return (props: any) => {
    const currentUser = useAuthStore((state) => state.currentUser);
    const isLoggedIn = !!currentUser?.email;
    const [action, setAction] = React.useState("loading");

    React.useEffect(() => {
      loader.show("with-auth-state");
      setTimeout(() => {
        if (authState === isLoggedIn) {
          if (route) {
            router.replace(route);
          }
          setAction("hoc");
        } else {
          setAction("main");
        }
        loader.hide("with-auth-state");
      }, 400);
    }, [currentUser]);

    if (["loading", "hoc"].includes(action)) {
      return null;
    }
    return <MainComponent {...props} />;
  };
};
