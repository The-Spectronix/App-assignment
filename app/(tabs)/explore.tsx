import React, { useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import CartItem from '../../components/CartItem';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

const  TabTwoScreen = () => {

const router = useRouter();

  const [cart, setCart] = useState([
    {
      id: 1,
      name: 'iPhone 16 Pro',
      price: '$750',
      quantity: 1,
      image: 'https://imgs.search.brave.com/dq613otzL3tVLgj4qRIGjhKi5ZjnTq9F5g6CKwNBCWc/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pYm94/LmNvLmlkL19uZXh0/L2ltYWdlP3VybD1o/dHRwczovL2NkbnBy/by5lcmFzcGFjZS5j/b20vbWVkaWEvY2F0/YWxvZy9wcm9kdWN0/L2EvcC9hcHBsZV9p/cGhvbmVfMTVfcHJv/X21heF9uYXR1cmFs/X3RpdGFuaXVtXzFf/MV8yLmpwZyZ3PTM4/NDAmcT00NQ',
    },
    {
      id: 2,
      name: 'Pixel 9 Pro',
      price: '$750',
      quantity: 1,
      image: 'https://imgs.search.brave.com/0sHZilX-BHxa-X5YwXOhoF1DLo_9j0kkIsug3puRm_M/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly92c3By/b2QudmlqYXlzYWxl/cy5jb20vbWVkaWEv/Y2F0YWxvZy9wcm9k/dWN0L2cvby9nb29n/bGUtcGl4ZWwtOS1w/cm8tcG9yY2VsYWlu/XzFfLmpwZz9vcHRp/bWl6ZT1tZWRpdW0m/Zml0PWJvdW5kcyZo/ZWlnaHQ9NTAwJndp/ZHRoPTUwMA',
    },
    {
      id: 3,
      name: 'Vivo X100',
      price: '$750',
      quantity: 1,
      image: 'https://imgs.search.brave.com/u9MCZ_WLGHAiK_U1gaXfvJBZ8naIcT8YHM0r1ycv9yE/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9tLm1l/ZGlhLWFtYXpvbi5j/b20vaW1hZ2VzL0kv/NDFwbWw3ODBCb0wu/anBn',
    },
    {
      id: 4,
      name: 'Iqoo 15',
      price: '$850',
      quantity: 1,
      image: 'https://imgs.search.brave.com/NElaq4E9qou3ivu3eySeqLiQf9fLALF18cNpNOcwauk/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly93d3cu/OTEtaW1nLmNvbS9n/YWxsZXJ5X2ltYWdl/c191cGxvYWRzL2Iv/Mi9iMmRiZjRjOWU4/M2RlZDRiYzVhOGRj/ZjNhNGM1MTk2YTcz/ZTJmMjM3LmpwZz90/cg',
    },
  ]);

  const increaseQty = (id) => {
    setCart((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item
      )
    );
  };

  const decreaseQty = (id) => {
    setCart((prev) =>
      prev.map((item) =>
        item.id === id && item.quantity > 1
          ? { ...item, quantity: item.quantity - 1 }
          : item
      )
    );
  };

  const total = cart.reduce(
  (sum, item) => sum + parseFloat(item.price.replace('$', '')) * item.quantity,
  0
);


  return (
    <View style={styles.container}>
      <View style={styles.headerContainer}>

         <TouchableOpacity onPress={() => router.back()} >
          <Ionicons name="arrow-back" size={22} color="#fff" />
        </TouchableOpacity>
      <Text style={styles.header}>My cart</Text>
      <Text></Text>
      </View>

      <FlatList
        data={cart}
        showsVerticalScrollIndicator={false}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <CartItem
            item={item}
            onIncrease={() => increaseQty(item.id)}
            onDecrease={() => decreaseQty(item.id)}
          />
        )}
        contentContainerStyle={{ paddingHorizontal: 16 }}
      />

      <View style={styles.totalContainer}>
        <Text style={styles.totalText}>Total</Text>
        <Text style={styles.totalAmount}>${total}</Text>
      </View>

      <TouchableOpacity style={styles.payButton}>
        <Text style={styles.payButtonText}>PAY NOW</Text>
      </TouchableOpacity>
    </View>
  );
};

export default TabTwoScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
    paddingTop: 20,
    paddingBottom: 10
  },
  headerContainer: {
    display: 'flex',
    alignContent: 'center',
    justifyContent: 'space-between',
    flexDirection: 'row',
    marginRight: 16,
    marginLeft: 16,
  },
  header: {
    color: '#F1F5F9',
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 40,
    textAlign: 'center'
  },
  totalContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: '#1E293B',
    marginHorizontal: 16,
    borderRadius: 10,
    padding: 16,
    marginTop: 10,
  },
  totalText: {
    color: '#CBD5E1',
    fontSize: 16,
    fontWeight: '500',
  },
  totalAmount: {
    color: '#F8FAFC',
    fontSize: 18,
    fontWeight: '700',
  },
  payButton: {
    backgroundColor: '#2563EB',
    marginHorizontal: 16,
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 16,
  },
  payButtonText: {
    color: '#F8FAFC',
    fontWeight: '700',
    fontSize: 16,
  },
});
