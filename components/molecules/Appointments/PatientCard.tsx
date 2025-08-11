import React from "react";
import { StyleSheet, Text, View, Pressable } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import Entypo from "@expo/vector-icons/Entypo";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { router } from "expo-router";

import { Colors } from "@/constants/Colors";
import TextStyles from "@/constants/TextStyles";
import { APP_ROUTES } from "@/config/routes";
import { calculateDistance } from "@/utils/location";
import CustomImage from "@/components/atoms/CustomImage";
import InitialsAvatar from "@/components/global/InitialsAvatar";
import { IUser } from "@/interfaces/user-account";
import useAuthStore from "@/store/zustand/auth.zustand";

type PatientCardProps = {
  patient: IUser;
};

const PatientCard: React.FC<PatientCardProps> = ({ patient }) => {
  const currentUser = useAuthStore((s) => s.currentUser) as IUser | null;

  return (
    <View style={styles.cardContainer}>
      {/* Left: Avatar */}
      <View style={styles.avatarContainer}>
        {patient?.profile?.avatarUrl ? (
          <CustomImage
            isRounded
            viewStyle={styles.avatarView}
            imageStyle={styles.avatarImage}
            imageUrl={patient.profile.avatarUrl}
          />
        ) : (
          <InitialsAvatar
            firstName={patient?.firstName || ""}
            lastName={patient?.lastName || ""}
            size={60}
          />
        )}
      </View>

      {/* Right: Content */}
      <View style={styles.rightContent}>
        <Text style={styles.patientName}>
          {patient?.firstName} {patient?.lastName}
        </Text>
        <View style={styles.badgeRow}>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>Patient</Text>
          </View>
        </View>
        <View style={styles.metaRow}>
          <View style={styles.metaItem}>
            <Entypo name="star" size={12} color={Colors.GREEN.ELEVEN} />
            <Text style={styles.metaText}>{patient?.profile?.rating ?? 0}</Text>
          </View>
          {currentUser ? (
            <View style={styles.metaItem}>
              <MaterialIcons name="location-pin" size={12} color={Colors.GREEN.ELEVEN} />
              <Text style={styles.metaText}>
                {calculateDistance(currentUser, patient)} km
              </Text>
            </View>
          ) : null}
        </View>

        <View style={styles.actionRow}>
          <Pressable
            onPress={() =>
              router.push({
                pathname: APP_ROUTES.PATIENTS.PATIENT_DETAILS,
                params: { id: patient?.id },
              } as any)
            }
            style={styles.actionButton}
          >
            <Ionicons
              name="person-circle-outline"
              size={16}
              color={Colors.GREEN.ELEVEN}
            />
            <Text style={styles.actionText}>View profile</Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
};

export default PatientCard;

const styles = StyleSheet.create({
  cardContainer: {
    backgroundColor: Colors.light.white,
    borderRadius: 16,
    padding: 16,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 6,
    elevation: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  avatarContainer: {
    width: 56,
    height: 56,
    borderRadius: 28,
    overflow: "hidden",
  },
  avatarView: {
    width: 56,
    height: 56,
  },
  avatarImage: {
    width: 56,
    height: 56,
    borderRadius: 28,
  },
  rightContent: {
    flex: 1,
  },
  patientName: {
    fontSize: 16,
    fontWeight: "700",
    color: Colors.OTHERS.KYOTO_HOUSE,
  },
  badgeRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 12,
    marginBottom: 12,
  },
  badge: {
    backgroundColor: Colors.OTHERS.CREME_DE_MENTHE,
    borderRadius: 20,
    paddingHorizontal: 8,
    paddingVertical: 2,
    alignSelf: "flex-start",
  },
  badgeText: {
    fontSize: 12,
    color: Colors.GREEN.ELEVEN,
    fontWeight: "400",
  },
  metaRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 16,
  },
  metaItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  metaText: {
    ...TextStyles.BODY.SM,
    fontSize: 12,
  },
  actionRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 20,
    marginTop: 12,
  },
  actionButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  actionText: {
    color: Colors.OTHERS.KYOTO_HOUSE,
    textDecorationLine: "underline",
    fontWeight: "500",
  },
});
