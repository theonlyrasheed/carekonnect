import styled from "styled-components/native";
import Button, { IButtonProps } from "./Button";
import React from "react";
import { useThemeColor } from "@/hooks/useThemeColor";
import { Colors } from "@/constants/Colors";
import { Icon } from '@rneui/themed';

interface IButtonExtendProps extends IButtonProps {
  icon?: string;
  iconType?: string;
  iconColor?: string;
  iconSize?: number;
  title?: string | React.ReactNode;
  color?: string;
  outline?: string;
  invert?: boolean;
  disabled?: boolean;
  image?: any;
  imageStyle?: any;
  [key: string]: any;
}
export const ButtonWithIcon: React.FC<IButtonExtendProps> = ({
  color,
  ...props
}) => {
  const colors = Colors

  return (
    <UploadButton {...props} $disabled={props.disabled}>
      <UploadButtonTextWrapper style={[props.innerStyle]}>
        {props.icon ? (
          <Icon
            size={props.iconSize}
            name={props.icon}
            color={props.disabled ? colors.OTHERS.BLACK_HALLOW_FADE : props.iconColor}
            type={props.iconType ?? "simple-line-icon"}
          />
        ) : (
          <Image
            resizeMethod={"scale"}
            resizeMode={"contain"}
            source={props.image}
            style={props.imageStyle}
          />
        )}
        <UploadButtonText
          $disabled={props.disabled}
          style={{ color: props.disabled ? colors.OTHERS.BLACK_HALLOW_FADE : color }}
        >
          {props.title ?? props.children}
        </UploadButtonText>
      </UploadButtonTextWrapper>
    </UploadButton>
  );
};
const UploadButtonText = styled.Text<{ $disabled?: boolean }>`
  font-size: 16px;
  font-weight: 400;
  color: ${({ $disabled }) =>
    $disabled ? Colors.OTHERS.BLACK_HALLOW_FADE : Colors.light.text};
`;

const UploadButtonTextWrapper = styled.View`
  flex-direction: row;
  align-items: center;
`;

const UploadButton = styled(Button)<{ outline?: string; $disabled?: boolean }>`
  background-color: ${({ $disabled }) =>
    $disabled ? Colors.OTHERS.BLACK_HALLOW_FADE : Colors.light.background};
  ${({ outline, $disabled }) =>
    $disabled || !outline ? "" : `border: 1px solid ${outline ?? ""}`};
  height: 55px;
`;

const Image = styled.Image<{ source: any }>``;
