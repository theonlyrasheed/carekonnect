import { View, FlatList, Modal } from "react-native";
import React, { useState } from "react";
import ToggledManageSetting from "@/components/molecules/ToggledManageSetting";
import LockIcon from "@/assets/icons/Lock";
import MessagingSquareIcon from "@/assets/icons/MessagingSquare";
import MailIcon from "@/assets/icons/Mail";
import { StyleSheet } from "react-native";
import CustomSafeArea from "@/components/CustomSafeArea";
import { router } from "expo-router";
import ApplicationRoutes from "@/config/routes";
import SettingsModalContent from "@/components/organisms/SettingsModalContent";

enum MANAGED_SETTINGS {
  TWO_FACTOR_AUTHENTICATION = "Enable 2FA Authentication",
  SMS_NOTIFICATION = "Enable SMS Notification",
  EMAIL_NOTIFICATION = "Enable Email Notification",
}

const ManageSettingsScreen = () => {
  const [settingsState, setSettingsState] = useState<
    Record<MANAGED_SETTINGS, boolean>
  >({
    [MANAGED_SETTINGS.TWO_FACTOR_AUTHENTICATION]: false,
    [MANAGED_SETTINGS.SMS_NOTIFICATION]: false,
    [MANAGED_SETTINGS.EMAIL_NOTIFICATION]: true,
  });
  const [showSMSModal, setShowSMSModal] = useState(false);

  const handleToggleSwitch = (setting: MANAGED_SETTINGS) => {
    setSettingsState((prevState) => {
      const updatedState = {
        ...prevState,
        [setting]: !prevState[setting],
      };

      if (
        setting === MANAGED_SETTINGS.TWO_FACTOR_AUTHENTICATION &&
        !prevState[setting]
      ) {
        router.push(ApplicationRoutes.TWO_FACTOR.SET);
        
      }

      if (
        setting === MANAGED_SETTINGS.SMS_NOTIFICATION &&
        !prevState[setting]
      ){
        setShowSMSModal(true);
      }

      return updatedState;
    });
  };

  const handleSMSAccount = (disableSms?: boolean)=>{
    if (disableSms){
      setSettingsState((prevState) => {
        const updatedState = {
          ...prevState,
          [MANAGED_SETTINGS.SMS_NOTIFICATION]:  false,
        };
        return updatedState;
      });
    }
      setShowSMSModal(false);
  }

  const settings = [
    {
      icon: <LockIcon />,
      text: MANAGED_SETTINGS.TWO_FACTOR_AUTHENTICATION,
    },
    {
      icon: <MessagingSquareIcon />,
      text: MANAGED_SETTINGS.SMS_NOTIFICATION,
    },
    {
      icon: <MailIcon />,
      text: MANAGED_SETTINGS.EMAIL_NOTIFICATION,
    },
  ];

  return (
    <CustomSafeArea>
      <View style={styles.container}>
        <FlatList
          data={settings}
          renderItem={({ item }) => (
            <ToggledManageSetting
              svg={item.icon}
              text={item.text}
              isEnabled={settingsState[item.text]}
              toggleSwitch={() =>
                handleToggleSwitch(item.text as MANAGED_SETTINGS)
              }
            />
          )}
          keyExtractor={(item) => item.text}
        />
      </View>
      <Modal
        visible={showSMSModal}
        animationType="fade"
        transparent={true}
        onRequestClose={() => setShowSMSModal(false)}
      >
        <SettingsModalContent
          onDismiss={() => handleSMSAccount(true)}
          onAction={() => handleSMSAccount(false)}
          title="Enable SMS notification"
          description="SMS Notification would incur extra charges from you."
          cancelText="No. Do disable sms"
          actionText="Yes, Continue"
          actionBtnVariant="primary"
          cancelBtnVariant="secondary"
        />
      </Modal>
    </CustomSafeArea>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 8,
    paddingHorizontal: 26,
    backgroundColor: "white",
    borderRadius: 16,
    marginTop: 24,
  },
});

export default ManageSettingsScreen;
