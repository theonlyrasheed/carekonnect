import { Colors } from "@/constants/Colors";
import { Icon } from "@rneui/themed";
import React, { useState } from "react";
import { StyleSheet, View } from "react-native";
import { Dropdown } from "react-native-element-dropdown";
import { theme } from "@/constants/theme";

interface ISelectInput {
  options: any[];
  value?: string;
  onChange?: (item: string) => void;
  placeholder: string;
  labelField?: string;
  valueField?: string;
}

export const CustomSelectInput: React.FC<ISelectInput> = ({
  placeholder,
  value,
  options,
  onChange,
  labelField = "label",
  valueField = "value",
}) => {
  const [isFocus, setIsFocus] = useState(false);

  return (
    <View style={styles.container}>
      {/* <Text>label</Text> */}
      <Dropdown
        style={[
          styles.dropdown,
          isFocus && { borderColor: "none", borderBottomWidth: 0 },
        ]}
        placeholderStyle={styles.placeholderStyle}
        selectedTextStyle={styles.selectedTextStyle}
        iconColor={theme.colors.primary}
        containerStyle={styles.containerStyle}
        itemContainerStyle={styles.itemContainerStyle}
        itemTextStyle={styles.itemTextStyle}
        data={options}
        maxHeight={600}
        labelField={labelField}
        valueField={valueField}
        placeholder={placeholder}
        value={value}
        onFocus={() => setIsFocus(true)}
        onBlur={() => setIsFocus(false)}
        onChange={(item) => {
          onChange?.(item.value);
          setIsFocus(false);
        }}
        renderRightIcon={() => (
          <Icon
            type="ionicon"
            color={theme.colors.primary}
            name={isFocus ? "chevron-up" : "chevron-down"}
            size={15}
          />
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "column",
    justifyContent: "center",
    alignContent: "center",
  },
  dropdown: {
    width: "100%",
    borderBottomWidth: 1,
    borderColor: theme.colors.primary,
    paddingVertical: 14,
  },
  placeholderStyle: {
    fontSize: 16,
    fontFamily: "NunitoSans_600SemiBold",
    lineHeight: 22,
    color: theme.colors.primary,
    paddingBottom: 15,
  },
  selectedTextStyle: {
    fontSize: 16,
    color: theme.colors.primary,
  },
  containerStyle: {
    backgroundColor: theme.colors.white,
  },
  itemContainerStyle: {
    borderBottomWidth: 1,
    borderColor: theme.colors.secondary,
  },
  itemTextStyle: {
    fontSize: 16,
    fontWeight: "400",
    color: theme.colors.primary,
  },
});

export default CustomSelectInput;
