import React, { useState, useRef } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Switch, Image } from 'react-native';
import { FontAwesome } from '@expo/vector-icons';
import { DrawerLayoutAndroid } from 'react-native';
import { Avatar, Drawer, List, Colors } from 'react-native-paper';


const Home = () => {
  const drawer = useRef(null);
  const [drawerPosition, setDrawerPosition] = useState('left');
  const changeDrawerPosition = () => {
    if (drawerPosition === 'left') {
      setDrawerPosition('right');
    } else {
      setDrawerPosition('left');
    }
  };

  const navigationView = () => {
    const drawerItems = [
      {
        label: 'Earnings',
        icon: 'money',
        onPress: () => console.log('Navigate to Earnings'),
       
      },
      {
        label: 'Rewards',
        icon: 'gift',
        onPress: () => console.log('Navigate to Rewards'),
      },
      {
        label: 'Help',
        icon: 'question-circle',
        onPress: () => console.log('Navigate to Help'),
      },
    ];

    return (
      <View style={styles.drawerContentContainer}>
      <View style={styles.avatarContainer}>
        <Avatar.Image
          size={60}
          source={require('../assets/profile.jpg')} // Replace with your avatar image
          style={styles.avatar}
        />
        <Text style={styles.profileText}>My Profile</Text>
      </View>
      <Drawer.Section style={styles.drawerSection}>
        {drawerItems.map((item) => (
          <Drawer.Item
            key={item.label}
            icon={({ color, size }) => (
              <FontAwesome name={item.icon} size={28} color="#000040" />
            )}
            label={item.label}
            onPress={item.onPress}
            style={styles.drawerItem}
            labelStyle={styles.drawerLabel}
          />
        ))}
      </Drawer.Section>
    </View>
    );
  };

  const [isOnDuty, setIsOnDuty] = useState(false);

  const toggleOnDuty = () => {
    setIsOnDuty((prevState) => !prevState);
  };
  

  return (
    <DrawerLayoutAndroid
      ref={drawer}
      drawerWidth={300}
      drawerPosition={drawerPosition === 'left' ? 'left' : 'right'}
      renderNavigationView={navigationView}
    >
      <View style={styles.container}>
        {/* Icon navigation bar */}
        <View style={styles.navBar}>
          <TouchableOpacity onPress={() => drawer.current.openDrawer()}>
            <FontAwesome name="bars" size={24} color="black" />
          </TouchableOpacity>
          {/* On Duty/Off Duty toggle switch */}
          <View style={styles.toggleContainer}>
            <Text style={styles.toggleLabel}>{isOnDuty ? 'ON DUTY' : 'OFF DUTY'}</Text>
            <Switch
              trackColor={{ false: '#767577', true: '#4CAF50' }}
              thumbColor={isOnDuty ? '#4CAF50' : '#f4f3f4'}
              ios_backgroundColor="#3e3e3e"
              onValueChange={toggleOnDuty}
              value={isOnDuty}
            />
          </View>
          <TouchableOpacity onPress={() => console.log('Open notifications')}>
            <FontAwesome name="bell" size={24} color="black" />
          </TouchableOpacity>
        </View>
        {/* Conditional Rendering based on On Duty/Off Duty status */}
        {isOnDuty ? (
          <View style={styles.mapContainer}>
            {/* Embedded map component goes here */}
            <Text>Embedded Map</Text>
          </View>
        ) : (
          <View style={styles.centerContainer}>
            <View style={styles.imageAndTextContainer}>
              <Image source={require('../assets/Duty.png')} style={styles.offDutyImage} />
              <Text style={styles.centerText}>You're currently OFF DUTY, please go ON DUTY to start Earnings.</Text>
            </View>
          </View>
        )}
      </View>
    </DrawerLayoutAndroid>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
  },
  navBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
    paddingHorizontal: 20,
    marginTop: 60,
  },
  toggleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: 10,
    top: 3,
  },
  toggleLabel: {
    fontSize: 18,
    fontFamily: 'Poppins-Regular',
    marginRight: 5,
    top: 2,
  },
  mapContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  imageAndTextContainer: {
    alignItems: 'center',
  },
  offDutyImage: {
    width: 250,
    height: 250,
    resizeMode: 'contain', // Adjust the image's aspect ratio to fit the container
    marginBottom: 200,
  },
  centerText: {
    fontFamily: 'Poppins-Regular',
    textAlign: 'center',
    bottom: 180,
  },
  drawerContentContainer: {
    flex: 1,
    paddingTop: 40,
    
  },
  avatarContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 40,
    marginBottom: 20,
    paddingHorizontal: 10,
    marginLeft: 10,
  },
  profileText: {
    fontFamily: 'Poppins-Regular',
    fontSize: 18,
    marginLeft: 10,
  },
  drawerSection: {
    marginTop: 10,
  
  },
  drawerItem: {
    marginVertical: 8,
    
  },
  drawerLabel: {
    fontSize: 18,
    fontFamily: 'Poppins-Regular',
  },
});

export default Home;
