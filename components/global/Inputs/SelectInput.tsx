import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  FlatList,
  TouchableOpacity,
  StyleProp,
  ScrollView,
  ViewStyle,
} from "react-native";
import { Colors } from "@/constants/Colors";
import FontAwesome from "@expo/vector-icons/FontAwesome";
import TextStyles from "@/constants/TextStyles";
import Ionicons from "@expo/vector-icons/Ionicons";
import { Feather } from "@expo/vector-icons";

export interface SelectInputProps {
  label: string;
  options: { label: string; value: string | number }[];
  placeholder?: string;
  value?: string | number;
  onSelect: (value: string | number) => void;
  error?: string | null;
  containerViewStyle?: StyleProp<ViewStyle>;
  beforeIcon?: JSX.Element | string;
  disabled?: boolean; 
  onIconPress?: () => void;
  iconSvg?: React.ReactNode;
}

const SelectInput: React.FC<SelectInputProps> = ({
  label,
  options,
  placeholder = "Select an option",
  value,
  onSelect,
  error,
  containerViewStyle,
  beforeIcon,
  disabled = false, 
  onIconPress,
  ...rest
}) => {
  const [isDropdownVisible, setDropdownVisible] = useState(false);

  const toggleDropdown = () => {
    if (!disabled) setDropdownVisible((prev) => !prev);
  };

  const handleSelect = (selectedValue: string | number) => {
    if (!disabled) {
      onSelect(selectedValue);
      setDropdownVisible(false);
    }
  };

  const selectedOptionLabel =
    options?.find((option) => option.value === value)?.label || placeholder;

  const borderStyle = error
    ? styles.errorBorder
    : isDropdownVisible || value
    ? styles.activeBorder
    : styles.defaultBorder;

    const inputIcon = () => {
      if (!beforeIcon && rest.iconSvg) {
        return rest.iconSvg;
      }
      const iconProps = {
        size: 24,
        color: Colors.light.text,
        onPress: onIconPress,
      };

      if (beforeIcon) {
        switch (beforeIcon) {
          case "user":
            return <FontAwesome name="user-circle-o" {...iconProps} />;
          case "email":
            return <Ionicons name="mail" {...iconProps} />;
          case "password":
            return <Feather name="lock" {...iconProps} />;

          case "phone":
            return <FontAwesome name="phone" {...iconProps} />;

          case "address":
            return <FontAwesome name="map-marker" {...iconProps} />;
          case "logistics":
            return <Ionicons name="car-outline" {...iconProps} />;
          default:
            if (typeof beforeIcon === 'string') {
             return <Ionicons name={beforeIcon as any} {...iconProps} />;
            }
            return beforeIcon;
        }
      }
    };
  return (
    <View style={[styles.container, containerViewStyle]}>
      <View
        style={[
          styles.iconAndSelectContainer,
          borderStyle,
          disabled && styles.disabledContainer, // Add disabled style
        ]}
      >
        {beforeIcon && (
          <View style={styles.beforeIconContainer}>{inputIcon()}</View>
        )}
        <View style={styles.labelAndSelectContainer}>
          <Text style={styles.label}>{label}</Text>
          <Pressable
            style={styles.selectContainer}
            onPress={toggleDropdown}
            disabled={disabled} 
          >
            <Text
              style={[
                styles.selectedOptionText,
                value ? styles.valueSelected : styles.placeholderText,
                disabled && styles.disabledText, 
              ]}
            >
              {selectedOptionLabel}
            </Text>
            <View style={styles.iconContainer}>
              <FontAwesome
                name={isDropdownVisible ? "chevron-up" : "chevron-down"}
                color={disabled ? Colors.OTHERS.ISHTAR : Colors.light.text}
              />
            </View>
          </Pressable>
        </View>
      </View>

      {error && <Text style={styles.errorText}>{error}</Text>}

      {isDropdownVisible && !disabled && (
        <>
            <View style={styles.dropdownContainer}>
              <ScrollView style={styles.scrollView}>
                {options?.map((item, index) => (
                  <TouchableOpacity
                    key={index}
                    style={styles.option}
                    onPress={() => handleSelect(item.value)}
                    disabled={disabled} 
                  >
                    <Text style={styles.optionText}>{item.label}</Text>
                  </TouchableOpacity>
                ))}
              </ScrollView>
            </View>
          </>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: "100%",
    marginBottom: 16,
  },
  iconAndSelectContainer: {
    backgroundColor: "#EFF2E7",
    borderRadius: 4,
    flexDirection: "row",
    justifyContent: "flex-start",
    alignItems: "center",
    borderBottomWidth: 1,
    padding: 15,
  },
  disabledContainer: {
    opacity: 0.5,
  },
  labelAndSelectContainer: {
    alignItems: "flex-start",
    justifyContent: "flex-start",
    flex: 1,
  },
  label: {
    ...TextStyles.BODY.SM,
    fontSize: 10,
    color: Colors.GREEN.ELEVEN,
  },
  selectContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  beforeIconContainer: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    height: 40,
    // width: 46,
    paddingRight: 8
  },
  iconContainer: {
    marginRight: 8,
  },
  defaultBorder: {
    borderBottomColor: Colors.BROWN.BASE,
  },
  activeBorder: {
    borderBottomColor: Colors.GREEN.ELEVEN,
    borderBottomWidth: 2,
  },
  errorBorder: {
    borderBottomColor: Colors.OTHERS.KISS_OF_A_VAMPIRE,
  },
  selectedOptionText: {
    fontSize: 14,
    flex: 1,
  },
  placeholderText: {
    color: Colors.light.text,
  },
  valueSelected: {
    color: Colors.dark.text,
  },
  disabledText: {
    color: Colors.OTHERS.ISHTAR, 
  },
  errorText: {
    color: Colors.OTHERS.KISS_OF_A_VAMPIRE,
    fontSize: 12,
    marginTop: 4,
  },
  dropdownContainer: {
    position: "absolute",
    top: "100%",
    left: 0,
    right: 0,
    backgroundColor: "#FFF",
    borderRadius: 4,
    borderWidth: 1,
    borderColor: Colors.BROWN.BASE,
    maxHeight: 300,
    zIndex: 10,
    elevation: 5,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
  },
  scrollView: {
    maxHeight: 300,
  },
  option: {
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: Colors.BROWN.BASE,
  },
  optionText: {
    fontSize: 14,
    color: Colors.dark.text,
  },
});

export default SelectInput;
