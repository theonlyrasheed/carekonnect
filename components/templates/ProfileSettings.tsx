import {
  View,
  StyleSheet,
  Modal,
  KeyboardAvoidingView,
  Platform,
  TouchableWithoutFeedback,
  Keyboard,
  SafeAreaView,
  Text,
  ScrollView,
} from "react-native";
import React, { useCallback, useState } from "react";
import AccountSettingPreview from "@/components/organisms/AccountSettingPreview";
import ProfilePreview from "../organisms/ProfilePreview";
import { accountSettingsData } from "@/store/settings";
import SettingsModalContent from "../organisms/SettingsModalContent";
import { Href, RelativePathString, router, useFocusEffect } from "expo-router";
import { Colors } from "@/constants/Colors";
import DeleteAccountModal from "../organisms/settings/DeleteAccountModal";
import ReviewModal from "../organisms/Appointments/ReviewModal";
import { useUser } from "@/hooks/useUser";
import { clearStore } from "@/store/user";
import ApplicationRoutes from "@/config/routes";
import Spacer from "../global/Spacer";
import onboardingService from "@/services/onboarding.service";
import useAuthStore from "@/store/zustand/auth.zustand";
import { logout } from "@/utils/auth";
import { track } from "@/services/mixpanel";
import { IReviewFormValues, IReviewRating } from "@/interfaces/review";
import { createReview } from "@/services/reviews.service";
import { useMutation } from "@tanstack/react-query";
import { extractServerErrorMessage } from "@/utils/general";
import useToast from "@/hooks/useToast";

interface Props {
  // user: IUser;
}
const ProfileSettings = (props: Props) => {
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const [proceedToDelete, setProceedToDelete] = useState(false);
  const [showFeedbackModal, setShowFeedbackModal] = useState(false);
  const { user, refreshUserData } = useUser();
  const logoutUser = useAuthStore((state) => state.logout);
  const [reviewRating, setReviewRating] = React.useState<IReviewRating | null>(
    null,
  );
  const [showReviewModal, setShowReviewModal] = React.useState(false);
  const { showErrorToast } = useToast();

  useFocusEffect(
    useCallback(() => {
      refreshUserData();
    }, [refreshUserData]),
  );

  const reviewMutation = useMutation({
    mutationFn: (payload: {
      comment: string;
      rating: number;
      category?: string;
      platform: string;
    }) => createReview(payload),
    onSuccess: () => {
      // reviews.refetch();
      setShowReviewModal(true);
      setShowFeedbackModal(true);
      // router.push(
      //   ApplicationRoutes.TABS.APPOINTMENTS
      //     .REVIEW_SUCCESS as RelativePathString,
      // );
    },
    onError: (error) => {
      showErrorToast(
        "Error!",
        extractServerErrorMessage(error) ||
          "Oops! An error occurred while submitting your review",
      );
    },
  });

  const handleGoTo = (title: string, link: Href) => {
    if (title === "Delete Account") {
      setShowDeleteModal(true);
      return;
    }
    if (title === "Log Out") {
      setShowLogoutModal(true);
      return;
    }
    if (title === "Feedback") {
      setShowFeedbackModal(true);
      return;
    }

    router.push(link);
  };

  const onSubmitReview = (data: IReviewFormValues) => {
    if (!data.review || data.review.trim() === "") {
      showErrorToast("Error", "Please enter a review comment");
      return;
    }
    if (!data.review_category || data.review_category.trim() === "") {
      showErrorToast("Error", "Please select a feedback category");
      return;
    }

    reviewMutation.mutate({
      comment: data.review,
      rating: Number(reviewRating) + 1,
      category: data.review_category,
      platform: Platform.OS,
    });
  };
  const handleDeleteAccount = () => {
    setShowDeleteModal(false);
    setProceedToDelete(true);
  };

  React.useEffect(() => {
    track("user_profile_viewed", { user_id: user?.id });
  }, [user]);

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
          <ScrollView
            style={styles.container}
            showsVerticalScrollIndicator={false}
          >
            <ProfilePreview
              title={`${user?.firstName} ${user?.lastName}` || "loading..."}
              description={user?.email || "loading..."}
              containerStyle={{ marginBottom: 26, marginTop: 20 }}
              imageUrl={user?.profile?.avatarUrl || ""}
            />
            {accountSettingsData.map((item, index) => (
              <View key={item.title + index} style={styles.sectionContainer}>
                <Text style={styles.sectionHeaderText}>{item.title}</Text>
                <View style={styles.dataContainer}>
                  {item.data.map((subItem, subIndex) => (
                    <AccountSettingPreview
                      key={subItem.title + subIndex}
                      SvgIcon={<subItem.icon />}
                      title={subItem.title}
                      onPress={() =>
                        handleGoTo(subItem.title, subItem.link as Href)
                      }
                      description={subItem.description}
                      viewStyle={{ marginVertical: 8 }}
                    />
                  ))}
                </View>
              </View>
            ))}
            <Spacer space={100} />
          </ScrollView>
        </TouchableWithoutFeedback>
      </KeyboardAvoidingView>

      {/* Delete Account Modal */}
      <Modal
        visible={showDeleteModal}
        animationType="fade"
        transparent={true}
        onRequestClose={() => setShowDeleteModal(false)}
      >
        <SettingsModalContent
          onDismiss={() => setShowDeleteModal(false)}
          onAction={handleDeleteAccount}
          title="Delete your Account?"
          description="Are you sure you want to delete your account?"
          cancelText="No. Do not delete"
          actionText="Yes, Delete"
          actionBtnVariant="danger"
          cancelBtnVariant="primary"
        />
      </Modal>

      {/* Logout Modal */}
      <Modal
        visible={showLogoutModal}
        animationType="fade"
        transparent={true}
        onRequestClose={() => setShowLogoutModal(false)}
      >
        <SettingsModalContent
          onDismiss={() => setShowLogoutModal(false)}
          title="Log out from your Account?"
          description="Are you sure you want to log out?"
          cancelText="No. Keep me signed in"
          actionText="Yes, Log Out"
          actionBtnVariant="secondary"
          cancelBtnVariant="primary"
          onAction={async () => {
            setShowLogoutModal(false);
            logout();
          }}
        />
      </Modal>

      {/* Proceed to Delete Modal */}
      <DeleteAccountModal
        proceedToDelete={proceedToDelete}
        setProceedToDelete={setProceedToDelete}
      />

      {/* Show Feedback Modal */}
      <ReviewModal
        isOpen={showFeedbackModal}
        setIsOpen={() => {
          setShowFeedbackModal(false);
          setShowReviewModal(false);
        }}
        type={"general_experience"}
        showReviewSuccess={showReviewModal}
        showFeedbackCategory
        loading={reviewMutation.isPending}
        rating={reviewRating}
        setRating={setReviewRating}
        onSubmit={(data) => {
          onSubmitReview(data);
        }}
      />
    </SafeAreaView>
  );
};

export default ProfileSettings;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.light.background,
  },
  sectionContainer: {
    marginBottom: 20,
  },
  sectionHeaderText: {
    marginBottom: 12,
    fontWeight: "600",
    lineHeight: 20,
  },
  dataContainer: {
    backgroundColor: "#fff",
    borderRadius: 16,
    paddingHorizontal: 14,
    paddingVertical: 5,
  },
  bottomModal: {
    flex: 1,
    justifyContent: "flex-end",
    backgroundColor: "rgba(0, 0, 0, 0.5)", // Adds overlay effect
  },
});
