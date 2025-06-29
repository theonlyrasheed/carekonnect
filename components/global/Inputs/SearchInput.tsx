import React, { ReactNode, useState } from "react";
import {
  View,
  TextInput,
  StyleSheet,
  ViewStyle,
  TextInputProps,
  NativeSyntheticEvent,
  TextInputChangeEventData,
  TouchableOpacity,
} from "react-native";
import { Colors } from "@/constants/Colors";
import SearchIcon from "@/assets/icons/Search";
import { RelativePathString, router, useLocalSearchParams } from "expo-router";
import MoreTabsModal from "@/components/navigation/MoreTabsModal";
import LabIcon from "@/assets/icons/Lab";
import PharmacyIcon from "@/assets/icons/Pharmacy";
import HospitalIcon2 from "@/assets/icons/Hospital2";
import CapsuleIcon from "@/assets/icons/Capsule";
import LabIcon2 from "@/assets/icons/Lab2";
import FirstAidIcon from "@/assets/icons/FirstAid";
import ApplicationRoutes from "@/config/routes";


interface ISearchCategory {
  category: string;
  title: string;
  icon: () => ReactNode;
  route: RelativePathString;
}
interface SearchInputProps extends Omit<TextInputProps, "onChange"> {
  onChange?: (text: string, category?: string) => void;
  placeholder?: string;
  wrapperStyle?: ViewStyle;
  frontIcon?: ReactNode;
  onSearch?: (text?: string, category?: string) => void;
  onSubmit?: (text?: string, category?: string) => void;
}
export const searchCategory = [
  {
    category: "doctors",
    title: "Doctors",
    icon: () => <CapsuleIcon width={19} />,
    route: ApplicationRoutes.DOCTORS.INDEX,
  },
  {
    category: "labs",
    title: "Laboratories",
    icon: () => <LabIcon2 width={19} />,
    route: ApplicationRoutes.LABS.INDEX,
  },
  {
    category: "pharmacy",
    title: "Pharmacies",
    icon: () => <FirstAidIcon fill={Colors.OTHERS.KYOTO_HOUSE} width={19} />,
    route: ApplicationRoutes.PHARMACIES.INDEX,
  },
  {
    category: "hospital",
    title: "Hospitals",
    icon: () => <HospitalIcon2 width={19} height={17} />,
    route: ApplicationRoutes.HOSPITALS.INDEX,
  },
];

const SearchInput = (props: SearchInputProps) => {
  const [text, setText] = React.useState<string | null>(null);
  const globalSearch = useLocalSearchParams();
  const [search, setSearch] = React.useState<string>(globalSearch?.search as string || "");
  const [showMoreMenus, setShowMoreMenus] = useState(false);
  const [category, setCategory] = useState<ISearchCategory | null>(null);

  const handleSubmit = () => {
    if(!text || text.trim() === "") return 
    if (props.onSubmit) {
      props.onSubmit(text, category?.category);
    } else if (props.onSearch) {
      props.onSearch(text, category?.category);
    }
  };

  const handleChange = (e: NativeSyntheticEvent<TextInputChangeEventData>) => {
    const newText = e.nativeEvent.text;
    setText(newText);
    props.onChange?.(newText, category?.category);
  };

  React.useEffect(() => {
    if (globalSearch?.category) {
      const data = searchCategory?.find(
        (cat) => cat.category === globalSearch?.category,
      );
      console.log("data", data);
      // setCategory(data || category);
    }
  }, [globalSearch]);
  console.log(globalSearch, "globalSearch");

  return (
    <View style={[styles.container, props.wrapperStyle]}>
      {props.frontIcon ? (
        <TouchableOpacity onPress={() => setShowMoreMenus(!showMoreMenus)}>
          {props.frontIcon}
        </TouchableOpacity>
      ) : null}
      <MoreTabsModal
        options={searchCategory}
        isVisible={showMoreMenus}
        onClose={() => setShowMoreMenus(false)}
        onNavigate={(_, tab) => setCategory(tab)}
        position={"top-left"}
        activeIndex={category ? searchCategory.findIndex(item => item.category === category.category) : undefined}
      />
      <TextInput
        {...props}
        style={[styles.input, props.style]}
        placeholder={props.placeholder || (category?.title || "") + " Search"}
        placeholderTextColor={Colors.OTHERS.KYOTO_HOUSE}
        onChange={handleChange}
        defaultValue={search as string}
        value={(props.value !== undefined ? props.value : text) || search}
        returnKeyType="search"
        onSubmitEditing={handleSubmit}
      />
      <SearchIcon
        style={styles.icon}
        onPress={() => props.onSearch?.(text || "", category?.category)}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 28,
    paddingHorizontal: 20,
    backgroundColor: Colors.OTHERS.FALLING_SNOW,
    height: 50,
  },
  input: {
    flex: 1,
    fontSize: 16,
    color: "#333",
    paddingVertical: 8,
  },
  icon: {
    marginLeft: 10,
  },
});

export default SearchInput;
