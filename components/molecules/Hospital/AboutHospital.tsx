import { StyleSheet, Text, View } from "react-native";
import React from "react";
import { Colors } from "@/constants/Colors";
import ScreenSection from "@/components/global/ScreenSection";
import Specializations from "@/components/organisms/Patients/Specializations";
import Department from "@/components/atoms/Hospital/Department";
import ApplicationRoutes from "@/config/routes";
import ExpertsCard from "../Doctors/ExpertsCard";
import { doctors } from "@/store/screens/home/doctors";
import type { IHospitalDepartment } from "@/interfaces/hospital";
import { IDoctorDetail } from "@/interfaces/doctors";
import { Href } from "expo-router";

interface AboutHospitalProps {
  description: string;
  departments: IHospitalDepartment[];
  doctors: IDoctorDetail[];
}

const AboutHospital = ({
  description,
  departments,
  doctors,
}: AboutHospitalProps) => {
  return (
    <View style={styles.container}>
      <Text style={styles.description}>{description}</Text>

      <ScreenSection
        sectionTitle="Departments"
        titleStyles={{ fontWeight: "700" }}
      >
        <View style={styles.departmentsContainer}>
          {departments?.map((dep, i) => {
            return (
              <Department
                key={i}
                name={dep?.department?.name}
                iconUrl={{ uri: dep?.department?.icon as string }}
              />
            );
          })}
        </View>
      </ScreenSection>

      <ScreenSection
        sectionTitle="Our Doctors"
        titleStyles={{ fontWeight: "700" }}
        //   link={{
        //     text: 'View All',
        //     href: ApplicationRoutes.DOCTORS.ALL_DOCTORS
        //   }}
      >
        <View style={styles.doctorsContainer}>
          {doctors?.map((doc, i) => {
            return (
              <ExpertsCard
                key={i}
                imageSource={{ uri: doc?.avatarUrl as string }}
                name={`${doc?.users?.firstName} ${doc?.users?.lastName}`}
                specialization={doc?.specializations?.[0]?.name}
                distance={0}
                starRating={(doc?.rating as number) ?? 0}
                // containerStyles={}
                imageUri={doc?.avatarUrl as string}
                // leftRatingAndDistance={}
                href={
                  ApplicationRoutes.DOCTORS.DOCTOR_DETAILS.replace(
                    "[id]",
                    doc?.id
                  ) as Href
                }
              />
            );
          })}
        </View>
      </ScreenSection>
    </View>
  );
};

export default AboutHospital;

const styles = StyleSheet.create({
  container: {},
  description: {
    fontSize: 14,
    fontWeight: "400",
    color: Colors.BROWN.EIGHT,
    marginBottom: 24,
    marginTop: 16,
  },
  departmentsContainer: {
    width: "100%",
    flexDirection: "row",
    justifyContent: "space-between",
    flexWrap: "wrap",
    gap: 10,
  },
  doctorsContainer: {
    width: "100%",
    flexDirection: "row",
    gap: 20,
    flexWrap: "wrap",
    justifyContent: "center",
  },
});
