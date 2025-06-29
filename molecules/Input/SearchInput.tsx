import React from "react";
import { Platform, StyleSheet, View } from "react-native";
import { CustomInput } from "./CustomInput";
import { theme } from "@/constants/theme";
import Ionicons from "@expo/vector-icons/Ionicons";

interface ISelectInput {
  value?: string;
  onChange?: (item: string) => void;
  placeholder?: string;
}

const SearchInput: React.FC<ISelectInput> = ({
  placeholder,
  value,
  onChange,
}) => {
  return (
    <View style={styles.container}>
      <Ionicons
        name="search-outline"
        size={24}
        color="black"
        style={{
          position: "absolute",
          zIndex: 1,
          left: 15,
        }}
      />
      <CustomInput
        label={""}
        value={value}
        onChange={onChange}
        placeholder={placeholder || "Search"}
        inputStyle={[
          Platform.OS === "ios"
            ? {
                paddingLeft: "14%",
                marginTop: -3,
              }
            : {
                paddingLeft: 45,
                marginTop: 15,
              },
        ]}
        style={{
          borderColor: theme.colors.primary,
          borderWidth: 1,
          borderRadius: 75,
          height: 55,
        }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    justifyContent: "center",
    alignContent: "center",
    backgroundColor: theme.colors.input,
    borderRadius: 17,
    position: "relative",
  },
});

export default SearchInput;
