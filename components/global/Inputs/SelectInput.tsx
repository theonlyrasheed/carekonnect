import React, { useMemo, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Pressable,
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

  const selectedOptionLabel = useMemo(() => {
    return options?.find((option) => option.value === value)?.label || placeholder;
  }, [options, value, placeholder]);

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
          if (typeof beforeIcon === "string") {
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
              numberOfLines={1}
              ellipsizeMode="tail"
            >
              {selectedOptionLabel}
            </Text>
            <View style={styles.iconContainer}>
              <FontAwesome
                name={isDropdownVisible ? "chevron-up" : "chevron-down"}
                size={18}
        color={disabled ? Colors.OTHERS.ISHTAR : Colors.GREEN.ELEVEN}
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
              {options && options.length > 0 ? (
                options.map((item, index) => {
                  const isSelected = item.value === value;
                  const isLast = index === options.length - 1;
                  return (
                    <Pressable
                      key={`${item.value}-${index}`}
                      onPress={() => handleSelect(item.value)}
                      disabled={disabled}
                      style={({ pressed }) => [
                        styles.option,
                        !isLast && styles.optionDivider,
                        isSelected && styles.optionSelected,
                        pressed && styles.optionPressed,
                      ]}
                    >
                      <Text
                        style={[
                          styles.optionText,
                          isSelected && styles.optionTextSelected,
                        ]}
                        numberOfLines={1}
                        ellipsizeMode="tail"
                      >
                        {item.label}
                      </Text>
                      {isSelected && (
                        <Feather name="check" size={18} color={Colors.GREEN.ELEVEN} />
                      )}
                    </Pressable>
                  );
                })
              ) : (
                <View style={styles.emptyState}>
                  <Text style={styles.emptyStateText}>No options available</Text>
                </View>
              )}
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
  borderRadius: 8,
    flexDirection: "row",
    justifyContent: "flex-start",
    alignItems: "center",
    borderBottomWidth: 1,
    paddingHorizontal: 16,
    paddingTop: 10,
    minHeight: 56,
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
    fontSize: 12,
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
    paddingRight: 8,
  },
  iconContainer: {
    marginLeft: 12,
    marginRight: 4,
  },
  defaultBorder: {
  borderBottomColor: Colors.OTHERS.SKELETON,
  },
  activeBorder: {
    borderBottomColor: Colors.GREEN.ELEVEN,
    borderBottomWidth: 2,
  },
  errorBorder: {
    borderBottomColor: Colors.OTHERS.KISS_OF_A_VAMPIRE,
  },
  selectedOptionText: {
    ...TextStyles.BODY.LG,
    fontWeight: "500",
    flex: 1,
  },
  placeholderText: {
  color: Colors.OTHERS.ARGENT,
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
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.OTHERS.SKELETON,
    maxHeight: 320,
    zIndex: 20,
    elevation: 6,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    marginTop: 6,
    overflow: "hidden",
  },
  scrollView: {
    maxHeight: 320,
  },
  option: {
    paddingVertical: 12,
    paddingHorizontal: 14,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: Colors.OTHERS.WHITE,
  },
  optionDivider: {
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: Colors.OTHERS.SKELETON,
  },
  optionPressed: {
    backgroundColor: Colors.OTHERS.WISDOM,
  },
  optionSelected: {
    backgroundColor: Colors.OTHERS.GREAT_JOY,
  },
  optionText: {
    fontSize: 14,
    color: Colors.dark.text,
  },
  optionTextSelected: {
    color: Colors.GREEN.ELEVEN,
    fontWeight: "600",
  },
  emptyState: {
    paddingVertical: 16,
    paddingHorizontal: 14,
    alignItems: "center",
    justifyContent: "center",
  },
  emptyStateText: {
    ...TextStyles.BODY.MD,
    color: Colors.OTHERS.PENDING_TEXT,
  },
});

export default SelectInput;
