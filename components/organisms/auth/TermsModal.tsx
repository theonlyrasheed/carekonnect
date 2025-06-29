import CustomModal from "@/components/global/CustomModal"
import Checkbox from "@/components/global/Inputs/Checkbox"
import ListItem from "@/components/onboarding/ListItem"
import ApplicationRoutes from "@/config/routes"
import { termsAndConditions } from "@/store/onboarding/termsAndConditions"
import { router, Href } from "expo-router"
import { Dispatch, SetStateAction } from "react"
import { View, ScrollView } from "react-native"
import { Colors } from "@/constants/Colors"
import Button from "@/components/global/Button"

export default function TermsModal({
    showTermsAndConditions,
    setShowTermsAndConditions,
    isAgreedToTerms,
    setIsAgreedToTerms,
    isModal
  }: {
    isModal?: boolean
    showTermsAndConditions: boolean
    setShowTermsAndConditions: Dispatch<SetStateAction<boolean>>
    isAgreedToTerms: boolean
    setIsAgreedToTerms: Dispatch<SetStateAction<boolean>>
  }) {
    return(
      <CustomModal
        isVisible={showTermsAndConditions}
        title="Terms and Conditions"
        onClose={() => {
          setShowTermsAndConditions(false);
        }}
        extraStyles={{ height: "90%" }}
      >
        <View style={{ paddingHorizontal: 20 }}>
          <ScrollView>
            <View style={{ height: '70%', paddingHorizontal: 20 }}>
              {termsAndConditions.map((term, i) => (
                <ListItem key={i} index={i + 1} body={term} />
              ))}
            </View>
          </ScrollView>
          <View
            style={{
              height: '30%',
              backgroundColor: "#DFE4D7",
              paddingHorizontal: 19,
              paddingVertical: 23,
              gap: 32,
            }}
          >
            <Checkbox
              label="I confirm that I have read and accept the terms and conditions and privacy policy."
              action={() => setIsAgreedToTerms((prev) => !prev)}
              isChecked={isAgreedToTerms}
            />
  
            <Button
              text="Agree"
              backgroundColor={
                isAgreedToTerms ? Colors.GREEN.ELEVEN : "#1D1B201F"
              }
              textColor={isAgreedToTerms ? "white" : "#1D1B20"}
              hoverColor={Colors.GREEN.SIX}
              disabled={!isAgreedToTerms}
              onPress={() =>
               isModal ? setShowTermsAndConditions(false) : router.push(
                  ApplicationRoutes.AUTH.SIGNUP as Href<string | object>
                )
              }
            />
          </View>
        </View>
      </CustomModal>
    )
  }