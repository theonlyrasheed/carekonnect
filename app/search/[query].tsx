import { StyleSheet, Text, ScrollView } from "react-native";
import React from "react";
import CustomSafeArea from "@/components/CustomSafeArea";
import SearchScreenTemplate from "@/components/templates/Search";
import Spacer from "@/components/global/Spacer";

const SearchScreen = () => {
  return (
    <CustomSafeArea removeTopSpacing>
      <ScrollView>
        <Spacer space={30} />
        <SearchScreenTemplate />
      </ScrollView>
    </CustomSafeArea>
  );
};

export default SearchScreen;

const styles = StyleSheet.create({});
