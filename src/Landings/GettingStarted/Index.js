import React, { useEffect, useState } from "react";
import { View, Text, Image, StyleSheet, TouchableOpacity } from "react-native";
import * as Font from "expo-font";
import Carousel from "./Carousal";
import * as Location from "expo-location";

const loadFonts = async () => {
  await Font.loadAsync({
    "Poppins-Bold": require("../assets/Fonts/Poppins-SemiBold.ttf"),
    "Poppins-Regular": require("../assets/Fonts/Poppins-Regular.ttf"),
  });
};

const GettingStartedPage = ({ navigation }) => {
  const [fontsLoaded, setFontsLoaded] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const load = async () => {
      await loadFonts();
      setFontsLoaded(true);
    };
    load();
  }, []);

  useEffect(() => {
    requestLocationPermission();
  }, []);

  const requestLocationPermission = async () => {
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();

      if (status === "granted") {
        console.log("Location permission granted.");

        // You can now proceed with accessing the user's location
      } else {
        console.log("Location permission denied.");

        // Handle the case when the user denies location access
      }
    } catch (error) {
      console.error("Error requesting location permission:", error);
    }
  };

  const handleImageChange = (index) => {
    setActiveIndex(index);
  };

  if (!fontsLoaded) {
    // Fonts are not loaded, show a loading indicator or fallback font
    return null; // or return a loading component
  }

  return (
    <View style={styles.container}>
      <Carousel onImageChange={handleImageChange} />
      <View style={styles.content}>
        <View style={styles.logoContainer}>
          <Image source={require("../assets/Logo2.png")} style={styles.logo} />
          <Text style={styles.title}>XYDEL</Text>
        </View>
        {activeIndex === 0 && (
          <>
            <Text style={styles.caption}>Welcome to XYDEL Captain</Text>
            <Text style={styles.quote}>
              Jion our driver app with 2lakhs+ captians doing 20 Crores+ orders
            </Text>
            <View style={styles.quote}>
              <TouchableOpacity
                style={{
                  backgroundColor: "white",
                  borderRadius: 10,
                  paddingHorizontal: 20,
                  paddingVertical: 7,
                  flexDirection: "row",
                  marginTop: 10,
                  alignItems: "center",
                  borderWidth: 1,
                }}
                onPress={() => navigation.navigate("MobileNumberPage")}
              >
                <Text
                  style={{
                    fontFamily: "Poppins-Regular",
                    fontSize: 16,
                    color: "black",
                  }}
                >
                  Get Started
                </Text>
              </TouchableOpacity>
            </View>
          </>
        )}

        {activeIndex === 1 && (
          <>
            <Text style={styles.caption}>Earn Up to ₹1Lakh/month</Text>
            <Text style={styles.quote}>
              Zero Registration fee with Instant earning, Free insurance and
              more....
            </Text>
            <View style={styles.quote}>
              <TouchableOpacity
                style={{
                  backgroundColor: "#000040",
                  borderRadius: 10,
                  paddingHorizontal: 20,
                  paddingVertical: 7,
                  flexDirection: "row",
                  marginTop: 10,
                  alignItems: "center",
                }}
                onPress={() => navigation.navigate("MobileNumberPage")}
              >
                <Text
                  style={{
                    fontFamily: "Poppins-Regular",
                    fontSize: 16,
                    color: "white",
                  }}
                >
                  Get Started
                </Text>
              </TouchableOpacity>
            </View>
          </>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "flex-end",
    alignItems: "flex-start",
    backgroundColor: "#FFFFFF",
  },

  content: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    paddingBottom: 60,
    alignItems: "flex-start",
    fontFamily: "Poppins-Regular",
  },

  logoContainer: {
    flex: 1, // Adjust the flex value as needed
    flexDirection: "row", // Display the children in a column
  },

  logo: {
    width: 100,
    height: 100,
    marginTop: -10,
    marginRight: -10,
  },

  title: {
    fontFamily: "Poppins-Bold",
    color: "#000040",
    fontSize: 32,
    marginTop: 10,
    marginBottom: 20,
    right: 15,
  },

  caption: {
    fontFamily: "Poppins-Bold",
    top: 10,
    color: "#000040",
    fontSize: 24,
    marginBottom: 18,
    paddingHorizontal: 30,
  },

  quote: {
    fontFamily: "Poppins-Regular",
    color: "#000040",
    fontSize: 16,
    marginBottom: 20,
    paddingHorizontal: 30,
  },

  button: {
    fontFamily: "Poppins-Regular",
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 30,
    paddingVertical: 5,
    borderRadius: 10,
    fontSize: 24,
    marginHorizontal: 30,
  },
});

export default GettingStartedPage;
