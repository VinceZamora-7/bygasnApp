import React from "react";
import { StyleSheet, Text, View } from "react-native";

export default function WhyChoose() {
  return (
    <View style={styles.container}>
      <View style={styles.left}>
        <Text style={styles.title}>Why Choose BYGASN?</Text>
        <Text style={styles.item}>✔ Direct from Farm</Text>
        <Text style={styles.item}>✔ Quality Guaranteed</Text>
        <Text style={styles.item}>✔ Fast Delivery</Text>
      </View>
      <View style={styles.right}>
        <Text style={styles.promiseTitle}>Farm to Table Promise</Text>
        <Text style={styles.promiseText}>
          Every grain tells a story of sustainable farming, fair trade, and
          quality you can trust.
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    backgroundColor: "#fff",
    paddingVertical: 34,
    paddingHorizontal: 18,
    gap: 16,
    justifyContent: "center",
    flexWrap: "wrap",
  },
  left: {
    flex: 1,
    minWidth: 160,
    marginRight: 16,
  },
  title: {
    fontSize: 17,
    fontWeight: "bold",
    marginBottom: 10,
  },
  item: {
    fontSize: 14,
    marginBottom: 7,
    color: "#15bc54",
    fontWeight: "500",
  },
  right: {
    backgroundColor: "#e0fbe4",
    borderRadius: 12,
    padding: 20,
    flex: 1,
    minWidth: 170,
  },
  promiseTitle: {
    fontWeight: "bold",
    color: "#2b892e",
    fontSize: 15,
    marginBottom: 4,
  },
  promiseText: {
    color: "#287708",
    fontSize: 13,
  },
});
