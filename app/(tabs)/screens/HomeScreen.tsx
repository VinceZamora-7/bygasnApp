import React from "react";
import { ScrollView } from "react-native";
import Farmers from "../components/Farmers/Farmers";
import Footer from "../components/Footer/Footer";
import Hero from "../components/Hero/Hero";
import Navbar from "../components/Navbar/Navbar";
import RiceVarieties from "../components/RiceVarieties/RiceVarieties";
import WhyChoose from "../components/WhyChoose/WhyChoose";

export default function HomeScreen() {
  return (
    <ScrollView>
      <Navbar />
      <Hero />
      <RiceVarieties />
      <Farmers />
      <WhyChoose />
      <Footer />
    </ScrollView>
  );
}
