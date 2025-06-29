import { View, Text, StyleSheet } from "react-native"
import { Colors } from "@/constants/Colors"
import TextStyles from "@/constants/TextStyles"

export default function ListItem({index, body}: {
    index: number
    body: string
}) {
    return(
        <View style={styles.listItemContainer}>
            <Text style={{color: Colors.BROWN.SIX, ...TextStyles.BODY.MD, marginTop: 2}}>
                {index}.
            </Text>
            <Text style={{color: Colors.BROWN.SIX, ...TextStyles.BODY.MD, lineHeight: 24}}>
                {body}
            </Text>
        </View>
    )
}

const styles = StyleSheet.create({
    listItemContainer: {
        flexDirection: "row",
        alignItems: "flex-start",
        justifyContent: "flex-start",
        gap: 2
    },
})