import {
  StyleSheet,
  ScrollView,
  View,
  Dimensions,
  RefreshControl,
} from "react-native";
import React from "react";
import CustomSafeArea from "@/components/CustomSafeArea";
import { ThemedView } from "@/components/ThemedView";
import { useLocalSearchParams } from "expo-router";
import { useQuery } from "@tanstack/react-query";
import { fetchAppointmentById } from "@/services/appointment.service";
import EmptyFallback from "@/components/global/EmptyFallback";
import FullScreenLoader from "@/components/global/Loader/FullScreenLoader";
import DoctorAppointmentDetailsTemplate from "@/components/templates/appointments/doctor/appointment-details";

const { width } = Dimensions.get("window");

const AppointmentDetails = () => {
  const globalSearch = useLocalSearchParams();
  const [id, setId] = React.useState(globalSearch?.id);

  const appointment = useQuery({
    queryKey: ["fetchAppointmentById:" + id],
    queryFn: async () => fetchAppointmentById(id as string),
  });

  React.useEffect(() => {
    setId(globalSearch?.id);
    return () => {
      setId("");
    };
  }, [globalSearch?.id]);

  if (!id) {
    return (
      <EmptyFallback
        title={`This Appointment currently not available.`}
        message={`
            This Appointment currently not available..
            `}
        messageStyle={{ fontSize: 15, width: width - 100 }}
      />
    );
  }

  return (
    <CustomSafeArea removeTopSpacing>
      <ScrollView
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={appointment.isRefetching}
            onRefresh={appointment.refetch}
          />
        }
      >
        {appointment?.data && (
          <View style={styles.container}>
            <DoctorAppointmentDetailsTemplate appointment={appointment.data} />
          </View>
        )}

        {/* {status?.toLowerCase() === "pending" && (
              <View
                style={{
                  padding: 20,
                  flexDirection: "row",
                  justifyContent: "center",
                  marginHorizontal: "auto",
                }}
              >
                <Button
                  extraStyles={styles.button}
                  onPress={() => {
                    router.push({
                      pathname: ApplicationRoutes.DOCTORS.MAKE_PAYMENT,
                      params: {
                        id: id as string,
                      },
                    });
                  }}
                >
                  Pay for Consultation
                </Button>
              </View>
            )} */}

        {/* {status?.toLowerCase() === "completed" && <LeaveReviewButton />} */}

        {/* Action buttons and modals moved inside DoctorAppointmentDetailsTemplate */}

        {!appointment.isPending && !appointment?.data && (
          <EmptyFallback
            title={`This Appointment currently not available.`}
            message={`
                  This Appointment currently not available..
                  `}
            messageStyle={{ fontSize: 15, width: width - 100 }}
          />
        )}
        {appointment.isPending && (
          <FullScreenLoader
            heading=""
            hideLoadingText
            size="small"
            loadingText=""
          />
        )}

        <ThemedView style={{ paddingBottom: 300 }} />
      </ScrollView>
    </CustomSafeArea>
  );
};

export default AppointmentDetails;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
    marginBottom: 0,
    paddingVertical: 22,
  },
});
