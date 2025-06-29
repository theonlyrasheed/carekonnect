import {
  Animated,
  Dimensions,
  FlatListProps,
  RefreshControl,
  ScrollViewProps,
  View,
  type ViewProps,
} from "react-native";

import { useThemeColor } from "@/hooks/useThemeColor";
import styled from "styled-components/native";
import { theme } from "@/constants/theme";
import { useScrollView } from "@/hooks/useScrollView";
import React from "react";
import { useLoaderInfoAtom } from "@/store/zustand/notification.zustand";
import { scale } from "react-native-size-matters";
import { Colors } from "@/constants/Colors";
import { ScrollView } from "react-native-gesture-handler";
import CustomSafeArea from "./CustomSafeArea";
import { BaseUnits, baseWidth } from "@/constants/Units";

export type ThemedViewProps = ViewProps & {
  lightColor?: string;
  darkColor?: string;
  row?: boolean;
  center?: boolean;
};

interface PaddingProps {
  padding?: string | number;
}

const ThemedView2 = React.forwardRef(
  (
    {
      style,
      lightColor,
      darkColor,
      row = false,
      center,
      ...otherProps
    }: ThemedViewProps,
    ref
  ) => {
    const backgroundColor = useThemeColor(
      { light: lightColor, dark: darkColor },
      "background"
    );

    return (
      <View
        // ref={ref}
        style={[
          row && {
            flexDirection: "row",
            justifyContent: "flex-start",
            alignItems: "center",
          },
          center && {
            justifyContent: "center",
            alignItems: "center",
          },
          style,
        ]}
        {...otherProps}
      />
    );
  }
);

interface ContainerProps {
  loading?: boolean;
  onRefresh?: () => void;
  padding?: string | number;
  isFlatList?: boolean;
  center?: boolean;
  [key: string]: any;
}
type OneOfList = FlatListProps<any> | ScrollViewProps;
export const Container: React.FC<ContainerProps & OneOfList> = React.forwardRef(
  ({ children, center, isFlatList, ...props }, reff) => {
    const { ref, onScrollToTop } = useScrollView(reff);
    const loaderInfo = useLoaderInfoAtom();

    React.useEffect(() => {
      onScrollToTop();
      return () => {
        onScrollToTop();
      };
    }, []);
    const refreshControl = (
      <RefreshControl
        refreshing={props.loading || !!loaderInfo?.ids?.length}
        onRefresh={props.onRefresh || (() => null)}
      />
    );

    const style = [
      center && {
        justifyContent: "center",
        alignItems: "center",
      },
      props?.style,
    ];
    if (isFlatList && props.data && props.renderItem) {
      return (
        <ContainerFlatlist
          {...(props as any)}
          style={[style]}
          refreshControl={refreshControl}
          ref={ref}
        />
      );
    }
    return (
      <ContainerWrap
        {...props}
        style={style}
        refreshControl={refreshControl}
        ref={ref}
      >
        {children}
      </ContainerWrap>
    );
  }
);
export const ContainerScrollView: React.FC<
  ScrollViewProps & { withSafeArea?: boolean }
> = ({ withSafeArea, ...props }) => {
  // <ScrollView showsVerticalScrollIndicator />
  const content = (
    <ContainerWrap
      showsHorizontalScrollIndicator={false}
      showsVerticalScrollIndicator={false}
      {...props}
      contentContainerStyle={[
        {
          alignContent: "center",
          marginHorizontal: "auto",
          width: "100%",
          maxWidth: 450, // using this for Responsive
        },
        props.contentContainerStyle,
        {
          paddingBottom: 200, // adding large paddings so as to allow enough scroll for users with small screen
        },
      ]}
    />
  );
  if (withSafeArea) {
    return <CustomSafeArea>{content}</CustomSafeArea>;
  }
  return content;
};
const { width } = Dimensions.get("screen");
const maxWidth = scale(width > 500 ? 460 : width);
export const ThemedView = styled(ThemedView2)`
  max-width: ${BaseUnits.maxWidth}px;
`;

export const ContainerWrap = styled(Animated.ScrollView)<{
  ref?: any;
  padding?: string | number;
}>`
  flex: 1;
  padding: ${({ padding }: PaddingProps) =>
    padding ?? BaseUnits.paddingHorizontal + "px"};
  gap: 16px;
  background-color: ${theme.colors.mainBackground};
`;
export const ContainerFlatlist = styled(Animated.FlatList)<{
  ref?: any;
  padding?: string | number;
}>`
  padding: ${({ padding }: PaddingProps) => padding ?? "0px"};
  background-color: ${Colors.light.background};
  max-width: ${maxWidth}px;
`;
export const ContainerView = styled(Animated.View)<{
  ref?: any;
  padding?: string | number;
}>`
  flex: 1;
  padding: ${({ padding }: PaddingProps) => padding ?? "32px"};
  gap: 16px;
  background-color: ${theme.colors.mainBackground};
  max-width: ${maxWidth}px;
`;

export const ErrorText = styled.Text`
  font-size: 12px;
  font-style: normal;
  font-weight: 400;
  color: ${theme.colors.error};
  padding-top: 10px;
`;
