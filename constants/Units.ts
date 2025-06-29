import { calculatePercent } from "@/utils/math";
import { Dimensions, Platform } from "react-native";

import { scale, verticalScale } from "react-native-size-matters";
import { ViewProps } from "react-native-svg/lib/typescript/fabric/utils";

const { width, height } = Dimensions.get("screen");
// base width and height should not be more than 95-97% at all time
export const baseWidth = calculatePercent(scale(width), 90);
export const baseHeight = calculatePercent(verticalScale(height), 95);

export const isAndroid = Platform.OS === 'android'
export const isLargeScreen = width >= 600
export const largeScreenMaxWidth = isLargeScreen ? scale(width - 60) : scale(width-10)
export const andriodPaddingHorizontal = isAndroid && isLargeScreen ? 40 : isAndroid ? 15 : 23
export const iOSPaddingHorizontal = !isAndroid && isLargeScreen ? 40 : !isLargeScreen ? 20 : 23

export const BaseUnits: ViewProps['style'] & Record<string, any> = {
    paddingHorizontal: Platform.OS === 'android' ? andriodPaddingHorizontal : iOSPaddingHorizontal,
    maxWidth: largeScreenMaxWidth,
    isLargeScreen
}