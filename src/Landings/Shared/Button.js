import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';

const CustomButton = ({ title, onPress }) => {
  return (
    <TouchableOpacity style={styles.button} onPress={onPress}>
      <Text style={styles.buttonText}>{title}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    backgroundColor: '#000040',
    borderRadius: 10,
    paddingHorizontal: 20,
    paddingVertical: 7,
    flexDirection: 'row',
    marginTop:10,
    alignItems: 'center',
  },
  buttonText: {
    fontFamily: 'Poppins-Regular',
    fontSize: 16,
    color: 'white',
  },
});

export default CustomButton;
