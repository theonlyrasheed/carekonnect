import type { PropsWithChildren, ReactElement } from "react";
import {
  Platform,
  RefreshControl,
  StyleSheet,
  useColorScheme,
} from "react-native";
import Animated, {
  interpolate,
  useAnimatedRef,
  useAnimatedStyle,
  useScrollViewOffset,
} from "react-native-reanimated";

import { Container, ThemedView } from "@/components/ThemedView";
import { useThemeColor } from "@/hooks/useThemeColor";
import { Colors } from "@/constants/Colors";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { theme } from "@/constants/theme";
import { useStore } from "@nanostores/react";
import { loaderInfoAtom } from "@/store/atoms";

const HEADER_HEIGHT = 220;

type Props = PropsWithChildren<{
  headerImage: ReactElement;
  headerBackgroundColor: keyof typeof Colors.defaultColor;
  useSafe?: boolean;
  backgroundColor?: string;
  onRefresh?: () => void;
  [key: string]: any;
}>;

export default function ParallaxScrollView({
  children,
  headerImage,
  headerBackgroundColor,
  useSafe,
  backgroundColor,
  ...props
}: Props) {
  const scrollRef = useAnimatedRef<Animated.ScrollView>();
  const scrollOffset = useScrollViewOffset(scrollRef);
  const inset = useSafeAreaInsets();

  const headerAnimatedStyle = useAnimatedStyle(() => {
    return {
      transform: [
        {
          translateY: interpolate(
            scrollOffset.value,
            [-HEADER_HEIGHT, 0, HEADER_HEIGHT],
            [-HEADER_HEIGHT / 2, 0, HEADER_HEIGHT * 0.75],
          ),
        },
        {
          scale: interpolate(
            scrollOffset.value,
            [-HEADER_HEIGHT, 0, HEADER_HEIGHT],
            [2, 1, 1],
          ),
        },
      ],
    };
  });
  const refreshControl = (
    <RefreshControl
      refreshing={props.loading}
      onRefresh={props.onRefresh || (() => null)}
    />
  );
  return (
    <ThemedView style={[styles.container]}>
      <Animated.ScrollView
        ref={scrollRef}
        scrollEventThrottle={16}
        showsVerticalScrollIndicator={false}
        refreshControl={refreshControl}
      >
        <Animated.View
          style={[
            styles.header,
            { backgroundColor: Colors.OTHERS[headerBackgroundColor] },
            useSafe && { padding: 0 },

            headerAnimatedStyle,
          ]}
        >
          {headerImage}
        </Animated.View>
        <ThemedView style={[styles.content, { backgroundColor }]}>
          {children}
        </ThemedView>
      </Animated.ScrollView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    minHeight: 150,
    height: 250,
    overflow: "hidden",
  },
  content: {
    flex: 1,
    padding: 32,
    gap: 16,
    overflow: "hidden",
  },
});
