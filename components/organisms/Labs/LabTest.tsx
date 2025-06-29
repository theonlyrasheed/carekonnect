import {
  View,
  Text,
  StyleSheet,
  ViewStyle,
  TouchableOpacity,
} from "react-native";
import React from "react";
import AddToCartButton from "@/components/global/Cart/AddToCartButton";
import TextStyles from "@/constants/TextStyles";
import { Colors } from "@/constants/Colors";
import Button from "@/components/global/Button";

interface Props {
  title: string;
  description: string;
  price: number | string;
  wrapperStyle?: ViewStyle;
  onBookTest?: () => void;
  isAddedToCart?: boolean;
  onPress?: () => void;
}
const LabTest = ({
  title,
  description,
  price,
  wrapperStyle,
  onBookTest,
  isAddedToCart,
  onPress,
}: Props) => {
  return (
    <TouchableOpacity
      onPress={onPress}
      style={[styles.infoContainer, wrapperStyle]}
    >
      <View style={[styles.textContainer, { marginBottom: 8 }]}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.price}>{price}</Text>
      </View>

      <View style={styles.textContainer}>
        <Text style={styles.description}>{description}</Text>
        <Button
        text="Book Test"
        extraStyles={styles.bookTestBtn}
        textStyles={{
          fontSize: 10,
          color: Colors.OTHERS.DRUID_GREEN
        }}
        onPress={onBookTest}
        />
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  infoContainer: {
    borderRadius: 8,
    padding: 12,
    backgroundColor: Colors.OTHERS.FALLING_SNOW,
  },
  textContainer: {
    gap: 4,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  title: {
    // ...TextStyles.BODY.LG,
    fontWeight: "700",
    fontSize: 14,
    lineHeight: 26,
  },
  description: {
    fontSize: 12,
    fontWeight: "500",
    lineHeight: 18,
    flexBasis: "70%",
    color: Colors.light.text,
  },
  price: {
    ...TextStyles.BODY.XL,
    color: Colors.GREEN.ELEVEN,
    fontWeight: "700",
  },
  bookTestBtn: {
    marginLeft: "auto",
    width: 110,
    height: 25,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: Colors.GREEN.ELEVEN,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 4,
    backgroundColor: Colors.OTHERS.ENOKI,
  },
});

export default LabTest;
