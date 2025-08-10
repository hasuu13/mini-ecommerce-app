import React, { useEffect, useState } from 'react';
import { 
  View, 
  Text, 
  FlatList, 
  StyleSheet, 
  ActivityIndicator,
  SafeAreaView 
} from 'react-native';
import { useAuth } from '../context/AuthContext';
import { useOrders } from '../context/OrderContext';

export default function OrderHistoryScreen() {
  const { user } = useAuth();
  const { orders: contextOrders } = useOrders();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadUserOrders = () => {
      try {
        setLoading(true);
        if (!user?.id) return;
        
        // Use orders from context if available, otherwise filter by user
        const userOrders = contextOrders && contextOrders.length > 0 
          ? contextOrders.filter(order => order.userId === user.id)
          : [];
        setOrders(userOrders);
      } catch (error) {
        console.error('Failed to load orders:', error);
      } finally {
        setLoading(false);
      }
    };

    loadUserOrders();
  }, [user, contextOrders]);

  const renderOrderItem = ({ item }) => {
    if (!item) return null;
    
    const orderDate = new Date(item.date);
    return (
      <View style={styles.orderCard}>
        <Text style={styles.orderTitle}>
          Order #{item.id?.substring(0, 8) || 'N/A'} • {orderDate?.toLocaleDateString() || 'Unknown date'}
        </Text>
        <View style={styles.itemsContainer}>
          {Array.isArray(item.items) && item.items.map((product, index) => (
            <View key={`${product?.id || index}-${index}`} style={styles.productRow}>
              <Text style={styles.productName} numberOfLines={1}>
                {product?.title || 'Unknown product'}
              </Text>
              <Text style={styles.productQuantity}>
                x{product?.quantity || 1} • ${product?.price?.toFixed(2) || '0.00'}
              </Text>
            </View>
          ))}
        </View>
        <Text style={styles.orderTotal}>
          Total: ${item.total?.toFixed(2) || '0.00'}
        </Text>
      </View>
    );
  };

  if (loading) {
    return (
      <SafeAreaView style={styles.center}>
        <ActivityIndicator size="large" color="#007AFF" />
      </SafeAreaView>
    );
  }

  if (!user) {
    return (
      <SafeAreaView style={styles.center}>
        <Text>Please sign in to view your order history</Text>
      </SafeAreaView>
    );
  }

  if (orders.length === 0) {
    return (
      <SafeAreaView style={styles.center}>
        <Text>No past orders found</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <FlatList
        data={orders}
        keyExtractor={(item) => item.id || Math.random().toString()}
        renderItem={renderOrderItem}
        contentContainerStyle={styles.container}
        ListHeaderComponent={<Text style={styles.header}>Your Orders</Text>}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  container: {
    flexGrow: 1,
    padding: 16,
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
  },
  header: {
    fontSize: 24,
    fontWeight: '700',
    marginBottom: 20,
    color: '#333',
  },
  orderCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  orderTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#007AFF',
    marginBottom: 12,
  },
  itemsContainer: {
    marginBottom: 12,
  },
  productRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  productName: {
    flex: 2,
    fontSize: 14,
    color: '#444',
  },
  productQuantity: {
    flex: 1,
    fontSize: 14,
    color: '#666',
    textAlign: 'right',
  },
  orderTotal: {
    fontSize: 16,
    fontWeight: '700',
    color: '#333',
    borderTopWidth: 1,
    borderTopColor: '#eee',
    paddingTop: 12,
    marginTop: 4,
  },
});