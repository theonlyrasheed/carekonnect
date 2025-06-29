import { View, Text } from "react-native";
import React from "react";
import CustomSafeArea from "@/components/CustomSafeArea";
import Button from "@/components/global/Button";
import { router } from "expo-router";
import ApplicationRoutes from "@/config/routes";
import { StyleSheet } from "react-native";
import { Colors } from "@/constants/Colors";
import { ScrollView } from "react-native";
import { useQuery } from "@tanstack/react-query";
import { fetchAllVitals } from "@/services/vitals.service";
import FullScreenLoader from "@/components/global/Loader/FullScreenLoader";
import ErrorFallback from "@/components/global/ErrorFallback";
import DetailsLayoutItem from "@/components/global/DetailsLayout/DetailsLayoutItem";
import Spacer from "@/components/global/Spacer";
import { calculateBMI } from "@/libs/bmi";

const VitalsScreen = () => {
  const vitalsApi = useQuery({ queryKey: ["vitals"], queryFn: fetchAllVitals });
  const latestVitals = vitalsApi.data?.length
    ? vitalsApi.data[vitalsApi.data.length - 1]
    : null;

  if (vitalsApi.isPending) {
    return <FullScreenLoader hideLoadingText heading="" size="small" />;
  }

  if (vitalsApi.isError) {
    return (
      <ErrorFallback
        message={
          vitalsApi?.error?.message || "An error occured while fetching vitals"
        }
      />
    );
  }

  const goToRoute = () => {
    router.push(ApplicationRoutes.SETTINGS.UPDATE_VITALS);
  };

  return (
    <CustomSafeArea removeTopSpacing>
      <ScrollView>
        <Spacer space={50} />
        <View style={styles.container}>
          {!latestVitals ? (
            <>
              <Text>
                No vitals recorded yet. Click on the button below to add vitals
              </Text>
              <Button
                text="Add Vitals"
                onPress={goToRoute}
                extraStyles={styles.button}
              />
            </>
          ) : (
            <>
              {vitalsApi?.data?.map((latestVitals) => {
                const bmiData = calculateBMI(
                  Number(latestVitals.weight),
                  Number(latestVitals.height),
                  latestVitals?.weightUnit,
                  latestVitals?.heightUnit
                );

                return (
                  <View style={styles.detailsContainer} key={latestVitals.id}>
                    <DetailsLayoutItem
                      label="Blood Pressure"
                      value={
                        latestVitals?.bloodPressure
                          ? latestVitals?.bloodPressure + "mmHg"
                          : "N/A"
                      }
                    />
                    <DetailsLayoutItem
                      label="Heart Rate"
                      value={
                        latestVitals?.heartRate
                          ? latestVitals?.heartRate + "bpm"
                          : "N/A"
                      }
                    />
                    <DetailsLayoutItem
                      label="Weight"
                      value={
                        latestVitals?.weight
                          ? latestVitals?.weight +
                            (latestVitals?.weightUnit || "")
                          : "N/A"
                      }
                    />
                    <DetailsLayoutItem
                      label="Height"
                      value={
                        latestVitals?.height
                          ? latestVitals?.height +
                            (latestVitals?.heightUnit || "")
                          : "N/A"
                      }
                    />
                    <DetailsLayoutItem
                      label="Temperature"
                      value={
                        latestVitals?.temperature
                          ? latestVitals?.temperature + "ºC"
                          : "N/A"
                      }
                    />
                    <DetailsLayoutItem
                        textStyles={{ color: bmiData.color }}
                        label="Your BMI"
                      value={
                        (
                          <>
                            <Text>{bmiData.bmi} - </Text>
                            <Text>({bmiData.category})</Text>
                          </>
                        ) as any
                      }
                    />
                    {Object.entries(bmiData.details).map(([key, value]) => {
                      return (
                        <DetailsLayoutItem
                        key={key}
                        // textRightStyles={{ color: bmiData.color }}
                          label={key}
                          value={
                            (
                              <>
                                <Text>{value}</Text>
                              </>
                            ) as any
                          }
                        />
                      );
                    })}
                  </View>
                );
              })}

              <Button
                text="Edit"
                onPress={goToRoute}
                extraStyles={styles.button}
              />
            </>
          )}
        </View>
      </ScrollView>
    </CustomSafeArea>
  );
};

export default VitalsScreen;

const styles = StyleSheet.create({
  container: {
    marginHorizontal: 20,
  },
  details: {
    backgroundColor: Colors.OTHERS.GREAT_JOY,
  },
  button: {
    marginTop: "50%",
  },
  detailsContainer: {
    // width: "100%",
    backgroundColor: Colors.OTHERS.FALLING_SNOW,
    padding: 16,
    gap: 12,
    borderRadius: 12,
  },
});
