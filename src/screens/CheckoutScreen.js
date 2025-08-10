import React, { useState } from "react";
import { 
  View, 
  Text, 
  StyleSheet, 
  TouchableOpacity, 
  Alert, 
  ActivityIndicator 
} from "react-native";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import { useOrders } from "../context/OrderContext";

export default function CheckoutScreen({ navigation }) {
  const { items, total, clear } = useCart();
  const { user } = useAuth();
  const { addOrder } = useOrders();
  const [loading, setLoading] = useState(false);

  const handlePlaceOrder = async () => {
    if (!user) {
      Alert.alert("Authentication Required", "Please sign in to place an order");
      return;
    }

    if (items.length === 0) {
      Alert.alert("Empty Cart", "Your cart is empty. Add some items before placing an order.");
      return;
    }

    setLoading(true);

    const order = {
      id: Date.now().toString(),
      userId: user.id,
      email: user.email,
      date: new Date().toISOString(),
      items: items.map(item => ({
        id: item.id,
        title: item.title,
        price: item.price,
        quantity: item.quantity || 1,
        image: item.image,
        category: item.category || 'general'
      })),
      total,
      status: 'processing' // initial order status
    };

    try {
      await addOrder(order);
      clear();

      Alert.alert(
        "Order Confirmed",
        "Your order #" + order.id.substring(0, 6) + " has been placed!",
        [
          {
            text: "Continue Shopping",
            onPress: () => navigation.navigate("Shop", { screen: "Home" }),
          },
          {
            text: "View Orders",
            onPress: () => navigation.navigate("Orders", { screen: "OrderHistory" }),
          }
        ]
      );
    } catch (error) {
      Alert.alert(
        "Order Failed", 
        "We couldn't process your order. Please try again.",
        [{ text: "OK" }]
      );
      console.error("Order error:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Checkout Summary</Text>
      
      <View style={styles.summaryCard}>
        <Text style={styles.summaryHeader}>Order Details</Text>
        
        <View style={styles.itemsSummary}>
          <Text style={styles.summaryText}>
            {items.length} {items.length === 1 ? 'item' : 'items'} in cart
          </Text>
          {items.slice(0, 3).map((item, index) => (
            <View key={index} style={styles.itemRow}>
              <Text style={styles.itemText} numberOfLines={1}>
                • {item.title}
              </Text>
              <Text style={styles.itemQuantity}>
                {item.quantity || 1} × ${item.price.toFixed(2)}
              </Text>
            </View>
          ))}
          {items.length > 3 && (
            <Text style={styles.moreItems}>+ {items.length - 3} more items</Text>
          )}
        </View>

        <View style={styles.totalContainer}>
          <Text style={styles.totalLabel}>Order Total:</Text>
          <Text style={styles.totalAmount}>${total.toFixed(2)}</Text>
        </View>
      </View>

      <TouchableOpacity
        style={[styles.button, (loading || items.length === 0 || !user) && styles.buttonDisabled]}
        onPress={handlePlaceOrder}
        disabled={loading || items.length === 0 || !user}
      >
        {loading ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={styles.buttonText}>
            {!user ? 'Sign In to Checkout' 
             : items.length === 0 ? 'Your Cart is Empty' 
             : 'Confirm & Place Order'}
          </Text>
        )}
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    backgroundColor: "#f5f7fa",
  },
  title: {
    fontSize: 24,
    fontWeight: "700",
    color: "#333",
    marginBottom: 24,
    textAlign: "center",
  },
  summaryCard: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 20,
    marginBottom: 24,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  summaryHeader: {
    fontSize: 18,
    fontWeight: "600",
    color: "#444",
    marginBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
    paddingBottom: 8,
  },
  itemsSummary: {
    marginBottom: 16,
  },
  itemRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  summaryText: {
    fontSize: 16,
    color: "#555",
    marginBottom: 8,
  },
  itemText: {
    fontSize: 14,
    color: "#666",
    marginLeft: 8,
    flex: 2,
  },
  itemQuantity: {
    fontSize: 14,
    color: "#666",
    textAlign: 'right',
    flex: 1,
  },
  moreItems: {
    fontSize: 13,
    color: "#888",
    marginLeft: 8,
    marginTop: 4,
    fontStyle: "italic",
  },
  totalContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: "#eee",
  },
  totalLabel: {
    fontSize: 16,
    fontWeight: "600",
    color: "#333",
  },
  totalAmount: {
    fontSize: 20,
    fontWeight: "700",
    color: "#007AFF",
  },
  button: {
    backgroundColor: "#007AFF",
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#007AFF",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  buttonDisabled: {
    backgroundColor: "#aaa",
    shadowColor: "#999",
  },
  buttonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "600",
  },
});