import CustomModal from "@/components/global/CustomModal";
import TextStyles from "@/constants/TextStyles";
import React, { Dispatch, SetStateAction, useState } from "react";
import { View, StyleSheet, Text, ScrollView } from "react-native";
import Entypo from "@expo/vector-icons/Entypo";
import Ionicons from "@expo/vector-icons/Ionicons";
{
  /* <Ionicons name="star" size={30} color="black" /> */
}
import Input from "@/components/global/Inputs/TextInput";
import Feather from "@expo/vector-icons/Feather";
import { Colors } from "@/constants/Colors";
import {
  useForm,
  Controller,
  SubmitHandler,
  FieldValues,
  UseFormReturn,
} from "react-hook-form";
import { Href, RelativePathString, router } from "expo-router";
import ApplicationRoutes from "@/config/routes";
import Button from "@/components/global/Button";
import AutoSelectInputField from "@/molecules/Input/AutoSelectInputField";
import { feedbackCategoriesList } from "@/store/feedback";
import { IReviewFormValues, IReviewRating } from "@/interfaces/review";
import TwoFactorSetSuccessfulScreen from "@/app/2fa/success";
import ReviewModalSuccess from "@/components/organisms/Appointments/ReviewModalSuccess";
import {
  getReviewFeedbackCategory,
  ReviewFeedbackCategory,
} from "@/constants/reviewFeedbackTags";
import { ThemedText } from "@/components/atoms/ThemedText";

