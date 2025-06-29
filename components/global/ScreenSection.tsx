import { StyleSheet, Text, View, Pressable } from "react-native";
import React, { ReactNode } from "react";
import TextStyles from "@/constants/TextStyles";
import { Colors } from "@/constants/Colors";
import { Href, Link, RelativePathString, router } from "expo-router";

type ScreenSectionProps = {
  sectionTitle: string;
  children: ReactNode;
  link?: {
    text: string;
    href: RelativePathString | Href;
    params?: any
    previous?: boolean
  };
  titleStyles?: object;
  containerStyles?: object;
};

const ScreenSection = ({
  sectionTitle,
  children,
  link,
  titleStyles,
  containerStyles,
}: ScreenSectionProps) => {

  return (
    <View style={[styles.container, containerStyles]}>
      <View style={styles.titleContainer}>
        <Text style={[styles.title, titleStyles]}>{sectionTitle}</Text>

        {link && !link?.previous && (
          <Link href={link.href} style={styles.link}>
            {link.text}
          </Link>
        )}

        {
          link && link?.previous &&
          <Pressable onPress={() => router?.back()}>
            <Text style={styles.link}>{link?.text}</Text>
          </Pressable>
        }
      </View>

      <View style={styles.contentContainer}>{children}</View>
    </View>
  );
};

export default ScreenSection;

const styles = StyleSheet.create({
  container: {
    width: "100%",
    gap: 16,
    alignItems: "flex-start",
    justifyContent: "flex-start",
  },
  titleContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    width: "100%",
  },
  title: {
    // ...TextStyles.BODY.XL,
    fontWeight: "600",
    fontSize: 16,
    color: Colors.GREEN.ELEVEN,
  },
  link: {
    // ...TextStyles.BODY.MD,
    fontSize: 14,
    fontWeight: "700",
    color: Colors.light.text,
  },
  contentContainer: {
    minWidth: "100%",
    maxWidth: "100%",
    overflow: "scroll",
  },
});
