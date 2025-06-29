import { StyleSheet, Text, View, ViewStyle } from 'react-native'
import React from 'react'
import AddToCartButton from '@/components/global/Cart/AddToCartButton'
import CancelButton from './CancelButton'

const AddToCartAndCancelBtn = ({
  buttonStyle,
  onCancel,
  onAdd
}: {
  buttonStyle: ViewStyle
  onCancel: () => void
    onAdd: () => void
}) => {
  return (
    <View style={styles.container}>
      <CancelButton onCancel={onCancel} wrapperStyle={buttonStyle}/>
      <AddToCartButton wrapperStyle={buttonStyle} onAddToCart={onAdd}/>
    </View>
  )
}

export default AddToCartAndCancelBtn

const styles = StyleSheet.create({
  container: {
    width: '100%',
    gap: 10,
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center'
  }
})