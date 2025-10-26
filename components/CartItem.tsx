// components/CartItem.js
import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';

const CartItem = ({ item, onIncrease, onDecrease }) => {
  return (
    <View style={styles.container}>
      <Image source={{ uri: item.image }} style={styles.image} />

      <View style={styles.infoContainer}>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.price}>{item.price}</Text>

        <View style={styles.quantityContainer}>
          <TouchableOpacity onPress={onDecrease} style={styles.qtyButton}>
            <Text style={styles.qtyButtonText}>-</Text>
          </TouchableOpacity>

          <Text style={styles.qtyText}>{item.quantity}</Text>

          <TouchableOpacity onPress={onIncrease} style={styles.qtyButton}>
            <Text style={styles.qtyButtonText}>+</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

export default CartItem;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 34,
    marginBottom: 16,
  },
  image: {
    width: 120,
    height: 110,
    borderRadius: 10,
    backgroundColor: '#1E293B',
  },
  infoContainer: {
    flex: 1,
    marginLeft: 16,
  },
  name: {
    color: '#F1F5F9',
    fontSize: 16,
    fontWeight: '600',
  },
  price: {
    color: '#94A3B8',
    fontSize: 14,
    marginTop: 4,
  },
  quantityContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 28,
  },
  qtyButton: {
    width: 32,
    height: 32,
    borderRadius: 6,
    backgroundColor: '#1E293B',
    alignItems: 'center',
    justifyContent: 'center',
  },
  qtyButtonText: {
    color: '#F1F5F9',
    fontSize: 18,
  },
  qtyText: {
    color: '#F1F5F9',
    fontSize: 16,
    marginHorizontal: 10,
  },
});
