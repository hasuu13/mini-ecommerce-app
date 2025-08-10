import AsyncStorage from '@react-native-async-storage/async-storage';

const ORDERS_KEY = 'orders';

export async function saveOrder(order) {
  try {
    const existingOrdersJSON = await AsyncStorage.getItem(ORDERS_KEY);
    const existingOrders = existingOrdersJSON ? JSON.parse(existingOrdersJSON) : [];

    const newOrders = [order, ...existingOrders]; // latest order on top
    await AsyncStorage.setItem(ORDERS_KEY, JSON.stringify(newOrders));
  } catch (error) {
    console.warn('Failed to save order:', error);
  }
}

export async function getOrders() {
  try {
    const ordersJSON = await AsyncStorage.getItem(ORDERS_KEY);
    return ordersJSON ? JSON.parse(ordersJSON) : [];
  } catch (error) {
    console.warn('Failed to get orders:', error);
    return [];
  }
}
