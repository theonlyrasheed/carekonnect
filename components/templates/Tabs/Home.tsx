import { StyleSheet, View } from "react-native";
import React, { useState } from "react";
import HomeTopBar from "@/components/organisms/Tabs/Home/TopBar";
import NewAppointments from "@/components/organisms/Tabs/Home/NewAppointments";
import DoctorStats from "@/components/organisms/Tabs/Home/Stats";
import HomeCalendar from "@/components/organisms/Tabs/Home/Calendar";
import Patients from "@/components/organisms/Tabs/Home/Patients";
import { DateType } from "react-native-ui-datepicker";

const HomeTemplate = () => {
  const [selectedDate, setSelectedDate] = useState<DateType | undefined>(
    new Date()
  );
  return (
    <View style={styles.container}>
      <HomeTopBar />
      <View style={styles.sectionsContainer}>
        <DoctorStats />
        <HomeCalendar
          selectedDate={selectedDate}
          onSelectDate={(d: DateType) => setSelectedDate(d)}
        />
        <NewAppointments
          selectedDate={selectedDate ? (new Date(selectedDate as any) as Date) : null}
        />
        <Patients />
      </View>
    </View>
  );
};

export default HomeTemplate;

const styles = StyleSheet.create({
  container: {
    // width: '100%',
    // minHeight: 600,
    gap: 8,
    flex: 1,
    paddingVertical: 22,
    // backgroundColor: 'red'
  },
  sectionsContainer: {
    // gap: 32,
    // alignItems: "center",
  },
});
