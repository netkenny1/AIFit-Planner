import React, { useState, useCallback, useMemo } from 'react';
import { View, StyleSheet, Image, Dimensions, ScrollView, NativeSyntheticEvent, NativeScrollEvent } from 'react-native';

interface PostMediaCarouselProps {
  mediaUrls: string[];
}

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const MEDIA_WIDTH = SCREEN_WIDTH - 64; // Account for padding

const PostMediaCarouselComponent: React.FC<PostMediaCarouselProps> = ({
  mediaUrls,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);

  const handleScroll = useCallback((event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const index = Math.round(event.nativeEvent.contentOffset.x / MEDIA_WIDTH);
    setActiveIndex(index);
  }, []);

  const hasMultipleImages = useMemo(() => mediaUrls.length > 1, [mediaUrls.length]);

  if (mediaUrls.length === 0) return null;

  if (mediaUrls.length === 1) {
    return (
      <View style={styles.container}>
        <Image 
          source={{ uri: mediaUrls[0] }} 
          style={styles.singleImage}
          resizeMode="cover"
        />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <ScrollView
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={handleScroll}
        decelerationRate="fast"
        snapToInterval={MEDIA_WIDTH}
        snapToAlignment="start"
      >
        {mediaUrls.map((url: string, index: number) => (
          <Image
            key={`${url}-${index}`}
            source={{ uri: url }}
            style={styles.image}
            resizeMode="cover"
          />
        ))}
      </ScrollView>
      
      {hasMultipleImages && (
        <View style={styles.indicatorContainer}>
          {mediaUrls.map((_: string, index: number) => (
            <View
              key={index}
              style={[
                styles.indicator,
                index === activeIndex && styles.indicatorActive,
              ]}
            />
          ))}
        </View>
      )}
    </View>
  );
};

export const PostMediaCarousel = React.memo(PostMediaCarouselComponent);

const styles = StyleSheet.create({
  container: {
    marginVertical: 12,
    borderRadius: 8,
    overflow: 'hidden',
  },
  singleImage: {
    width: MEDIA_WIDTH,
    height: MEDIA_WIDTH,
    borderRadius: 8,
    backgroundColor: '#1a1a1a',
  },
  image: {
    width: MEDIA_WIDTH,
    height: MEDIA_WIDTH,
    backgroundColor: '#1a1a1a',
  },
  indicatorContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 8,
  },
  indicator: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#333333',
    marginHorizontal: 3,
  },
  indicatorActive: {
    backgroundColor: '#00FFC3',
  },
});

