import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { COLORS, SPACING, SHADOWS } from "../utils/theme";

const ChapterCard = ({ chapter, onPress }) => {
  return (
    <TouchableOpacity
      style={styles.card}
      onPress={() => onPress(chapter)}
      activeOpacity={0.7}
    >
      <View style={styles.numberBadge}>
        <Text style={styles.numberText}>{chapter.id}</Text>
      </View>
      <View style={styles.content}>
        <Text style={styles.title} numberOfLines={1}>
          {chapter.title}
        </Text>
        <Text style={styles.titleEnglish}>{chapter.titleEnglish}</Text>
        <Text style={styles.description} numberOfLines={2}>
          {chapter.description}
        </Text>
        <View style={styles.meta}>
          <Text style={styles.metaText}>{chapter.verses} శ్లోకాలు</Text>
          <Text style={styles.dot}>{"\u2022"}</Text>
          <Text style={styles.metaText}>{chapter.duration}</Text>
        </View>
      </View>
      <Text style={styles.playIcon}>{"\u25B6"}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.surface,
    borderRadius: 16,
    padding: SPACING.md,
    marginHorizontal: SPACING.md,
    marginVertical: SPACING.xs,
    ...SHADOWS.small,
  },
  numberBadge: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: COLORS.primary,
    justifyContent: "center",
    alignItems: "center",
    marginRight: SPACING.md,
  },
  numberText: {
    color: COLORS.white,
    fontSize: 18,
    fontWeight: "bold",
  },
  content: {
    flex: 1,
  },
  title: {
    fontSize: 16,
    fontWeight: "bold",
    color: COLORS.text,
    marginBottom: 2,
  },
  titleEnglish: {
    fontSize: 13,
    color: COLORS.textSecondary,
    marginBottom: 4,
  },
  description: {
    fontSize: 12,
    color: COLORS.textLight,
    lineHeight: 18,
    marginBottom: 6,
  },
  meta: {
    flexDirection: "row",
    alignItems: "center",
  },
  metaText: {
    fontSize: 11,
    color: COLORS.primary,
    fontWeight: "500",
  },
  dot: {
    marginHorizontal: 6,
    color: COLORS.textLight,
    fontSize: 8,
  },
  playIcon: {
    fontSize: 18,
    color: COLORS.primary,
    marginLeft: SPACING.sm,
  },
});

export default ChapterCard;
