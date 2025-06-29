import React, { useState } from "react";
import CustomSafeArea from "@/components/CustomSafeArea";
import PharmaciesAndSearch from "@/components/organisms/Appointments/Prescriptions/PharmaciesAndSearch";
import Spacer from "@/components/global/Spacer";

const AllPharmaciesScreen = () => {
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <CustomSafeArea removeTopSpacing>
      <Spacer space={20}/>
      <PharmaciesAndSearch
        onSearchQueryChange={setSearchQuery}
        searchQuery={searchQuery}
        wrapperStyle={{
          paddingHorizontal: 16,
        }}
      />
    </CustomSafeArea>
  );
};

export default AllPharmaciesScreen;
