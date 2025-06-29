import { Pressable, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import { Colors } from '@/constants/Colors'
import TextStyles from '@/constants/TextStyles'
import AntDesign from '@expo/vector-icons/AntDesign';

interface ItemQuantityControllerButtonsProps {
  quantity: number;
  onIncrease: () => void;
  onDecrease: () => void;
  onDelete: () => void;
}

const ItemQuantityControllerButtons = ({
  quantity,
  onIncrease,
  onDecrease,
  onDelete
}: ItemQuantityControllerButtonsProps) => {
  return (
    <View style={styles.container}>
      <Pressable style={styles.cancelButton} onPress={onDelete}>
          <AntDesign name="closecircleo" size={16} color={Colors.OTHERS.DEPTHS_OF_NIGHT} />
      </Pressable>

      <TouchableOpacity 
        style={styles.subtractButton} 
        onPress={onDecrease}
      >
        <Text style={{color: Colors.light.text}}>-</Text>
      </TouchableOpacity>

      <Text style={styles.quantity}>{quantity}</Text>

      <TouchableOpacity 
        style={styles.addButton}
        onPress={onIncrease}
      >
        <Text style={{color: "#ffffff"}}>+</Text>
      </TouchableOpacity>
    </View>
  )
}

export default ItemQuantityControllerButtons

const styles = StyleSheet.create({
  container: {
    height: 20,
    width: 62,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  cancelButton: {
    position: 'absolute',
    top: -30,
    right: 0
  },
  addButton: {
    width: 20,
    height: 20,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.GREEN.ELEVEN,
    borderRadius: 2,
  },
  subtractButton: {
    width: 20,
    height: 20,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: "#ffffff",
    borderRadius: 2,
    borderWidth: 1,
    borderColor: Colors.light.text
  },
  buttonText: {
    ...TextStyles.BODY.SM,
    color: "#ffffff",
  },
  quantity: {
    ...TextStyles.BODY.SM,
    color: Colors.GREEN.ELEVEN
  }
})