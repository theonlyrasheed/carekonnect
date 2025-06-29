import React, { useState, useEffect } from 'react';
import {
  Modal,
  View,
  Text,
  TouchableOpacity,
  TextInput,
  StyleSheet,
  Platform,
  ScrollView,
} from 'react-native';
import type { GestureResponderEvent } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import { IDose } from '@/interfaces/pharmacy';
import Button from '../Button';

export interface AddToCartModalProps {
  doses: IDose[];
  visible: boolean;
  onClose: () => void;
  onAddToCart: (doseId: string, quantity: number) => void;
}

const AddDrugToCartModal: React.FC<AddToCartModalProps> = ({
  doses,
  visible,
  onClose,
  onAddToCart,
}) => {
  const [selectedDoseId, setSelectedDoseId] = useState<string | null>(null);
  const [quantity, setQuantity] = useState<number>(1);

  useEffect(() => {
    if (visible) {
      // Reset when modal is opened
      setSelectedDoseId(doses.length > 0 ? doses[0].id : null);
      setQuantity(1);
    }
  }, [visible, doses]);

  const handleAdd = (event: GestureResponderEvent) => {
    if (selectedDoseId && quantity > 0) {
      onAddToCart(selectedDoseId, quantity);
      onClose();
    }
  };

  return (
    <Modal
      animationType="slide"
      transparent={true}
      visible={visible}
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <View style={styles.container}>
          <Text style={styles.title}>Select Dosage & Quantity</Text>
          <ScrollView contentContainerStyle={styles.content}>
            <Text style={styles.label}>Dosage</Text>
            <View style={styles.pickerContainer}>
              <Picker
                selectedValue={selectedDoseId}
                onValueChange={(itemValue: any) => setSelectedDoseId(itemValue)}
              >
                {doses?.length > 0 && doses.map((dose) => (
                  <Picker.Item
                    key={dose.id}
                    label={`${dose.strength}${dose.unit} ${dose.form} - ₦${(
                      dose.price / 100
                    ).toFixed(2)}`}
                    value={dose.id}
                  />
                ))}
              </Picker>
            </View>

            <Text style={styles.label}>Quantity</Text>
            <View style={styles.quantityContainer}>
              <TouchableOpacity
                style={styles.qtyButton}
                onPress={() => setQuantity((q) => Math.max(1, q - 1))}
              >
                <Text style={styles.qtyButtonText}>-</Text>
              </TouchableOpacity>
              <TextInput
                style={styles.qtyInput}
                keyboardType="numeric"
                value={quantity.toString()}
                onChangeText={(text) => {
                  const num = parseInt(text, 10);
                  setQuantity(isNaN(num) ? 1 : Math.max(1, num));
                }}
              />
              <TouchableOpacity
                style={styles.qtyButton}
                onPress={() => setQuantity((q) => q + 1)}
              >
                <Text style={styles.qtyButtonText}>+</Text>
              </TouchableOpacity>
            </View>
          </ScrollView>

          <View style={styles.footer}>
            <Button
            text="Add to Cart"
            onPress={handleAdd}
            disabled={!selectedDoseId}
            extraStyles={{width: "50%"}}
            />

            <Button
            text="Cancel"
            onPress={onClose}
            extraStyles={{width: "50%"}}
            variant='secondary'
            />
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  container: {
    width: '90%',
    maxHeight: '80%',
    backgroundColor: '#fff',
    borderRadius: 10,
    overflow: 'hidden',
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    padding: 16,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderColor: '#ccc',
  },
  content: {
    padding: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: '500',
    marginBottom: 8,
  },
  pickerContainer: {
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: '#ccc',
    borderRadius: 4,
    marginBottom: 16,
    ...Platform.select({ ios: { height: 150 } }),
  },
  quantityContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  qtyButton: {
    padding: 12,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 4,
  },
  qtyButtonText: {
    fontSize: 18,
    fontWeight: '600',
  },
  qtyInput: {
    flex: 1,
    marginHorizontal: 8,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 4,
    textAlign: 'center',
    padding: 8,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 16,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderColor: '#ccc',
    gap: 5
  },
  actionButton: {
    flex: 1,
    backgroundColor: '#0066CC',
    padding: 12,
    borderRadius: 4,
    alignItems: 'center',
    marginRight: 8,
  },
  disabledButton: {
    backgroundColor: '#AAA',
  },
  actionText: {
    color: '#fff',
    fontWeight: '600',
  },
  cancelButton: {
    flex: 1,
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 12,
    borderRadius: 4,
    alignItems: 'center',
  },
  cancelText: {
    color: '#333',
    fontWeight: '500',
  },
});

export default AddDrugToCartModal;
