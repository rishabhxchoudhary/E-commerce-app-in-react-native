import React, { useState } from "react";
import { View, FlatList, StyleSheet, TextInput, Button } from "react-native";
import ProductCard from "../../components/ProductCard";
import { PRODUCTS } from "../../constants/Products";

export default function ProductListScreen() {
  const [products, setProducts] = useState(PRODUCTS);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc" | null>(null);

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    const filteredProducts = PRODUCTS.filter((product) =>
      product.name.toLowerCase().includes(query.toLowerCase())
    );
    setProducts(filteredProducts);
  };

  const handleSort = (order: "asc" | "desc") => {
    setSortOrder(order);
    const sortedProducts = [...products].sort((a, b) => {
      if (order === "asc") {
        return a.price - b.price;
      } else {
        return b.price - a.price;
      }
    });
    setProducts(sortedProducts);
  };

  return (
    <View style={styles.container}>
      <View style={styles.filterContainer}>
        <TextInput
          style={styles.searchInput}
          placeholder="Search products..."
          value={searchQuery}
          onChangeText={handleSearch}
        />
        <View style={styles.sortButtons}>
          <Button
            title="Sort by Price (Low to High)"
            onPress={() => handleSort("asc")}
          />
          <Button
            title="Sort by Price (High to Low)"
            onPress={() => handleSort("desc")}
          />
        </View>
      </View>
      <FlatList
        data={products}
        renderItem={({ item }) => <ProductCard product={item} />}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={styles.list}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8f8f8",
  },
  filterContainer: {
    padding: 16,
    backgroundColor: "#fff",
  },
  searchInput: {
    height: 40,
    borderColor: "#ccc",
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 10,
  },
  sortButtons: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginTop: 10,
  },
  list: {
    paddingVertical: 8,
  },
});
