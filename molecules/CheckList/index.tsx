import React, { useState } from "react";
import { Icon } from "@rneui/themed";
import colors from "@/constants/theme";
import styled from "styled-components/native";
import { ThemedText } from "@/components/atoms/ThemedText";
import { View } from "react-native";
import { InputError } from "@/molecules/Input/CustomInput";

export interface ICheckBox {
  checked: any;
  onChange?: (value?: any) => void;
  label: string;
  errorMessage?: any;
  isLarge?: boolean;
}

const CheckBox: React.FunctionComponent<ICheckBox> = ({
  checked,
  isLarge,
  onChange,
  label,
  errorMessage,
}) => {
  const [isChecked, setIsChecked] = React.useState(!!checked);
  return (
    <>
      <Container
        onPress={() => {
          setIsChecked(!isChecked);
          onChange?.(!isChecked ? "yes" : undefined);
        }}
      >
        <Content $checked={isChecked} $isLarge={isLarge}>
          <Icon
            size={!isLarge ? 20 : 40}
            type={"material"}
            color={isChecked ? colors.background : colors.primary}
            name={isChecked ? "check" : "add"}
          />
        </Content>
        <ThemedText>{label}</ThemedText>
      </Container>
      {errorMessage && (
        <View style={{ flex: 1, marginTop: 5 }}>
          <InputError>{errorMessage}</InputError>
        </View>
      )}
    </>
  );
};

const Container = styled.Pressable`
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 8px;
  background-color: ${colors.mainBackground};
  padding: 10px 40px 15px 10px;
  border-radius: 17px;
`;
const Content = styled.View<{ $checked: boolean; $isLarge?: boolean }>`
  display: flex;
  justify-content: center;
  align-items: center;
  width: ${({ $isLarge }) => (!$isLarge ? "30px" : "40px")};
  padding: 6px;
  border-radius: 6px;
  background-color: ${({ $checked }) =>
    $checked ? colors.primary : colors.background};
`;

export default CheckBox;
