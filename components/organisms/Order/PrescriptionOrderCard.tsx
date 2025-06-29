import React from "react";
import {
  ImageSourcePropType,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { Colors } from "@/constants/Colors";
import { scale, verticalScale } from "react-native-size-matters";
import { Image } from "react-native";
import DrugImage from "@/assets/images/prescription/medicine.png";
import { isTablet } from "@/utils/general";

type PrescriptionOrderCardProps = {
  date: string;
  status: "ongoing" | "completed";
  productName: string;
  quantity: number;
  totalPrice: string;
  onPress?: () => void;
  imageSource?: ImageSourcePropType;
  orderNo: string;
};

const PrescriptionOrderCard = ({
  date,
  status,
  productName,
  quantity,
  totalPrice,
  onPress,
  imageSource,
  orderNo,
}: PrescriptionOrderCardProps) => {
  const getStatus = () => {
    switch (status) {
      case "ongoing":
        return "Out for delivery";
      case "completed":
        return "Delivered";
    }
  };
  return (
    <TouchableOpacity onPress={onPress}>
      <View style={styles.container}>
        <View style={styles.imageContainer}>
          <Image source={DrugImage} style={styles.image} />
        </View>
        <View style={styles.child2}>
          <Text style={styles.itemName}>{productName}</Text>
          <Text style={styles.orderNo}>{orderNo}</Text>
          <Text style={styles.quantity}>Number of items: {quantity}</Text>
          <Text style={styles.price}>{totalPrice}</Text>
        </View>
        <View style={styles.child3}>
          <Text style={styles.date}>{date}</Text>
          <Text style={styles.comment}>{getStatus()}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.OTHERS.SILENT_STORM,
    backgroundColor: Colors.light.white,
    padding: 20,
    width: "100%",
    justifyContent: "space-between",
  },
  itemName: {
    fontWeight: "500",
    fontSize: scale(14),
    marginBottom: scale(2),
  },
  orderNo: {
    fontSize: scale(16),
    color: Colors.OTHERS.TWILIGHT_ZONE,
    marginBottom: scale(1),
  },
  quantity: {
    color: Colors.OTHERS.SUGAR_PINE,
    fontSize: scale(12),
    marginBottom: scale(1),
  },
  price: {
    fontSize: scale(12),
    fontWeight: "500",
    color: Colors.GREEN.ELEVEN,
  },
  date: {
    color: Colors.OTHERS.SUGAR_PINE,
    fontSize: scale(12),
    fontWeight: "500",
    marginBottom: scale(1),
  },
  comment: {
    color: Colors.OTHERS.SUGAR_PINE,
    fontSize: scale(12),
    fontWeight: "400",
  },
  imageContainer: {
    width: isTablet() ? 100 : 50,
    height: isTablet() ? 100 : 50,
    borderRadius: isTablet() ? 50 : 25,
    aspectRatio: 1,
    backgroundColor: Colors.OTHERS.GREAT_JOY,
    justifyContent: "center",
    alignItems: "center",
  },
  image: {
    width: scale(22),
    height: verticalScale(29),
    objectFit: "cover",
  },
  child2: {},
  child3: {
    alignItems: "flex-end",
    alignSelf: "flex-end",
    flexBasis: "30%",
  },
});

export default PrescriptionOrderCard;
