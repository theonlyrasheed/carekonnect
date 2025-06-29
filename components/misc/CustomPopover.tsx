import React, { ReactNode } from "react";
import {
  View,
  StyleSheet,
  ViewStyle,
  StyleProp,
  DimensionValue,
} from "react-native";
import { Colors } from "@/constants/Colors";

type PopoverPosition = {
  top?: number;
  right?: number;
  bottom?: number;
  left?: number;
  zIndex?: number;
};

type ArrowDirectionType = "top" | "right" | "bottom" | "left" | "none";

interface CustomPopoverProps {
  visible: boolean;
  children: ReactNode;
  position?: PopoverPosition;
  containerStyle?: StyleProp<ViewStyle>;
  width?: number | 'auto' | string;
  backgroundColor?: string;
  arrowDirection?: ArrowDirectionType;
  arrowPosition?: number;
}

const CustomPopover: React.FC<CustomPopoverProps> = ({
  visible,
  children,
  position = { right: 0, top: 24 },
  containerStyle,
  width = 'auto',
  backgroundColor = Colors.OTHERS.FALLING_SNOW,
  arrowDirection = 'none',
  arrowPosition = 50,
}) => {
  if (!visible) return null;

  const arrowSize = 8;
  
  const getArrowStyle = (): ViewStyle | null => {
    if (arrowDirection === 'none') return null;
    
    const baseArrowStyle: ViewStyle = {
      position: 'absolute',
      width: 0,
      height: 0,
      backgroundColor: 'transparent',
      borderStyle: 'solid',
      borderLeftWidth: arrowSize,
      borderRightWidth: arrowSize,
      borderTopWidth: arrowSize,
      borderBottomWidth: arrowSize,
      borderLeftColor: 'transparent',
      borderRightColor: 'transparent',
      borderTopColor: 'transparent',
      borderBottomColor: 'transparent',
    };
    
    const calculateLeftPosition = () => {
      const validArrowPosition = Math.max(0, Math.min(100, arrowPosition));
      return { left: `${validArrowPosition}%` as DimensionValue };
    };
    
    const calculateTopPosition = () => {
      const validArrowPosition = Math.max(0, Math.min(100, arrowPosition));
      return { top: `${validArrowPosition}%` as DimensionValue };
    };
    
    switch (arrowDirection) {
      case 'top':
        return {
          ...baseArrowStyle,
          top: -arrowSize,
          ...calculateLeftPosition(),
          marginLeft: -arrowSize,
          borderBottomColor: backgroundColor,
          borderTopWidth: 0,
        };
      case 'bottom':
        return {
          ...baseArrowStyle,
          bottom: -arrowSize,
          ...calculateLeftPosition(),
          marginLeft: -arrowSize,
          borderTopColor: backgroundColor,
          borderBottomWidth: 0,
        };
      case 'left':
        return {
          ...baseArrowStyle,
          left: -arrowSize,
          ...calculateTopPosition(),
          marginTop: -arrowSize,
          borderRightColor: backgroundColor,
          borderLeftWidth: 0,
        };
      case 'right':
        return {
          ...baseArrowStyle,
          right: -arrowSize,
          ...calculateTopPosition(),
          marginTop: -arrowSize,
          borderLeftColor: backgroundColor,
          borderRightWidth: 0,
        };
      default:
        return null;
    }
  };

  const arrowStyle = getArrowStyle();
  
  const getWidthStyle = () => {
    if (typeof width === 'number') {
      return { width: width as DimensionValue };
    } else if (width === 'auto') {
      return { width: 'auto' as DimensionValue };
    } else if (typeof width === 'string') {
      return { width: width as DimensionValue };
    } else {
      return {};
    }
  };
  
  return (
    <View
      style={[
        styles.container,
        { backgroundColor },
        position && { 
          top: position.top, 
          right: position.right,
          bottom: position.bottom,
          left: position.left,
          zIndex: position.zIndex || 100,
        },
        getWidthStyle(),
        containerStyle,
      ]}
      pointerEvents="box-none"
    >
      {arrowDirection !== 'none' && <View style={arrowStyle} />}
      <View style={{ width: '100%' }}>
        {children}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: "absolute",
    borderRadius: 8,
    borderWidth: 1,
    borderColor: Colors.OTHERS.SILENT_STORM,
    padding: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 10,
  },
});

export default CustomPopover;
