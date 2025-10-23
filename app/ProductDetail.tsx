import React from 'react';
import { View, Text, Image, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { PRODUCTS, Product } from '../constants/Products';
import { useAppContext } from '../context/AppContext';
import { FontAwesome } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';

export default function ProductDetailScreen() {
  const { productId } = useLocalSearchParams();
  const { addToCart, toggleFavorite, favorites } = useAppContext();

  const product = PRODUCTS.find(p => p.id === Number(productId));

  if (!product) {
    return (
      <View style={styles.container}>
        <Text>Product not found.</Text>
      </View>
    );
  }

  const isFavorited = favorites.some(item => item.id === product.id);

  const handleAddToCart = () => {
    addToCart(product);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
  };

  const handleToggleFavorite = () => {
    toggleFavorite(product);
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
  };

  return (
    <ScrollView style={styles.container}>
      <Image source={{ uri: product.image }} style={styles.image} />
      <View style={styles.detailsContainer}>
        <View style={styles.header}>
          <Text style={styles.name}>{product.name}</Text>
          <TouchableOpacity onPress={handleToggleFavorite}>
            <FontAwesome name={isFavorited ? 'heart' : 'heart-o'} size={28} color={isFavorited ? 'red' : 'gray'} />
          </TouchableOpacity>
        </View>
        <Text style={styles.price}>${product.price.toFixed(2)}</Text>
        <Text style={styles.description}>{product.description}</Text>
        <TouchableOpacity onPress={handleAddToCart} style={styles.addButton}>
          <Text style={styles.addButtonText}>Add to Cart</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  image: {
    width: '100%',
    height: 300,
  },
  detailsContainer: {
    padding: 20,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  name: {
    fontSize: 24,
    fontWeight: 'bold',
    flex: 1,
  },
  price: {
    fontSize: 20,
    color: '#888',
    marginBottom: 20,
  },
  description: {
    fontSize: 16,
    lineHeight: 24,
    marginBottom: 20,
  },
  addButton: {
    backgroundColor: '#007BFF',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
  },
  addButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});