import React from "react";
import { StyleSheet, Text, View } from "react-native";
import FarmerCard from "./FarmerCard";

export default function Farmers() {
  return (
    <View style={styles.section}>
      <Text style={styles.title}>Meet Our Partner Farmers</Text>
      <View style={styles.farmerList}>
        <FarmerCard
          name="Alexzandra Farm"
          location="Cabanatuan, Nueva Ecija"
          description="25 years of organic farming experience. Specializes in premium basmati varieties."
        />
        <FarmerCard
          name="Jeysen Farm"
          location="Sta Rosa, Nueva Ecija"
          description="Sustainable farming advocate. Grows aromatic jasmine rice using traditional methods."
        />
        <FarmerCard
          name="Amit Patel"
          location="Talavera, Nueva Ecija"
          description="Third-generation farmer focused on nutritious brown rice and ancient grain varieties."
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    padding: 23,
    backgroundColor: "#e9fbef",
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 10,
  },
  farmerList: {
    flexDirection: "row",
    gap: 14,
    justifyContent: "center",
    flexWrap: "wrap",
  },
});
