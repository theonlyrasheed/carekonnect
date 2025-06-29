import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { Dispatch, SetStateAction } from 'react'
import { Colors } from '@/constants/Colors'
import { AntDesign } from '@expo/vector-icons'
import TextStyles from '@/constants/TextStyles'


type TwoOptionSelectInputProps = {
    selectedOption: string
    setSelectedOption: Dispatch<SetStateAction<string>>
    options: string[]
}

const TwoOptionSelectInput = ({
    selectedOption,
    setSelectedOption,
    options
}: TwoOptionSelectInputProps) => {
//   const [selectedMethod, setSelectedMethod] = useState<DeliveryMethod>('delivery')

  return (
    <View style={styles.container}>
      <TouchableOpacity 
        style={[
          styles.option,
          selectedOption === options[0] && styles.selectedOption,
          { borderTopLeftRadius: 100, borderBottomLeftRadius: 100 }
        ]}
        onPress={() => setSelectedOption(options[0])}
      >
        {selectedOption === options[0] && (
          <AntDesign name="check" size={16} color={Colors.GREEN.ELEVEN} />
        )}
        <Text style={[
          styles.optionText,
          selectedOption === options[0] && styles.selectedText
        ]}>
          {options[0]}
        </Text>
      </TouchableOpacity>

      <TouchableOpacity 
        style={[
          styles.option,
          selectedOption === options[1] && styles.selectedOption,
          { borderTopRightRadius: 100, borderBottomRightRadius: 100 }
        ]}
        onPress={() => setSelectedOption(options[1])}
      >
        {selectedOption === options[1] && (
          <AntDesign name="check" size={16} color={Colors.GREEN.ELEVEN} />
        )}
        <Text style={[
          styles.optionText,
          selectedOption === options[1] && styles.selectedText
        ]}>
          {options[1]}
        </Text>
      </TouchableOpacity>
    </View>
  )
}

export default TwoOptionSelectInput

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    height: 48,
    borderRadius: 100,
    borderWidth: 1,
    borderColor: Colors.GREEN.ELEVEN,
    overflow: 'hidden'
  },
  option: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingHorizontal: 16,
  },
  selectedOption: {
    backgroundColor: Colors.OTHERS.GREAT_JOY,
  },
  optionText: {
    ...TextStyles.BODY.MD,
    color: Colors.OTHERS.NIGHTMARE,
    fontWeight: '500'
  },
  selectedText: {
    color: Colors.OTHERS.NIGHTMARE,
    fontWeight: '500'
  }
})