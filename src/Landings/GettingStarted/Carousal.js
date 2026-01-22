import React, { useState, useEffect, useRef } from "react";
import {
  FlatList,
  StyleSheet,
  Text,
  View,
  Image,
  useWindowDimensions,
  TouchableOpacity,
} from "react-native";

const Carousel = ({ onImageChange }) => {
  const windowDimensions = useWindowDimensions();
  const windowWidth = windowDimensions.width;
  const windowHeight = windowDimensions.height;
  const [activeIndex, setActiveIndex] = useState(0);
  const carouselItems = [
    {
      id: "01",
      image: require("../assets/delivery2.jpg"), // Replace with your image
    },
    {
      id: "02",
      image: require("../assets/delivery3.png"), // Replace with your image
    },
  ];

  const flatListRef = useRef(null);
  const timerRef = useRef(null);

  useEffect(() => {
    startTimer();

    return () => {
      clearTimeout(timerRef.current);
    };
  }, []);

  const startTimer = () => {
    timerRef.current = setTimeout(() => {
      scrollToNextItem();
    }, 5000); // Adjust the time interval as needed
  };

  const scrollToNextItem = () => {
    const nextIndex =
      activeIndex === carouselItems.length - 1 ? 0 : activeIndex + 1;
    setActiveIndex(nextIndex);
    flatListRef.current.scrollToIndex({ index: nextIndex, animated: true });
    onImageChange(nextIndex); // Call the parent component callback to notify the active index change
  };

  const handleScroll = (event) => {
    const scrollOffset = event.nativeEvent.contentOffset.x;
    const currentIndex = Math.round(scrollOffset / windowWidth);
    setActiveIndex(currentIndex);
    onImageChange(currentIndex); // Call the parent component callback to notify the active index change
  };

  const handleSliderPress = (index) => {
    setActiveIndex(index);
    flatListRef.current.scrollToIndex({ index });
    clearTimeout(timerRef.current);
    onImageChange(index); // Call the parent component callback to notify the active index change
  };

  const renderItems = ({ item, index }) => {
    return (
      <View
        style={[
          styles.carouselItemContainer,
          { width: windowWidth, height: windowHeight / 1.5 },
        ]}
      >
        <Image
          source={item.image}
          style={styles.carouselImage}
          resizeMode="cover"
        />
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <FlatList
        ref={flatListRef}
        data={carouselItems}
        renderItem={renderItems}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onScroll={handleScroll}
        keyExtractor={(item) => item.id}
      />
      <View style={styles.sliderContainer}>
        {carouselItems.map((_, index) => (
          <TouchableOpacity
            key={index}
            style={[
              styles.slider,
              index === activeIndex && styles.activeSlider,
            ]}
            onPress={() => handleSliderPress(index)}
          />
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  carouselItemContainer: {
    width: "100%",
    height: "0%",
  },
  carouselImage: {
    flex: 1,
    width: null,
    height: null,
  },
  sliderContainer: {
    flexDirection: "row",
    justifyContent: "center",
    marginBottom: 20,
  },
  slider: {
    bottom: 280,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#FFFFFF",
    marginHorizontal: 5,
  },
  activeSlider: {
    backgroundColor: "#FFFFFF",
  },
});

export default Carousel;
