import { Icon } from "@rneui/themed";
import React, { FC, useState } from "react";
import {
  View,
  TextInput,
  TouchableOpacity,
  FlatList,
  Modal,
  StyleSheet,
  Pressable,
  Text,
} from "react-native";
import { ButtonWithIcon } from "@/molecules/Input/ButtonWithIcon";
import colors, { theme } from "@/constants/theme";
import { ThemedText } from "@/components/atoms/ThemedText";
import { InputError } from "@/molecules/Input/CustomInput";
import Input from "@/components/global/Inputs/TextInput";
import Button from "@/components/global/Button";

interface IOverlayInputProps {
  label: string;
  options: any[];
  value: string;
  placeholder: string;
  setFieldValue: (value: string) => void;
  field: string;
  errorMessage?: any;
  showIcon?: string;
  onChange?: (value: string) => void;
}

const OverlayInput: FC<IOverlayInputProps> = ({
  label,
  options,
  value,
  placeholder,
  setFieldValue,
  field,
  errorMessage,
  onChange,
  showIcon,
}) => {
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedValue, setSelectedValue] = useState(value);
  const [filteredCountries, setFilteredCountries] = useState(options);

  // Function to filter countries based on search query
  const handleSearch = (query: string) => {
    setSearchQuery(query);
    if (query.length > 0) {
      setFilteredCountries(
        options.filter((country) =>
          (country.name || country.label)
            .toLowerCase()
            .includes(query.toLowerCase()),
        ),
      );
    } else {
      setFilteredCountries(options);
    }
  };

  React.useEffect(() => {
    // alert(JSON.stringify(value));
    setFilteredCountries(options);
  }, [options]);
  const selected = options.find(
    (item) => (item.name || item.value) === selectedValue,
  );
  const open = () => setIsModalVisible(true);
  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.input} onPress={open}>
        <View style={[styles.placeholderContent, { position: "relative" }]}>
          <Input
            label={label}
            placeholder={placeholder}
            showIcon={showIcon || "earth-outline"}
            value={selected?.label || selected?.name}
            containerViewStyle={{ zIndex: -1 }}
            error={errorMessage}
            editable={false}
            onPress={open}
          />

          <View style={{ zIndex: 90, right: 10, position: "absolute" }}>
            <Icon
              size={12}
              type={"ionicon"}
              name={"chevron-forward-sharp"}
              color={theme.colors.black}
            />
          </View>
        </View>
      </TouchableOpacity>

      {/* Modal for country list and search */}
      <Modal
        visible={isModalVisible}
        animationType="slide"
        onRequestClose={() => setIsModalVisible(false)}
      >
        <View style={styles.modalContent}>
          <Pressable
            onPress={() => setIsModalVisible(false)}
            style={styles.close}
          >
            <Icon
              size={32}
              type={"ionicon"}
              color={theme.colors.black}
              name={"close"}
            />
          </Pressable>
          <ThemedText style={styles.country}>{label || "Country"}</ThemedText>
          <TextInput
            style={styles.searchInput}
            placeholder="Search"
            value={searchQuery}
            onChangeText={handleSearch}
          />
          <FlatList
            data={filteredCountries}
            showsVerticalScrollIndicator={false}
            keyExtractor={(item) => item.code || item.name || item.value}
            renderItem={({ item }) => (
              <TouchableOpacity
                style={styles.countryItem}
                onPress={() => {
                  const selectedCountryName = item.name || item.value;
                  onChange?.(selectedCountryName);
                  setFieldValue(selectedCountryName);
                  setIsModalVisible(false);
                  setSelectedValue(selectedCountryName);
                }}
              >
                <View style={styles.countryContent}>
                  {item.flag && (
                    <ThemedText style={styles.flag}>{item.flag}</ThemedText>
                  )}
                  <ThemedText
                    style={{
                      // paddingTop: 3,
                      marginTop: -10,
                      alignItems: "center",
                    }}
                    size={18}
                  >
                    {item.name || item.label}
                  </ThemedText>
                </View>

                <View style={styles.radioButtonContainer}>
                  <View
                    style={[
                      styles.radioButton,
                      selectedValue === (item.name || item.value)
                        ? styles.radioButtonSelected
                        : null,
                    ]}
                  >
                    {selectedValue === (item.name || item.value) && (
                      <View style={styles.radioButtonInner} />
                    )}
                  </View>
                </View>
              </TouchableOpacity>
            )}
          />
          <Button onPress={() => setIsModalVisible(false)}>OK</Button>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    justifyContent: "center",
    alignContent: "center",
    backgroundColor: colors.input,
    borderRadius: 17,
  },
  label: {
    fontSize: 14,
    lineHeight: 23,
    paddingLeft: 10,
    color: `${colors.text}`,
    paddingBottom: 8,
    fontFamily: "NunitoSans",
    position: "absolute",
    left: 5,
    top: 5,
  },
  input: {
    // flexDirection: "row",
    // alignItems: "center",
    paddingBottom: 20,
    // paddingHorizontal: 10,
    width: "100%",
    // height: 60,

    // borderBottomWidth: 1,
    // borderColor: theme.colors.primary,
  },
  placeholder: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    width: "100%",
    paddingTop: 15,
  },
  placeholderContent: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  placeholderText: {
    color: theme.colors.primary,
    fontSize: 17,
    fontFamily: "NunitoSans_400Regular",
  },
  country: {
    fontSize: 23,
    fontFamily: "NunitoSans_700Bold",
    lineHeight: 32,
    marginBottom: 20,
  },

  selectedCountryFlag: {
    fontSize: 24,
  },

  // modal styles
  modalContent: {
    flex: 1,
    paddingTop: 75,
    paddingBottom: 37,
    paddingHorizontal: 25,
    backgroundColor: theme.colors.white,
  },
  close: {
    alignItems: "flex-start",
    marginBottom: 30,
  },
  searchInput: {
    paddingVertical: 16,
    borderColor: theme.colors.primary,
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 24,
    marginBottom: 16,
    height: 50,
  },
  countryItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    height: 55,
    borderBottomColor: theme.colors.mainBackground,
    borderBottomWidth: 1,
  },
  countryContent: {
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "center",
    gap: 4,
    paddingTop: 8,
  },
  flagView: {
    // flexDirection: 'row',
    // justifyContent: 'center',
    // alignItems: "center",
    // width: 44,
    // height: 44,
    // borderRadius: 50,
    // borderWidth: 2,
    // borderColor: `${theme.colors.mintyGreen}`,
  },
  flag: {
    fontSize: 44,
    lineHeight: 44,
  },
  radioButtonContainer: {
    justifyContent: "center",
    alignItems: "center",
    marginRight: 10,
  },
  radioButton: {
    height: 24,
    width: 24,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: theme.colors.primary,
    justifyContent: "center",
    alignItems: "center",
  },
  radioButtonSelected: {
    borderColor: theme.colors.primary,
    backgroundColor: theme.colors.white,
  },
  radioButtonInner: {
    height: 14,
    width: 14,
    borderRadius: 6,
    backgroundColor: theme.colors.secondary1,
  },
});

export default OverlayInput;
