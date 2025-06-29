import { StyleSheet, View } from "react-native";
import React, { useCallback, useState } from "react";
import HospitalServiceCard from "./ServiceCard";
import { router } from "expo-router";
import ApplicationRoutes from "@/config/routes";
import LabServiceModal from "@/components/organisms/Hospital/LabServiceModal";
import { IHospital, IHospitalProfile } from "@/interfaces/hospital";
import { ThemedText } from "@/components/atoms/ThemedText";
import { ThemedView } from "@/components/ThemedView";
import DoctorServices from "../Doctors/Services";

const services = [
  {
    serviceName: "Pharmacy",
    description: "Dispencing prescription medications, etc",
    onPress: () => router.push(ApplicationRoutes.HOSPITALS.PHARMACY.INDEX),
  },
  {
    serviceName: "Emergency",
    description: "Dispencing prescription medications, etc",
    onPress: () =>
      router.push(ApplicationRoutes.HOSPITALS.EMERGENCY.BOOK_EMERGENCY),
  },
  {
    serviceName: "Lab Test",
    description: "Dispencing prescription medications, etc",
    onPress: () => {},
  },
];

interface Props {
  hospital: IHospitalProfile;
}

const HospitalServices = ({ hospital }: Props) => {
  const [showLabModal, setShowLabModal] = useState<boolean>(false);

  const speciliazations = useCallback(() => {
    return hospital?.departments?.map((d) => d?.department?.name);
  }, [hospital?.departments]);

  return (
    <View style={styles.container}>
      <>
        <ThemedText style={{ fontFamily: "Roboto_700Bold", marginTop: -20 }}>
          Specializations
        </ThemedText>
        <ThemedView style={{ flexDirection: "row", flexWrap: "wrap" }}>
          {Boolean(speciliazations()?.length) &&
            speciliazations()?.map((spec, index) => (
              <DoctorServices
                key={index}
                service={spec}
                wrapperStyle={{ marginBottom: 20 }}
              />
            ))}
        </ThemedView>
      </>
      <>
        <ThemedText style={{ fontFamily: "Roboto_700Bold", marginTop: -20 }}>
          Services
        </ThemedText>
        {services?.map((ser, i) => (
          <HospitalServiceCard
            key={i}
            {...ser}
            onPress={
              ser?.serviceName === "Lab Test"
                ? () => setShowLabModal(true)
                : ser?.onPress
            }
          />
        ))}

        <LabServiceModal
          isVisible={showLabModal}
          onClose={() => setShowLabModal(false)}
        />
      </>
    </View>
  );
};

export default HospitalServices;

const styles = StyleSheet.create({
  container: {
    width: "100%",
  },
});
