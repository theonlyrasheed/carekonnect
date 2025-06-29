import React, { useState } from "react";
import { Icon } from "@rneui/themed";
import colors from "@/constants/theme";
import styled from "styled-components/native";

export interface ICheckBox {
  checked: boolean;
  setChecked?: React.Dispatch<React.SetStateAction<any>>;
  onChange?: (e: any) => void;
  label: string;
}

const RadioCheckBox: React.FunctionComponent<ICheckBox> = ({
  checked,
  onChange,
  label,
  setChecked,
}) => {
  const handlePress = () => {
    setChecked?.(!checked);
    if (onChange) {
      setChecked?.(!checked);
      onChange(label);
    }
  };
  return (
    <Container onPress={handlePress}>
      <Content $checked={checked}>
        <Icon
          size={16}
          type={"octicon"}
          color={checked ? colors.deepMagenta : colors.kinglyCloud}
          name={"dot-fill"}
        />
      </Content>
      <Label>{label}</Label>
    </Container>
  );
};

const Container = styled.Pressable`
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 8px;
`;
const Content = styled.View<{ $checked: boolean }>`
  display: flex;
  justify-content: center;
  align-items: center;
  width: 20px;
  height: 20px;
  border-radius: 50px;
  border-width: 2px;
  border-color: ${({ $checked }) =>
    $checked ? colors.deepMagenta : colors.paperWhite};
  backgroundcolor: ${colors.white};
`;
const Label = styled.Text`
  font-size: 12px;
  color: ${colors.text};
`;

export default RadioCheckBox;
