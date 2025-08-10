import React from 'react';
import { View, Text, FlatList, Image, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { useCart } from '../context/CartContext';

export default function CartScreen({ navigation }) {
  const { items, increment, decrement, remove, total } = useCart();

  const placeOrder = () => navigation.navigate('Checkout');

  if (items.length === 0) return (
    <View style={styles.emptyContainer}>
      <Text style={styles.emptyText}>Your cart is empty</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={items}
        keyExtractor={(i) => String(i.id)}
        renderItem={({ item }) => (
          <View style={styles.itemContainer}>
            <Image source={{ uri: item.image }} style={styles.image} resizeMode="contain" />
            <View style={styles.info}>
              <Text numberOfLines={1} style={styles.title}>{item.title}</Text>
              <Text style={styles.price}>${(item.price * item.quantity).toFixed(2)} ({item.quantity})</Text>
              <View style={styles.controls}>
                <TouchableOpacity onPress={() => decrement(item.id)} style={styles.controlButton}>
                  <Text style={styles.controlButtonText}>-</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={() => increment(item.id)} style={styles.controlButton}>
                  <Text style={styles.controlButtonText}>+</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={() => { remove(item.id); Alert.alert('Removed'); }} style={[styles.controlButton, styles.removeButton]}>
                  <Text style={[styles.controlButtonText, styles.removeButtonText]}>Remove</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        )}
      />

      <View style={styles.footer}>
        <Text style={styles.total}>Total: ${total.toFixed(2)}</Text>
        <TouchableOpacity style={styles.checkoutButton} onPress={placeOrder}>
          <Text style={styles.checkoutButtonText}>Checkout</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  emptyContainer: { 
    flex: 1, 
    justifyContent: 'center', 
    alignItems: 'center' 
  },
  emptyText: { 
    fontSize: 18, 
    color: '#777' 
  },
  container: { 
    flex: 1, 
    padding: 12, 
    backgroundColor: '#f5f7fa' 
  },
  itemContainer: {
    flexDirection: 'row',
    padding: 14,
    borderRadius: 12,
    backgroundColor: '#fff',
    marginVertical: 8,
    marginHorizontal: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 3,
    alignItems: 'center',
  },
  image: { 
    width: 80, 
    height: 80, 
    borderRadius: 12, 
    marginRight: 14 
  },
  info: { 
    flex: 1 
  },
  title: { 
    fontWeight: '600', 
    fontSize: 16, 
    color: '#222' 
  },
  price: { 
    marginTop: 4, 
    fontSize: 14, 
    color: '#444' 
  },
  controls: { 
    flexDirection: 'row', 
    marginTop: 12 
  },
  controlButton: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 8,
    marginRight: 12,
    shadowColor: '#007AFF',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 4,
  },
  controlButtonText: {
    color: 'white',
    fontWeight: '700',
    fontSize: 16,
  },
  removeButton: {
    backgroundColor: '#FF3B30',
  },
  removeButtonText: {
    fontWeight: '700',
  },
  footer: {
    padding: 20,
    borderTopWidth: 1,
    borderColor: '#ddd',
    backgroundColor: '#fff',
  },
  total: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 14,
    textAlign: 'right',
    color: '#222',
  },
  checkoutButton: {
    backgroundColor: '#007AFF',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    shadowColor: '#007AFF',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.4,
    shadowRadius: 10,
    elevation: 7,
  },
  checkoutButtonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: '700',
  },
});