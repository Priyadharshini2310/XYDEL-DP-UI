import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  StyleSheet,
  Image,
  ImageBackground,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";
import * as Font from "expo-font";
import CustomButton from "../Shared/Button";

const loadFonts = async () => {
  await Font.loadAsync({
    "Poppins-Bold": require("../assets/Fonts/Poppins-SemiBold.ttf"),
    "Poppins-Regular": require("../assets/Fonts/Poppins-Regular.ttf"),
  });
};

const MobileNumberPage = ({ navigation }) => {
  const [mobileNumber, setMobileNumber] = useState("");
  const [isValidNumber, setIsValidNumber] = useState(true);
  const [isButtonDisabled, setIsButtonDisabled] = useState(true);
  const [apiResponse, setApiResponse] = useState(null);
  const [hasTriedToSubmit, setHasTriedToSubmit] = useState(false); // New state variable

  const handleNumberChange = (text) => {
    setMobileNumber(text);
    setIsValidNumber(text.length === 10);
    setIsButtonDisabled(text.length !== 10);
  };
  
  const handleGetOTP = async () => {
    if (isValidNumber && !isButtonDisabled) {
      try {
       // const response = await fetch('http://106.51.152.163:7001/xydel/app/v1/otp', {
          const response = await fetch('http://192.168.29.232:9006/xydel/app/v1/otp', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            mobileNumber: mobileNumber,
          }),
        });
  
        const data = await response.json();
  
        if (response.ok) {
          // Request succeeded
          setApiResponse(data);
          navigation.navigate("OTP" ,{ mobileNumber });
        } else {
          // Request failed
          setApiResponse(5);
          console.error(data);
        }
      } catch (error) {
        console.error(error);
      }
    }
    setHasTriedToSubmit(true);
  };
  
  
  

  return (
   
     
    <View style={styles.container}>
       
      <View>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.backButton}
        >
          <Ionicons name="arrow-back" size={30} color="black" />
        </TouchableOpacity>
       
        <Text style={styles.title}>Let's start your journey with XYDEL </Text>
        <Text style={styles.subtitle}> Enter your register mobile number</Text>
        <View style={styles.inputField}>
          <Text style={styles.inputText}>+91 | </Text>
          <TextInput
            style={[styles.mobileInput, !isValidNumber && hasTriedToSubmit && styles.errorInput]}
            onChangeText={handleNumberChange}
            value={mobileNumber}
            keyboardType="numeric"
            maxLength={10}
            placeholder="Mobile Number"
            editable={true}
          />
        </View>

        {hasTriedToSubmit && !isValidNumber && (
          <Text style={styles.errorText}>Enter a valid 10-digit number</Text>
        )}
      </View>
    <View  style={styles.p}>
      <Text style={styles.p}>
          Plese read our <Text style={styles.a}>Terms and Conditions </Text> before proceed
      </Text>
      </View>
      <View style={styles.button}>
        {/* <CustomButton
          title="Get OTP"
          onPress={handleGetOTP}
          disabled={isButtonDisabled}
        />   */}
        {apiResponse && (
          <Text style={styles.apiResponseText}>{apiResponse.message}</Text>
        )}
        <CustomButton
          title="Proceed"
          disabled={isButtonDisabled}
          onPress={() => navigation.navigate("OTP", { mobileNumber: mobileNumber })}
          
        />
       
      </View>
    </View>
    
  );
};

const styles = StyleSheet.create({

  backgroundImage: {
    flex: 1,
    resizeMode: "cover",
    justifyContent: "center",
  },
  container: {
    flex: 1,
    justifyContent: "space-between",
    padding:20,
    fontFamily: "Poppins-Regular",
  },
  gradient: {
    flex: 1,
  },
  image:{
   width:300,
   marginTop: 100,
  },    
  backButton: {
    position: "absolute",
    top: 10,
    left: 10,
    marginTop: 40,
  },
  title: {
    fontSize: 30,
    fontFamily: "Poppins-Bold",
    marginTop: 200,
  },
  subtitle: {
    fontSize: 16,
    fontFamily: "Poppins-Regular",
    color: "gray",
    marginBottom: 20,
  },
  mobileInput: {
    flex: 1,
    fontSize: 18,
    borderWidth: 0,
    borderColor: "lightgray",
    fontFamily: "Poppins-Regular",
    height: 50,
  },
  inputField: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 20,
    paddingHorizontal: 20,
    paddingVertical: 5,
    borderWidth: 1,
    borderColor: "lightgray",
    borderRadius: 10,
    fontFamily: "Poppins-Regular",
  },
  inputText: {
    fontSize: 18,
    fontFamily: "Poppins-Regular",
  },
  errorInput: {
    borderColor: "red",
  },
  errorText: {
    color: "red",
    fontFamily: "Poppins-Regular",
    fontSize: 12,
    marginLeft: 12,
    marginTop: 1,
  },
  button: {
    alignItems: "center",
    marginTop: 10,
    justifyContent: "flex-end",
    marginBottom: 30,
  },
  p: {
    alignItems: "center",
    justifyContent: "flex-end",
    fontFamily: "Poppins-Regular",
    fontSize: 10,
    marginTop: 120,
  },
  a: {
    color: "red",
    textDecorationLine: "underline",
  },
  apiResponseText: {
    fontFamily: "Poppins-Regular",
    fontSize: 16,
    marginTop: 10,
    color: "green",
    textAlign: "center",
  },
});

export default MobileNumberPage;
