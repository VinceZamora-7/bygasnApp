import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

interface RiceCardProps {
  tag: string;
  tagColor: string;
  tagBackgroundColor: string;
  title: string;
  description: string;
  price: string;
  rating: string;
  cardBackgroundColor: string;
}

export default function RiceCard({
  tag,
  tagColor,
  tagBackgroundColor,
  title,
  description,
  price,
  rating,
  cardBackgroundColor,
}: RiceCardProps) {
  return (
    <View style={[styles.card, { backgroundColor: cardBackgroundColor }]}>
      <Text
        style={[
          styles.tag,
          { color: tagColor, backgroundColor: tagBackgroundColor },
        ]}
      >
        {tag}
      </Text>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.description}>{description}</Text>
      <View style={styles.priceRating}>
        <Text style={styles.price}>{price}</Text>
        <Text style={styles.rating}>★ {rating}</Text>
      </View>
      <TouchableOpacity style={styles.addCartBtn}>
        <Text style={styles.addCartText}>Add to Cart</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 18,
    padding: 16,
    minWidth: 200,
    maxWidth: 230,
    marginBottom: 12,
    shadowColor: "#056f2c",
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  tag: {
    fontSize: 11,
    fontWeight: "bold",
    paddingHorizontal: 10,
    borderRadius: 10,
    marginBottom: 5,
    paddingVertical: 2,
    alignSelf: "flex-start",
  },
  title: {
    fontWeight: "700",
    fontSize: 15,
    marginBottom: 3,
  },
  description: {
    color: "#333a",
    fontSize: 12,
    marginBottom: 8,
  },
  priceRating: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 7,
  },
  price: {
    fontWeight: "bold",
    color: "#04a641",
    fontSize: 15,
  },
  rating: {
    fontSize: 14,
    color: "#ccb901",
  },
  addCartBtn: {
    backgroundColor: "#04a641",
    borderRadius: 5,
    paddingHorizontal: 16,
    paddingVertical: 7,
    alignSelf: "flex-end",
    marginTop: 3,
  },
  addCartText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 13,
  },
});
