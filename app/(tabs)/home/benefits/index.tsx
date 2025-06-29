import CustomSafeArea from "@/components/CustomSafeArea";
import { ScrollView } from "react-native";
import HealthBenefitsTemplate from "@/components/templates/benefits/HealthBenefits";

function BenefitsScreen() {
    return(
        <CustomSafeArea>
            <ScrollView>
                <HealthBenefitsTemplate/>
            </ScrollView>
        </CustomSafeArea>
    )
}

export default BenefitsScreen