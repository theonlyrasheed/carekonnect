import { StyleSheet, View } from "react-native";
import LottieView from "lottie-react-native";
import React, { useEffect } from "react";
import { Colors } from "@/constants/Colors";
import { theme } from "@/constants/theme";
import {
  useLoaderAtom,
  useLoaderInfoAtom,
} from "@/store/zustand/notification.zustand";

export function LoaderComponent() {
  const animation = React.useRef<LottieView>(null);
  const loader = useLoaderAtom();
  const loaderInfo = useLoaderInfoAtom() as any;
  useEffect(() => {
    // animation.current?.play();

    // Or set a specific startFrame and endFrame with:
    animation.current?.play(80, 120);
  }, []);
  if (!loader && !loaderInfo?.ids?.length) return null;
  const customStyles = loaderInfo?.style;

  return (
    <View style={[styles.animationContainer, customStyles]}>
      <LottieView
        autoPlay
        speed={1.7}
        loop
        ref={animation}
        style={{
          width: 200,
          height: 200,
          transform: [{ rotate: "280deg" }],
        }}
        source={require("@/assets/animation/CareKonnect.json")}
      />
    </View>
  );
}
export const useLoader = () => {
  const $loader = useLoaderAtom();
  const $info = useLoaderInfoAtom();
  return { $info, ...$info, $loader } as {
    loading?: boolean;
  };
};
export type LoaderShowOptions = {
  backgroundColor: keyof typeof Colors.BROWN;
};
const generateStylesFromOption = (options?: LoaderShowOptions) => {
  const style = {
    backgroundColor: (theme.colors as any)?.[options?.backgroundColor as any],
  };
  return Object.values(style).some((v) => v) ? style : undefined;
};
export const loader = {
  withHttp: false,
  http() {
    this.withHttp = true;
  },
  noHttp() {
    this.withHttp = false;
  },
  show: (id?: string, options?: LoaderShowOptions) => {
    const ids = (useLoaderInfoAtom.getState()?.ids || []) as any;
    ids.push(id);
    const custOptions = useLoaderInfoAtom.getState()?.options;
    useLoaderInfoAtom.setState({
      ids,
      show: true,
      loading: true,
      options: options || custOptions,
      style: generateStylesFromOption(options || custOptions) as any,
    });
    useLoaderAtom.setState(true);
  },
  hide: (id?: string) => {
    const ids = (useLoaderInfoAtom.getState()?.ids || []).filter(
      (idd) => idd !== id,
    );
    useLoaderInfoAtom.setState({ ids, hide: !!ids.length });
    useLoaderAtom.setState(false);
  },
  all: () => {
    useLoaderInfoAtom.setState({ ids: [], hide: true });
    useLoaderAtom.setState(false);
  },
  get loading() {
    return useLoaderInfoAtom?.getState()?.loading;
  },
  isLoading() {
    return useLoaderInfoAtom?.getState()?.loading;
  },
};
const styles = StyleSheet.create({
  animationContainer: {
    // backgroundColor: "rgba(0, 0, 0, 0.7)",
    backgroundColor: "rgba(216, 231, 203, 0.4)",
    alignItems: "center",
    justifyContent: "center",
    flex: 1,
    position: "absolute",
    zIndex: 10,
    top: 0,
    left: 0,
    right: 0,

    bottom: 0,
  },
});
