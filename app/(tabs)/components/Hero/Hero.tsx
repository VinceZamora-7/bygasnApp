import React from "react";
import {
  ImageBackground,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function Hero() {
  return (
    <ImageBackground
      source={require("../../img/heroBackground.png")} // replace with your image path
      style={styles.hero}
      resizeMode="cover"
    >
      <Text style={styles.heroTitle}>
        Farm Fresh Rice{"\n"}Direct to Your Door
      </Text>
      <Text style={styles.heroSubtitle}>
        Supporting local farmers while bringing you the finest quality rice
        varieties. Fresh, sustainable, and traceable from farm to table.
      </Text>
      <TextInput
        style={styles.searchBar}
        placeholder="Search rice varieties..."
        placeholderTextColor="#aaaaaa"
      />
      <TouchableOpacity style={styles.shopBtn}>
        <Text style={styles.shopBtnText}>Shop Rice Varieties</Text>
      </TouchableOpacity>
      <View style={styles.banner}>
        <Text style={styles.bannerText}>
          Minimum order of 5kg per variety. Free shipping on orders over 20kg
        </Text>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  hero: {
    alignItems: "center",
    padding: 28,
    height: 400, // adjust height as needed
    justifyContent: "center",
  },
  heroTitle: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 28,
    textAlign: "center",
    marginBottom: 10,
    textShadowColor: "rgba(0,0,0,0.6)",
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 6,
  },
  heroSubtitle: {
    color: "#f9fff8",
    fontSize: 15,
    marginBottom: 16,
    textAlign: "center",
    maxWidth: 370,
    textShadowColor: "rgba(0,0,0,0.4)",
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 4,
    backgroundColor: "rgba(0,0,0,0.4)",
    padding: 10,
    borderRadius: 10,
  },
  searchBar: {
    backgroundColor: "#fff",
    borderRadius: 8,
    width: 310,
    paddingHorizontal: 16,
    paddingVertical: 10,
    fontSize: 15,
    marginBottom: 10,
  },
  shopBtn: {
    backgroundColor: "#fff",
    paddingHorizontal: 30,
    paddingVertical: 12,
    borderRadius: 8,
    marginBottom: 24,
  },
  shopBtnText: { color: "#198a37", fontSize: 16, fontWeight: "bold" },
  banner: {
    width: "100%",
    marginTop: 10,
    backgroundColor: "#ffe000",
    alignItems: "center",
    padding: 8,
    borderRadius: 6,
  },
  bannerText: { fontWeight: "700", color: "#222", fontSize: 13 },
});
