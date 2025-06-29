import { View, FlatList, StyleSheet } from "react-native";
import React, { useState } from "react";
import TopNavigation from "@/components/navigation/TopNavTabs";
import SearchInput from "@/components/global/Inputs/SearchInput";
import CustomSafeArea from "@/components/CustomSafeArea";
import PrescriptionCard from "@/components/organisms/Appointments/Prescriptions/PrescriptionCard";
import Spacer from "@/components/global/Spacer";
import useToast from "@/hooks/useToast";

enum TABS {
  PENDING = "Pending",
  DELIVERED = "Delivered",
  CANCELLED = "Cancelled",
}

const MyPrescriptionsScreen = () => {
  const tabs = ["Pending", "Delivered", "Cancelled"];
  const [activeTab, setActiveTab] = useState(tabs[0]);
  const mockData = Array.from({ length: 10 });
  const { showToast } = useToast();
  const [addToCartStates, setAddToCartStates] = useState<boolean[]>(
    [].map(() => false)
  );

  const onAddToCart = (index: number) => {
    const newAddToCartStates = [...addToCartStates];
    newAddToCartStates[index] = !newAddToCartStates[index];
    setAddToCartStates(newAddToCartStates);

    if (newAddToCartStates[index]) {
      showToast("success", `Item added to cart!`);
    } else {
      showToast("success", `Item removed from cart!`);
    }
  };

  const renderPrescriptionList = (status: TABS) => (
    <View style={styles.listContainer}>
      <FlatList
        data={mockData}
        keyExtractor={(_, index) => index.toString()}
        renderItem={({ item, index }) => (
          <PrescriptionCard
            status={status}
            showBadge={false}
            wrapperStyle={{ marginBottom: 30 }}
            isAddedToCart={addToCartStates[index]}
            onAddToCart={() => onAddToCart(index)}
          />
        )}
        ListFooterComponent={<Spacer space={50} />}
        contentContainerStyle={styles.flatListContent}
      />
    </View>
  );

  const getActiveTabData = (): React.ReactNode => {
    switch (activeTab) {
      case TABS.PENDING:
        return renderPrescriptionList(TABS.PENDING);
      case TABS.DELIVERED:
        return renderPrescriptionList(TABS.DELIVERED);
      case TABS.CANCELLED:
        return renderPrescriptionList(TABS.CANCELLED);
      default:
        return renderPrescriptionList(TABS.PENDING);
    }
  };

  return (
    <CustomSafeArea>
      <View style={styles.contentContainer}>
        <SearchInput wrapperStyle={styles.searchInput} />
        <TopNavigation
          tabs={tabs}
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          wrapperStyle={{ marginBottom: 20 }}
        >
          <Spacer space={2} />
        </TopNavigation>

        {getActiveTabData()}
      </View>
    </CustomSafeArea>
  );
};

const styles = StyleSheet.create({
  contentContainer: {
    paddingHorizontal: 20,
    flex: 1,
  },
  searchInput: {
    marginBottom: 20,
  },
  listContainer: {
    flex: 1,
  },
  flatListContent: {
    paddingBottom: 20,
  },
});

export default MyPrescriptionsScreen;
