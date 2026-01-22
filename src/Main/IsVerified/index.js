import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, Animated, Image } from 'react-native';
import Modal from 'react-native-modal';

const IsVerified = ({ navigation }) => {
  const [isVerified, setIsVerified] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [modalText, setModalText] = useState('');


  useEffect(() => {
    // Make an API request to check user verification status
    checkUserVerificationStatus();
  }, []);

  const checkUserVerificationStatus = async () => {
    try {
      // Replace 'API_ENDPOINT' with the actual API URL to check user verification
      const response = await fetch('API_ENDPOINT');
      const data = await response.json();

      // Assuming the API returns a boolean value for 'isVerified' field
      setIsVerified(data.isVerified);
      // Show the appropriate modal message based on verification status
      setShowModal(true);
      setModalText(
        data.isVerified
          ? "Congrats you are a Partner Now!"
          : "Verification in progress. We'll get back to you soon!"
      );
    } catch (error) {
      console.error('Error fetching verification status:', error);
    }
  };

  useEffect(() => {
    if (isVerified) {
      // Navigation to Home after 5 seconds if isVerified is true
      const timer = setTimeout(() => {
        navigation.navigate('Home');
      }, 5000);

      return () => clearTimeout(timer); // Clear the timer if the component unmounts
    }
  }, [isVerified]);

  const closeModal = () => {
    setShowModal(false);
  };

  return (
    <View style={styles.container}>
      {/* Render different content based on isVerified state */}
      {isVerified ? (
        <>
          <Image source={require('../assets/Verified.gif')} style={styles.gif} />
          <Text style={styles.verifiedText}>Verified!</Text>
        </>
      ) : (
        <>
          <Image
            source={require('../assets/underVerification.gif')}
            style={styles.gif}
          />
          <Text style={styles.unverifiedText}>Not Verified</Text>
        </>
      )}

      {/* Modal for displaying the verification status */}
      <Modal
        isVisible={showModal}
        animationIn="zoomIn"
        animationOut="zoomOut"
        onBackdropPress={closeModal}
      >
        <View style={styles.modalContent}>
          <Text style={styles.modalText}>{modalText}</Text>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor:"white",
  },
  gif: {
    width: 200,
    height: 200,
    marginBottom: 10,
  },
  verifiedText: {
    fontSize: 20,
    color: 'green',
    fontFamily:"Poppins-Regular",
  },
  unverifiedText: {
    fontSize: 20,
    color: 'red',
    fontFamily:"Poppins-Regular",
  },
  modalContent: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 8,
    alignItems: 'center',
  },
  modalText: {
    fontSize: 16,
    textAlign: 'center',
    fontFamily:"Poppins-Regular",
  },
});

export default IsVerified;
