import { View, Text, StyleSheet, ViewStyle, TextStyle } from "react-native";
import React from "react";
import PharmacySymbol from "@/assets/images/pharmacy/pharmacy-symbol.png";
import HealthCarePlusSymbol from "@/assets/images/pharmacy/healthcare-plus.png";
import DrugIcon from "@/assets/images/pharmacy/drug.png";
import { Image } from "react-native";
import Button from "@/components/global/Button";
import { Colors } from "@/constants/Colors";
import { AntDesign, MaterialIcons } from "@expo/vector-icons";
import Badge from "@/components/atoms/Pharmacy/Badge";
import DeliveryText from "@/components/molecules/Pharmacy/DeliveryText";
import { router } from "expo-router";
import ApplicationRoutes from "@/config/routes";
import { IPharmacy } from "@/interfaces/pharmacy";

interface Props {
  pharmacy: IPharmacy;
}
const PharmacyHeroCard = (props: Props) => {
  return (
    <View style={styles.container}>
      <View style={styles.imgContainer}>
        <Image source={PharmacySymbol} style={styles.pharmacyIcon} />
        <Image source={HealthCarePlusSymbol} style={styles.healthcareIcon} />
        <Image source={DrugIcon} style={styles.drugIcon} />
      </View>

      <View style={styles.badges}>
        <Badge text="Personal Care" />
        <Badge text="Drug" />
        <Badge text="Check-Up" />
      </View>

      <View>
        <Text style={styles.header}>{props.pharmacy?.name}</Text>
        <Text style={styles.description}>
          We welcome you to our Healthcare devoted to offering quality service
        </Text>
      </View>

      <View style={styles.btns}>
        <Button
          variant="primary"
          text="Upload Prescription"
          extraStyles={styles.button}
          onPress={() =>
            router.push(ApplicationRoutes.PRESCRIPTIONS.UPLOAD_PRESCRIPTION)
          }
          textStyles={styles.btnText}
        />
        <Button
          variant="secondary"
          text="Info"
          extraStyles={styles.button}
          textStyles={styles.btnText}
          onPress={() =>
            router.push(
              {
                pathname: ApplicationRoutes.PHARMACIES.PHARMACY_INFO,
                params: {
                  id: props.pharmacy.id,
                  name: props.pharmacy.name,
                },
              },
              // `${ApplicationRoutes.PHARMACIES.PHARMACY_INFO}/${props.pharmacy.id}`
            )
          }
        />
      </View>
      <View style={styles.horizontalRule} />
      <View style={styles.deliveries}>
        <DeliveryText
          text="Delivery"
          icon={
            <AntDesign name="check" size={24} style={styles.deliveryIcon} />
          }
        />
        <DeliveryText
          text="Same day delivery"
          icon={
            <MaterialIcons
              name="commute"
              size={24}
              style={styles.deliveryIcon}
            />
          }
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.OTHERS.GREAT_JOY,
    borderBottomLeftRadius: 32,
    borderBottomRightRadius: 32,
    paddingVertical: 14,
    paddingHorizontal: 10,
  },
  imgContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-around",
    gap: 10,
    marginBottom: 20,
  },
  pharmacyIcon: {
    width: 70,
    height: 70
  },
  healthcareIcon: {
    width: 50,
    height: 50
  },
  drugIcon: {
    width: 50,
    height: 50
  },
  badges: {
    flexDirection: "row",
    marginBottom: 12,
    justifyContent: "center",
    gap: 10,
  },
  btns: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 10
  },
  button: {
    width: "45%",
    // height: "auto",
    // paddingVertical: 10,
    paddingHorizontal: 5,
  },
  btnText: {
    fontSize: 14,
    fontWeight: "500",
  },

  header: {
    fontSize: 24,
    fontWeight: "700",
    textAlign: "center",
  },
  description: {
    fontSize: 14,
    fontWeight: "500",
    textAlign: "center",
    marginBottom: 10,
  },
  deliveries: {
    flexDirection: "row",
    justifyContent: "space-around",
    gap: 40,
    alignItems: "center",
  },
  horizontalRule: {
    marginVertical: 14,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: Colors.OTHERS.NATURE_SURROUNDS,
  },
  deliveryIcon: {
    color: Colors.OTHERS.CHINA_GREEN_BLUE,
  },
});

export default PharmacyHeroCard;
