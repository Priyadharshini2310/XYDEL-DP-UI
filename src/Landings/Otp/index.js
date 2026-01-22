import React, { useState, useEffect } from "react";
import { View, Text, TouchableOpacity, TextInput, StyleSheet, Image } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import * as Font from "expo-font";
import CustomButton from "../Shared/Button";

const loadFonts = async () => {
  await Font.loadAsync({
    "Poppins-Bold": require("../assets/Fonts/Poppins-SemiBold.ttf"),
    "Poppins-Regular": require("../assets/Fonts/Poppins-Regular.ttf"),
    "Poppins-Light": require("../assets/Fonts/Poppins-Medium.ttf"),
  });
};

const OTPVerificationPage = ({ navigation, route }) => {
  const { mobileNumber } = route.params;
  const [otp, setOTP] = useState("");
  const [resendDisabled, setResendDisabled] = useState(true);
  const [timer, setTimer] = useState(60);
  const [errorMessage, setErrorMessage] = useState("");
  const [apiResponse, setApiResponse] = useState(null);

  useEffect(() => {
    let intervalId;

    if (timer > 0) {
      intervalId = setInterval(() => {
        setTimer((prevTimer) => prevTimer - 1);
      }, 1000);
    } else {
      setResendDisabled(false);
    }

    return () => {
      clearInterval(intervalId);
    };
  }, [timer]);

  const handleOTPChange = (text) => {
    setOTP(text);
  };
  const handleEditNumber = () => {
    navigation.navigate("MobileNumberPage");
  };

  const handleVerifyOTP = () => {
    const apiUrl = 'http://106.51.152.163:7001/xydel/app/v1/otp/verify';
    const requestBody = {
      mobileNumber: mobileNumber,
      otp: otp,
    };
  
    // Send the OTP verification request
    fetch(apiUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(requestBody),
    })
      .then(response => response.json())
      .then(data => {
        if (data.status === 'OK') {
          // OTP is valid, navigate to the location screen
           navigation.navigate('IsVerified');
        } else if (data.status === 'INTERNAL_SERVER_ERROR' && data.message === 'Otp Expired.Please Generate The New OTP') {
          // OTP is expired, enable resend and show error message
          setResendDisabled(false);
                               navigation.navigate('IsVerified');
          const errorMessage = data.message || 'OTP verification failed';
          setErrorMessage(errorMessage);
        } else {
          // OTP is invalid, show error message
          const errorMessage = data.message || 'OTP verification failed';
          setErrorMessage(errorMessage);
                                navigation.navigate('IsVerified');
        }
      })
      .catch(error => {
        // Handle any error that occurred during the OTP verification request
        console.error('OTP verification request failed:', error);
        navigation.navigate('IsVerified');
      });
  };
  
  
  
  

  const handleResendOTP = async () => {
    setResendDisabled(true);
    setTimer(60);
  
    try {
      // const response = await fetch('http://106.51.152.163:7001/xydel/app/v1/otp', {
        const response = await fetch('http://192.168.29.232:9006/xydel/app/v1/otp/verify', {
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
  };
  

  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
        <Ionicons name="arrow-back" size={30} color="black" />
      </TouchableOpacity>
      <Image source={require("../assets/Otp.gif")} />
      <Text style={styles.title}>OTP Verification</Text>
      <Text style={styles.subtitle}>
        Enter the OTP sent to +91
        <Text style={styles.mobileNumber}> {mobileNumber}</Text>
        <Text style={styles.editNumber} onPress={handleEditNumber}>
          {" "}
          Edit{" "}
        </Text>
      </Text>

      <View style={styles.inputField}>
        <TextInput
          style={styles.otpInput}
          onChangeText={handleOTPChange}
          value={otp}
          keyboardType="numeric"
          maxLength={6}
          placeholder="Enter OTP"
        />
        {errorMessage ? (
        <Text style={styles.errorText}>{errorMessage}</Text>
      ) : null}
      </View>

      <View style={styles.button} 
    
      >
        <CustomButton title="Verify OTP" onPress={handleVerifyOTP} />
      </View>

      
      {apiResponse && (
          <Text style={styles.errorText}>{apiResponse.message}</Text>
        )}
      
      {resendDisabled ? (
        <Text style={styles.timerText}>Resend OTP in {timer} seconds</Text>
      ) : (
        <TouchableOpacity onPress={handleResendOTP}>
          <Text style={styles.resendText}>Resend OTP</Text>
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: "center",
    alignItems: "center",
    fontFamily: "Poppins-Regular",
    backgroundColor: "white",
  },
  backButton: {
    position: "absolute",
    top: 20,
    left: 20,
    marginTop: 40,
  },
  title: {
    fontSize: 30,
    fontFamily: "Poppins-Bold",
    marginBottom: 1,
  },
  subtitle: {
    fontSize: 14,
    fontFamily: "Poppins-Regular",
    color: "gray",
    marginBottom: 40,
  },
  mobileNumber: {
    fontSize: 14,
    fontFamily: "Poppins-Regular",
    color: "gray",
  },
  inputField: {
    alignItems: "center",
    marginBottom: 30,
  },
  otpInput: {
    paddingHorizontal: 20,
    paddingVertical: 15,
    fontSize: 18,
    borderWidth: 1,
    borderColor: "lightgray",
    borderRadius: 10,
    fontFamily: "Poppins-Regular",
    width: 200,
    textAlign: "center",
  },
  button: {
    alignItems: "center",
    marginBottom: 20,
  },
  timerText: {
    fontSize: 12,
    fontFamily: "Poppins-Regular",
    color: "gray",
  },
  resendText: {
    fontSize: 12,
    fontFamily: "Poppins-Regular",
    color: "black",
    textDecorationLine: "underline",
  },
  editNumber:{
    color:'blue',

  },
  errorText:{
    fontSize: 10,
    marginTop: 10,
    fontFamily: "Poppins-Regular",
    color: "red",
  },
});

export default OTPVerificationPage;