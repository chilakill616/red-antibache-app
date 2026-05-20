import React, { useState } from 'react';
import {
  View,
  Image,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Text,
  Dimensions,
} from 'react-native';
type Props = {
  uri: string;
};

const { width: SCREEN_WIDTH } = Dimensions.get('window');

export const ZoomableEvidenceImage = ({ uri }: Props) => {
  const [scale, setScale] = useState(1);

  const zoomIn = () => setScale((prev) => Math.min(prev + 0.25, 3));
  const zoomOut = () => setScale((prev) => Math.max(prev - 0.25, 1));
  const resetZoom = () => setScale(1);

  return (
    <View style={styles.wrapper}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        maximumZoomScale={3}
        minimumZoomScale={1}
        showsHorizontalScrollIndicator={false}
        showsVerticalScrollIndicator={false}
        centerContent
        bouncesZoom
      >
        <Image
          source={{ uri }}
          style={[styles.image, { transform: [{ scale }] }]}
          resizeMode="contain"
        />
      </ScrollView>

      <View style={styles.zoomControls}>
        <TouchableOpacity style={styles.zoomButton} onPress={zoomOut} activeOpacity={0.85}>
          <Text style={styles.zoomButtonText}>−</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.zoomButton} onPress={resetZoom} activeOpacity={0.85}>
          <Text style={styles.zoomResetText}>{Math.round(scale * 100)}%</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.zoomButton} onPress={zoomIn} activeOpacity={0.85}>
          <Text style={styles.zoomButtonText}>+</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    width: '100%',
    aspectRatio: 4 / 3,
    backgroundColor: '#1A1A1A',
    overflow: 'hidden',
  },
  scroll: { flex: 1 },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  image: {
    width: SCREEN_WIDTH,
    aspectRatio: 4 / 3,
  },
  zoomControls: {
    position: 'absolute',
    bottom: 12,
    right: 12,
    flexDirection: 'row',
  },
  zoomButton: {
    backgroundColor: 'rgba(94, 27, 38, 0.92)',
    minWidth: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 10,
    marginLeft: 8,
  },
  zoomButtonText: {
    color: '#FFF',
    fontSize: 20,
    fontWeight: 'bold',
    lineHeight: 22,
  },
  zoomResetText: {
    color: '#FFF',
    fontSize: 11,
    fontWeight: '700',
  },
});
