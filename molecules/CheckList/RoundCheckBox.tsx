import React, { useState } from "react";
import { Icon } from "@rneui/themed";
import styled from "styled-components/native";
import { useThemeColor } from "@/hooks/useThemeColor";
import type { Colors } from "@/constants/Colors";
import { theme } from "@/constants/theme";
import { TextProps, ViewStyle } from "react-native";
const colors = theme.colors;
export interface ICheckBox {
  checked: boolean;
  onChange?: () => void;
  label: string;
  style?: ViewStyle
  textStyle?: TextProps['style']
}

const RoundCheckBox: React.FunctionComponent<ICheckBox> = ({
  checked,
  onChange,
  label,
  style,
  textStyle
}) => {
  const colors = useThemeColor<Colors>();
  const color = checked ? colors.minstrelOfTheWood : colors.error;
  return (
    <Container style={style} onPress={onChange}>
      <Content color={color}>
        <Icon
          size={10}
          type={"material"}
          color={color}
          name={checked ? "check" : "cancel"}
        />
      </Content>
      <Label style={textStyle} color={color}>{label}</Label>
    </Container>
  );
};

const Container = styled.Pressable`
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 8px;
  background-color: ${colors.white};
  padding: 0;
  margin: 0;
`;
const Content = styled.View<{ $checked?: boolean; color?: string }>`
  display: flex;
  justify-content: center;
  align-items: center;
  width: 20px;
  height: 20px;
  border-radius: 500px;
  border-width: 1px;
  border-color: ${({ color }) => color || colors.text};
`;
const Label = styled.Text<{ color?: string }>`
  font-size: 12px;
  color: ${({ color }) => color || colors.text};
`;

export default RoundCheckBox;
