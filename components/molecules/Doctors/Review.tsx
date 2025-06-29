import { View, Text, StyleSheet } from "react-native";
import React from "react";
import { Colors } from "@/constants/Colors";
import { ViewStyle } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import Button from "@/components/global/Button";
import ReviewModal from "@/components/organisms/Appointments/ReviewModal";
import { timeAgo } from "@/utils/date";
import { DateTime } from "luxon";

interface BaseProps {
  text: string;
  duration?: DateTime | string;
  author: string;
  wrapperStyle?: ViewStyle;
}

type DetailedProps = BaseProps & {
  variant: "detailed";
  rating: number; // rating is required when variant is "detailed"
};

type SimpleProps = BaseProps & {
  variant?: "simple";
  rating?: number; // rating is optional when variant is "simple"
};

type Props = DetailedProps | SimpleProps;

const DoctorsReviews: React.FC<Props> = ({
  text,
  duration,
  author,
  rating,
  wrapperStyle,
  variant = "detailed",
}) => {
  const [showModal, setShowModal] = React.useState(false);
  const formatDuration = () => {
    if (typeof duration === "string") {
      if (!isNaN(Number(duration))) {
        return duration;
      }
      return timeAgo(duration);
    } else if (duration instanceof DateTime) {
      return timeAgo(duration.toISO() || '');
    }
    return '';
  }

  return (
    <View style={[styles.container, wrapperStyle]}>
      {variant === "detailed" && (
        <>
          <View style={styles.ratingContainer}>
            {Array.from({ length: rating || 0 }, (_, i) => (
              <Text key={i}>⭐️</Text>
            ))}
          </View>

          <View style={styles.text}>
            <Text style={styles.author}>
              "{text}" - {author}
            </Text>
          </View>

          <Text style={styles.duration}>{formatDuration()}</Text>
        </>
      )}

      {variant === "simple" && (
        <View style={styles.ratingContainerSimple}>
          <MaterialIcons
            name="circle"
            size={5}
            color={Colors.OTHERS.RIPE_OLIVE}
          />
          <View style={styles.text}>
            <Text style={styles.author}>
              "{text}" - {author}
            </Text>
          </View>
        </View>
      )}
    </View>
  );
};

export default DoctorsReviews;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingVertical: 10,
  },
  ratingContainer: {
    flexDirection: "row",
    marginBottom: 8,
    gap: 4,
  },
  ratingContainerSimple: {
    flexDirection: "row",
    alignItems: "center", // Changed to center for better alignment
    gap: 8,
  },
  text: {
    fontSize: 14,
    marginBottom: 8,
    color: Colors.OTHERS.DARK_CHARCOAL,
  },
  author: {
    color: Colors.OTHERS.RIPE_OLIVE,
    fontWeight: "bold", // Added for better distinction
  },
  duration: {
    fontSize: 12,
    color: Colors.OTHERS.RIPE_OLIVE,
    fontStyle: "italic", // Added for better visual hierarchy
  },
});
