import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Colors } from '@/constants/Colors';
import Button from '@/components/global/Button';
import TextStyles from '@/constants/TextStyles';
import CreditCard2Icon from '@/assets/icons/CreditCart2';
import { formatFee } from '@/utils/currency';

interface ServiceCreditProps {
  price: number;
}

export default function ServiceCredit({ price }: ServiceCreditProps) {
  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <View>
          <Text style={styles.planId}>Service Credit</Text>
          <Text style={styles.title}>
            {formatFee(price)}
            </Text>
        </View>

        <CreditCard2Icon/>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.OTHERS.COPPER_PYRITE_GREEN, // Dark green from the image
    borderRadius: 12,
    padding: 20,
    width: '100%'
  },
  content: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  title: {
    ...TextStyles.BODY.MD,
    fontWeight: '500',
    color: "#ffffff",
    marginBottom: 4,
  },
  planId: {
    ...TextStyles.BODY.SM,
    color: Colors.OTHERS.BASILISK_LIZARD,
    fontSize: 16,
    marginBottom: 4,
  },
  illustration: {
    width: 120,
    height: 120,
    resizeMode: 'contain',
  },
});