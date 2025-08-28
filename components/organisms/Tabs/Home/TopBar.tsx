import { StyleSheet, View } from "react-native";
import React from "react";
import SearchInput from "@/components/global/Inputs/SearchInput";
import { RelativePathString, router } from "expo-router";
import ApplicationRoutes from "@/config/routes";
import useAppStore from "@/store/zustand/app.zustand";
import TextStyles from "@/constants/TextStyles";
import TaperedHamburgerIcon from "@/assets/icons/TaperedHamburger";

const HomeTopBar = () => {
  const handleSubmit = (
    value: string | undefined,
    category?: string | undefined,
  ) => {
    if (value?.trim()) {
      useAppStore.setState({ search: value, category });
      // router.push({
      //   pathname: ApplicationRoutes.SEARCH.INDEX as RelativePathString,
      //   params: { search: value, category },
      // });
    }
  };

  return (
    <View style={styles.container}>
      <SearchInput
        placeholder="Search for patients"
        frontIcon={<TaperedHamburgerIcon />}
        wrapperStyle={{
          gap: 10,
          borderWidth: 0,
        }}
        onSubmit={handleSubmit}
      />
    </View>
  );
};

export default HomeTopBar;

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    gap: 5,
  },
  navBar: {
    width: "100%",
    height: 64,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  avatarAndNameContainer: {
    flexDirection: "row",
    gap: 10,
    justifyContent: "flex-start",
    alignItems: "center",
  },
  name: {
    ...TextStyles.HEADING.SM,
    fontWeight: "500",
  },
});
