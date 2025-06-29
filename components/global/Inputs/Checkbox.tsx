import { StyleSheet, Text, View, Pressable } from 'react-native'
import FontAwesome5 from '@expo/vector-icons/FontAwesome5';
import React, { Dispatch, SetStateAction } from 'react'
import TextStyles from '@/constants/TextStyles';

interface CheckboxProps {
    label?: string
    action: (isChecked?: boolean) => void 
    isChecked?: boolean
    // setIsChecked: Dispatch<SetStateAction<boolean>>
}

const Checkbox = ({
    label,
    action, // what the checkbox is suppoed to do, e.g change some state
    isChecked,
    // setIsChecked
}: CheckboxProps) => {

    const handleCheck = () => {
        action(!isChecked)
    }
  return (
    <View style={styles.container}>
      <Pressable style={[
        styles.checkBoxButton,
        isChecked ? {backgroundColor: "#446832", borderWidth: 0} : {backgroundColor: "transparent"} 
        ]}
        onPress={handleCheck}
        >
        <FontAwesome5 name="check" size={12} color={isChecked ? "white" : "transparent"} />
      </Pressable>

      <Text style={styles.label}>
        {label}
      </Text>
    </View>
  )
}

export default Checkbox

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: "center",
        justifyContent: 'flex-start',
        gap: 10
    },
    checkBoxButton: {
        height: 24,
        width: 24,
        borderWidth: 2,
        borderColor: "#49454F",
        borderRadius: 2,
        justifyContent: "center",
        alignItems: 'center',
    },
    label: {
        ...TextStyles.BODY.LG,
        color: "#000000",
        lineHeight: 26,
    }
})