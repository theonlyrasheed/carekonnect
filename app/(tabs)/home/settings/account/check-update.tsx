import {
  APP_COMPANY_NAME,
  APP_VERSION,
  APP_DESCRIPTION,
  APP_NAME,
  APP_POWERED_BY,
} from "@/config/app";
import env from "@/env";
import React from "react";
import { StyleSheet, View, Text, Image, ScrollView } from "react-native";

import * as Updates from "expo-updates";
import { SmallButton } from "@/molecules/Input/Button";
import { loader } from "@/libs/loader";
import toast from "@/libs/toast";
import Logo from "@/assets/icons/Logo";

const AboutAppScreen = () => {
  const prevBuildDate = env.PREV_BUILD_DATE || "";
  const buildDate = env.BUILD_DATE || "2025-01-14";
  const [isNew, setIsNew] = React.useState("PENDING");
  const updateFnc = async () => {
    try {
      loader.show("check-app-update");

      const update = await Updates.checkForUpdateAsync();

      const data = await Updates.fetchUpdateAsync();
      setIsNew(data.isNew ? "YES" : "NO");
      //   await Updates.reloadAsync();
      loader.hide("check-app-update");
      const msg = !!data.isNew ? "App update available" : "App is upto date";
      toast.success(msg);
    } catch (e) {
      loader.hide("check-app-update");
    } finally {
      loader.hide("check-app-update");
    }
  };

  const updateNow = async () => {
    loader.show("app-update");
    await Updates.fetchUpdateAsync();
    toast.info("Please, reopen the app to download new update.");

    setTimeout(()=>{
      Updates.reloadAsync();
    }, 4000)
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={{ paddingTop: 100 }}>
        <Logo style={styles.logo} />
        <Text style={styles.appName}>{APP_NAME}</Text>
        <Text style={styles.version}>App Manager: {APP_VERSION}</Text>
        <Text style={styles.version}>A product of {APP_COMPANY_NAME}</Text>
        <Text style={styles.description}>{APP_DESCRIPTION}</Text>
      </View>
      <View style={{ alignItems: "center", gap: 5 }}>
        {isNew === "PENDING" ? (
          <>
            <SmallButton
              textStyle={{ color: "#eee" }}
              onPress={updateFnc}
              style={{ maxWidth: 200 }}
            >
              Check for update
            </SmallButton>
          </>
        ) : (
          isNew === "YES" && (
            <View
              style={{ flexDirection: "column", alignItems: "center", gap: 15 }}
            >
              <Text>New update is available</Text>
              <SmallButton
                onPress={updateNow}
                style={{ maxWidth: 200, width: "auto" }}
              >
                Update Now
              </SmallButton>
            </View>
          )
        )}
      </View>
      <View style={[styles.footer, { paddingBottom: 40 }]}>
        <Text style={styles.buildDate}>Latest Build: {buildDate}</Text>
        <Text style={[styles.buildDate, { fontWeight: "700" }]}>
          Last update: {prevBuildDate}
        </Text>
        <Text style={styles.copyright}>
          © {new Date().getFullYear()} {APP_POWERED_BY}. All rights reserved.
        </Text>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingVertical: 40,
    backgroundColor: "#f9f9f9",
  },
  logo: {
    width: 100,
    height: 100,
    borderRadius: 10,
    margin: "auto",
    marginBottom: 20,
  },
  appName: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 10,
    textAlign: "center",
  },
  version: {
    fontSize: 16,
    marginBottom: 20,
    color: "#555",
    textAlign: "center",
  },
  description: {
    fontSize: 16,
    textAlign: "left",
    color: "#333",
    marginBottom: 40,
    paddingHorizontal: 10,
  },
  footer: {
    marginTop: 20,
    alignItems: "center",
    width: "100%",
  },
  buildDate: {
    fontSize: 14,
    color: "#555",
    width: "100%",
    textAlign: "center",
  },
  copyright: {
    fontSize: 14,
    // color: "#aaa",
    marginTop: 10,
    width: "100%",
    textAlign: "center",
    paddingBottom: 90,
  },
});

export default AboutAppScreen;
