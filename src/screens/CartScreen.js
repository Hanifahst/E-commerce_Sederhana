import React from 'react';
import { View, Text, FlatList, Button } from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import { removeItem, clearCart } from '../store/cartSlice';

export default function CartScreen() {
  const cartItems = useSelector((state) => state.cart.items);
  const dispatch = useDispatch();

  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <View style={{ padding: 20 }}>
      <FlatList
        data={cartItems}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={{ marginBottom: 10 }}>
            <Text>{item.name}</Text>
            <Text>Qty: {item.quantity}</Text>
            <Text>Rp {item.price * item.quantity}</Text>
            <Button
              title="Remove"
              onPress={() => dispatch(removeItem(item.id))}
            />
          </View>
        )}
      />

      <Text style={{ marginTop: 20, fontWeight: 'bold' }}>
        Total: Rp {totalPrice}
      </Text>

      <Button title="Clear Cart" onPress={() => dispatch(clearCart())} />
    </View>
  );
}