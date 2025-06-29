import { StyleSheet, TouchableOpacity } from 'react-native'
import React, { Dispatch, SetStateAction } from 'react'
import FontAwesome5 from '@expo/vector-icons/FontAwesome5';
import { Colors } from '@/constants/Colors';

const AddAppointmentButton = ({
  onPress
}: {
  onPress: () => void
}) => {
  return (
    <TouchableOpacity
    style={styles.button}
    onPress={onPress}
    >
      <FontAwesome5 name="plus" size={30} color="white" />
    </TouchableOpacity>
  )
}

export default AddAppointmentButton

const styles = StyleSheet.create({
    button: {
        height: 56,
        width: 56,
        borderRadius: 50,
        backgroundColor: Colors.GREEN.ELEVEN,
        position: 'absolute',
        bottom: 100,
        right: 20,
        justifyContent: 'center',
        alignItems: 'center'
    }
})