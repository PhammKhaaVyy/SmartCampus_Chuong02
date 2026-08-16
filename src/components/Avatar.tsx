import React from 'react';
import { Image, View, Text, StyleSheet } from 'react-native';
import { colors } from '../theme';

interface AvatarProps {
  uri?: string;
  name: string;
  size?: number;
}

export default function Avatar({ uri, name, size = 56 }: AvatarProps) {
  if (!uri) {
    const initials = name
      .split(' ')
      .map(part => part[0])
      .join('')
      .substring(0, 2)
      .toUpperCase();

    return (
      <View
        style={[
          styles.fallback,
          { width: size, height: size, borderRadius: size / 2 },
        ]}
        aria-hidden={true}
      >
        <Text style={[styles.initials, { fontSize: size * 0.38 }]}>
          {initials}
        </Text>
      </View>
    );
  }

  return (
    <Image
      source={{ uri }}
      style={{ width: size, height: size, borderRadius: size / 2 }}
      accessibilityLabel={`Ảnh đại diện của ${name}`}
      resizeMode="cover"
    />
  );
}

const styles = StyleSheet.create({
  fallback: {
    backgroundColor: '#4f46e5',
    justifyContent: 'center',
    alignItems: 'center',
  },
  initials: {
    color: colors.surface,
    fontWeight: '700',
  },
});