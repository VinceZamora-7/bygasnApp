import React from "react";
import { StyleSheet, Text, View } from "react-native";

interface FarmerCardProps {
  name: string;
  location: string;
  description: string;
}

export default function FarmerCard({
  name,
  location,
  description,
}: FarmerCardProps) {
  return (
    <View style={styles.card}>
      <View style={styles.avatar} />
      <Text style={styles.name}>{name}</Text>
      <Text style={styles.location}>{location}</Text>
      <Text style={styles.description}>{description}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 18,
    alignItems: "center",
    width: 210,
    marginBottom: 10,
    elevation: 2,
    shadowColor: "#00000020",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
  },
  avatar: {
    width: 54,
    height: 54,
    borderRadius: 27,
    backgroundColor: "#b7f4c5",
    marginBottom: 7,
  },
  name: {
    fontWeight: "bold",
    fontSize: 14,
  },
  location: {
    color: "#158442",
    marginBottom: 2,
  },
  description: {
    fontSize: 12,
    color: "#325a36",
    textAlign: "center",
  },
});
