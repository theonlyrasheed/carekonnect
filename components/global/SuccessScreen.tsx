import { StyleProp, StyleSheet, Text, View, ViewStyle } from "react-native";
import React from "react";
import CustomSafeArea from "../CustomSafeArea";
import { pageContainer } from "@/constants/globalStyles";
import Button from "./Button";
import SuccessIcon from "@/assets/icons/Success";
import TextStyles from "@/constants/TextStyles";

interface Props {
  successMesssageHeading: string;
  successMesssageBody?: string;
  buttonText: string;
  nextFunc: () => void;
  secondbuttonText?: string;
  secondButtonFunc?: () => void;
  children?: React.ReactNode;
}
const SuccessScreen = ({
  successMesssageHeading,
  successMesssageBody,
  buttonText,
  nextFunc,
  secondbuttonText,
  secondButtonFunc,
  ...props
}: Props) => {
  return (
    <CustomSafeArea>
      <View
        style={{ ...pageContainer, justifyContent: "center", height: "100%" }}
      >
        <View style={styles.buttonAndMessageContainer}>
          <View
            style={{ gap: 24, justifyContent: "center", alignItems: "center" }}
          >
            <SuccessIcon />
            <View
              style={{ justifyContent: "flex-start", alignItems: "center" }}
            >
              <Text
                style={{
                  ...TextStyles.HEADING.MD,
                  fontWeight: "500",
                  textAlign: "center",
                }}
              >
                {successMesssageHeading}
              </Text>

              <Text style={{ ...TextStyles.BODY.MD, textAlign: "center" }}>
                {successMesssageBody}
              </Text>
            </View>
          </View>
          {props.children && <View>{props.children}</View>}

          <View>
            {nextFunc && buttonText && (
              <Button
                text={buttonText}
                extraStyles={{
                  width: "100%",
                  minWidth: 322,
                }}
                onPress={nextFunc}
              />
            )}
            {secondbuttonText && secondButtonFunc && (
              <Button
                text={secondbuttonText}
                variant="secondary"
                extraStyles={{
                  width: "100%",
                  minWidth: 322,
                  backgroundColor: "transparent",
                  borderColor: "#74796D",
                  borderWidth: 1,
                  marginTop: 16,
                }}
                onPress={secondButtonFunc}
              />
            )}
          </View>
        </View>
      </View>
    </CustomSafeArea>
  );
};

export default SuccessScreen;

const styles = StyleSheet.create({
  buttonAndMessageContainer: {
    gap: 64,
    justifyContent: "flex-start",
    alignItems: "center",
  },
});
