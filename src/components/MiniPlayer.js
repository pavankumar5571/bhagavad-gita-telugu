import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { COLORS, SPACING, SHADOWS } from "../utils/theme";

const MiniPlayer = ({ chapter, isPlaying, onPlayPause, onPress }) => {
  if (!chapter) return null;

  return (
    <TouchableOpacity
      style={styles.container}
      onPress={onPress}
      activeOpacity={0.9}
    >
      <View style={styles.chapterBadge}>
        <Text style={styles.chapterNumber}>{chapter.id}</Text>
      </View>
      <View style={styles.info}>
        <Text style={styles.title} numberOfLines={1}>
          {chapter.title}
        </Text>
        <Text style={styles.subtitle} numberOfLines={1}>
          {chapter.titleEnglish}
        </Text>
      </View>
      <TouchableOpacity
        style={styles.playButton}
        onPress={onPlayPause}
      >
        <Text style={styles.playIcon}>
          {isPlaying ? "\u23F8" : "\u25B6\uFE0F"}
        </Text>
      </TouchableOpacity>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.dark,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    ...SHADOWS.medium,
  },
  chapterBadge: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: COLORS.primary,
    justifyContent: "center",
    alignItems: "center",
    marginRight: SPACING.sm,
  },
  chapterNumber: {
    color: COLORS.white,
    fontSize: 14,
    fontWeight: "bold",
  },
  info: {
    flex: 1,
  },
  title: {
    color: COLORS.white,
    fontSize: 14,
    fontWeight: "600",
  },
  subtitle: {
    color: COLORS.textLight,
    fontSize: 12,
  },
  playButton: {
    width: 40,
    height: 40,
    justifyContent: "center",
    alignItems: "center",
  },
  playIcon: {
    fontSize: 22,
  },
});

export default MiniPlayer;
