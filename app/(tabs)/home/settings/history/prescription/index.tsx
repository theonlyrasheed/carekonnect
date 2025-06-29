import React, { useState } from "react";
import CustomSafeArea from "@/components/CustomSafeArea";
import SettingsHistoryScreen from "@/components/templates/SettingsHistory";
// import { ITabData, TABS } from "../../interfaces/settings";
import { cancelled, delivered, pending } from "@/store/screens/settings/tabs";
import { ITabData, TABS } from "@/interfaces/settings";

const PrescriptionHistoryScreen = () => {
  const tabs = [TABS.PENDING, TABS.DELIVERED, TABS.CANCELLED].map(String);
  const [activeTab, setActiveTab] = useState(tabs[0]);

  const getActiveTabData = (): ITabData[] => {
    switch (activeTab) {
      case TABS.DELIVERED:
        return delivered;
      case TABS.PENDING:
        return pending;
      case TABS.CANCELLED:
        return cancelled;
      default:
        return delivered;
    }
  };
  return (
    <CustomSafeArea>
      <SettingsHistoryScreen
        historyType="prescriptions"
        tabs={tabs}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        getActiveTabData={getActiveTabData}
      />
    </CustomSafeArea>
  );
};

export default PrescriptionHistoryScreen;
