import { StyleSheet, View } from "react-native";
import React from "react";
import SearchInput from "@/components/global/Inputs/SearchInput";
import SearchResults from "@/components/organisms/Search/SearchResults";
import ApplicationRoutes from "@/config/routes";
import useAppStore from "@/store/zustand/app.zustand";
import { router, RelativePathString, usePathname } from "expo-router";
import { useDebounceCallback } from "usehooks-ts";

const SearchScreenTemplate = () => {
  const pathname = usePathname();

  const handleSubmit = (value: string | undefined) => {
    useAppStore.setState({ search: value });

    if (pathname !== ApplicationRoutes.SEARCH.INDEX) {
      router.push({
        pathname: ApplicationRoutes.SEARCH.INDEX as RelativePathString,
        params: { search: value },
      });
    } else {
      router.setParams({ search: value });
    }
  };
  const debouncedHandle = useDebounceCallback(handleSubmit, 500);

  return (
    <View style={styles.container}>
      <SearchInput onChange={debouncedHandle} />
      <SearchResults />
    </View>
  );
};

export default SearchScreenTemplate;

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    gap: 50,
  },
});
