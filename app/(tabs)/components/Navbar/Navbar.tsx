import React, { useState } from "react";
import {
  Dimensions,
  Image,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { width, height } = Dimensions.get("window"); // use Dimensions for fixed screen size
  const isMobile = width < 600;

  const navItems = ["Home", "Rice Varieties", "Our Farmers", "About"];

  return (
    <View style={styles.navbar}>
      <View style={styles.logoWrapper}>
        <Image
          source={require("../../img/riceLogo-noText.png")}
          style={[
            styles.logoImage,
            isMobile ? styles.logoMobile : styles.logoDesktop,
          ]}
        />
        &nbsp;
        <Text style={styles.logoText}>BYGASN</Text>
      </View>

      {/* Desktop nav links */}
      {!isMobile && (
        <View style={styles.navLinks}>
          {navItems.map((item) => (
            <Pressable
              key={item}
              android_ripple={{ color: "#d4eadf" }}
              style={({ hovered, pressed }) => [
                styles.navItemWrapper,
                hovered && styles.navItemHover,
                pressed && styles.navItemPressed,
              ]}
            >
              <Text style={[styles.navItem, styles.navItemDesktop]}>
                {item}
              </Text>
            </Pressable>
          ))}
        </View>
      )}

      {/* Mobile hamburger */}
      {isMobile && (
        <>
          <Pressable
            onPress={() => setMenuOpen(!menuOpen)}
            android_ripple={{ color: "#d4eadf" }}
            style={styles.hamburgerWrapper}
          >
            <Text style={styles.hamburgerIcon}>{menuOpen ? "✕" : "☰"}</Text>
          </Pressable>

          {/* Overlay and menu when open */}
          {menuOpen && (
            <>
              {/* Full screen overlay */}
              <Pressable
                style={[styles.overlay, { width, height }]}
                onPress={() => setMenuOpen(false)}
              />

              <View style={styles.mobileMenu}>
                {navItems.map((item) => (
                  <Pressable
                    key={item}
                    android_ripple={{ color: "#d4eadf" }}
                    style={({ pressed }) => [
                      styles.navItemWrapper,
                      pressed && styles.navItemPressed,
                      styles.mobileNavItemWrapper,
                    ]}
                  >
                    <Text style={styles.navItem}>{item}</Text>
                  </Pressable>
                ))}
                <Pressable
                  android_ripple={{ color: "#d4eadf" }}
                  style={styles.cartWrapper}
                >
                  <Text style={styles.cart}>🛒</Text>
                </Pressable>
              </View>
            </>
          )}
        </>
      )}

      {/* Desktop cart */}
      {!isMobile && (
        <Pressable
          android_ripple={{ color: "#d4eadf" }}
          style={styles.cartWrapper}
        >
          <Text style={[styles.cart, styles.cartDesktop]}>🛒</Text>
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  navbar: {
    flexDirection: "row",
    backgroundColor: "#f8f6e3",
    paddingVertical: 14,
    paddingHorizontal: 20,
    alignItems: "center",
    justifyContent: "space-between",
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.12,
    shadowRadius: 4,
    zIndex: 1000,
    position: "relative", // allow absolute children inside navbar
  },
  logoWrapper: {
    flexDirection: "row",
    alignItems: "center",
  },
  logoImage: {
    resizeMode: "contain",
    backgroundColor: "transparent",
  },
  logoMobile: {
    width: 40,
    height: 40,
  },
  logoDesktop: {
    width: 60,
    height: 60,
  },
  navLinks: {
    flexDirection: "row",
    alignItems: "center",
  },
  navItemWrapper: {
    marginHorizontal: 8,
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 6,
  },
  navItemHover: {
    backgroundColor: "#cdebd9",
  },
  navItemPressed: {
    backgroundColor: "#a2d49b",
  },
  navItem: {
    color: "#262d42",
    fontSize: 20,
    fontWeight: "600",
  },
  navItemDesktop: {
    fontSize: 22,
    fontWeight: "600",
  },
  cartWrapper: {
    padding: 6,
    borderRadius: 20,
    zIndex: 1100, // above overlay
  },
  cart: {
    fontSize: 24,
  },
  cartDesktop: {
    fontSize: 30,
  },
  hamburgerWrapper: {
    padding: 10,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
    zIndex: 1100,
  },
  hamburgerIcon: {
    fontSize: 26,
    color: "#262d42",
  },
  mobileMenu: {
    position: "absolute",
    top: 60,
    right: 20,
    backgroundColor: "#f8f6e3",
    padding: 15,
    borderRadius: 10,
    elevation: 5,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    zIndex: 1100,
    width: 200,
  },
  mobileNavItemWrapper: {
    marginVertical: 6,
  },
  overlay: {
    position: "absolute",
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    backgroundColor: "transparent",
    zIndex: 1000,
  },
  logoText: {
    fontSize: 24,
    fontWeight: "700",
    color: "#262d42",
  },
});
