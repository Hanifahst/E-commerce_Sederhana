import React from 'react';
import { View, Text, FlatList, Button } from 'react-native';
import { useDispatch } from 'react-redux';
import { addItem } from '../store/cartSlice';
import { products } from '../data/products';
import { Pressable } from 'react-native';

export default function ProductListScreen() {
  const dispatch = useDispatch();

  const renderItem = ({ item }) => (
    <View style={{ padding: 10, borderBottomWidth: 1 }}>
      <Text>{item.name}</Text>
      <Text>Rp {item.price}</Text>
      <Pressable
        onPress={() => dispatch(addItem(item))}
        style={({ pressed }) => ({
            backgroundColor: pressed ? '#ccc' : '#007bff',
            padding: 10,
            marginTop: 5,
            borderRadius: 5,
        })}
        >
        <Text style={{ color: 'white', textAlign: 'center' }}>
            Add to Cart
        </Text>
      </Pressable>
    </View>
  );

  return (
    <FlatList
      data={products}
      keyExtractor={(item) => item.id}
      renderItem={renderItem}
    />
  );
}