interface Props {
  isOpen: boolean;
  setIsOpen: Dispatch<SetStateAction<boolean>>;
  showStars?: boolean;
  onSubmit?: SubmitHandler<IReviewFormValues>;
  showFeedbackCategory?: boolean;
  loading?: boolean;
  showReviewSuccess?: boolean;
  rating?: IReviewRating | null;
  setRating?: Dispatch<SetStateAction<IReviewRating | null>>;
  formControl?: Partial<UseFormReturn<IReviewFormValues>>;
  type?: ReviewFeedbackCategory;
  resetForm?: boolean;
}
export default function ReviewModal({
  isOpen,
  setIsOpen,
  showStars = true,
  onSubmit,
  showFeedbackCategory = false,
  rating = null,
  setRating,
  loading = false,
  formControl,
  showReviewSuccess,
  type,
  resetForm,
}: Props) {
  // const [rating, setRating] = useState(0);
  const [selectedTags, setTags] = useState<string[]>([]);
  const form = useForm<IReviewFormValues>();

  const { control, handleSubmit, setValue, reset } = formControl || form;
  const submitFeedback = (data: any) => {
    console.log({ data });
    // router.push(
    //   ApplicationRoutes.TABS.APPOINTMENTS.REVIEW_SUCCESS as RelativePathString,
    // );
  };

  React.useEffect(() => {
    if (resetForm) {
      reset?.({
        review: "",
        review_category: "",
        review_tags: [],
      });
      setTags([]); 
    }
  }, [resetForm, reset]);

  React.useEffect(() => {
    return () => {
      if (reset) {
        return reset();
      }
    };
  }, []);

  return (
    <CustomModal
      isVisible={isOpen}
      onClose={() => {
        setIsOpen(false);
      }}
      extraStyles={{ height: "70%" }}
    >
      {showReviewSuccess ? (
        <View style={styles.content}>
          <ReviewModalSuccess />
        </View>
      ) : (
        <View style={styles.content}>
          <View style={styles.titleContainer}>
            <Text style={styles.title}>Send us your feedback</Text>

            <Text>Let us know what you love or what we can do better.</Text>
          </View>

          {showStars && (
            <View style={styles.starsContainer}>
              {Array.from({ length: 5 }).map((_, i) => {
                return (
                  <Entypo
                    name={
                      rating !== null && rating >= i ? "star" : "star-outlined"
                    }
                    size={30}
                    color={rating !== null && rating >= i ? "gold" : "black"}
                    key={i}
                    onPress={() => {
                      alert(i);
                      setRating?.(i as IReviewRating);
                    }}
                  />
                );
              })}
            </View>
          )}
          {showStars && type && rating !== null && rating >= 0 && (
            <ScrollView
              contentContainerStyle={[
                styles.starsContainer,
                {
                  flexWrap: "wrap",
                  gap: 5,
                  minWidth: "150%",
                  justifyContent: "flex-start",
                },
              ]}
              horizontal
              showsHorizontalScrollIndicator={false}
            >
              {getReviewFeedbackCategory(type)?.[rating + 1]?.map?.(
                (text, i) => {
                  const selected = selectedTags?.includes(text);

                  return (
                    <ThemedText
                      key={i}
                      style={{
                        backgroundColor: selected
                          ? Colors.OTHERS.BASILISK_LIZARD
                          : "transparent",
                        color: Colors.OTHERS.KYOTO_HOUSE,
                        borderWidth: 1,
                        borderColor: selected
                          ? Colors.OTHERS.BASILISK_LIZARD
                          : Colors.OTHERS.KYOTO_HOUSE,
                        fontFamily: selected
                          ? "Roboto_500Medium"
                          : "Roboto_400Regular",
                        margin: 0,
                        borderRadius: 10,
                        paddingHorizontal: 15,
                        paddingVertical: 0,
                      }}
                      onPress={() => {
                        let items = [...selectedTags, text];
                        if (selected) {
                          items = items.filter((txt) => text !== txt);
                        }
                        setTags(items);
                        setValue?.("review_tags", selectedTags);
                      }}
                    >
                      {text}
                    </ThemedText>
                  );
                }
              )}
            </ScrollView>
          )}

          {showFeedbackCategory && (
            <Controller
              control={control}
              rules={{
                required: "Select a cateogry",
              }}
              name="review_category"
              render={({ field, fieldState: { error } }) => (
                <AutoSelectInputField
                  {...field}
                  value={field.value || ""}
                  label="Select category"
                  showIcon="duplicate"
                  type="select"
                  error={error?.message}
                  handleChange={field.onChange}
                  options={feedbackCategoriesList.map((value) => ({
                    value,
                    name: value,
                    label: value,
                  }))}
                />
              )}
            />
          )}

          <Controller
            control={control}
            rules={{
              required: "Review body is required",
              minLength: {
                value: 5,
                message: "Review needs at least 5 characters",
              },
            }}
            name="review"
            render={({
              field: { value, onChange, onBlur },
              fieldState: { error },
            }) => (
              <Input
                label="Enter your feedback"
                iconSvg={
                  <Feather
                    name="edit-2"
                    size={24}
                    color={Colors.GREEN.ELEVEN}
                  />
                }
                name="review"
                onChangeText={onChange}
                keyboardType="default"
                type="default"
                value={value}
                onBlur={onBlur}
                error={error?.message}
                secure={false}
                inputStyles={{ height: 100 }}
                multiline={true}
                numberOfLines={10}
              />
            )}
          />

          <Button
            text="Submit"
            extraStyles={{ marginTop: 40 }}
            loading={loading}
            onPress={() => {
              handleSubmit?.(onSubmit ?? submitFeedback)();
              // return form.reset({})
            }}
          />
        </View>
      )}
    </CustomModal>
  );
}

const styles = StyleSheet.create({
  content: {
    minHeight: 351,
    width: "100%",
    paddingHorizontal: 20,
    gap: 5,
  },
  titleContainer: {
    gap: 8,
    alignItems: "center",
    justifyContent: "flex-start",
  },
  title: {
    ...TextStyles.HEADING.SM,
  },
  description: {
    ...TextStyles.BODY.MD,
    textAlign: "center",
  },
  starsContainer: {
    marginTop: 20,
    marginBottom: 28,
    width: "100%",
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 40,
  },
});
