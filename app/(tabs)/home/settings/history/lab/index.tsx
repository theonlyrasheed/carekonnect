import React, { useState } from "react";
import CustomSafeArea from "@/components/CustomSafeArea";
import SettingsHistoryScreen from "@/components/templates/SettingsHistory";
import { completed, pending } from "@/store/screens/settings/tabs";
import { ITabData } from "@/interfaces/settings";

enum TABS {
  COMPLETED = "Completed",
  PENDING = "Pending",
}

const LabHistoryScreen = () => {
  const [activeTab, setActiveTab] = useState(TABS.COMPLETED);

  const getActiveTabData = (): ITabData[] => {
    switch (activeTab) {
      case TABS.PENDING:
        return pending;
      case TABS.COMPLETED:
        return completed;
      default:
        return completed;
    }
  };

  return (
    <CustomSafeArea>
      <SettingsHistoryScreen
        tabs={Object.values(TABS)}
        activeTab={activeTab}
        setActiveTab={(tab: string) => setActiveTab(tab as TABS)}
        getActiveTabData={getActiveTabData}
        historyType="lab"
      />
    </CustomSafeArea>
  );
};

export default LabHistoryScreen;
