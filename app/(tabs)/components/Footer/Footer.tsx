import React from "react";
import { StyleSheet, Text, View } from "react-native";

export default function Footer() {
  return (
    <View style={styles.footer}>
      <View style={styles.footerRow}>
        <View style={styles.footerCol}>
          <Text style={styles.footerHeader}>RiceConnect</Text>
          <Text style={styles.footerText}>
            Connecting farmers and consumers through quality rice and
            sustainable practices.
          </Text>
        </View>
        <View style={styles.footerCol}>
          <Text style={styles.footerHeader}>Quick Links</Text>
          <Text style={styles.footerLink}>Home</Text>
          <Text style={styles.footerLink}>Products</Text>
          <Text style={styles.footerLink}>Farmers</Text>
          <Text style={styles.footerLink}>About</Text>
        </View>
        <View style={styles.footerCol}>
          <Text style={styles.footerHeader}>Support</Text>
          <Text style={styles.footerLink}>Contact Us</Text>
          <Text style={styles.footerLink}>Shipping Info</Text>
          <Text style={styles.footerLink}>Returns</Text>
          <Text style={styles.footerLink}>FAQ</Text>
        </View>
        <View style={styles.footerCol}>
          <Text style={styles.footerHeader}>Contact</Text>
          <Text style={styles.footerText}>+1 (555) 123-4567</Text>
          <Text style={styles.footerText}>hello@riceconnect.com</Text>
          <Text style={styles.footerText}>
            123 Farm Street, Agriculture City
          </Text>
        </View>
      </View>
      <Text style={styles.footerBottom}>
        © 2024 RiceConnect. All rights reserved. Supporting farmers, serving
        quality.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  footer: {
    backgroundColor: "#212a2e",
    paddingVertical: 28,
    marginTop: 26,
  },
  footerRow: {
    flexDirection: "row",
    gap: 18,
    justifyContent: "center",
    flexWrap: "wrap",
  },
  footerCol: {
    minWidth: 120,
    maxWidth: 170,
    marginBottom: 14,
  },
  footerHeader: {
    fontWeight: "bold",
    color: "#e7ffea",
    marginBottom: 2,
  },
  footerText: {
    color: "#a9d0a9",
    fontSize: 12,
    marginBottom: 2,
  },
  footerLink: {
    color: "#84ffaa",
    fontSize: 13,
    marginBottom: 1,
  },
  footerBottom: {
    textAlign: "center",
    color: "#96c0a8",
    fontSize: 11,
    marginTop: 18,
  },
});
