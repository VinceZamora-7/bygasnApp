import React from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import RiceCard from "./RiceCard";

export default function RiceVarieties() {
  return (
    <View style={styles.section}>
      <Text style={styles.title}>Premium Rice Varieties</Text>
      <Text style={styles.subtitle}>
        Each variety is carefully selected and sourced directly from trusted
        farmers who practice sustainable agriculture.
      </Text>
      <Text style={styles.description}>
        BYGASN connects consumers directly to Filipino farmers, ensuring fair
        prices and supporting sustainable farming methods. Our rice varieties
        offer quality, traceability, and affordability that uphold our mission
        to empower farmers and provide healthy options to every household.
      </Text>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.filtersContainer}
        contentContainerStyle={{ alignItems: "center" }}
      >
        <TouchableOpacity style={[styles.filterBtn, styles.filterBtnActive]}>
          <Text style={styles.filterTextActive}>All Rice</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.filterBtn}>
          <Text style={styles.filterText}>Premium</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.filterBtn}>
          <Text style={styles.filterText}>Organic</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.filterBtn}>
          <Text style={styles.filterText}>Bulk Orders</Text>
        </TouchableOpacity>
      </ScrollView>
      <View style={styles.cardsRow}>
        <RiceCard
          tag="PREMIUM"
          tagColor="#554400"
          tagBackgroundColor="#ffdc64"
          title="Premium Sinandomeng Rice"
          description="High-quality, long-grain fragrant rice, a staple for delicious Filipino meals."
          price="₱285.00/5kg"
          rating="4.9"
          cardBackgroundColor="#fffbe6"
        />
        <RiceCard
          tag="ORGANIC"
          tagColor="#197d36"
          tagBackgroundColor="#baffcb"
          title="Organic Dinorado Rice"
          description="Certified organic, naturally sweet, and soft-texture Filipino rice."
          price="₱310.00/5kg"
          rating="4.8"
          cardBackgroundColor="#edfff3"
        />
        {/* Add more RiceCards similarly */}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    padding: 22,
    backgroundColor: "#fff",
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 2,
  },
  subtitle: {
    color: "#222a",
    textAlign: "center",
    marginBottom: 14,
  },
  description: {
    color: "#2a4a21",
    fontSize: 15,
    textAlign: "center",
    marginBottom: 16,
    paddingHorizontal: 12,
  },
  filtersContainer: {
    marginBottom: 12,
  },
  filterBtn: {
    backgroundColor: "#f2f2f2",
    borderRadius: 18,
    paddingHorizontal: 16,
    paddingVertical: 6,
    marginHorizontal: 8,
  },
  filterBtnActive: {
    backgroundColor: "#04a641",
  },
  filterText: {
    color: "#0a7c23",
    fontWeight: "500",
  },
  filterTextActive: {
    color: "#fff",
    fontWeight: "700",
  },
  cardsRow: {
    flexDirection: "row",
    justifyContent: "center",
    flexWrap: "wrap",
    gap: 14,
  },
});
