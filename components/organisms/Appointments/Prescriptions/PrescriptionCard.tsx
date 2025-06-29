import {
  StyleSheet,
  Text,
  View,
  Image,
  TouchableOpacity,
  ViewStyle,
  TextStyle,
} from "react-native";
import React from "react";
import TextStyles from "@/constants/TextStyles";
import StatusBadge from "@/components/global/StatusBadge";
import { Colors } from "@/constants/Colors";
import { AntDesign, Entypo, Feather, FontAwesome } from "@expo/vector-icons";
import { truncateString } from "@/utils/util";
import { Href, RelativePathString, router } from "expo-router";
import ApplicationRoutes from "@/config/routes";
import { formatDate } from "@/utils/general";

interface Props {
  href?: RelativePathString;
  date?: string;
  id?: string;
  status?: "Delivered" | "Pending" | "Cancelled";
  medicationName?: string;
  medicationDescription?: string;
  showBadge?: boolean;
  wrapperStyle?: ViewStyle;
  onAddToCart?: () => void;
  isAddedToCart?: boolean;
}

const PrescriptionCard = ({
  status = "Delivered",
  showBadge = true,
  ...props
}: Props) => {
  const goToRoute = () => {
    router.push(
      props.href ||
        (ApplicationRoutes.PRESCRIPTIONS.MY_PRESCRIPTION as RelativePathString)
    );
  };

  const renderButton = (buttonProps: {
    text: string;
    icon: React.ReactNode;
    onPress: () => void;
    wrapperStyle?: ViewStyle;
    textStyle?: TextStyle;
  }) => (
    <SupplementalButton
      text={buttonProps.text}
      icon={buttonProps.icon}
      onPress={buttonProps.onPress}
      wrapperStyle={buttonProps.wrapperStyle}
      textStyle={buttonProps.textStyle}
    />
  );

  const renderStatusButtons = () => {
    switch (status) {
      case "Cancelled":
        return (
          <>
            {renderButton({
              text: "Info",
              icon: (
                <AntDesign
                  name="infocirlceo"
                  size={10}
                  color={Colors.GREEN.ELEVEN}
                />
              ),
              onPress: goToRoute,
            })}
            {renderButton({
              text: props.isAddedToCart ? "Added to Cart" : "Add to Cart",
              icon: (
                <Feather
                  name="shopping-cart"
                  size={10}
                  color={Colors.GREEN.ELEVEN}
                />
              ),
              onPress: props.onAddToCart as () => void,
              wrapperStyle: props.isAddedToCart
                ? { backgroundColor: Colors.GREEN.ELEVEN }
                : {},
              textStyle: props.isAddedToCart
                ? { color: Colors.light.white }
                : {},
            })}
          </>
        );
      case "Delivered":
        return renderButton({
          text: "Info",
          icon: <Feather name="info" size={10} color={Colors.GREEN.ELEVEN} />,
          onPress: goToRoute,
        });
      case "Pending":
        return (
          <>
            {renderButton({
              text: "Cancel",
              icon: (
                <FontAwesome name="times" size={10} color={Colors.RED.SEVEN} />
              ),
              onPress: () => console.log("Cancel", props.medicationName),
              wrapperStyle: { borderColor: Colors.RED.SEVEN },
              textStyle: { color: Colors.RED.SEVEN },
            })}
            {renderButton({
              text: "Add to Cart",
              icon: !props.isAddedToCart && (
                <Feather
                  name="shopping-cart"
                  size={10}
                  color={Colors.GREEN.ELEVEN}
                />
              ),
              onPress: props.onAddToCart as () => void,
              wrapperStyle: props.isAddedToCart
                ? { backgroundColor: Colors.GREEN.ELEVEN }
                : {},
              textStyle: props.isAddedToCart
                ? { color: Colors.light.white }
                : {},
            })}
          </>
        );
      default:
        return null;
    }
  };

  return (
    <View style={[styles.container, props.wrapperStyle]}>
      <View style={styles.textAndStatusContainer}>
        <View style={styles.dateAndIDContainer}>
          <Text style={styles.dateAndID}>
            {formatDate(props.date || "") || "Nov 4 2024"}
          </Text>
          {/* <Text style={styles.dateAndID}>.</Text> */}
          <Entypo name="dot-single" size={24} color="black" />
          <Text style={styles.dateAndID}>ID: {props.id || "1782gv55A"}</Text>
        </View>

        {showBadge && (
          <StatusBadge
            backgroundColor={Colors.OTHERS.ENOKI}
            text="Delivered"
            icon={
              <AntDesign name="check" size={12} color={Colors.GREEN.ELEVEN} />
            }
            textColor={Colors.GREEN.ELEVEN}
            extraStyles={{
              borderWidth: 1,
              borderColor: Colors.GREEN.ELEVEN,
            }}
          />
        )}
      </View>

      <View style={styles.imageAndInfoContainer}>
        <View style={styles.imageContainer}>
          <Image
            source={require("@/assets/images/prescription/medicine.png")}
            style={styles.image}
          />
        </View>

        <View style={styles.textAndButtonContainer}>
          <Text style={styles.title}>
            {props.medicationName || "Melatonin"}
          </Text>

          <Text style={styles.description}>
            {truncateString(
              props.medicationDescription ||
                "Analgesic/Anti inflammatory/Muscular Pain Tablets",
              30
            )}
          </Text>

          <View style={{ flexDirection: "row", gap: 8 }}>
            {renderStatusButtons()}
          </View>
        </View>
      </View>
    </View>
  );
};

export default PrescriptionCard;

interface SupplementalButtonProps {
  onPress: () => void;
  icon: React.ReactNode;
  text: string;
  wrapperStyle?: ViewStyle;
  textStyle?: TextStyle;
}

const SupplementalButton = (props: SupplementalButtonProps) => {
  return (
    <TouchableOpacity
      style={[styles.button, props.wrapperStyle]}
      onPress={props.onPress}
    >
      {props.icon}
      <Text style={[styles.buttonText, props.textStyle]}>{props.text}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    height: 130,
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    paddingHorizontal: 27,
    paddingVertical: 11,
    gap: 8,
    width: "100%",
  },
  textAndStatusContainer: {
    width: "100%",
    flexDirection: "row",
    justifyContent: "space-between",
  },
  dateAndIDContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 4,
  },
  dateAndID: {
    ...TextStyles.BODY.MD,
    fontWeight: "700",
  },
  imageAndInfoContainer: {
    flexDirection: "row",
    gap: 16,
    justifyContent: "flex-start",
    alignItems: "center",
  },
  imageContainer: {
    height: 72,
    width: 72,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: Colors.OTHERS.GREAT_JOY,
    borderRadius: 4,
  },
  image: {
    height: 59,
    width: 44,
  },
  textAndButtonContainer: {
    gap: 4,
    alignItems: "flex-start",
    flex: 1,
  },
  title: {
    ...TextStyles.BODY.LG,
    fontWeight: "700",
    color: "#062100",
  },
  description: {
    fontSize: 10,
    color: Colors.OTHERS.NATURE_SURROUNDS,
  },
  button: {
    width: "100%",
    height: 32,
    gap: 8,
    borderWidth: 1,
    borderColor: Colors.GREEN.ELEVEN,
    backgroundColor: Colors.OTHERS.ENOKI,
    borderRadius: 4,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    flex: 1,
  },
  buttonText: {
    fontSize: 10,
    color: Colors.GREEN.ELEVEN,
  },
});
