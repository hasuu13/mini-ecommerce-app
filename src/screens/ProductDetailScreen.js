// src/screens/ProductDetailScreen.js
import React, { useEffect, useState } from 'react';
import { View, Text, Image, ScrollView, Button, ActivityIndicator, Alert } from 'react-native';
import { useCart } from '../context/CartContext';

export default function ProductDetailScreen({ route }) {
  const passed = route.params?.product;
  const id = passed?.id;
  const [product, setProduct] = useState(passed || null);
  const [loading, setLoading] = useState(!passed);
  const { addToCart } = useCart();

  useEffect(() => {
    let isMounted = true;

    if (!product && id) {
      fetchProductById(id)
        .then(p => {
          if (isMounted) setProduct(p);
        })
        .catch(err => {
          console.warn(err);
          Alert.alert('Error', 'Failed to load product details');
        })
        .finally(() => {
          if (isMounted) setLoading(false);
        });
    }

    return () => { isMounted = false; };
  }, [id]);

  if (loading) {
    return (
      <View style={{flex:1,justifyContent:'center',alignItems:'center'}}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  if (!product) {
    return (
      <View style={{flex:1,justifyContent:'center',alignItems:'center'}}>
        <Text>Product not found</Text>
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={{ padding: 16 }}>
      <Image
        source={{ uri: product.image }}
        style={{ width: '100%', height: 300, resizeMode: 'contain' }}
      />
      <Text style={{ fontSize: 20, fontWeight: '700', marginTop: 12 }}>
        {product.title}
      </Text>
      <Text style={{ fontSize: 18, marginTop: 8 }}>
        ${product.price?.toFixed(2)}
      </Text>
      <Text style={{ marginTop: 12 }}>{product.description}</Text>

      <View style={{ marginTop: 20 }}>
        <Button
          title="Add to Cart"
          onPress={() => {
            addToCart({
              id: product.id,
              title: product.title,
              price: product.price,
              image: product.image
            });
            Alert.alert('Added', 'Product added to cart');
          }}
        />
      </View>
    </ScrollView>
  );
}
